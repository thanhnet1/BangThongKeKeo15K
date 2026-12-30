// ==========================================================================
// MODULE 06: TỔNG HỢP (Menu danh sách ngày & Bảng tổng hợp tách riêng 2026 / 2027)
// Đã fix lỗi cộng trùng normal_stat + day_main làm nhân đôi BTC thu về (30 -> 60)
// ==========================================================================
/* ████████████████ MODULE TONGHOP · TỔNG HỢP CÁC NGÀY ████████████████ */
/* ▼▼▼ KHỐI [TONGHOP-MOBILE-STYLE] · CSS tối ưu màn hình dọc điện thoại, không thanh trượt ngang ▼▼▼ BẮT ĐẦU */
    function ensureTongHopPortraitStyles() {
      if (document.getElementById('cmtdTongHopPortraitStyles')) return;
      const style = document.createElement('style');
      style.id = 'cmtdTongHopPortraitStyles';
      style.textContent = `
        .cmtd-tonghop-wrap,
        .cmtd-tonghop-wrap * {
          box-sizing: border-box !important;
        }
        .cmtd-tonghop-wrap {
          width: 100% !important;
          max-width: 100% !important;
          overflow-x: hidden !important;
        }
        .cmtd-tonghop-table {
          width: 100% !important;
          max-width: 100% !important;
          min-width: 0 !important;
          table-layout: fixed !important;
          border-collapse: collapse !important;
        }
        .cmtd-tonghop-table th,
        .cmtd-tonghop-table td {
          min-width: 0 !important;
          padding: 6px 2px !important;
          font-size: 9px !important;
          line-height: 1.2 !important;
          vertical-align: middle !important;
          text-align: center !important;
          overflow: hidden !important;
          text-overflow: ellipsis !important;
          white-space: nowrap !important;
        }
        .cmtd-tonghop-table th:first-child,
        .cmtd-tonghop-table td:first-child {
          text-align: left !important;
          padding-left: 4px !important;
          white-space: normal !important;
          word-break: break-word !important;
          overflow-wrap: anywhere !important;
          text-overflow: clip !important;
        }
        .cmtd-tonghop-table th {
          white-space: normal !important;
          word-break: break-word !important;
          overflow-wrap: anywhere !important;
          text-overflow: clip !important;
          font-weight: 800 !important;
        }
        .cmtd-tonghop-val {
          font-weight: 800 !important;
          font-size: 9px !important;
        }
        .cmtd-th-date-wrap {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2px;
          line-height: 1.1;
        }
        .cmtd-th-del-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 1px 4px;
          border-radius: 4px;
          border: 1px solid rgba(220, 38, 38, 0.35);
          background: rgba(254, 226, 226, 0.9);
          color: #dc2626;
          font-size: 8px;
          font-weight: 900;
          line-height: 1.1;
          cursor: pointer;
        }
        .cmtd-th-del-btn:hover {
          background: #dc2626;
          color: #ffffff;
        }
        .cmtd-year-bar {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 10px;
          padding: 8px 10px;
          border-radius: 12px;
          background: #0f172a;
          color: #ffffff;
          border: 1px solid #1e293b;
        }
        .cmtd-year-tabs {
          display: inline-flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .cmtd-year-btn {
          padding: 5px 10px;
          border-radius: 8px;
          font-size: 11px;
          font-weight: 800;
          border: 1px solid rgba(255, 255, 255, 0.18);
          background: rgba(255, 255, 255, 0.08);
          color: #e2e8f0;
          cursor: pointer;
        }
        .cmtd-year-btn.active {
          background: #fbbf24;
          color: #0f172a;
          border-color: #fde68a;
        }
        .cmtd-year-book-card {
          margin-top: 12px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 12px;
          overflow: hidden;
        }
        .cmtd-year-book-head {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 6px;
          padding: 8px 12px;
          font-size: 11px;
          font-weight: 900;
        }
        .cmtd-year-book-head.y2027 {
          background: #eef2ff;
          color: #1e1b4b;
          border-bottom: 1px solid #c7d2fe;
        }
        .cmtd-year-book-head.y2026 {
          background: #fef3c7;
          color: #78350f;
          border-bottom: 1px solid #fde68a;
        }
        @media (min-width: 640px) {
          .cmtd-tonghop-table th,
          .cmtd-tonghop-table td {
            padding: 8px 6px !important;
            font-size: 11.5px !important;
            line-height: 1.35 !important;
          }
          .cmtd-tonghop-val {
            font-size: 11.5px !important;
          }
          .cmtd-th-del-btn {
            font-size: 9px;
            padding: 1px 5px;
          }
        }
      `;
      document.head.appendChild(style);
    }

    function applyTongHopPortraitLayout(htmlStr, activeDates) {
      ensureTongHopPortraitStyles();
      const wrapper = document.createElement('div');
      wrapper.innerHTML = htmlStr;

      const dayCount = Array.isArray(activeDates) ? activeDates.length : 0;
      const firstColPct = dayCount <= 2 ? 26 : (dayCount <= 3 ? 22 : 19);
      const lastColPct = dayCount <= 2 ? 22 : (dayCount <= 3 ? 19 : 16);
      const dayColPct = dayCount > 0
        ? Math.max(8, ((100 - firstColPct - lastColPct) / dayCount))
        : 0;

      wrapper.querySelectorAll('table').forEach(tbl => {
        tbl.classList.add('cmtd-tonghop-table');
        tbl.style.width = '100%';
        tbl.style.maxWidth = '100%';
        tbl.style.minWidth = '0';
        tbl.style.tableLayout = 'fixed';

        const parentScroll = tbl.parentElement;
        if (parentScroll) {
          parentScroll.style.width = '100%';
          parentScroll.style.maxWidth = '100%';
          parentScroll.style.overflowX = 'hidden';
        }

        const headerRow = tbl.querySelector('thead tr');
        const colCount = headerRow ? headerRow.children.length : 0;
        if (colCount > 0) {
          let colgroup = tbl.querySelector('colgroup');
          if (!colgroup) {
            colgroup = document.createElement('colgroup');
            tbl.insertBefore(colgroup, tbl.firstChild);
          }
          colgroup.innerHTML = '';
          for (let i = 0; i < colCount; i++) {
            const col = document.createElement('col');
            if (i === 0) col.style.width = `${firstColPct}%`;
            else if (i === colCount - 1) col.style.width = `${lastColPct}%`;
            else col.style.width = `${dayColPct.toFixed(2)}%`;
            colgroup.appendChild(col);
          }
        }

        tbl.querySelectorAll('td, th').forEach(cell => {
          cell.style.minWidth = '0';
          cell.style.boxSizing = 'border-box';
        });
      });

      return `<div class="cmtd-tonghop-wrap w-full max-w-full overflow-x-hidden">${wrapper.innerHTML}</div>`;
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-MOBILE-STYLE] ▲▲▲ */
/* ▼▼▼ KHỐI [TONGHOP-MENU] · Danh sách ngày trong menu ▼▼▼ BẮT ĐẦU */
    function renderDatesMenu() {
      const container = document.getElementById("datesMenuList");
      if (!container) return;
      container.innerHTML = dates.map(d => renderComponent('tonghop.dates-menu-item', {
        if_currentTab_d_class: (currentTab === d ? 'number-pos font-bold' : ''), d
      })).join('');
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-MENU] ▲▲▲ */
/* ▼▼▼ KHỐI [TONGHOP-HELPER] · Tách sổ 2026 / 2027, đọc CÓ/KHÔNG, chống cộng trùng BTC & xóa ngày ▼▼▼ BẮT ĐẦU */
    window.tongHopYearTab = window.tongHopYearTab || '2027';

    function parseTongHopDateYear(dateStr) {
      const m = String(dateStr || '').trim().match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
      if (!m) return '2027';
      let yr = parseInt(m[3], 10);
      if (yr < 100) yr += 2000;
      return String(yr);
    }

    function ensureTongHopArchiveStore() {
      if (!paymentStatus || typeof paymentStatus !== 'object') return {};
      if (!paymentStatus.tongHopArchiveByYear || typeof paymentStatus.tongHopArchiveByYear !== 'object') {
        paymentStatus.tongHopArchiveByYear = { '2026': {}, '2027': {} };
      }
      if (!paymentStatus.tongHopArchiveByYear['2026']) paymentStatus.tongHopArchiveByYear['2026'] = {};
      if (!paymentStatus.tongHopArchiveByYear['2027']) paymentStatus.tongHopArchiveByYear['2027'] = {};
      return paymentStatus.tongHopArchiveByYear;
    }

    function setTongHopYearTab(yr) {
      const normalized = (yr === '2026' || yr === 'ALL') ? yr : '2027';
      window.tongHopYearTab = normalized;
      if (paymentStatus && typeof paymentStatus === 'object') {
        paymentStatus.__tongHopYearTab = normalized;
      }
      renderCurrentTab();
    }

    function getTongHopYesNoForDateAndTable(dateStr, tableKey) {
      if (typeof getTableYesNoOption === 'function') {
        return getTableYesNoOption(dateStr, tableKey);
      }
      const flatKey = `btc_yesno_${dateStr}_${tableKey}`;
      if (paymentStatus && Object.prototype.hasOwnProperty.call(paymentStatus, flatKey)) {
        return paymentStatus[flatKey] === "YES" ? "YES" : "NO";
      }
      const o = paymentStatus && paymentStatus[dateStr];
      if (o && typeof o === 'object') {
        if (o.btcYesNoByTable && typeof o.btcYesNoByTable[tableKey] === 'string') {
          return o.btcYesNoByTable[tableKey] === "YES" ? "YES" : "NO";
        }
        if (o.btcNoteOptions) {
          if (tableKey === "normal_stat" && o.btcNoteOptions.normal === "YES") return "YES";
          if (tableKey === "free_stat" && o.btcNoteOptions.free === "YES") return "YES";
          if (tableKey === "day_main" && o.btcNoteOptions.day === "YES") return "YES";
        }
        if (tableKey === "day_main" && o.btcNoteAdminOption === "YES") return "YES";
      }
      return "NO";
    }

    function hasAnyYesOptionForDate(dateStr) {
      return (
        getTongHopYesNoForDateAndTable(dateStr, "normal_stat") === "YES" ||
        getTongHopYesNoForDateAndTable(dateStr, "free_stat") === "YES" ||
        getTongHopYesNoForDateAndTable(dateStr, "day_main") === "YES"
      );
    }

    function hasValidContentForTongHopDate(dateStr) {
      if (!dateStr) return false;
      const allMatches = Array.isArray(matchesData[dateStr]) ? matchesData[dateStr] : [];
      const hasScoredNormalMatch = allMatches.some(m => {
        if (!m || m.keoType === "free") return false;
        const s1 = parseInt(m.score1);
        const s2 = parseInt(m.score2);
        const hasPlayer = !!(m.c1_p1 || m.c1_p2 || m.c2_p1 || m.c2_p2);
        return !isNaN(s1) && !isNaN(s2) && hasPlayer;
      });
      const fineMapDay = typeof getAbsentFineMap === 'function' ? getAbsentFineMap(dateStr) : {};
      const hasAbsent = Object.keys(fineMapDay).length > 0;
      const transferred = getTransferredValueForTongHopDate(dateStr);
      return hasScoredNormalMatch || hasAbsent || transferred !== 0;
    }

    function escTongHopJs(str) {
      return String(str == null ? '' : str).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    }

    function removeDateFromTongHop(dateStr) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng nhập mật khẩu ở mục 'Mở Admin' hoặc bấm nút 'Đăng Nhập Admin' ở góc trên.");
        return;
      }
      if (!dateStr) return;
      if (!confirm(`❌ Bạn có chắc chắn muốn XÓA TOÀN BỘ dữ liệu ngày "${dateStr}" khỏi Tổng hợp?`)) {
        return;
      }

      const yr = parseTongHopDateYear(dateStr);
      const archive = ensureTongHopArchiveStore();
      if (archive[yr] && Object.prototype.hasOwnProperty.call(archive[yr], dateStr)) {
        delete archive[yr][dateStr];
      }

      dates = dates.filter(d => d !== dateStr);
      if (matchesData && Object.prototype.hasOwnProperty.call(matchesData, dateStr)) {
        delete matchesData[dateStr];
      }
      if (dateKeoMode && Object.prototype.hasOwnProperty.call(dateKeoMode, dateStr)) {
        delete dateKeoMode[dateStr];
      }
      if (typeof clearDateKeysFromPaymentStatus === 'function') {
        clearDateKeysFromPaymentStatus(dateStr);
      } else if (paymentStatus && typeof paymentStatus === 'object') {
        delete paymentStatus[dateStr];
        delete paymentStatus[`btc_tonghop_${dateStr}`];
        Object.keys(paymentStatus).forEach((k) => {
          if (
            k.startsWith(`btc_yesno_${dateStr}_`) ||
            k.startsWith(`normal_stat_${dateStr}_`) ||
            k.startsWith(`free_stat_${dateStr}_`) ||
            k.startsWith(`day_main_${dateStr}_`) ||
            k.startsWith(`${dateStr}_`)
          ) {
            delete paymentStatus[k];
          }
        });
      }

      if (typeof window.markDateDeleted === 'function') {
        window.markDateDeleted(dateStr);
      }

      if (currentTab === dateStr) {
        currentTab = 'tonghop';
      }
      if (typeof ensureDatesMenuRendered === 'function') {
        ensureDatesMenuRendered();
      } else {
        renderDatesMenu();
      }
      saveDataToFirestore();
      renderCurrentTab();
    }

    // FIX TRÙNG LẶP: Nếu day_main = YES thì chỉ lấy đúng giá trị day_main (KHÔNG cộng thêm normal_stat / free_stat).
    function getTransferredValueForTongHopDate(dateStr) {
      if (typeof recalculateAndSyncDailySummaryTransfer === 'function') {
        recalculateAndSyncDailySummaryTransfer(dateStr);
      }

      const o = paymentStatus && paymentStatus[dateStr];
      const breakdown = (o && typeof o === 'object' && o.btcThuVeBreakdown && typeof o.btcThuVeBreakdown === 'object')
        ? o.btcThuVeBreakdown
        : null;

      const isDayMainYes = getTongHopYesNoForDateAndTable(dateStr, "day_main") === "YES";
      const isNormalYes = getTongHopYesNoForDateAndTable(dateStr, "normal_stat") === "YES";
      const isFreeYes = getTongHopYesNoForDateAndTable(dateStr, "free_stat") === "YES";

      if (breakdown) {
        if (isDayMainYes) {
          return Number(breakdown.day_main) || 0;
        }
        const normalVal = isNormalYes ? (Number(breakdown.normal_stat) || 0) : 0;
        const freeVal = isFreeYes ? (Number(breakdown.free_stat) || 0) : 0;
        return normalVal + freeVal;
      }

      if (typeof getTransferredBtcBreakdownForDate === 'function') {
        const bd = getTransferredBtcBreakdownForDate(dateStr);
        if (bd && typeof bd === 'object') {
          if (isDayMainYes && typeof bd.day_main === 'number') return bd.day_main;
          if (typeof bd.total === 'number') return bd.total;
        }
      }
      if (typeof getTransferredBtcForDate === 'function') {
        return getTransferredBtcForDate(dateStr);
      }

      return 0;
    }

    function buildYearSummaryBookHtml(yearLabel, yearDates, uniqueVdvs) {
      const archive = ensureTongHopArchiveStore();
      if (!archive[yearLabel]) archive[yearLabel] = {};

      let vdvDayTotals = {};
      let vdvRowKeoSum = {};
      uniqueVdvs.forEach(v => {
        vdvDayTotals[v] = {};
        vdvRowKeoSum[v] = 0;
        yearDates.forEach(d => { vdvDayTotals[v][d] = 0; });
      });

      let dayTotalsSum = {};
      yearDates.forEach(d => { dayTotalsSum[d] = 0; });

      yearDates.forEach(d => {
        const allMatches = Array.isArray(matchesData[d]) ? matchesData[d] : [];
        const normalMatchesOnly = allMatches.filter(m => m && m.keoType !== "free");
        const normalMode = dateKeoMode[d] || "default";

        let statsDay = {};
        uniqueVdvs.forEach(v => { statsDay[v] = { played: 0, total: 0 }; });

        normalMatchesOnly.forEach(m => {
          const s1 = parseInt(m.score1);
          const s2 = parseInt(m.score2);
          let { winAmt, loseAmt } = getKeoValues(normalMode, m);

          if (!isNaN(s1) && !isNaN(s2)) {
            const pair1 = [m.c1_p1, m.c1_p2].filter(Boolean);
            const pair2 = [m.c2_p1, m.c2_p2].filter(Boolean);

            let isHam = (s1 === 0 || s2 === 0);
            let effectiveWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
            let effectiveLose = isHam ? loseAmt * 2 : loseAmt;

            if (s1 > s2) {
              pair1.forEach(v => { if (statsDay[v]) { statsDay[v].played++; statsDay[v].total += effectiveWin; } });
              pair2.forEach(v => { if (statsDay[v]) { statsDay[v].played++; statsDay[v].total += effectiveLose; } });
            } else if (s2 > s1) {
              pair2.forEach(v => { if (statsDay[v]) { statsDay[v].played++; statsDay[v].total += effectiveWin; } });
              pair1.forEach(v => { if (statsDay[v]) { statsDay[v].played++; statsDay[v].total += effectiveLose; } });
            }
          }
        });

        const fineMapDay = typeof getAbsentFineMap === 'function' ? getAbsentFineMap(d) : {};
        uniqueVdvs.forEach(v => {
          if (Object.prototype.hasOwnProperty.call(fineMapDay, v)) {
            statsDay[v].total += fineMapDay[v];
            statsDay[v].absent = true;
          }
        });

        const dayVdvsSnapshot = {};
        uniqueVdvs.forEach(v => {
          let st = statsDay[v];
          if (st.played > 0 || st.absent) {
            vdvDayTotals[v][d] = st.total;
            vdvRowKeoSum[v] += st.total;
            dayVdvsSnapshot[v] = st.total;
          }
        });

        const transferred = getTransferredValueForTongHopDate(d);
        dayTotalsSum[d] = transferred;

        archive[yearLabel][d] = {
          date: d,
          year: yearLabel,
          btcThuVe: transferred,
          vdvs: dayVdvsSnapshot
        };
      });

      let grandTotalAllDays = 0;

      let html = renderComponent('tonghop.tab-head', {
        activeDates_rows: (yearDates.map(d => {
          const dJs = escTongHopJs(d);
          const delBtn = isAdminVerified
            ? `<button type="button" class="cmtd-th-del-btn" title="Xóa ngày ${d}" onclick="removeDateFromTongHop('${dJs}')">Xóa</button>`
            : '';
          return `<th><div class="cmtd-th-date-wrap"><span>${d}</span>${delBtn}</div></th>`;
        }).join(''))
      });

      uniqueVdvs.forEach((v, index) => {
        let dayCells = yearDates.map(d => {
          let val = vdvDayTotals[v][d];
          let cls = val > 0 ? 'number-pos' : (val < 0 ? 'number-neg' : 'number-zero');
          let displayVal = val !== 0 ? (val > 0 ? `+${val}K` : `${val}K`) : '-';
          return `<td class="${cls} cmtd-tonghop-val">${displayVal}</td>`;
        }).join('');

        let rowSum = vdvRowKeoSum[v];
        let totalCls = rowSum > 0 ? 'number-pos' : (rowSum < 0 ? 'number-neg' : 'number-zero');
        let vdvColor = VDV_COLORS[index % VDV_COLORS.length];

        html += renderComponent('tonghop.tab-head-tr-1', {
          vdvColor, v, dayCells, totalCls,
          rowSum_text: `<span class="cmtd-tonghop-val">${rowSum !== 0 ? (rowSum > 0 ? `+${rowSum}K` : `${rowSum}K`) : '0K'}</span>`
        });
      });

      let daySumCells = yearDates.map(d => {
        let val = dayTotalsSum[d];
        grandTotalAllDays += val;
        let cls = val < 0 ? 'number-neg' : (val > 0 ? 'number-pos' : 'number-zero');
        return renderComponent('tonghop.tab-head-td-1', {
          cls, val_text: `<span class="cmtd-tonghop-val">${val !== 0 ? (val > 0 ? `+${val}K` : `${val}K`) : '0K'}</span>`
        });
      }).join('');

      let grandTotalCls = grandTotalAllDays < 0 ? 'number-neg' : (grandTotalAllDays > 0 ? 'number-pos' : 'number-zero');

      html += renderComponent('tonghop.tab-head-tr-2', {
        daySumCells, grandTotalCls,
        grandTotalAllDays_text: `<span class="cmtd-tonghop-val">${grandTotalAllDays !== 0 ? (grandTotalAllDays > 0 ? `+${grandTotalAllDays}K` : `${grandTotalAllDays}K`) : '0K'}</span>`
      });

      const headClass = yearLabel === '2026' ? 'y2026' : 'y2027';
      const bookTitle = yearLabel === '2026'
        ? 'SỔ BẢNG TỔNG HỢP NĂM 2026 (TÁCH RIÊNG)'
        : 'SỔ BẢNG TỔNG HỢP NĂM 2027 (TÁCH RIÊNG)';

      return `
        <div class="cmtd-year-book-card">
          <div class="cmtd-year-book-head ${headClass}">
            <span>${bookTitle} · ${yearDates.length} ngày</span>
            <span>Tổng BTC: <b class="${grandTotalCls}">${grandTotalAllDays > 0 ? `+${grandTotalAllDays}K` : `${grandTotalAllDays}K`}</b></span>
          </div>
          ${applyTongHopPortraitLayout(html, yearDates)}
        </div>
      `;
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-HELPER] ▲▲▲ */
/* ▼▼▼ KHỐI [TONGHOP-TAB] · Sổ Bảng Tổng Hợp 2026 & 2027 tách riêng (Đồng bộ CÓ/KHÔNG & tối ưu màn hình dọc) ▼▼▼ BẮT ĐẦU */
    function renderTongHopTab(container) {
      ensureTongHopPortraitStyles();
      ensureTongHopArchiveStore();

      if (!window.tongHopYearTab && paymentStatus && typeof paymentStatus.__tongHopYearTab === 'string') {
        window.tongHopYearTab = paymentStatus.__tongHopYearTab;
      }
      const activeYearTab = (window.tongHopYearTab === '2026' || window.tongHopYearTab === 'ALL')
        ? window.tongHopYearTab
        : '2027';

      dates.forEach(d => {
        if (typeof recalculateAndSyncDailySummaryTransfer === 'function') {
          recalculateAndSyncDailySummaryTransfer(d);
        }
      });

      const activeDates = dates.filter(d => hasAnyYesOptionForDate(d) && hasValidContentForTongHopDate(d));
      const dates2027 = activeDates.filter(d => parseTongHopDateYear(d) === '2027');
      const dates2026 = activeDates.filter(d => parseTongHopDateYear(d) === '2026');
      const uniqueVdvs = Array.from(new Set(vdvs));

      const yearBarHtml = `
        <div class="cmtd-year-bar">
          <div class="text-xs font-extrabold tracking-wide">
            SỔ BẢNG TỔNG HỢP THEO NĂM
          </div>
          <div class="cmtd-year-tabs">
            <button type="button" onclick="setTongHopYearTab('2027')" class="cmtd-year-btn ${activeYearTab === '2027' ? 'active' : ''}">
              Sổ 2027 (${dates2027.length})
            </button>
            <button type="button" onclick="setTongHopYearTab('2026')" class="cmtd-year-btn ${activeYearTab === '2026' ? 'active' : ''}">
              Sổ 2026 (${dates2026.length})
            </button>
            <button type="button" onclick="setTongHopYearTab('ALL')" class="cmtd-year-btn ${activeYearTab === 'ALL' ? 'active' : ''}">
              Cả 2 sổ (${dates2027.length + dates2026.length})
            </button>
          </div>
        </div>
      `;

      let booksHtml = '';

      if (activeYearTab === '2027' || activeYearTab === 'ALL') {
        booksHtml += dates2027.length > 0
          ? buildYearSummaryBookHtml('2027', dates2027, uniqueVdvs)
          : `<div class="cmtd-year-book-card"><div class="cmtd-year-book-head y2027"><span>SỔ BẢNG TỔNG HỢP NĂM 2027 (TÁCH RIÊNG)</span><span>0 ngày</span></div><div class="p-3 text-center text-xs text-slate-500">Chưa có ngày nào chọn CÓ trong năm 2027.</div></div>`;
      }

      if (activeYearTab === '2026' || activeYearTab === 'ALL') {
        booksHtml += dates2026.length > 0
          ? buildYearSummaryBookHtml('2026', dates2026, uniqueVdvs)
          : `<div class="cmtd-year-book-card"><div class="cmtd-year-book-head y2026"><span>SỔ BẢNG TỔNG HỢP NĂM 2026 (TÁCH RIÊNG)</span><span>0 ngày</span></div><div class="p-3 text-center text-xs text-slate-500">Chưa có ngày nào chọn CÓ trong năm 2026.</div></div>`;
      }

      container.innerHTML = `<div class="cmtd-tonghop-wrap w-full max-w-full overflow-x-hidden">${yearBarHtml}${booksHtml}</div>`;
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-TAB] ▲▲▲ */
