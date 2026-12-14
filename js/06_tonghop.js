// ==========================================================================
// MODULE 06: TỔNG HỢP (Menu danh sách ngày & Bảng tổng hợp các ngày)
// ==========================================================================
/* ████████████████ MODULE TONGHOP · TỔNG HỢP CÁC NGÀY ████████████████ */
/* ▼▼▼ KHỐI [TONGHOP-MENU] · Danh sách ngày trong menu ▼▼▼ BẮT ĐẦU */
    function renderDatesMenu() {
      const container = document.getElementById("datesMenuList");
      if (!container) return;
      container.innerHTML = dates.map(d => renderComponent('tonghop.dates-menu-item', {
        if_currentTab_d_class: (currentTab === d ? 'number-pos font-bold' : ''), d
      })).join('');
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-MENU] ▲▲▲ */
/* ▼▼▼ KHỐI [TONGHOP-HELPER] · Đọc trạng thái CÓ/KHÔNG & giá trị chuyển về từ từng bảng ▼▼▼ BẮT ĐẦU */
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
/* ▼▼▼ KHỐI [TONGHOP-TAB] · Bảng Tổng Hợp Các Ngày (Đồng bộ CÓ/KHÔNG từ các bảng trong ngày) ▼▼▼ BẮT ĐẦU */
    function renderTongHopTab(container) {
      dates.forEach(d => {
        if (typeof recalculateAndSyncDailySummaryTransfer === 'function') {
          recalculateAndSyncDailySummaryTransfer(d);
        }
      });

      let activeDates = dates.filter(d => hasAnyYesOptionForDate(d));

      if (activeDates.length === 0) {
        container.innerHTML = renderComponent('tonghop.tab-head-div-1');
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

        // Chỉ chuyển giá trị khi bảng tương ứng chọn CÓ; nếu chọn KHÔNG thì không cộng vào tổng ngày
        dayTotalsSum[d] = getTransferredValueForTongHopDate(d);
      });

      let grandTotalAllDays = 0;

      let html = renderComponent('tonghop.tab-head', {
        activeDates_rows: (activeDates.map(d => `<th>NGÀY ${d}</th>`).join(''))
      });

      uniqueVdvs.forEach((v, index) => {
        let dayCells = activeDates.map(d => {
          let val = vdvDayTotals[v][d];
          let cls = val > 0 ? 'number-pos' : (val < 0 ? 'number-neg' : 'number-zero');
          let displayVal = val !== 0 ? (val > 0 ? `+${val}K` : `${val}K`) : '-';
          return `<td class="${cls}">${displayVal}</td>`;
        }).join('');

        let rowSum = vdvRowKeoSum[v];
        let totalCls = rowSum > 0 ? 'number-pos' : (rowSum < 0 ? 'number-neg' : 'number-zero');
        let vdvColor = VDV_COLORS[index % VDV_COLORS.length];

        html += renderComponent('tonghop.tab-head-tr-1', {
          vdvColor, v, dayCells, totalCls,
          rowSum_text: (rowSum !== 0 ? (rowSum > 0 ? `+${rowSum}K` : `${rowSum}K`) : '0K')
        });
      });

      let daySumCells = activeDates.map(d => {
        let val = dayTotalsSum[d];
        grandTotalAllDays += val;
        let cls = val < 0 ? 'number-neg' : (val > 0 ? 'number-pos' : 'number-zero');
        return renderComponent('tonghop.tab-head-td-1', {
          cls, val_text: (val !== 0 ? (val > 0 ? `+${val}K` : `${val}K`) : '0K')
        });
      }).join('');

      let grandTotalCls = grandTotalAllDays < 0 ? 'number-neg' : (grandTotalAllDays > 0 ? 'number-pos' : 'number-zero');

      html += renderComponent('tonghop.tab-head-tr-2', {
        daySumCells, grandTotalCls,
        grandTotalAllDays_text: (grandTotalAllDays !== 0 ? (grandTotalAllDays > 0 ? `+${grandTotalAllDays}K` : `${grandTotalAllDays}K`) : '0K')
      });

      container.innerHTML = html;
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-TAB] ▲▲▲ */
