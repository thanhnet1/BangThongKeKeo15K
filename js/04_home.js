// ==========================================================================
// MODULE 04: HOME (Trang chủ, Các tab ngày đấu, Kèo truyền thống/tùy chọn, Nghỉ)
// ==========================================================================
/* ████████████████ MODULE HOME · HOME (TRANG CHỦ & CÁC TAB NGÀY) ████████████████ */
/* ▼▼▼ KHỐI [HOME-DATA] · Dữ liệu ngày: dates, matchesData, dateKeoMode, paymentStatus, mức phạt nghỉ ▼▼▼ BẮT ĐẦU */
    let dates = [];
    let matchesData = {};
    let dateKeoMode = {};
    let paymentStatus = {};
    const ABSENT_FINE_K = 30;
    let selectedSummary2027Month = new Date().getMonth() + 1;
/* ▲▲▲ KẾT THÚC KHỐI [HOME-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [HOME-NAV] · Trang chủ: tìm ngày gần nhất + nút HOME + Bật/tắt Kèo Tùy Chọn theo ngày ▼▼▼ BẮT ĐẦU */
    function ensureHeaderButtonEffects() {
      if (document.getElementById('cmtdHeaderButtonEffects')) return;
      const style = document.createElement('style');
      style.id = 'cmtdHeaderButtonEffects';
      style.textContent = `
        .top-nav button,
        .top-nav .nav-btn,
        .top-nav .dropdown-toggle,
        #headerFundBalanceBadge,
        .cmtd-hdr-fund-btn,
        .cmtd-hdr-2027-group {
          position: relative;
          overflow: hidden;
          transition: transform 0.16s ease, box-shadow 0.2s ease, filter 0.18s ease, background 0.2s ease !important;
        }
        .top-nav button::after,
        .top-nav .nav-btn::after,
        #headerFundBalanceBadge::after {
          content: "";
          position: absolute;
          top: 0;
          left: -120%;
          width: 75%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.26), transparent);
          transform: skewX(-22deg);
          transition: left 0.45s ease;
          pointer-events: none;
        }
        .top-nav button:hover::after,
        .top-nav .nav-btn:hover::after,
        #headerFundBalanceBadge:hover::after {
          left: 140%;
        }
        .top-nav button:hover,
        .top-nav .nav-btn:hover,
        #headerFundBalanceBadge:hover,
        .cmtd-hdr-2027-group:hover {
          transform: translateY(-1px);
          filter: brightness(1.08);
          box-shadow: 0 4px 14px rgba(15, 23, 42, 0.28);
        }
        .top-nav button:active,
        .top-nav .nav-btn:active,
        #headerFundBalanceBadge:active {
          transform: scale(0.96);
        }
        .top-nav .btn-primary,
        .top-nav .nav-btn.active {
          background: linear-gradient(135deg, #0284c7, #2563eb) !important;
          color: #ffffff !important;
          border-color: rgba(125, 211, 252, 0.7) !important;
          box-shadow: 0 2px 10px rgba(37, 99, 235, 0.35);
        }
        #headerFundBalanceBadge,
        .cmtd-hdr-fund-btn {
          background: linear-gradient(135deg, #065f46, #059669) !important;
          color: #ecfdf5 !important;
          border-color: rgba(110, 231, 183, 0.7) !important;
          box-shadow: 0 2px 10px rgba(5, 150, 105, 0.32);
        }
        .cmtd-hdr-2027-group {
          background: linear-gradient(135deg, #3730a3, #1e1b4b) !important;
          border-color: rgba(165, 180, 252, 0.65) !important;
          box-shadow: 0 2px 10px rgba(55, 48, 163, 0.32);
        }
      `;
      document.head.appendChild(style);
    }

    function getClosestOrCurrentDate(dateArray) {
      if (!dateArray || dateArray.length === 0) return "tonghop";
      const now = new Date();
      const todayStr = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear().toString().substr(-2)}`;

      if (dateArray.includes(todayStr)) return todayStr;

      let closestDate = dateArray[0];
      let minDiff = Infinity;

      const parseDateStr = (str) => {
        const parts = String(str || '').split('/');
        if (parts.length === 3) {
          let day = parseInt(parts[0], 10);
          let month = parseInt(parts[1], 10) - 1;
          let year = parseInt(parts[2], 10);
          if (year < 100) year += 2000;
          return new Date(year, month, day);
        }
        return new Date(0);
      };

      dateArray.forEach(dStr => {
        const dObj = parseDateStr(dStr);
        const diff = Math.abs(now - dObj);
        if (diff < minDiff) {
          minDiff = diff;
          closestDate = dStr;
        }
      });
      return closestDate;
    }

    function goHome() {
      currentTab = getClosestOrCurrentDate(dates);
      renderCurrentTab();
    }

    function isDayFreeKeoEnabled(dateStr) {
      if (!dateStr) return false;
      const o = paymentStatus && paymentStatus[dateStr];
      if (o && typeof o === 'object' && typeof o.showFreeKeo === 'boolean') {
        return o.showFreeKeo;
      }
      const list = Array.isArray(matchesData[dateStr]) ? matchesData[dateStr] : [];
      return list.some(m => m && m.keoType === 'free');
    }

    function setDayFreeKeoEnabled(dateStr, enabled) {
      if (!dateStr) return;
      const o = getDayStatusObj(dateStr, true);
      o.showFreeKeo = !!enabled;
      saveDataToFirestore();
      updateFreeKeoHeaderButton(dateStr);
      renderCurrentTab();
    }

    function toggleCurrentDayFreeKeo() {
      if (typeof isDayTabName === 'function' && !isDayTabName(currentTab)) return;
      const nextState = !isDayFreeKeoEnabled(currentTab);
      setDayFreeKeoEnabled(currentTab, nextState);
    }

    function updateFreeKeoHeaderButton(dateStr) {
      ensureHeaderButtonEffects();
      const btn = document.getElementById('btnToggleDayFreeKeo');
      const label = document.getElementById('btnToggleDayFreeKeoLabel');
      if (!btn || !label) return;

      const targetDate = dateStr || currentTab;
      if (typeof isDayTabName === 'function' && !isDayTabName(targetDate)) {
        btn.style.display = 'none';
        return;
      }

      const enabled = isDayFreeKeoEnabled(targetDate);
      btn.style.display = 'inline-flex';
      btn.style.alignItems = 'center';
      btn.style.gap = '6px';
      btn.style.transition = 'all 0.18s ease';
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false');

      if (enabled) {
        btn.style.background = 'linear-gradient(135deg, #f59e0b, #fbbf24)';
        btn.style.color = '#0f172a';
        btn.style.borderColor = '#fde68a';
        btn.style.boxShadow = '0 2px 10px rgba(245, 158, 11, 0.4)';
        label.textContent = `Kèo TC: BẬT`;
      } else {
        btn.style.background = 'linear-gradient(135deg, #1e293b, #0f172a)';
        btn.style.color = '#fcd34d';
        btn.style.borderColor = 'rgba(251, 191, 36, 0.45)';
        btn.style.boxShadow = 'none';
        label.textContent = `Kèo TC: TẮT`;
      }
    }

    function buildDayQuickActionsBarHtml(dateStr) {
      ensureHeaderButtonEffects();
      const enabled = isDayFreeKeoEnabled(dateStr);
      return `
        <div class="mb-2.5 flex flex-wrap items-center justify-between gap-2 bg-white/95 border border-slate-200 rounded-xl px-2.5 py-2 shadow-sm">
          <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
            <button type="button"
              onclick="toggleCurrentDayFreeKeo()"
              aria-pressed="${enabled ? 'true' : 'false'}"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-extrabold border transition-all duration-150 active:scale-95 hover:-translate-y-[1px] ${enabled
                ? 'bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-900 border-amber-300 shadow-sm shadow-amber-500/25'
                : 'bg-gradient-to-r from-slate-800 to-slate-700 text-amber-300 border-slate-600 hover:brightness-110'}">
              <i class="fa-solid ${enabled ? 'fa-toggle-on' : 'fa-toggle-off'} text-sm"></i>
              <span>Kèo tùy chọn: ${enabled ? 'BẬT' : 'TẮT'}</span>
            </button>

            <div class="inline-flex items-center bg-gradient-to-r from-indigo-900 to-indigo-800 text-white rounded-lg border border-indigo-600 shadow-sm overflow-hidden transition-all duration-150 hover:-translate-y-[1px]">
              <button type="button"
                onclick="openSummary2027View(selectedSummary2027Month)"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] sm:text-xs font-extrabold hover:bg-white/10 transition">
                <i class="fa-solid fa-calendar-days text-amber-300 text-xs"></i>
                <span>Tổng hợp 2027</span>
              </button>
              <select
                aria-label="Chọn tháng tổng hợp năm 2027"
                onchange="openSummary2027View(this.value)"
                class="bg-slate-950 text-amber-200 text-[11px] font-bold px-2 py-1.5 border-l border-indigo-600 cursor-pointer focus:outline-none">
                ${Array.from({ length: 12 }, (_, i) => {
                  const m = i + 1;
                  return `<option value="${m}" ${Number(selectedSummary2027Month) === m ? 'selected' : ''}>T${m}/27</option>`;
                }).join('')}
              </select>
            </div>
          </div>
        </div>
      `;
    }

    function openPickFundView() {
      const container = document.getElementById("tabContent");
      if (!container) return;
      if (typeof isDayTabName === 'function') updateFreeKeoHeaderButton('');
      if (typeof window.renderPickFundView === 'function') {
        window.renderPickFundView(container);
      } else {
        renderPickFundView(container);
      }
    }

    function getPickFundEntries() {
      if (!paymentStatus || typeof paymentStatus !== 'object') return [];
      if (!Array.isArray(paymentStatus.__pickFundEntries)) {
        paymentStatus.__pickFundEntries = [];
      }
      return paymentStatus.__pickFundEntries;
    }

    function addPickFundEntry() {
      const titleEl = document.getElementById('pfTitleInput');
      const amtEl = document.getElementById('pfAmountInput');
      const typeEl = document.getElementById('pfTypeSelect');
      const dateEl = document.getElementById('pfDateInput');
      if (!titleEl || !amtEl || !typeEl) return;

      const title = titleEl.value.trim();
      const rawAmt = parseInt(amtEl.value, 10);
      const type = typeEl.value === 'expense' ? 'expense' : 'income';
      const dateVal = (dateEl && dateEl.value.trim()) ? dateEl.value.trim() : getClosestOrCurrentDate(dates);

      if (!title || isNaN(rawAmt) || rawAmt <= 0) {
        alert("Vui lòng nhập nội dung và số tiền hợp lệ (> 0).");
        return;
      }

      const list = getPickFundEntries();
      list.unshift({
        id: Date.now(),
        date: dateVal,
        title,
        type,
        amount: rawAmt
      });
      saveDataToFirestore();
      openPickFundView();
    }

    function deletePickFundEntry(id) {
      const list = getPickFundEntries();
      const idx = list.findIndex(item => item && item.id === id);
      if (idx === -1) return;
      if (!confirm("Xóa khoản thu/chi này khỏi Quỹ Pick?")) return;
      list.splice(idx, 1);
      saveDataToFirestore();
      openPickFundView();
    }

    function renderPickFundView(container) {
      const entries = getPickFundEntries();
      let totalBtcFromDays = 0;

      (dates || []).forEach(dStr => {
        const isNormalYes = getTableYesNoOption(dStr, "normal_stat") === "YES";
        const isFreeYes = getTableYesNoOption(dStr, "free_stat") === "YES";
        const isMainYes = getTableYesNoOption(dStr, "day_main") === "YES";
        if (isNormalYes || isFreeYes || isMainYes) {
          const val = Number(recalculateAndSyncDailySummaryTransfer(dStr) || 0);
          totalBtcFromDays += Math.abs(val);
        }
      });

      let extraIncome = 0;
      let extraExpense = 0;
      entries.forEach(item => {
        if (!item) return;
        const amt = Number(item.amount || 0);
        if (item.type === 'expense') extraExpense += amt;
        else extraIncome += amt;
      });

      const currentBalance = totalBtcFromDays + extraIncome - extraExpense;

      const entriesHtml = entries.length
        ? entries.map(item => `
            <tr class="border-t border-slate-100 text-[11px] sm:text-xs">
              <td class="py-2 px-2 text-slate-600 whitespace-nowrap">${escAbsentAttr(item.date)}</td>
              <td class="py-2 px-2 font-bold text-slate-800">${escAbsentAttr(item.title)}</td>
              <td class="py-2 px-2 text-center font-black ${item.type === 'expense' ? 'text-rose-600' : 'text-emerald-600'} whitespace-nowrap">
                ${item.type === 'expense' ? '-' : '+'}${item.amount}k
              </td>
              <td class="py-2 px-2 text-center">
                <button type="button" onclick="deletePickFundEntry(${item.id})" class="text-rose-500 hover:text-rose-700 px-1.5 py-0.5 rounded">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </td>
            </tr>
          `).join('')
        : `<tr><td colspan="4" class="py-3 px-2 text-center text-slate-400 italic text-xs">Chưa có khoản thu/chi thủ công nào.</td></tr>`;

      container.innerHTML = `
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 bg-emerald-900 text-white px-3 py-2.5 rounded-xl shadow-sm">
            <div class="flex items-center gap-2">
              <i class="fa-solid fa-wallet text-amber-300"></i>
              <span class="font-extrabold text-sm">QUẢN LÝ QUỸ PICK</span>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="openSummary2027View(selectedSummary2027Month)" class="bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">
                Tổng hợp 2027
              </button>
              <button type="button" onclick="goHome()" class="bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">
                Quay lại
              </button>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div class="bg-white border border-slate-200 rounded-xl p-2.5">
              <div class="text-[10px] font-bold text-slate-500 uppercase">Thu từ kèo (YES)</div>
              <div class="text-base font-black text-emerald-700 mt-0.5">+${totalBtcFromDays}k</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-2.5">
              <div class="text-[10px] font-bold text-slate-500 uppercase">Thu thêm</div>
              <div class="text-base font-black text-sky-700 mt-0.5">+${extraIncome}k</div>
            </div>
            <div class="bg-white border border-slate-200 rounded-xl p-2.5">
              <div class="text-[10px] font-bold text-slate-500 uppercase">Chi quỹ</div>
              <div class="text-base font-black text-rose-600 mt-0.5">-${extraExpense}k</div>
            </div>
            <div class="bg-emerald-50 border border-emerald-300 rounded-xl p-2.5">
              <div class="text-[10px] font-bold text-emerald-800 uppercase">Tồn quỹ hiện tại</div>
              <div class="text-base font-black ${currentBalance >= 0 ? 'text-emerald-700' : 'text-rose-700'} mt-0.5">${currentBalance}k</div>
            </div>
          </div>

          <div class="bg-white border border-slate-200 rounded-xl p-3 shadow-sm">
            <div class="text-xs font-extrabold text-slate-800 mb-2">Thêm khoản Thu / Chi Quỹ</div>
            <div class="grid grid-cols-1 sm:grid-cols-5 gap-2">
              <input id="pfDateInput" type="text" value="${escAbsentAttr(getClosestOrCurrentDate(dates))}" placeholder="Ngày (vd: 5/1/27)" class="border border-slate-300 rounded-lg px-2 py-1.5 text-xs font-semibold" />
              <input id="pfTitleInput" type="text" placeholder="Nội dung (mua bóng, sân...)" class="sm:col-span-2 border border-slate-300 rounded-lg px-2 py-1.5 text-xs font-semibold" />
              <div class="flex gap-1.5">
                <select id="pfTypeSelect" class="border border-slate-300 rounded-lg px-1.5 py-1.5 text-xs font-bold bg-white">
                  <option value="income">Thu (+)</option>
                  <option value="expense">Chi (-)</option>
                </select>
                <input id="pfAmountInput" type="number" min="1" placeholder="Số tiền (k)" class="w-full border border-slate-300 rounded-lg px-2 py-1.5 text-xs font-bold" />
              </div>
              <button type="button" onclick="addPickFundEntry()" class="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs rounded-lg px-3 py-1.5">
                + Ghi sổ
              </button>
            </div>
          </div>

          <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
            <div class="px-3 py-2 bg-slate-100 border-b border-slate-200 text-xs font-extrabold text-slate-800">
              Sổ Thu / Chi Thủ Công (${entries.length})
            </div>
            <div class="overflow-x-auto">
              <table class="w-full border-collapse">
                <thead>
                  <tr class="bg-slate-50 text-slate-600 text-[10px] uppercase font-bold">
                    <th class="py-2 px-2 text-left">Ngày</th>
                    <th class="py-2 px-2 text-left">Nội dung</th>
                    <th class="py-2 px-2 text-center">Số tiền</th>
                    <th class="py-2 px-2 text-center w-12">Xóa</th>
                  </tr>
                </thead>
                <tbody>${entriesHtml}</tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    function openSummary2027View(month) {
      const m = Math.min(12, Math.max(1, parseInt(month, 10) || (new Date().getMonth() + 1)));
      selectedSummary2027Month = m;
      const container = document.getElementById("tabContent");
      if (!container) return;
      if (typeof isDayTabName === 'function') updateFreeKeoHeaderButton('');
      renderSummary2027MonthView(container, m);
    }

    function parseDateParts(dateStr) {
      const parts = String(dateStr || '').trim().split('/');
      if (parts.length !== 3) return null;
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      let year = parseInt(parts[2], 10);
      if (isNaN(day) || isNaN(month) || isNaN(year)) return null;
      if (year < 100) year += 2000;
      return { day, month, year };
    }

    function renderSummary2027MonthView(container, month) {
      const targetMonth = Number(month) || selectedSummary2027Month || 1;
      const targetYear = 2027;

      const matchedDays = (dates || []).filter(dStr => {
        const p = parseDateParts(dStr);
        if (!p || p.year !== targetYear || p.month !== targetMonth) return false;
        return (
          getTableYesNoOption(dStr, "normal_stat") === "YES" ||
          getTableYesNoOption(dStr, "free_stat") === "YES" ||
          getTableYesNoOption(dStr, "day_main") === "YES"
        );
      });

      matchedDays.sort((a, b) => {
        const pa = parseDateParts(a) || { day: 0 };
        const pb = parseDateParts(b) || { day: 0 };
        return pa.day - pb.day;
      });

      let totalMonthBtc = 0;
      const rowsHtml = matchedDays.length
        ? matchedDays.map((dStr, idx) => {
            const val = recalculateAndSyncDailySummaryTransfer(dStr);
            totalMonthBtc += val;
            const flags = [];
            if (getTableYesNoOption(dStr, "normal_stat") === "YES") flags.push("Truyền thống");
            if (getTableYesNoOption(dStr, "free_stat") === "YES") flags.push("Tùy chọn");
            if (getTableYesNoOption(dStr, "day_main") === "YES") flags.push("Tổng hợp ngày");
            const dJs = escAbsentJs(dStr);
            return `
              <tr class="border-t border-slate-100 text-[11px] sm:text-xs hover:bg-slate-50">
                <td class="py-2 px-2 text-center font-bold text-slate-500">${idx + 1}</td>
                <td class="py-2 px-2 font-extrabold text-indigo-700 cursor-pointer underline" onclick="currentTab='${dJs}'; renderCurrentTab();">${escAbsentAttr(dStr)}</td>
                <td class="py-2 px-2 text-slate-700">${flags.join(', ')}</td>
                <td class="py-2 px-2 text-center font-black ${val < 0 ? 'text-rose-600' : 'text-slate-900'}">${val}</td>
                <td class="py-2 px-2 text-center">
                  <span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 text-emerald-700">YES</span>
                </td>
              </tr>
            `;
          }).join('')
        : `<tr><td colspan="5" class="py-5 px-3 text-center text-slate-400 italic text-xs">Chưa có ngày nào chọn YES trong Tháng ${targetMonth}/2027.</td></tr>`;

      container.innerHTML = `
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 bg-indigo-950 text-white px-3 py-2.5 rounded-xl shadow-sm">
            <div class="flex items-center gap-2">
              <i class="fa-solid fa-calendar-days text-amber-300"></i>
              <span class="font-extrabold text-xs sm:text-sm">BẢNG TỔNG HỢP NĂM 2027</span>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <select
                aria-label="Chọn tháng năm 2027"
                onchange="openSummary2027View(this.value)"
                class="bg-white text-indigo-950 text-xs font-extrabold rounded-lg px-2 py-1 border border-amber-300 cursor-pointer">
                ${Array.from({ length: 12 }, (_, i) => {
                  const m = i + 1;
                  return `<option value="${m}" ${targetMonth === m ? 'selected' : ''}>Tháng ${m}/2027</option>`;
                }).join('')}
              </select>
              <button type="button" onclick="openPickFundView()" class="bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">
                Quỹ Pick
              </button>
              <button type="button" onclick="goHome()" class="bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">
                Quay lại
              </button>
            </div>
          </div>

          <div class="bg-white border border-indigo-200 rounded-xl overflow-hidden shadow-sm">
            <div class="px-3 py-2 bg-indigo-50 border-b border-indigo-200 flex items-center justify-between">
              <span class="font-extrabold text-xs sm:text-sm text-indigo-950">Danh sách ngày chọn YES · Tháng ${targetMonth}/2027</span>
              <span class="text-[11px] font-black text-indigo-700">${matchedDays.length} ngày</span>
            </div>
            <div class="overflow-x-auto">
              <table class="w-full border-collapse">
                <thead>
                  <tr class="bg-slate-50 text-slate-600 text-[10px] uppercase font-bold">
                    <th class="py-2 px-2 text-center w-10">#</th>
                    <th class="py-2 px-2 text-left">Ngày đấu</th>
                    <th class="py-2 px-2 text-left">Bảng đang chọn YES</th>
                    <th class="py-2 px-2 text-center">BTC thu về</th>
                    <th class="py-2 px-2 text-center w-20">Trạng thái</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
                <tfoot>
                  <tr class="bg-slate-900 text-white font-black text-xs">
                    <td colspan="3" class="py-2.5 px-3 text-left uppercase">TỔNG THÁNG ${targetMonth}/2027</td>
                    <td class="py-2.5 px-2 text-center text-amber-300">${totalMonthBtc}</td>
                    <td class="py-2.5 px-2 text-center">${matchedDays.length} ngày</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>
      `;
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-NAV] ▲▲▲ */
/* ▼▼▼ KHỐI [HOME-MATCH-OPS] · Thao tác trận trong ngày: đổi kèo, thêm/xóa/sửa trận, tích nộp ▼▼▼ BẮT ĐẦU */
    function ensureMatchRowStyles() {
      if (document.getElementById('cmtdMatchRowStyles')) return;
      const style = document.createElement('style');
      style.id = 'cmtdMatchRowStyles';
      style.textContent = `
        #tabContent table td,
        #tabContent table th {
          white-space: nowrap;
          vertical-align: middle;
        }
        .cmtd-score-box {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          white-space: nowrap;
          padding: 2px 5px;
          border-radius: 8px;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
        }
        .cmtd-score-sep {
          font-weight: 900;
          color: #64748b;
          font-size: 12px;
          user-select: none;
        }
        .cmtd-score-input,
        #tabContent input[type="text"][id*="score"],
        #tabContent input[type="number"][id*="score"],
        #tabContent .score-input {
          width: 44px !important;
          min-width: 44px !important;
          height: 28px !important;
          padding: 0 4px !important;
          text-align: center !important;
          font-weight: 800 !important;
          font-size: 12px !important;
          line-height: 26px !important;
          border-radius: 6px !important;
          transition: all 0.16s ease !important;
        }
        .cmtd-score-c1 {
          border: 1.5px solid #93c5fd !important;
          background: #eff6ff !important;
          color: #1d4ed8 !important;
          box-shadow: inset 0 1px 2px rgba(37, 99, 235, 0.08) !important;
        }
        .cmtd-score-c1.cmtd-score-filled {
          border-color: #2563eb !important;
          background: #dbeafe !important;
          color: #1e3a8a !important;
        }
        .cmtd-score-c2 {
          border: 1.5px solid #c4b5fd !important;
          background: #f5f3ff !important;
          color: #6d28d9 !important;
          box-shadow: inset 0 1px 2px rgba(124, 58, 237, 0.08) !important;
        }
        .cmtd-score-c2.cmtd-score-filled {
          border-color: #7c3aed !important;
          background: #ede9fe !important;
          color: #4c1d95 !important;
        }
        .cmtd-score-input:hover,
        #tabContent input[type="text"][id*="score"]:hover,
        #tabContent input[type="number"][id*="score"]:hover,
        #tabContent .score-input:hover {
          filter: brightness(0.97);
          transform: translateY(-1px);
        }
        .cmtd-score-input:focus,
        #tabContent input[type="text"][id*="score"]:focus,
        #tabContent input[type="number"][id*="score"]:focus,
        #tabContent .score-input:focus {
          outline: none !important;
          border-color: #0284c7 !important;
          background: #fef08a !important;
          color: #0f172a !important;
          box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.25), 0 2px 6px rgba(2, 132, 199, 0.2) !important;
          transform: translateY(-1px) scale(1.05);
        }
        .cmtd-score-ham,
        .cmtd-score-c1.cmtd-score-ham,
        .cmtd-score-c2.cmtd-score-ham,
        .score-ham {
          border: 1.5px solid #ef4444 !important;
          background: #fee2e2 !important;
          color: #dc2626 !important;
          font-weight: 900 !important;
          box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.16) !important;
        }
        .cmtd-ham-label {
          color: #dc2626 !important;
          font-weight: 900 !important;
        }
        .cmtd-keo-inline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          white-space: nowrap;
        }
        .cmtd-keo-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 52px;
          padding: 2px 7px;
          border-radius: 999px;
          font-weight: 800;
          font-size: 11px;
          white-space: nowrap;
        }
        .cmtd-btc-foot-table {
          width: 100%;
          table-layout: fixed;
          border-collapse: collapse;
        }
        .cmtd-btc-foot-table td {
          padding: 8px 4px;
          vertical-align: middle;
          font-size: 10.5px;
          font-weight: 900;
          white-space: nowrap;
        }
        @media (min-width: 640px) {
          .cmtd-btc-foot-table td {
            padding: 9px 8px;
            font-size: 12px;
          }
        }
      `;
      document.head.appendChild(style);
    }

    function changeKeoMode(dateStr, mode) {
      dateKeoMode[dateStr] = mode || 'default';
      recalculateAndSyncDailySummaryTransfer(dateStr);
      saveDataToFirestore();
      renderCurrentTab();
    }

    function reindexDayMatches(dateStr) {
      if (!Array.isArray(matchesData[dateStr])) return;
      matchesData[dateStr].forEach((m, idx) => { m.id = idx + 1; });
    }

    function addMatch(dateStr) {
      if (!Array.isArray(matchesData[dateStr])) matchesData[dateStr] = [];
      matchesData[dateStr].push({
        id: matchesData[dateStr].length + 1, keoType: "normal",
        c1_p1: "", c1_p2: "", c2_p1: "", c2_p2: "", score1: "", score2: "", customWin: 5, customLose: -15
      });
      reindexDayMatches(dateStr);
      recalculateAndSyncDailySummaryTransfer(dateStr);
      saveDataToFirestore();
      renderCurrentTab();
    }

    function addFreeMatch(dateStr) {
      if (!Array.isArray(matchesData[dateStr])) matchesData[dateStr] = [];
      matchesData[dateStr].push({
        id: matchesData[dateStr].length + 1, keoType: "free",
        c1_p1: "", c1_p2: "", c2_p1: "", c2_p2: "", score1: "", score2: "", customWin: 5, customLose: -15
      });
      const o = getDayStatusObj(dateStr, true);
      o.showFreeKeo = true;
      reindexDayMatches(dateStr);
      recalculateAndSyncDailySummaryTransfer(dateStr);
      saveDataToFirestore();
      renderCurrentTab();
    }

    function deleteSpecificMatch(dateStr, matchIndex) {
      if (Array.isArray(matchesData[dateStr]) && matchesData[dateStr][matchIndex]) {
        if (confirm(`Bạn có chắc muốn xóa Trận ${matchIndex + 1}?`)) {
          matchesData[dateStr].splice(matchIndex, 1);
          reindexDayMatches(dateStr);
          recalculateAndSyncDailySummaryTransfer(dateStr);
          saveDataToFirestore();
          renderCurrentTab();
        }
      }
    }

    function updateMatch(dateStr, matchIndex, field, value) {
      if (!Array.isArray(matchesData[dateStr])) matchesData[dateStr] = [];
      if (!matchesData[dateStr][matchIndex]) return;
      if (field === 'score1' || field === 'score2') {
        let t = String(value == null ? '' : value).trim();
        const low = t.toLowerCase();
        if (low === 'hầm' || low === 'ham' || low === 'hâm') t = '0';
        t = t.replace(/\D/g, '');
        value = (t === '') ? '' : String(parseInt(t, 10));
      }
      matchesData[dateStr][matchIndex][field] = value;
      recalculateAndSyncDailySummaryTransfer(dateStr);
      saveDataToFirestore();
      renderCurrentTab();
    }

    function togglePayment(payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng nhập mật khẩu ở mục 'Mở Admin' hoặc bấm nút 'Đăng Nhập Admin' ở góc trên.");
        return;
      }
      paymentStatus[payKey] = !paymentStatus[payKey];
      const parts = String(payKey || '').split('_');
      const maybeDate = parts.length >= 2 ? parts[parts.length - 2] : '';
      if (maybeDate && dates.includes(maybeDate)) {
        recalculateAndSyncDailySummaryTransfer(maybeDate);
      }
      saveDataToFirestore();
      renderCurrentTab();
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-MATCH-OPS] ▲▲▲ */
/* ▼▼▼ KHỐI [HOME-KEO-HELPERS] · Hàm hỗ trợ: danh sách VĐV màu + giá trị kèo ▼▼▼ BẮT ĐẦU */
    function generateVdvOptionsHtml(selectedValue, filterList = null) {
      const listToRender = filterList || vdvs;
      return listToRender.map((v) => {
        const i = vdvs.indexOf(v);
        const color = i !== -1 ? VDV_COLORS[i % VDV_COLORS.length] : "#1e293b";
        const isSelected = selectedValue === v ? 'selected' : '';
        return renderComponent('home.vdv-option', {
          v,
          isSelected,
          color
        });
      }).join('');
    }

    function getKeoValues(mode, matchObj) {
      let winAmt = 5, loseAmt = -15;
      if (mode === "k25") { winAmt = 0; loseAmt = -25; }
      else if (mode === "no_keo") { winAmt = 0; loseAmt = 0; }
      else if (mode === "free") {
        winAmt = matchObj && matchObj.customWin !== undefined && matchObj.customWin !== "" ? parseInt(matchObj.customWin) : 5;
        loseAmt = matchObj && matchObj.customLose !== undefined && matchObj.customLose !== "" ? parseInt(matchObj.customLose) : -15;
        if (isNaN(winAmt)) winAmt = 5;
        if (isNaN(loseAmt)) loseAmt = -15;
      }
      return { winAmt, loseAmt };
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-KEO-HELPERS] ▲▲▲ */
/* ▼▼▼ KHỐI [HOME-DAYTAB] · Bảng Kèo Truyền Thống + Tổng Hợp Truyền Thống + Kèo Tùy Chọn + Thống Kê Tùy Chọn + Bảng Tổng Hợp Kèo Ngày ▼▼▼ BẮT ĐẦU */
    function colorizeHamText(htmlStr) {
      return String(htmlStr || '').replace(
        /(>[^<]*?)\bHẦM\b([^<]*?<)/gi,
        '$1<span class="cmtd-ham-label" style="color:#dc2626;font-weight:900;">HẦM</span>$2'
      );
    }

    function reorderNormalTableColumnsToSideBySide(htmlStr) {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = htmlStr;

      const tbody = wrapper.querySelector('#normalMatchesTbody');
      if (!tbody) return htmlStr;

      const table = tbody.closest('table');
      if (!table) return htmlStr;

      const rows = Array.from(table.querySelectorAll('tr'));
      rows.forEach(tr => {
        const cells = Array.from(tr.children);
        if (cells.length < 6) return;

        let idxC1 = -1, idxScore = -1, idxC2 = -1, idxCustomKeo = -1, idxKeo = -1, idxDelete = -1;

        cells.forEach((cell, i) => {
          if (i === 0) return;
          const txt = (cell.textContent || '').trim().toLowerCase();
          const hasScoreInput = !!cell.querySelector('input[id*="score"], .cmtd-score-box, .cmtd-score-input');
          const hasC1 = !!cell.querySelector('select[id*="c1_p1"], select[id*="c1_p2"]');
          const hasC2 = !!cell.querySelector('select[id*="c2_p1"], select[id*="c2_p2"]');
          const hasCustomKeo = !!cell.querySelector('input[id*="customWin"], input[id*="customLose"], .cmtd-keo-inline');
          const hasDeleteBtn = !!cell.querySelector('button[onclick*="deleteSpecificMatch"]');

          if (hasC1 || txt.includes('cặp 1')) idxC1 = i;
          else if (hasScoreInput || txt.includes('tỷ số') || txt.includes('ty so')) idxScore = i;
          else if (hasC2 || txt.includes('cặp 2')) idxC2 = i;
          else if (hasCustomKeo || txt.includes('mức kèo') || txt.includes('mệnh giá')) idxCustomKeo = i;
          else if (hasDeleteBtn || txt === 'xóa' || txt === 'xoa') idxDelete = i;
          else if (txt === 'kèo' || txt === 'keo' || cell.querySelector('.cmtd-keo-badge')) idxKeo = i;
        });

        if (idxC1 === -1 && cells.length >= 6) {
          idxC1 = 1;
          idxScore = 2;
          idxC2 = 3;
          if (cells.length === 7) {
            idxCustomKeo = 4;
            idxKeo = 5;
            idxDelete = 6;
          } else {
            idxKeo = 4;
            idxDelete = 5;
          }
        }

        const ordered = [];
        if (cells[0]) ordered.push(cells[0]);
        if (idxC1 > -1 && cells[idxC1]) ordered.push(cells[idxC1]);
        if (idxC2 > -1 && cells[idxC2]) ordered.push(cells[idxC2]);
        if (idxScore > -1 && cells[idxScore]) ordered.push(cells[idxScore]);
        if (idxCustomKeo > -1 && cells[idxCustomKeo]) ordered.push(cells[idxCustomKeo]);
        if (idxKeo > -1 && cells[idxKeo]) ordered.push(cells[idxKeo]);
        if (idxDelete > -1 && cells[idxDelete]) ordered.push(cells[idxDelete]);

        cells.forEach((cell, i) => {
          if (!ordered.includes(cell)) ordered.push(cell);
        });

        tr.innerHTML = '';
        ordered.forEach(c => tr.appendChild(c));
      });

      return wrapper.innerHTML;
    }

    function buildMatchRowHtml(dateStr, m, idx, mode) {
      ensureMatchRowStyles();
      const safeMatch = m || {};
      const val1 = (safeMatch.score1 || "").toString().trim();
      const val2 = (safeMatch.score2 || "").toString().trim();

      const s1 = parseInt(val1);
      const s2 = parseInt(val2);

      let keo1 = 0;
      let keo2 = 0;

      const { winAmt, loseAmt } = getKeoValues(mode, safeMatch);

      if (!isNaN(s1) && !isNaN(s2)) {
        const isHam = (s1 === 0 || s2 === 0);
        const effectiveWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
        const effectiveLose = isHam ? loseAmt * 2 : loseAmt;

        if (s1 > s2) { keo1 = effectiveWin; keo2 = effectiveLose; }
        else if (s2 > s1) { keo1 = effectiveLose; keo2 = effectiveWin; }
      }

      const displayScore1 = (s1 === 0 ? "HẦM" : (isNaN(s1) ? '' : String(s1)));
      const displayScore2 = (s2 === 0 ? "HẦM" : (isNaN(s2) ? '' : String(s2)));

      const score1ColorClass = (s1 === 0)
        ? "cmtd-score-input cmtd-score-c1 cmtd-score-ham score-ham"
        : (!isNaN(s1) ? "cmtd-score-input cmtd-score-c1 cmtd-score-filled" : "cmtd-score-input cmtd-score-c1");

      const score2ColorClass = (s2 === 0)
        ? "cmtd-score-input cmtd-score-c2 cmtd-score-ham score-ham"
        : (!isNaN(s2) ? "cmtd-score-input cmtd-score-c2 cmtd-score-filled" : "cmtd-score-input cmtd-score-c2");

      const rawScore1Html = renderComponent('home.day-tab-input-1', {
        displayScore1, score1ColorClass, dateStr, idx
      });
      const rawScore2Html = renderComponent('home.day-tab-input-2', {
        displayScore2, score2ColorClass, dateStr, idx
      });

      const score1Inner = `<span class="cmtd-score-box">${rawScore1Html}<span class="cmtd-score-sep">:</span>${rawScore2Html}</span>`;
      const score2Inner = '';

      const c1_p1_color = safeMatch.c1_p1 ? VDV_COLORS[vdvs.indexOf(safeMatch.c1_p1) % VDV_COLORS.length] : "#334155";
      const c1_p2_color = safeMatch.c1_p2 ? VDV_COLORS[vdvs.indexOf(safeMatch.c1_p2) % VDV_COLORS.length] : "#334155";
      const c2_p1_color = safeMatch.c2_p1 ? VDV_COLORS[vdvs.indexOf(safeMatch.c2_p1) % VDV_COLORS.length] : "#334155";
      const c2_p2_color = safeMatch.c2_p2 ? VDV_COLORS[vdvs.indexOf(safeMatch.c2_p2) % VDV_COLORS.length] : "#334155";

      let customKeoInputHtml = "";
      if (mode === 'free') {
        customKeoInputHtml = `<span class="cmtd-keo-inline">` + renderComponent('home.day-tab-td-1', {
          m_customWin_or_default: (safeMatch.customWin !== undefined ? safeMatch.customWin : winAmt), dateStr, idx,
          m_customLose_or_default: (safeMatch.customLose !== undefined ? safeMatch.customLose : loseAmt)
        }) + `</span>`;
      }

      const keo1Str = keo1 > 0 ? `+${keo1}` : `${keo1}`;
      const keo2Str = keo2 > 0 ? `+${keo2}` : `${keo2}`;
      const keo1Class = keo1 > 0 ? 'number-pos' : (keo1 < 0 ? 'number-neg' : 'number-zero');
      const keo2Class = keo2 > 0 ? 'number-pos' : (keo2 < 0 ? 'number-neg' : 'number-zero');

      return renderComponent('home.day-tab-tr-1', {
        dateStr, idx, m_id: safeMatch.id || (idx + 1), c1_p1_color,
        generateVdvOptionsHtml_m_c1_p1: (generateVdvOptionsHtml(safeMatch.c1_p1)), c1_p2_color,
        generateVdvOptionsHtml_m_c1_p2: (generateVdvOptionsHtml(safeMatch.c1_p2)), c2_p1_color,
        generateVdvOptionsHtml_m_c2_p1: (generateVdvOptionsHtml(safeMatch.c2_p1)), c2_p2_color,
        generateVdvOptionsHtml_m_c2_p2: (generateVdvOptionsHtml(safeMatch.c2_p2)), score1Inner, score2Inner, customKeoInputHtml,
        winLoseClass_keo1: keo1Class,
        keo1: `<span class="cmtd-keo-badge ${keo1Class}">${keo1Str}</span>`,
        winLoseClass_keo2: keo2Class,
        keo2: `<span class="cmtd-keo-badge ${keo2Class}">${keo2Str}</span>`
      });
    }

    function computeFilteredStats(matchesList, forceMode = null, fallbackMode = "default") {
      const stMap = {};
      vdvs.forEach(v => {
        stMap[v] = { played: 0, wincount: 0, losecount: 0, total: 0 };
      });

      (matchesList || []).forEach(m => {
        if (!m) return;
        const s1 = parseInt(m.score1);
        const s2 = parseInt(m.score2);
        const modeToUse = forceMode || ((m.keoType === "free") ? "free" : fallbackMode);
        const { winAmt, loseAmt } = getKeoValues(modeToUse, m);

        if (!isNaN(s1) && !isNaN(s2)) {
          const pair1 = [m.c1_p1, m.c1_p2].filter(Boolean);
          const pair2 = [m.c2_p1, m.c2_p2].filter(Boolean);
          const isHam = (s1 === 0 || s2 === 0);
          const effectiveWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          const effectiveLose = isHam ? loseAmt * 2 : loseAmt;

          if (s1 > s2) {
            pair1.forEach(v => { if (stMap[v]) { stMap[v].played++; stMap[v].wincount++; stMap[v].total += effectiveWin; } });
            pair2.forEach(v => { if (stMap[v]) { stMap[v].played++; stMap[v].losecount++; stMap[v].total += effectiveLose; } });
          } else if (s2 > s1) {
            pair2.forEach(v => { if (stMap[v]) { stMap[v].played++; stMap[v].wincount++; stMap[v].total += effectiveWin; } });
            pair1.forEach(v => { if (stMap[v]) { stMap[v].played++; stMap[v].losecount++; stMap[v].total += effectiveLose; } });
          }
        }
      });

      return stMap;
    }

    function mergeCombinedDayStats(normalStMap, freeStMap) {
      const merged = {};
      Array.from(new Set(vdvs)).forEach(v => {
        const n = normalStMap[v] || { played: 0, wincount: 0, losecount: 0, total: 0 };
        const f = freeStMap[v] || { played: 0, wincount: 0, losecount: 0, total: 0 };
        merged[v] = {
          played: n.played + f.played,
          wincount: n.wincount + f.wincount,
          losecount: n.losecount + f.losecount,
          total: n.total + f.total
        };
      });
      return merged;
    }

    function getTableYesNoKey(dateStr, tableKey) {
      return `btc_yesno_${dateStr}_${tableKey || "default"}`;
    }

    function getTableYesNoOption(dateStr, tableKey) {
      const key = getTableYesNoKey(dateStr, tableKey);
      if (paymentStatus && Object.prototype.hasOwnProperty.call(paymentStatus, key)) {
        return paymentStatus[key] === "YES" ? "YES" : "NO";
      }
      const o = paymentStatus && paymentStatus[dateStr];
      if (o && typeof o === 'object' && o.btcYesNoByTable && typeof o.btcYesNoByTable[tableKey] === 'string') {
        return o.btcYesNoByTable[tableKey] === "YES" ? "YES" : "NO";
      }
      if (tableKey === "day_main" && o && typeof o === 'object' && typeof o.btcNoteAdminOption === 'string') {
        return o.btcNoteAdminOption === "YES" ? "YES" : "NO";
      }
      return "NO";
    }

    function setTableYesNoOption(dateStr, tableKey, val) {
      const normalized = val === "YES" ? "YES" : "NO";
      const o = getDayStatusObj(dateStr, true);
      if (!o.btcYesNoByTable || typeof o.btcYesNoByTable !== 'object') {
        o.btcYesNoByTable = {};
      }
      o.btcYesNoByTable[tableKey] = normalized;
      paymentStatus[getTableYesNoKey(dateStr, tableKey)] = normalized;
      if (tableKey === "day_main") {
        o.btcNoteAdminOption = normalized;
      }
    }

    function computeStatsSummaryCalc(dateStr, stMap, includeAbsent = true, payPrefix = "") {
      const uniqueVdvs = Array.from(new Set(vdvs));
      const fineMap = includeAbsent ? getAbsentFineMap(dateStr) : {};

      let sumBringBack = 0;
      let sumThucThu = 0;
      let sumFine = 0;
      let quyDuChuaDuTieuChi = 0;
      let negAfterBringBackSum = 0;

      uniqueVdvs.forEach((v) => {
        const st = stMap[v] || { played: 0, wincount: 0, losecount: 0, total: 0 };
        const isAbsent = includeAbsent && Object.prototype.hasOwnProperty.call(fineMap, v);

        if (st.played > 0 || isAbsent) {
          const payKey = payPrefix ? `${payPrefix}_${dateStr}_${v}` : `${dateStr}_${v}`;
          const isPaid = !!(paymentStatus && paymentStatus[payKey]);

          const fine = isAbsent ? fineMap[v] : 0;
          const netTotal = st.total + fine;
          sumFine += fine;

          let bringBack = 0;
          if (st.played >= 4 && netTotal > 0) {
            bringBack = netTotal;
            sumBringBack += bringBack;
          } else if (st.played < 4 && netTotal > 0) {
            quyDuChuaDuTieuChi += netTotal;
          }

          const adjustedNegTotal = netTotal < 0 ? Math.min(0, netTotal + bringBack) : 0;
          negAfterBringBackSum += Math.abs(adjustedNegTotal);

          if (isPaid) {
            if (netTotal < 0) {
              sumThucThu += Math.abs(adjustedNegTotal);
            } else if (netTotal > 0) {
              sumThucThu -= netTotal;
            }
          }
        }
      });

      const btcThuVeValue = -negAfterBringBackSum;
      return {
        btcThuVeValue,
        btcThuVeText: `${btcThuVeValue}`,
        sumBringBack,
        sumThucThu,
        sumFine,
        quyDuChuaDuTieuChi
      };
    }

    function recalculateAndSyncDailySummaryTransfer(dateStr) {
      if (!dateStr) return 0;
      const o = getDayStatusObj(dateStr, true);
      const matches = Array.isArray(matchesData[dateStr]) ? matchesData[dateStr] : [];
      const normalMode = dateKeoMode[dateStr] || "default";

      let normalMatchesOnly = [];
      let freeMatchesOnly = [];
      matches.forEach(m => {
        if (m && m.keoType === "free") freeMatchesOnly.push(m);
        else normalMatchesOnly.push(m);
      });

      const normalStMap = computeFilteredStats(normalMatchesOnly, null, normalMode);
      const freeStMap = computeFilteredStats(freeMatchesOnly, "free", "free");
      const combinedStMap = mergeCombinedDayStats(normalStMap, freeStMap);

      const normalCalc = computeStatsSummaryCalc(dateStr, normalStMap, true, "normal_stat");
      const freeCalc = computeStatsSummaryCalc(dateStr, freeStMap, false, "free_stat");
      const dayMainCalc = computeStatsSummaryCalc(dateStr, combinedStMap, true, "day_main");

      const isNormalYes = getTableYesNoOption(dateStr, "normal_stat") === "YES";
      const isFreeYes = getTableYesNoOption(dateStr, "free_stat") === "YES";
      const isDayMainYes = getTableYesNoOption(dateStr, "day_main") === "YES";

      o.btcThuVeBreakdown = {
        normal_stat: normalCalc.btcThuVeValue,
        free_stat: freeCalc.btcThuVeValue,
        day_main: dayMainCalc.btcThuVeValue
      };

      const activeTransferred =
        (isNormalYes ? normalCalc.btcThuVeValue : 0) +
        (isFreeYes ? freeCalc.btcThuVeValue : 0) +
        (isDayMainYes ? dayMainCalc.btcThuVeValue : 0);

      o.btcThuVeTong = activeTransferred;
      o.btcNoteAdminOption = isDayMainYes ? "YES" : "NO";
      paymentStatus[`btc_tonghop_${dateStr}`] = activeTransferred;

      return activeTransferred;
    }

    function handleTableBtcYesNoChange(dateStr, tableKey, selectEl) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng nhập mật khẩu ở mục 'Mở Admin' hoặc bấm nút 'Đăng Nhập Admin' ở góc trên.");
        renderCurrentTab();
        return;
      }
      const val = selectEl && selectEl.value === "YES" ? "YES" : "NO";
      setTableYesNoOption(dateStr, tableKey, val);
      recalculateAndSyncDailySummaryTransfer(dateStr);
      saveDataToFirestore();
      renderCurrentTab();
    }

    function handleBtcNoteAdminChange(dateStr, selectEl) {
      handleTableBtcYesNoChange(dateStr, "day_main", selectEl);
    }

    function buildBalancedBtcThuVeRowHtml(options) {
      const {
        dateStr,
        tableKey,
        sumBringBack,
        sumFine,
        btcThuVeValue,
        isYes
      } = options;

      const dJs = escAbsentJs(dateStr);
      const tKeyJs = escAbsentJs(tableKey);
      const bringBackText = sumBringBack > 0 ? `+${sumBringBack}` : '-';
      const bringBackColor = sumBringBack > 0 ? '#059669' : '#94a3b8';
      const fineText = sumFine !== 0 ? `${sumFine}k` : '0k';
      const fineColor = sumFine < 0 ? '#dc2626' : '#64748b';
      const btcThuVeColor = btcThuVeValue < 0 ? '#dc2626' : '#0f172a';
      const isYesColor = isYes ? '#16a34a' : '#dc2626';

      return `
        <div class="bg-slate-50 border-t border-slate-200 overflow-x-auto">
          <table class="cmtd-btc-foot-table min-w-[540px]">
            <colgroup>
              <col style="width:17%;" />
              <col style="width:7.5%;" />
              <col style="width:7.5%;" />
              <col style="width:8.5%;" />
              <col style="width:10%;" />
              <col style="width:10.5%;" />
              <col style="width:9.5%;" />
              <col style="width:8.5%;" />
              <col style="width:21%;" />
            </colgroup>
            <tbody>
              <tr>
                <td class="text-left text-slate-900 uppercase">TỔNG BTC THU VỀ</td>
                <td class="text-center text-slate-400">-</td>
                <td class="text-center text-slate-400">-</td>
                <td class="text-center text-slate-400">-</td>
                <td class="text-center" style="color:${bringBackColor};">${bringBackText}</td>
                <td class="text-center" style="color:${btcThuVeColor};">${btcThuVeValue}</td>
                <td class="text-center" style="color:${fineColor};">${fineText}</td>
                <td class="text-center text-slate-400">-</td>
                <td class="text-center">
                  <div class="inline-flex items-center justify-center gap-1">
                    <span class="inline-block w-3 h-3 rounded-full shrink-0" style="background:${isYesColor};"></span>
                    <select onchange="handleTableBtcYesNoChange('${dJs}', '${tKeyJs}', this)" style="color:${isYesColor};" class="text-[10px] sm:text-[11px] font-extrabold bg-white border border-slate-300 rounded px-1.5 py-0.5 cursor-pointer">
                      <option value="YES" ${isYes ? 'selected' : ''}>CÓ</option>
                      <option value="NO" ${!isYes ? 'selected' : ''}>KHÔNG</option>
                    </select>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }

    function buildSummaryRowsFromStMap(dateStr, stMap, includeAbsent, payPrefix) {
      const uniqueVdvs = Array.from(new Set(vdvs));
      const fineMap = includeAbsent ? getAbsentFineMap(dateStr) : {};
      const infoAbsent = includeAbsent ? getAbsentInfo(dateStr) : { count: 0, players: [], status: {} };
      const dJs = escAbsentJs(dateStr);
      let summaryRowsHtml = "";

      uniqueVdvs.forEach((v) => {
        const st = stMap[v] || { played: 0, wincount: 0, losecount: 0, total: 0 };
        const isAbsent = includeAbsent && Object.prototype.hasOwnProperty.call(fineMap, v);

        if (st.played > 0 || isAbsent) {
          const payKey = payPrefix ? `${payPrefix}_${dateStr}_${v}` : `${dateStr}_${v}`;
          const isPaid = !!(paymentStatus && paymentStatus[payKey]);
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : "#1e293b";

          const fine = isAbsent ? fineMap[v] : 0;
          const netTotal = st.total + fine;

          let bringBack = 0;
          if (st.played >= 4 && netTotal > 0) {
            bringBack = netTotal;
          }

          let noteText = "";
          let noteStyle = "";
          let noteClass = "";

          if (isAbsent && st.played === 0) {
            if (fine < 0) {
              noteText = isPaid ? "Đã nộp phạt" : "Chưa nộp";
              noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#dc2626; font-weight:700;";
            } else {
              noteText = "Nghỉ 0k";
              noteStyle = "color:#64748b; font-weight:600;";
            }
          } else if (netTotal < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
            noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#dc2626; font-weight:700;";
          } else if (netTotal > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận";
            noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#0284c7; font-weight:700;";
          } else {
            noteText = "-";
            noteStyle = "color:#94a3b8;";
          }

          let xinNghiCell = "-";
          if (isAbsent) {
            const slotIdx = infoAbsent.players.indexOf(v);
            const isUnexcused = (infoAbsent.status[v] !== 'excused');
            xinNghiCell = `
              <select onchange="setAbsentStatus('${dJs}', ${slotIdx}, this.value)" class="text-[9.5px] font-extrabold rounded border border-slate-300 px-0.5 py-0.5 bg-white text-center w-full" style="color: ${isUnexcused ? '#dc2626' : '#16a34a'};">
                <option value="unexcused" ${isUnexcused ? 'selected' : ''}>-30k</option>
                <option value="excused" ${!isUnexcused ? 'selected' : ''}>0k</option>
              </select>
            `;
          }

          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";

          summaryRowsHtml += renderComponent('home.summary-tr-1', {
            vColor, v,
            st_played: st.played > 0 ? st.played : (isAbsent ? 0 : '-'),
            st_wincount: st.wincount > 0 ? st.wincount : '',
            st_losecount: st.losecount > 0 ? st.losecount : '',
            if_bringBack_0: (bringBack > 0 ? `${bringBack}` : ''),
            if_st_total_0_class: (netTotal < 0 ? 'number-neg' : (netTotal > 0 ? 'number-pos' : 'number-zero')),
            st_total: `${netTotal}`,
            xinNghiCell,
            checkboxClass, if_isPaid: (isPaid ? 'checked' : ''), payKey,
            if_isAdminVerified: (isAdminVerified ? '' : 'Cần đăng nhập Admin'), noteText, noteStyle, noteClass
          });
        }
      });

      if (!summaryRowsHtml) {
        summaryRowsHtml = `<tr><td colspan="9" class="py-2.5 px-2 text-center text-slate-400 italic text-[11px]">Chưa có dữ liệu thống kê.</td></tr>`;
      }

      return summaryRowsHtml;
    }

    function buildAbsentControlsHtml(dateStr) {
      const infoAbsent = getAbsentInfo(dateStr);
      const dJs = escAbsentJs(dateStr);
      const names = Array.from(new Set(vdvs));
      return `
        <div class="px-2.5 sm:px-3 py-2 bg-white border-t border-slate-200 flex flex-wrap items-center gap-2 text-[10.5px] sm:text-xs">
          <span class="font-black text-rose-600 uppercase tracking-tight flex items-center gap-1 whitespace-nowrap">
            <i class="fa-solid fa-user-slash text-xs"></i>PICK THỦ NGHỈ:
          </span>
          <div class="flex flex-wrap items-center gap-1.5">
            <select onchange="setAbsentCount('${dJs}', this.value)" class="text-[10px] font-bold text-slate-800 bg-white border border-slate-300 rounded px-1.5 py-0.5">
              ${ABSENT_COUNT_OPTIONS.map(n => `<option value="${n}" ${infoAbsent.count === n ? 'selected' : ''}>${n === 0 ? 'Không' : n + ' VĐV'}</option>`).join('')}
            </select>
            ${infoAbsent.players.map((cur, i) => {
              const optHtml = names.map(nm => `<option value="${escAbsentAttr(nm)}" ${cur === nm ? 'selected' : ''}>${nm}</option>`).join('');
              return `
                <select onchange="setAbsentPlayerSlot('${dJs}', ${i}, this.value)" class="text-[10px] font-bold border border-slate-300 rounded px-1 py-0.5 bg-white max-w-[82px] truncate">
                  <option value="">-- Chọn --</option>
                  ${optHtml}
                </select>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    function buildAbsentFooterHtml(dateStr) {
      return buildAbsentControlsHtml(dateStr);
    }

    function buildDailyStyleSummaryBlockHtml(options) {
      const {
        dateStr,
        matchesList,
        forceMode = null,
        fallbackMode = "default",
        includeAbsent = false,
        payPrefix = "day_normal",
        titleText = "TỔNG HỢP KÈO TRUYỀN THỐNG",
        iconClass = "fa-square-poll-vertical text-slate-700",
        headerBgClass = "bg-slate-100/90 text-slate-800 border-slate-200",
        badgeTextClass = "text-slate-500",
        wrapperBorderClass = "border-slate-200 bg-slate-50/60"
      } = options;

      const stMap = computeFilteredStats(matchesList, forceMode, fallbackMode);
      const calc = computeStatsSummaryCalc(dateStr, stMap, includeAbsent, payPrefix);
      const { sumBringBack, sumThucThu, sumFine, btcThuVeValue } = calc;
      const summaryRowsHtml = buildSummaryRowsFromStMap(dateStr, stMap, includeAbsent, payPrefix);
      const isYes = getTableYesNoOption(dateStr, payPrefix) === "YES";
      const absentFooterHtml = includeAbsent ? buildAbsentFooterHtml(dateStr) : '';
      const btcThuVeRowHtml = buildBalancedBtcThuVeRowHtml({
        dateStr,
        tableKey: payPrefix,
        sumBringBack,
        sumFine,
        btcThuVeValue,
        isYes
      });

      return `
        <div class="border-t ${wrapperBorderClass} sum-table-container">
          <div class="px-3 py-1.5 ${headerBgClass} border-b flex items-center justify-between">
            <span class="text-[11px] font-black uppercase tracking-wide">
              <i class="fa-solid ${iconClass} mr-1"></i>${titleText}
            </span>
            <span class="text-[10px] font-bold ${badgeTextClass}">${dateStr}</span>
          </div>

          <div class="w-full sum-table-container">
            <table class="day-summary-table sum-table-responsive">
              <colgroup>
                <col style="width:17%;" />
                <col style="width:7.5%;" />
                <col style="width:7.5%;" />
                <col style="width:8.5%;" />
                <col style="width:10%;" />
                <col style="width:10.5%;" />
                <col style="width:9.5%;" />
                <col style="width:8.5%;" />
                <col style="width:21%;" />
              </colgroup>
              <thead>
                <tr>
                  <th class="text-left">PICK THỦ</th>
                  <th class="text-center">TRẬN</th>
                  <th class="text-center">WIN</th>
                  <th class="text-center">LOSE</th>
                  <th class="text-center">BỎ TÚI</th>
                  <th class="text-center">TỔNG</th>
                  <th class="text-center">NGHỈ</th>
                  <th class="text-center">THỰC</th>
                  <th class="text-center">NOTE</th>
                </tr>
              </thead>
              <tbody>
                ${summaryRowsHtml}
              </tbody>
            </table>
          </div>

          ${absentFooterHtml}

          ${btcThuVeRowHtml}

          <div class="px-2.5 sm:px-3 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm font-black">
            <span class="text-slate-900 uppercase tracking-tight">TỔNG BTC THỰC THU:</span>
            <span class="text-slate-900">${sumThucThu}</span>
          </div>
        </div>
      `;
    }

    function buildNormalSummaryTableHtml(dateStr, normalMatches, normalMode) {
      return buildDailyStyleSummaryBlockHtml({
        dateStr,
        matchesList: normalMatches,
        forceMode: null,
        fallbackMode: normalMode,
        includeAbsent: true,
        payPrefix: "normal_stat",
        titleText: "TỔNG HỢP KÈO TRUYỀN THỐNG",
        iconClass: "fa-square-poll-vertical text-slate-700",
        headerBgClass: "bg-slate-100/90 text-slate-800 border-slate-200",
        badgeTextClass: "text-slate-500",
        wrapperBorderClass: "border-slate-200 bg-slate-50/60"
      });
    }

    function buildFreeMatchTableHtml(dateStr, freeRowsWithIdx) {
      const hasFree = freeRowsWithIdx.length > 0;
      const freeMatchesOnly = freeRowsWithIdx.map(item => item.m);

      const bodyHtml = hasFree
        ? freeRowsWithIdx.map(({ m, idx }) => buildMatchRowHtml(dateStr, m, idx, "free")).join('')
        : `<tr><td colspan="7" class="py-3 px-2 text-center text-slate-400 italic text-[11px]">Chưa có trận kèo tùy chọn nào. Bấm "+ Thêm Trận" để tạo.</td></tr>`;

      const statsBlockHtml = buildDailyStyleSummaryBlockHtml({
        dateStr,
        matchesList: freeMatchesOnly,
        forceMode: "free",
        fallbackMode: "free",
        includeAbsent: false,
        payPrefix: "free_stat",
        titleText: "THỐNG KÊ KÈO TÙY CHỌN",
        iconClass: "fa-chart-simple text-indigo-700",
        headerBgClass: "bg-indigo-100/80 text-indigo-950 border-indigo-200",
        badgeTextClass: "text-indigo-700",
        wrapperBorderClass: "border-indigo-200 bg-indigo-50/40"
      });

      return `
        <div class="bg-white rounded-xl shadow-sm border border-indigo-200 overflow-hidden mt-3">
          <div class="px-3 py-2 bg-gradient-to-r from-indigo-900 to-blue-800 text-white flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              <i class="fa-solid fa-sliders text-amber-300 text-xs"></i>
              <span class="font-extrabold text-xs sm:text-sm tracking-tight">KÈO TÙY CHỌN · ${dateStr}</span>
            </div>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="addFreeMatch('${escAbsentJs(dateStr)}')" class="bg-amber-400 hover:bg-amber-500 text-slate-900 text-[11px] font-extrabold px-2.5 py-1 rounded-md flex items-center gap-1">
                <i class="fa-solid fa-plus text-[10px]"></i>
                <span>Thêm Trận</span>
              </button>
              <button type="button" onclick="setDayFreeKeoEnabled('${escAbsentJs(dateStr)}', false)" title="Ẩn bảng kèo tùy chọn ngày này" class="bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold px-2 py-1 rounded-md">
                Ẩn
              </button>
            </div>
          </div>
          <div class="w-full overflow-x-auto">
            <table class="min-w-[780px] w-full border-collapse text-[11px]">
              <thead>
                <tr class="bg-indigo-50 text-indigo-950 border-b border-indigo-200 font-extrabold text-[10px] uppercase whitespace-nowrap">
                  <th class="w-10 py-2 px-1.5 text-center">#</th>
                  <th class="min-w-[204px] py-2 px-2 text-left">Cặp 1 (VĐV 1 - VĐV 2)</th>
                  <th class="w-32 py-2 px-1.5 text-center">Tỷ số</th>
                  <th class="min-w-[204px] py-2 px-2 text-left">Cặp 2 (VĐV 1 - VĐV 2)</th>
                  <th class="w-36 py-2 px-1.5 text-center">Mức Kèo (+ / -)</th>
                  <th class="w-24 py-2 px-1.5 text-center">Kèo</th>
                  <th class="w-11 py-2 px-1 text-center">Xóa</th>
                </tr>
              </thead>
              <tbody id="freeMatchesTbody">
                ${bodyHtml}
              </tbody>
            </table>
          </div>

          ${statsBlockHtml}
        </div>
      `;
    }

    function renderSingleDayTab(container, dateStr) {
      ensureMatchRowStyles();
      updateFreeKeoHeaderButton(dateStr);
      recalculateAndSyncDailySummaryTransfer(dateStr);

      const matches = Array.isArray(matchesData[dateStr]) ? matchesData[dateStr] : [];
      const normalMode = dateKeoMode[dateStr] || "default";
      const showFreeForThisDay = isDayFreeKeoEnabled(dateStr);

      let normalRows = "";
      let normalMatchesOnly = [];
      let freeRowsWithIdx = [];

      matches.forEach((m, idx) => {
        if (m && m.keoType === "free") {
          freeRowsWithIdx.push({ m, idx });
        } else {
          normalRows += buildMatchRowHtml(dateStr, m, idx, normalMode);
          normalMatchesOnly.push(m);
        }
      });

      const normalCustomKeoHeaderHtml = normalMode === 'free'
        ? '<th class="w-36 py-2 px-1.5 text-center">Mức Kèo (+ / -)</th>'
        : '';

      let html = buildDayQuickActionsBarHtml(dateStr);

      html += renderComponent('home.day-tab', {
        dateStr,
        normalCustomKeoHeader: normalCustomKeoHeaderHtml,
        selected_currentMode_default: (normalMode === 'default' ? 'selected' : ''),
        selected_currentMode_k25: (normalMode === 'k25' ? 'selected' : ''),
        selected_currentMode_no_keo: (normalMode === 'no_keo' ? 'selected' : ''),
        selected_currentMode_free: (normalMode === 'free' ? 'selected' : '')
      });

      html = html
        .replace(/\{\{\{normalCustomKeoHeader\}\}\}/g, normalCustomKeoHeaderHtml)
        .replace(/\{\{normalCustomKeoHeader\}\}/g, normalCustomKeoHeaderHtml);

      if (html.indexOf('value="free"') === -1) {
        const freeOptHtml = `<option value="free" ${normalMode === 'free' ? 'selected' : ''}>Kèo tùy chọn</option>`;
        if (html.indexOf('</select>') !== -1) {
          html = html.replace(/<\/select>/, freeOptHtml + '</select>');
        }
      }

      html += normalRows;
      html += renderComponent('home.day-tab-end-tbody-1');
      html += buildAbsentSelectorRow(dateStr, 0);
      html += `</div>`;
      html += buildNormalSummaryTableHtml(dateStr, normalMatchesOnly, normalMode);
      html += `</div>`;
      html = reorderNormalTableColumnsToSideBySide(html);

      if (showFreeForThisDay) {
        html += buildFreeMatchTableHtml(dateStr, freeRowsWithIdx);
      }

      html = colorizeHamText(html);

      renderSingleDaySummaryTable(dateStr, html, container, showFreeForThisDay);
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-DAYTAB] ▲▲▲ */
/* ▼▼▼ KHỐI [HOME-ABSENT] · VĐV XIN NGHỈ ▼▼▼ BẮT ĐẦU */
    const ABSENT_COUNT_OPTIONS = [0, 1, 2, 3, 4, 5];

    function escAbsentAttr(str) {
      return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function escAbsentJs(str) {
      return String(str == null ? '' : str).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    }

    function getDayStatusObj(dateStr, create) {
      let o = paymentStatus[dateStr];
      if (!o || typeof o !== 'object') {
        if (!create) return null;
        o = (o === undefined || o === null || o === false) ? {} : { paid: o };
        paymentStatus[dateStr] = o;
      }
      return o;
    }

    function getAbsentInfo(dateStr) {
      const o = getDayStatusObj(dateStr, false) || {};
      let playersList = Array.isArray(o.absentPlayers) ? o.absentPlayers.map(x => x || '') : [];
      let count = parseInt(o.absentCount);
      if (isNaN(count)) count = playersList.filter(Boolean).length;
      while (playersList.length < count) playersList.push('');
      if (playersList.length > count) playersList = playersList.slice(0, count);
      return { count: count, players: playersList, status: o.absentStatusMap || {} };
    }

    function getAbsentFineMap(dateStr) {
      const info = getAbsentInfo(dateStr);
      const valid = new Set(vdvs);
      const map = {};
      info.players.forEach(name => {
        if (!name || !valid.has(name)) return;
        map[name] = (info.status[name] === 'excused') ? 0 : -ABSENT_FINE_K;
      });
      return map;
    }

    function persistAbsentChange(dateStr = null) {
      if (dateStr) recalculateAndSyncDailySummaryTransfer(dateStr);
      saveDataToFirestore();
      renderCurrentTab();
    }

    function setAbsentCount(dateStr, val) {
      const n = Math.max(0, parseInt(val) || 0);
      const o = getDayStatusObj(dateStr, true);
      const info = getAbsentInfo(dateStr);
      let playersList = info.players.slice(0, n);
      while (playersList.length < n) playersList.push('');
      o.absentCount = n;
      o.absentPlayers = playersList;
      const status = o.absentStatusMap || {};
      Object.keys(status).forEach(k => { if (!playersList.includes(k)) delete status[k]; });
      o.absentStatusMap = status;
      persistAbsentChange(dateStr);
    }

    function setAbsentPlayerSlot(dateStr, slotIdx, name) {
      const o = getDayStatusObj(dateStr, true);
      const info = getAbsentInfo(dateStr);
      const playersList = info.players.slice();
      if (slotIdx < 0 || slotIdx >= playersList.length) return;
      if (name && playersList.some((p, i) => i !== slotIdx && p === name)) {
        alert("VĐV này đã được chọn nghỉ ở ô khác!");
        renderCurrentTab();
        return;
      }
      const oldName = playersList[slotIdx];
      playersList[slotIdx] = name || '';
      o.absentCount = info.count;
      o.absentPlayers = playersList;
      const status = o.absentStatusMap || {};
      if (oldName && oldName !== name && !playersList.includes(oldName)) delete status[oldName];
      if (name && !status[name]) status[name] = 'unexcused';
      o.absentStatusMap = status;
      persistAbsentChange(dateStr);
    }

    function setAbsentStatus(dateStr, slotIdx, statusValue) {
      const o = getDayStatusObj(dateStr, true);
      const info = getAbsentInfo(dateStr);
      const playerName = info.players[slotIdx];
      if (!o.absentStatusMap) o.absentStatusMap = {};
      if (playerName) {
        o.absentStatusMap[playerName] = (statusValue === 'excused') ? 'excused' : 'unexcused';
      }
      persistAbsentChange(dateStr);
    }

    function buildAbsentSelectorRow(dateStr, colspan) {
      const info = getAbsentInfo(dateStr);
      const d = escAbsentJs(dateStr);
      const names = Array.from(new Set(vdvs));

      const countOpts = ABSENT_COUNT_OPTIONS.slice();
      if (!countOpts.includes(info.count)) { countOpts.push(info.count); countOpts.sort((a, b) => a - b); }
      const countSelect = renderComponent('home.absent-select-row-select-1', {
        d,
        countOpts_rows: (countOpts.map(n => renderComponent('home.absent-select-row-option-1', {
          n, selected_info_count_n: (info.count === n ? 'selected' : ''), if_n_0: (n === 0 ? 'Không' : n + ' VĐV')
        })).join(''))
      });

      const slots = info.players.map((cur, i) => {
        const opts = names.map(nm => {
          const idx = vdvs.indexOf(nm);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : "#1e293b";
          const taken = info.players.some((p, j) => j !== i && p === nm);
          return renderComponent('home.absent-select-row-option-3', {
            escAbsentAttr_nm: (escAbsentAttr(nm)), selected_cur_nm: (cur === nm ? 'selected' : ''), if_taken: (taken ? 'disabled' : ''), color, nm
          });
        }).join('');

        const isUnexcused = (info.status[cur] !== 'excused');
        const fineColor = isUnexcused ? '#dc2626' : '#16a34a';

        return renderComponent('home.absent-select-row-option-2', {
          d, i, i_plus1: (i + 1), opts, color: cur ? VDV_COLORS[vdvs.indexOf(cur) % VDV_COLORS.length] : '#334155', fine_color: fineColor,
          selected_unexcused: (isUnexcused ? 'selected' : ''), selected_excused: (!isUnexcused ? 'selected' : '')
        });
      }).join('');

      return renderComponent('home.absent-select-row', { colspan, countSelect, slots });
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-ABSENT] ▲▲▲ */

/* ▼▼▼ KHỐI [HOME-SUMMARY] · Bảng Tổng Hợp Kèo Ngày (Chỉ hiển thị khi Kèo Tùy Chọn BẬT) ▼▼▼ BẮT ĐẦU */
    function renderSingleDaySummaryTable(dateStr, matchesHtml, container, showCombinedSummary = null) {
      const targetContainer = container || document.getElementById("tabContent");
      if (!targetContainer) return;

      const isCombinedEnabled = (showCombinedSummary !== null)
        ? !!showCombinedSummary
        : isDayFreeKeoEnabled(dateStr);

      if (!isCombinedEnabled) {
        targetContainer.innerHTML = colorizeHamText(matchesHtml || "");
        return;
      }

      const matches = Array.isArray(matchesData[dateStr]) ? matchesData[dateStr] : [];
      const currentMode = dateKeoMode[dateStr] || "default";

      let normalMatchesOnly = [];
      let freeMatchesOnly = [];
      matches.forEach(m => {
        if (m && m.keoType === "free") freeMatchesOnly.push(m);
        else normalMatchesOnly.push(m);
      });

      const normalStMap = computeFilteredStats(normalMatchesOnly, null, currentMode);
      const freeStMap = computeFilteredStats(freeMatchesOnly, "free", "free");
      const combinedStMap = mergeCombinedDayStats(normalStMap, freeStMap);

      const calc = computeStatsSummaryCalc(dateStr, combinedStMap, true, "day_main");
      const { sumBringBack, sumThucThu, sumFine, btcThuVeValue } = calc;

      const isYes = getTableYesNoOption(dateStr, "day_main") === "YES";
      const totalTransferredToDaily = recalculateAndSyncDailySummaryTransfer(dateStr);

      const summaryRowsHtml = buildSummaryRowsFromStMap(dateStr, combinedStMap, true, "day_main");
      const absentControlsHtml = buildAbsentControlsHtml(dateStr);

      const btcThuVeRowHtml = buildBalancedBtcThuVeRowHtml({
        dateStr,
        tableKey: "day_main",
        sumBringBack,
        sumFine,
        btcThuVeValue,
        isYes
      });

      const combinedDaySummaryHtml = `
        <div class="bg-white rounded-xl shadow-sm border border-slate-300 overflow-hidden mt-3 sum-table-container">
          <div class="px-3 py-2 bg-slate-900 text-white flex items-center justify-between">
            <span class="font-extrabold text-xs sm:text-sm tracking-tight">
              <i class="fa-solid fa-table-list text-amber-300 mr-1.5"></i>TỔNG HỢP KÈO NGÀY (TRUYỀN THỐNG + TÙY CHỌN) · ${dateStr}
            </span>
            <span class="text-[10px] font-bold text-slate-300">Chuyển tổng hợp: ${totalTransferredToDaily}</span>
          </div>

          <div class="w-full sum-table-container">
            <table class="day-summary-table sum-table-responsive">
              <colgroup>
                <col style="width:17%;" />
                <col style="width:7.5%;" />
                <col style="width:7.5%;" />
                <col style="width:8.5%;" />
                <col style="width:10%;" />
                <col style="width:10.5%;" />
                <col style="width:9.5%;" />
                <col style="width:8.5%;" />
                <col style="width:21%;" />
              </colgroup>
              <thead>
                <tr>
                  <th class="text-left">PICK THỦ</th>
                  <th class="text-center">TRẬN</th>
                  <th class="text-center">WIN</th>
                  <th class="text-center">LOSE</th>
                  <th class="text-center">BỎ TÚI</th>
                  <th class="text-center">TỔNG</th>
                  <th class="text-center">NGHỈ</th>
                  <th class="text-center">THỰC</th>
                  <th class="text-center">NOTE</th>
                </tr>
              </thead>
              <tbody>
                ${summaryRowsHtml}
              </tbody>
            </table>
          </div>

          ${absentControlsHtml}

          ${btcThuVeRowHtml}

          <div class="px-2.5 sm:px-3 py-2 bg-slate-50/80 border-t border-slate-200 flex items-center justify-between text-[11px] sm:text-xs font-bold">
            <span class="text-slate-700">CHUYỂN VỀ BẢNG TỔNG HỢP CÁC NGÀY:</span>
            <span class="font-black text-slate-900">${totalTransferredToDaily}</span>
          </div>

          <div class="px-2.5 sm:px-3 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm font-black">
            <span class="text-slate-900 uppercase tracking-tight">TỔNG BTC THỰC THU:</span>
            <span class="text-slate-900">${sumThucThu}</span>
          </div>
        </div>
      `;

      targetContainer.innerHTML = colorizeHamText((matchesHtml || "") + combinedDaySummaryHtml);
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-SUMMARY] ▲▲▲ */
