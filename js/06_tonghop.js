// ==========================================================================
// MODULE 06: TỔNG HỢP (Menu danh sách ngày & Bảng tổng hợp các ngày)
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
/* ▼▼▼ KHỐI [TONGHOP-HELPER] · Đọc trạng thái CÓ/KHÔNG, kiểm tra nội dung & xóa ngày ▼▼▼ BẮT ĐẦU */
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

    function getTransferredValueForTongHopDate(dateStr) {
      if (typeof recalculateAndSyncDailySummaryTransfer === 'function') {
        recalculateAndSyncDailySummaryTransfer(dateStr);
      }
      if (typeof getTransferredBtcBreakdownForDate === 'function') {
        return getTransferredBtcBreakdownForDate(dateStr).total;
      }
      if (typeof getTransferredBtcForDate === 'function') {
        return getTransferredBtcForDate(dateStr);
      }

      const o = paymentStatus && paymentStatus[dateStr];
      if (!o || typeof o !== 'object') return 0;

      const breakdown = (o.btcThuVeBreakdown && typeof o.btcThuVeBreakdown === 'object')
        ? o.btcThuVeBreakdown
        : {};

      const normalVal = getTongHopYesNoForDateAndTable(dateStr, "normal_stat") === "YES"
        ? (Number(breakdown.normal_stat) || 0)
        : 0;
      const freeVal = getTongHopYesNoForDateAndTable(dateStr, "free_stat") === "YES"
        ? (Number(breakdown.free_stat) || 0)
        : 0;
      const dayMainVal = getTongHopYesNoForDateAndTable(dateStr, "day_main") === "YES"
        ? (Number(breakdown.day_main) || 0)
        : 0;

      return normalVal + freeVal + dayMainVal;
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-HELPER] ▲▲▲ */
/* ▼▼▼ KHỐI [TONGHOP-TAB] · Bảng Tổng Hợp Các Ngày (Đồng bộ CÓ/KHÔNG & tối ưu màn hình dọc) ▼▼▼ BẮT ĐẦU */
    function renderTongHopTab(container) {
      ensureTongHopPortraitStyles();

      dates.forEach(d => {
        if (typeof recalculateAndSyncDailySummaryTransfer === 'function') {
          recalculateAndSyncDailySummaryTransfer(d);
        }
      });

      let activeDates = dates.filter(d => hasAnyYesOptionForDate(d) && hasValidContentForTongHopDate(d));

      if (activeDates.length === 0) {
        container.innerHTML = `<div class="cmtd-tonghop-wrap w-full max-w-full overflow-x-hidden">${renderComponent('tonghop.tab-head-div-1')}</div>`;
        return;
      }

      let vdvDayTotals = {};
      let vdvRowKeoSum = {};
      const uniqueVdvs = Array.from(new Set(vdvs));

      uniqueVdvs.forEach(v => {
        vdvDayTotals[v] = {};
        vdvRowKeoSum[v] = 0;
        activeDates.forEach(d => { vdvDayTotals[v][d] = 0; });
      });

      let dayTotalsSum = {};
      activeDates.forEach(d => { dayTotalsSum[d] = 0; });

      activeDates.forEach(d => {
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

        uniqueVdvs.forEach(v => {
          let st = statsDay[v];
          if (st.played > 0 || st.absent) {
            vdvDayTotals[v][d] = st.total;
            vdvRowKeoSum[v] += st.total;
          }
        });

        dayTotalsSum[d] = getTransferredValueForTongHopDate(d);
      });

      let grandTotalAllDays = 0;

      let html = renderComponent('tonghop.tab-head', {
        activeDates_rows: (activeDates.map(d => {
          const dJs = escTongHopJs(d);
          const delBtn = isAdminVerified
            ? `<button type="button" class="cmtd-th-del-btn" title="Xóa ngày ${d}" onclick="removeDateFromTongHop('${dJs}')">Xóa</button>`
            : '';
          return `<th><div class="cmtd-th-date-wrap"><span>${d}</span>${delBtn}</div></th>`;
        }).join(''))
      });

      uniqueVdvs.forEach((v, index) => {
        let dayCells = activeDates.map(d => {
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

      let daySumCells = activeDates.map(d => {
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

      container.innerHTML = applyTongHopPortraitLayout(html, activeDates);
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-TAB] ▲▲▲ */
