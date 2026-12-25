// ==========================================================================
// MINIGAME 1D: OPEN 1 (MINIGAME TẤT NIÊN 2026)
// ==========================================================================
    const DEFAULT_OPEN1_TEAM_A = ["Tiến Thọ", "Thanh Đàm", "Giang Tống", "Long Diễn", "Lợi Trì", "Hà Giấy", "Châu Sĩ", "Vân Đình", "Gà Tre"];
    const DEFAULT_OPEN1_TEAM_B = ["Trí Đỏ", "Thành Ong", "Phú Mỗ", "Khoa Đăng", "Duy Phú", "Điền Chèm", "Tuấn La", "Quỳnh Cool", "Cẩm Ly"];

    const DEFAULT_OPEN1_MATCHES = [
      { id: 1, code: "M01", category: "Nam - Nữ", a1: "Giang Tống", a2: "Vân Đình", scoreA: "", scoreB: "", b1: "Phú Mỗ", b2: "Quỳnh Cool", customWin: 5, customLose: -15 },
      { id: 2, code: "M02", category: "Nam - Nam", a1: "Tiến Thọ", a2: "Thanh Đàm", scoreA: "", scoreB: "", b1: "Trí Đỏ", b2: "Thành Ong", customWin: 5, customLose: -15 },
      { id: 3, code: "M03", category: "Nam - Nam", a1: "Long Diễn", a2: "Châu Sĩ", scoreA: "", scoreB: "", b1: "Khoa Đăng", b2: "Tuấn La", customWin: 5, customLose: -15 },
      { id: 4, code: "M04", category: "Nam - Nam", a1: "Lợi Trì", a2: "Hà Giấy", scoreA: "", scoreB: "", b1: "Duy Phú", b2: "Điền Chèm", customWin: 5, customLose: -15 },
      { id: 5, code: "M05", category: "Nam - Nam", a1: "Thanh Đàm", a2: "Giang Tống", scoreA: "", scoreB: "", b1: "Thành Ong", b2: "Phú Mỗ", customWin: 5, customLose: -15 },
      { id: 6, code: "M06", category: "Nam - Nữ", a1: "Long Diễn", a2: "Vân Đình", scoreA: "", scoreB: "", b1: "Khoa Đăng", b2: "Quỳnh Cool", customWin: 5, customLose: -15 },
      { id: 7, code: "M07", category: "Nam - Nữ", a1: "Giang Tống", a2: "Gà Tre", scoreA: "", scoreB: "", b1: "Phú Mỗ", b2: "Cẩm Ly", customWin: 5, customLose: -15 },
      { id: 8, code: "M08", category: "Nam - Nam", a1: "Tiến Thọ", a2: "Lợi Trì", scoreA: "", scoreB: "", b1: "Trí Đỏ", b2: "Duy Phú", customWin: 5, customLose: -15 },
      { id: 9, code: "M09", category: "Nam - Nam", a1: "Long Diễn", a2: "Hà Giấy", scoreA: "", scoreB: "", b1: "Khoa Đăng", b2: "Điền Chèm", customWin: 5, customLose: -15 },
      { id: 10, code: "M10", category: "Nam - Nữ", a1: "Thanh Đàm", a2: "Vân Đình", scoreA: "", scoreB: "", b1: "Thành Ong", b2: "Quỳnh Cool", customWin: 5, customLose: -15 },
      { id: 11, code: "M11", category: "Nam - Nam", a1: "Tiến Thọ", a2: "Giang Tống", scoreA: "", scoreB: "", b1: "Trí Đỏ", b2: "Phú Mỗ", customWin: 5, customLose: -15 },
      { id: 12, code: "M12", category: "Nam - Nữ", a1: "Thanh Đàm", a2: "Gà Tre", scoreA: "", scoreB: "", b1: "Thành Ong", b2: "Cẩm Ly", customWin: 5, customLose: -15 },
      { id: 13, code: "M13", category: "Nam - Nữ", a1: "Tiến Thọ", a2: "Vân Đình", scoreA: "", scoreB: "", b1: "Trí Đỏ", b2: "Quỳnh Cool", customWin: 5, customLose: -15 },
      { id: 14, code: "M14", category: "Nam - Nam", a1: "Giang Tống", a2: "Châu Sĩ", scoreA: "", scoreB: "", b1: "Phú Mỗ", b2: "Tuấn La", customWin: 5, customLose: -15 },
      { id: 15, code: "M15", category: "Nam - Nam", a1: "Giang Tống", a2: "Lợi Trì", scoreA: "", scoreB: "", b1: "Phú Mỗ", b2: "Duy Phú", customWin: 5, customLose: -15 },
      { id: 16, code: "M16", category: "Nam - Nữ", a1: "Long Diễn", a2: "Gà Tre", scoreA: "", scoreB: "", b1: "Khoa Đăng", b2: "Cẩm Ly", customWin: 5, customLose: -15 },
      { id: 17, code: "M17", category: "Nam - Nam", a1: "Hà Giấy", a2: "Châu Sĩ", scoreA: "", scoreB: "", b1: "Điền Chèm", b2: "Tuấn La", customWin: 5, customLose: -15 },
      { id: 18, code: "M18", category: "Đôi Nữ Nữ", a1: "Vân Đình", a2: "Gà Tre", scoreA: "", scoreB: "", b1: "Quỳnh Cool", b2: "Cẩm Ly", customWin: 5, customLose: -15 },
      { id: 19, code: "M19", category: "Đôi Nam Nam", a1: "Thanh Đàm", a2: "Hà Giấy", scoreA: "", scoreB: "", b1: "Thành Ong", b2: "Điền Chèm", customWin: 5, customLose: -15 },
      { id: 20, code: "M20", category: "Đôi Nam Nam", a1: "Long Diễn", a2: "Lợi Trì", scoreA: "", scoreB: "", b1: "Khoa Đăng", b2: "Duy Phú", customWin: 5, customLose: -15 },
      { id: 21, code: "M21", category: "Đôi Nam Nam", a1: "Thanh Đàm", a2: "Châu Sĩ", scoreA: "", scoreB: "", b1: "Thành Ong", b2: "Tuấn La", customWin: 5, customLose: -15 },
      { id: 22, code: "M22", category: "Đôi Nam Nữ", a1: "Tiến Thọ", a2: "Gà Tre", scoreA: "", scoreB: "", b1: "Trí Đỏ", b2: "Cẩm Ly", customWin: 5, customLose: -15 },
      { id: 23, code: "M23", category: "Đôi Nam Nữ", a1: "Tiến Thọ", a2: "Long Diễn", scoreA: "", scoreB: "", b1: "Trí Đỏ", b2: "Khoa Đăng", customWin: 5, customLose: -15 }
    ];

    let mini1Open1TeamA = DEFAULT_OPEN1_TEAM_A.slice();
    let mini1Open1TeamB = DEFAULT_OPEN1_TEAM_B.slice();
    let mini1Open1KeoMode = "default";
    let mini1Open1Payment = {};
    let miniGame1Open1Matches = cloneMiniMatches(DEFAULT_OPEN1_MATCHES);

    function ensureOpen1Matches() {
      if (!Array.isArray(miniGame1Open1Matches) || miniGame1Open1Matches.length === 0) {
        miniGame1Open1Matches = cloneMiniMatches(DEFAULT_OPEN1_MATCHES);
      }
      if (!mini1Open1Payment || typeof mini1Open1Payment !== "object") {
        mini1Open1Payment = {};
      }
    }

    function changeOpen1KeoMode(mode) {
      mini1Open1KeoMode = mode;
      persistOpenLocal('open1');
      triggerSyncSave();
      renderCurrentTab();
    }

    function toggleOpen1Payment(payKey) {
      if (typeof isAdminVerified !== "undefined" && !isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng nhập mật khẩu ở mục 'Mở Admin' hoặc bấm nút 'Đăng Nhập Admin' ở góc trên.");
        return;
      }
      ensureOpen1Matches();
      mini1Open1Payment[payKey] = !mini1Open1Payment[payKey];
      persistOpenLocal('open1');
      triggerSyncSave();
      renderCurrentTab();
    }
    window.toggleOpen1Payment = toggleOpen1Payment;

    function getOpen1BtcYesNo() {
      ensureOpen1Matches();
      return mini1Open1Payment["open1_btc_yesno"] === "YES" ? "YES" : "NO";
    }

    function handleOpen1BtcYesNoChange(selectEl) {
      if (typeof isAdminVerified !== "undefined" && !isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng nhập mật khẩu ở mục 'Mở Admin' hoặc bấm nút 'Đăng Nhập Admin' ở góc trên.");
        renderCurrentTab();
        return;
      }
      ensureOpen1Matches();
      mini1Open1Payment["open1_btc_yesno"] = (selectEl && selectEl.value === "YES") ? "YES" : "NO";
      persistOpenLocal('open1');
      triggerSyncSave();
      renderCurrentTab();
    }
    window.handleOpen1BtcYesNoChange = handleOpen1BtcYesNoChange;

    function buildOpen1TraditionalSummaryHtml(comp) {
      let sumBringBack = 0;
      let sumThucThu = 0;
      let negAfterBringBackSum = 0;
      let summaryRowsHtml = "";

      const allNames = Array.from(new Set([...(comp.allVdvs || []), ...mini1Open1TeamA, ...mini1Open1TeamB]));

      allNames.forEach((v) => {
        const st = comp.stats[v] || { played: 0, winK: 0, loseK: 0, total: 0 };
        const winCount = (typeof st.winCount === "number") ? st.winCount : (st.winK > 0 ? 1 : 0);
        const loseCount = (typeof st.loseCount === "number") ? st.loseCount : (st.loseK < 0 ? 1 : 0);

        if (st.played > 0) {
          const payKey = `open1_${v}`;
          const isPaid = !!(mini1Open1Payment && mini1Open1Payment[payKey]);
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : "#1e293b";

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) {
            bringBack = st.total;
            sumBringBack += bringBack;
          }

          const adjustedNegTotal = st.total < 0 ? Math.min(0, st.total + bringBack) : 0;
          negAfterBringBackSum += Math.abs(adjustedNegTotal);

          if (isPaid) {
            if (st.total < 0) {
              sumThucThu += Math.abs(adjustedNegTotal);
            } else if (st.total > 0) {
              sumThucThu -= st.total;
            }
          }

          let noteText = "-";
          let noteStyle = "color:#94a3b8;";
          if (st.total < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
            noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#dc2626; font-weight:700;";
          } else if (st.total > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận";
            noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#0284c7; font-weight:700;";
          }

          const totalClass = st.total < 0 ? "number-neg" : (st.total > 0 ? "number-pos" : "number-zero");
          const totalText = st.total > 0 ? `+${st.total}` : `${st.total}`;
          const checkboxClass = (typeof isAdminVerified !== "undefined" && isAdminVerified)
            ? "checkbox-cell admin-active"
            : "checkbox-cell";
          const titleAttr = (typeof isAdminVerified !== "undefined" && isAdminVerified)
            ? ""
            : "Cần đăng nhập Admin";

          summaryRowsHtml += `
            <tr>
              <td class="text-left font-extrabold" style="color:${vColor};">${v}</td>
              <td class="text-center font-bold">${st.played}</td>
              <td class="text-center">${winCount > 0 ? winCount : ""}</td>
              <td class="text-center">${loseCount > 0 ? loseCount : ""}</td>
              <td class="text-center font-bold ${bringBack > 0 ? "number-pos" : "text-slate-400"}">${bringBack > 0 ? `+${bringBack}` : "-"}</td>
              <td class="text-center font-extrabold ${totalClass}">${totalText}</td>
              <td class="text-center text-slate-400">-</td>
              <td class="text-center ${checkboxClass}" title="${titleAttr}">
                <input type="checkbox" ${isPaid ? "checked" : ""} onchange="toggleOpen1Payment('${escAbsentJs ? escAbsentJs(payKey) : payKey}')" class="cursor-pointer" />
              </td>
              <td class="text-center text-[11px]" style="${noteStyle}">${noteText}</td>
            </tr>
          `;
        }
      });

      if (!summaryRowsHtml) {
        summaryRowsHtml = `<tr><td colspan="9" class="py-2.5 px-2 text-center text-slate-400 italic text-[11px]">Chưa có dữ liệu thống kê.</td></tr>`;
      }

      const btcThuVeValue = -negAfterBringBackSum;
      const isYes = getOpen1BtcYesNo() === "YES";
      const isYesColor = isYes ? "#16a34a" : "#dc2626";
      const bringBackText = sumBringBack > 0 ? `+${sumBringBack}` : "-";
      const bringBackColor = sumBringBack > 0 ? "#059669" : "#94a3b8";
      const btcThuVeColor = btcThuVeValue < 0 ? "#dc2626" : "#0f172a";

      return `
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-3 sum-table-container">
          <div class="px-3 py-1.5 bg-slate-100/90 text-slate-800 border-b border-slate-200 flex items-center justify-between">
            <span class="text-[11px] font-black uppercase tracking-wide">
              <i class="fa-solid fa-square-poll-vertical text-slate-700 mr-1"></i>TỔNG HỢP KÈO TRUYỀN THỐNG
            </span>
            <span class="text-[10px] font-bold text-slate-500">OPEN 1</span>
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
                  <td class="text-center text-slate-400">-</td>
                  <td class="text-center text-slate-400">-</td>
                  <td class="text-center">
                    <div class="inline-flex items-center justify-center gap-1">
                      <span class="inline-block w-3 h-3 rounded-full shrink-0" style="background:${isYesColor};"></span>
                      <select onchange="handleOpen1BtcYesNoChange(this)" style="color:${isYesColor};" class="text-[10px] sm:text-[11px] font-extrabold bg-white border border-slate-300 rounded px-1.5 py-0.5 cursor-pointer">
                        <option value="YES" ${isYes ? "selected" : ""}>CÓ</option>
                        <option value="NO" ${!isYes ? "selected" : ""}>KHÔNG</option>
                      </select>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="px-2.5 sm:px-3 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm font-black">
            <span class="text-slate-900 uppercase tracking-tight">TỔNG BTC THỰC THU:</span>
            <span class="text-slate-900">${sumThucThu}</span>
          </div>
        </div>
      `;
    }

    function renderMiniGame1Open1Tab(container) {
      ensureOpen1Matches();
      const comp = computeOpenStats(miniGame1Open1Matches, mini1Open1TeamA, mini1Open1TeamB, mini1Open1KeoMode);
      const { winA, winB, scoreAAll, scoreBAll, playedCount } = comp;
      const totalM = miniGame1Open1Matches.length;
      const isCompletedAll = (playedCount === totalM && totalM > 0);
      const statusA = winA > winB ? (isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC") : (winB > winA ? (isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : (isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA"));
      const statusB = winB > winA ? (isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC") : (winA > winB ? (isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : (isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA"));

      let sumBringBack = 0, sumThucThu = 0, sumAmThucTe = 0, summaryRowsHtml = "";
      comp.allVdvs.forEach(v => {
        const st = comp.stats[v];
        if (st && st.played > 0) {
          const payKey = `open1_${v}`;
          const isPaid = mini1Open1Payment[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';
          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack += bringBack; }
          if (st.total < 0) { sumAmThucTe += st.total; if (isPaid) sumThucThu += Math.abs(st.total); }
          const noteText = st.total < 0 ? (isPaid ? "Đã nộp" : "Chưa nộp") : (st.total > 0 ? (isPaid ? "Đã nhận" : "Chưa nhận quỹ") : "");
          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";
          summaryRowsHtml += renderComponent('minigame1.open1-tab-tr-1', {
            vColor, v, st_played: st.played,
            if_st_winK_0: (st.winK > 0 ? `+${st.winK}` : ''),
            if_st_loseK_0: (st.loseK < 0 ? st.loseK : ''),
            if_bringBack_0: (bringBack > 0 ? `+${bringBack}` : ''),
            if_st_total_0_class: (st.total < 0 ? 'number-neg' : (st.total > 0 ? 'number-pos' : 'number-zero')),
            st_total: (st.total > 0 ? `+${st.total}` : st.total),
            checkboxClass, if_isPaid: (isPaid ? 'checked' : ''), payKey,
            if_isAdminVerified: (isAdminVerified ? '' : 'Cần đăng nhập Admin'), noteText
          });
        }
      });

      const btcThuVeCalculated = sumAmThucTe + sumBringBack;
      const quyCon = sumThucThu - Math.abs(btcThuVeCalculated);
      const traditionalSummaryHtml = buildOpen1TraditionalSummaryHtml(comp);

      const html = renderComponent('minigame1.open1-tab', {
        titlesConfig_subOpen: titlesConfig.subOpen1 || "Minigame Tất Niên 2026",
        playedCount, totalM, winA, scoreAAll,
        diffClass_scoreAAll: ((scoreAAll - scoreBAll) > 0 ? 'number-pos' : ((scoreAAll - scoreBAll) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreAAll: ((scoreAAll - scoreBAll) > 0 ? `+${scoreAAll - scoreBAll}` : (scoreAAll - scoreBAll)),
        statusA, winB, scoreBAll,
        diffClass_scoreBAll: ((scoreBAll - scoreAAll) > 0 ? 'number-pos' : ((scoreBAll - scoreAAll) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreBAll: ((scoreBAll - scoreAAll) > 0 ? `+${scoreBAll - scoreAAll}` : (scoreBAll - scoreAAll)),
        statusB,
        teamA_length: mini1Open1TeamA.length,
        teamA_rows: mini1Open1TeamA.map((v, index) => renderComponent('minigame1.open1-tab-div-1', { color: vdvs.indexOf(v) !== -1 ? VDV_COLORS[vdvs.indexOf(v) % VDV_COLORS.length] : '#15803d', index_plus1: index + 1, v, index })).join(''),
        teamB_length: mini1Open1TeamB.length,
        teamB_rows: mini1Open1TeamB.map((v, index) => renderComponent('minigame1.open1-tab-div-2', { color: vdvs.indexOf(v) !== -1 ? VDV_COLORS[vdvs.indexOf(v) % VDV_COLORS.length] : '#0369a1', index_plus1: index + 1, v, index })).join(''),
        renderKeoSelectDropdown: renderKeoSelectDropdown(mini1Open1KeoMode, 'changeOpen1KeoMode'),
        freeKeoHeader: (mini1Open1KeoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        matches_rows: (mini1Open1TeamA.length > 0 && mini1Open1TeamB.length > 0 ? miniGame1Open1Matches.map((m, idx) => {
          const sA = parseScoreVal(m.scoreA), sB = parseScoreVal(m.scoreB);
          let resText = "-", matchStatusHtml = renderComponent('minigame1.open1-tab-span-5');
          if (!Number.isNaN(sA) && !Number.isNaN(sB)) {
            matchStatusHtml = renderComponent('minigame1.open1-tab-span-6');
            resText = sA > sB ? "<span class='number-pos'>Đội A</span>" : (sB > sA ? "<span style='color:#0284c7; font-weight:bold;'>Đội B</span>" : "Hòa");
          }
          const customKeoCell = mini1Open1KeoMode === 'free' ? renderComponent('minigame1.open1-tab-td-1', { m_customWin_or_default: m.customWin ?? 5, idx, m_customLose_or_default: m.customLose ?? -15 }) : "";
          return renderComponent('minigame1.open1-tab-tr-2', {
            idx, m_id: m.id, m_category: m.category,
            colorA1: m.a1 ? VDV_COLORS[vdvs.indexOf(m.a1) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_a1_teamA: generateVdvOptionsHtml(m.a1, mini1Open1TeamA),
            colorA2: m.a2 ? VDV_COLORS[vdvs.indexOf(m.a2) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_a2_teamA: generateVdvOptionsHtml(m.a2, mini1Open1TeamA),
            m_scoreA: m.scoreA ?? '', m_scoreB: m.scoreB ?? '',
            colorB1: m.b1 ? VDV_COLORS[vdvs.indexOf(m.b1) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_b1_teamB: generateVdvOptionsHtml(m.b1, mini1Open1TeamB),
            colorB2: m.b2 ? VDV_COLORS[vdvs.indexOf(m.b2) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_b2_teamB: generateVdvOptionsHtml(m.b2, mini1Open1TeamB),
            customKeoCell, matchStatusHtml, resText
          });
        }).join('') : ''),
        summaryRowsHtml,
        sumBringBack: sumBringBack > 0 ? `+${sumBringBack}` : sumBringBack,
        btcThuVeCalculated: btcThuVeCalculated > 0 ? `+${btcThuVeCalculated}` : btcThuVeCalculated,
        sumThucThu,
        quyCon: quyCon > 0 ? `+${quyCon}` : quyCon
      });

      const rendered = colorizeHamText(html);
      const marker = 'TỔNG HỢP KÈO';
      const markerIdx = rendered.indexOf(marker);
      if (markerIdx !== -1) {
        const blockStart = rendered.lastIndexOf('<div', markerIdx);
        if (blockStart !== -1) {
          container.innerHTML = rendered.slice(0, blockStart) + traditionalSummaryHtml;
          return;
        }
      }
      container.innerHTML = rendered + traditionalSummaryHtml;
    }
