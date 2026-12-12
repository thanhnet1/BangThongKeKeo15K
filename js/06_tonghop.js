// ==========================================================================
// MODULE 06: TỔNG HỢP (Menu danh sách ngày & Bảng tổng hợp các ngày)
// ==========================================================================
/* ████████████████ MODULE TONGHOP · TỔNG HỢP CÁC NGÀY (CHỈ KÈO TRUYỀN THỐNG) ████████████████ */
/* ▼▼▼ KHỐI [TONGHOP-MENU] · Danh sách ngày trong menu ▼▼▼ BẮT ĐẦU */
    function renderDatesMenu() {
      const container = document.getElementById("datesMenuList");
      if (!container) return;
      container.innerHTML = dates.map(d => renderComponent('tonghop.dates-menu-item', {
        if_currentTab_d_class: (currentTab === d ? 'number-pos font-bold' : ''), d
      })).join('');
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-MENU] ▲▲▲ */
/* ▼▼▼ KHỐI [TONGHOP-TAB] · Bảng Tổng Hợp Các Ngày (Chỉ tính kèo truyền thống) ▼▼▼ BẮT ĐẦU */
    function renderTongHopTab(container) {
      let activeDates = dates.filter(d => {
        const pStatus = paymentStatus[d];
        if (!pStatus || typeof pStatus !== 'object') return false;
        const optNormal = pStatus.btcNoteOptions && pStatus.btcNoteOptions.normal === "YES";
        const optDay = pStatus.btcNoteOptions && pStatus.btcNoteOptions.day === "YES";
        return optNormal || optDay || pStatus.btcNoteAdminOption === "YES";
      });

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

        const fineMapDay = getAbsentFineMap(d);
        uniqueVdvs.forEach(v => {
          if (Object.prototype.hasOwnProperty.call(fineMapDay, v)) {
            statsDay[v].total += fineMapDay[v];
            statsDay[v].absent = true;
          }
        });

        let sumBringBackDay = 0;   // Tổng giá trị dương tại cột BỎ TÚI trong ngày
        let rawNegTotalAbsDay = 0; // Tổng độ lớn các giá trị âm tại cột TỔNG trong ngày

        uniqueVdvs.forEach(v => {
          let st = statsDay[v];
          if (st.played > 0 || st.absent) {
            vdvDayTotals[v][d] = st.total;
            vdvRowKeoSum[v] += st.total;

            if (st.played >= 4 && st.total > 0) {
              sumBringBackDay += st.total;
            }
            if (st.total < 0) {
              rawNegTotalAbsDay += Math.abs(st.total);
            }
          }
        });

        // Giá trị tại cột TỔNG dòng BTC thu về: chỉ tính tổng các giá trị âm sau khi trừ đi giá trị dương (nếu có) tại cột BỎ TÚI
        const netNegativeAfterBringBack = Math.max(0, rawNegTotalAbsDay - sumBringBackDay);
        dayTotalsSum[d] = netNegativeAfterBringBack > 0 ? -netNegativeAfterBringBack : 0;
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
