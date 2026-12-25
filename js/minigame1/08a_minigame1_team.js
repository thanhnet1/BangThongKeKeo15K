// ==========================================================================
// MINIGAME 1A: TEAM A/B CHÍNH
// ==========================================================================
    let mini1TeamA = ["Tiến Thọ", "Long Diễn", "Phú Mỗ", "Hà Giấy", "Tuấn La", "Châu Sĩ", "Vân Đình", "Cẩm Ly", "Minh Hạnh"];
    let mini1TeamB = ["Trí Đỏ", "Thành Sóc", "Dũng Ngạc", "Lợi Trí", "Điền Chèm", "Quỳnh Cool", "Hải Hà", "Minh Vượng"];
    let mini1KeoMode = "default";
    let mini1Payment = {};
    let miniGame1Matches = [];

    const DEFAULT_MINI1_DATA = [
      { id: 1, category: "Nam xoay vòng", a1: "Tiến Thọ", a2: "Long Diễn", scoreA: "8", scoreB: "11", b1: "Trí Đỏ", b2: "Thành Sóc", customWin: 5, customLose: -15 },
      { id: 2, category: "Nam xoay vòng", a1: "Phú Mỗ", a2: "Hà Giấy", scoreA: "5", scoreB: "11", b1: "Dũng Ngạc", b2: "Lợi Trí", customWin: 5, customLose: -15 },
      { id: 3, category: "Nam xoay vòng", a1: "Tuấn La", a2: "Châu Sĩ", scoreA: "6", scoreB: "11", b1: "Điền Chèm", b2: "Thành Sóc", customWin: 5, customLose: -15 }
    ];

    function toggleMini1Payment(payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
        return;
      }
      mini1Payment[payKey] = !mini1Payment[payKey];
      triggerSyncSave();
      renderCurrentTab();
    }

    function addMini1Match() {
      miniGame1Matches.push({
        id: miniGame1Matches.length + 1, category: "Trận tự chọn", a1: "", a2: "", scoreA: "", scoreB: "", b1: "", b2: "", customWin: 5, customLose: -15
      });
      triggerSyncSave();
      renderCurrentTab();
    }

    function deleteMini1Match(index) {
      if (confirm(`Bạn có chắc muốn xóa Trận ${index + 1} khỏi Mini Game 1?`)) {
        miniGame1Matches.splice(index, 1);
        miniGame1Matches.forEach((m, idx) => m.id = idx + 1);
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function addMini1Vdv(team) {
      const vdvName = prompt(`Nhập tên VĐV thêm vào Team ${team}:`);
      if (vdvName && vdvName.trim() !== "") {
        const name = vdvName.trim();
        if (team === 'A') {
          if (mini1TeamB.includes(name)) return alert("⚠️ VĐV này đã có trong Team B!");
          if (!mini1TeamA.includes(name)) mini1TeamA.push(name);
        } else {
          if (mini1TeamA.includes(name)) return alert("⚠️ VĐV này đã có trong Team A!");
          if (!mini1TeamB.includes(name)) mini1TeamB.push(name);
        }
        if (!vdvs.includes(name)) {
          players.push({ id: players.length + 1, name, gender: "Nam" });
          syncVdvsFromPlayers();
        }
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function editMini1Vdv(team, oldName) {
      const newName = prompt(`Sửa tên VĐV "${oldName}":`, oldName);
      if (newName && newName.trim() !== "" && newName.trim() !== oldName) {
        const trimmed = newName.trim();
        if (team === 'A') {
          const idx = mini1TeamA.indexOf(oldName);
          if (idx !== -1) mini1TeamA[idx] = trimmed;
        } else {
          const idx = mini1TeamB.indexOf(oldName);
          if (idx !== -1) mini1TeamB[idx] = trimmed;
        }
        miniGame1Matches.forEach(m => {
          if (m.a1 === oldName) m.a1 = trimmed;
          if (m.a2 === oldName) m.a2 = trimmed;
          if (m.b1 === oldName) m.b1 = trimmed;
          if (m.b2 === oldName) m.b2 = trimmed;
        });
        const pObj = players.find(p => p.name === oldName);
        if (pObj) pObj.name = trimmed;
        syncVdvsFromPlayers();
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function removeMini1Vdv(team, name) {
      if (confirm(`Xóa VĐV ${name} khỏi Team ${team}?`)) {
        if (team === 'A') mini1TeamA = mini1TeamA.filter(v => v !== name);
        else mini1TeamB = mini1TeamB.filter(v => v !== name);
        miniGame1Matches.forEach(m => {
          if (m.a1 === name) m.a1 = "";
          if (m.a2 === name) m.a2 = "";
          if (m.b1 === name) m.b1 = "";
          if (m.b2 === name) m.b2 = "";
        });
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function moveMini1Vdv(team, index, direction) {
      const list = team === 'A' ? mini1TeamA : mini1TeamB;
      const targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      [list[index], list[targetIdx]] = [list[targetIdx], list[index]];
      triggerSyncSave();
      renderCurrentTab();
    }

    function updateMini1Score(index, field, val) {
      miniGame1Matches[index][field] = val;
      triggerSyncSave();
      renderCurrentTab();
    }

    function updateMini1Vdv(index, field, val) {
      miniGame1Matches[index][field] = val;
      triggerSyncSave();
      renderCurrentTab();
    }

    function changeMini1KeoMode(mode) {
      mini1KeoMode = mode;
      triggerSyncSave();
      renderCurrentTab();
    }

    function updateMini1MatchKeo(idx, field, val) {
      if (miniGame1Matches[idx]) {
        miniGame1Matches[idx][field] = val;
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function renderMiniGame1Tab(container) {
      const comp = computeOpenStats(miniGame1Matches, mini1TeamA, mini1TeamB, mini1KeoMode);
      const { winA: wincountA, winB: wincountB, scoreAAll: totalScoreA, scoreBAll: totalScoreB, playedCount: matchesPlayedCount } = comp;
      const totalMatches = miniGame1Matches.length;
      const isCompletedAll = (matchesPlayedCount === totalMatches && totalMatches > 0);
      let statusA = "", statusB = "";

      if (wincountA > wincountB) {
        statusA = isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusB = isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else if (wincountB > wincountA) {
        statusB = isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusA = isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else {
        statusA = isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
        statusB = isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
      }

      let sumBringBack1 = 0, sumThucThu1 = 0, sumAmThucTe1 = 0;
      let summaryRowsHtml1 = "";

      comp.allVdvs.forEach(v => {
        const st = comp.stats[v];
        if (st && st.played > 0) {
          const payKey = `mini1_${v}`;
          const isPaid = mini1Payment[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack1 += bringBack; }
          if (st.total < 0) { sumAmThucTe1 += st.total; if (isPaid) sumThucThu1 += Math.abs(st.total); }

          const noteText = st.total < 0 ? (isPaid ? "Đã nộp" : "Chưa nộp") : (st.total > 0 ? (isPaid ? "Đã nhận" : "Chưa nhận quỹ") : "");
          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";

          summaryRowsHtml1 += renderComponent('minigame1.team-tab-tr-1', {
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

      const btcThuVeCalculated1 = sumAmThucTe1 + sumBringBack1;
      const quyCon1 = sumThucThu1 - Math.abs(btcThuVeCalculated1);

      const html = renderComponent('minigame1.team-tab', {
        matchesPlayedCount, totalMatches, wincountA, totalScoreA,
        diffClass_totalScoreA: ((totalScoreA - totalScoreB) > 0 ? 'number-pos' : ((totalScoreA - totalScoreB) < 0 ? 'number-neg' : 'number-zero')),
        diffText_totalScoreA: ((totalScoreA - totalScoreB) > 0 ? `+${totalScoreA - totalScoreB}` : (totalScoreA - totalScoreB)),
        statusA, wincountB, totalScoreB,
        diffClass_totalScoreB: ((totalScoreB - totalScoreA) > 0 ? 'number-pos' : ((totalScoreB - totalScoreA) < 0 ? 'number-neg' : 'number-zero')),
        diffText_totalScoreB: ((totalScoreB - totalScoreA) > 0 ? `+${totalScoreB - totalScoreA}` : (totalScoreB - totalScoreA)),
        statusB,
        mini1TeamA_length: mini1TeamA.length,
        mini1TeamA_rows: mini1TeamA.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#15803d';
          return renderComponent('minigame1.team-tab-div-1', { color, index_plus1: (index + 1), v, index });
        }).join(''),
        mini1TeamB_length: mini1TeamB.length,
        mini1TeamB_rows: mini1TeamB.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#0369a1';
          return renderComponent('minigame1.team-tab-div-2', { color, index_plus1: (index + 1), v, index });
        }).join(''),
        renderKeoSelectDropdown: renderKeoSelectDropdown(mini1KeoMode, 'changeMini1KeoMode'),
        freeKeoHeader: (mini1KeoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        miniGame1Matches_rows: (mini1TeamA.length > 0 && mini1TeamB.length > 0 ? miniGame1Matches.map((m, idx) => {
          const sA = parseScoreVal(m.scoreA);
          const sB = parseScoreVal(m.scoreB);
          let resText = "-";
          let matchStatusHtml = renderComponent('minigame1.team-tab-span-5');

          if (!Number.isNaN(sA) && !Number.isNaN(sB)) {
            matchStatusHtml = renderComponent('minigame1.team-tab-span-6');
            if (sA > sB) resText = "<span class='number-pos'>Đội A</span>";
            else if (sB > sA) resText = "<span style='color:#0284c7; font-weight:bold;'>Đội B</span>";
            else resText = "Hòa";
          }

          const colorA1 = m.a1 ? VDV_COLORS[vdvs.indexOf(m.a1) % VDV_COLORS.length] : "#334155";
          const colorA2 = m.a2 ? VDV_COLORS[vdvs.indexOf(m.a2) % VDV_COLORS.length] : "#334155";
          const colorB1 = m.b1 ? VDV_COLORS[vdvs.indexOf(m.b1) % VDV_COLORS.length] : "#334155";
          const colorB2 = m.b2 ? VDV_COLORS[vdvs.indexOf(m.b2) % VDV_COLORS.length] : "#334155";

          let customKeoCell1 = "";
          if (mini1KeoMode === 'free') {
            customKeoCell1 = renderComponent('minigame1.team-tab-td-1', {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }

          return renderComponent('minigame1.team-tab-tr-2', {
            idx, m_id: m.id, m_category: m.category, colorA1,
            generateVdvOptionsHtml_m_a1_mini1TeamA: generateVdvOptionsHtml(m.a1, mini1TeamA),
            colorA2, generateVdvOptionsHtml_m_a2_mini1TeamA: generateVdvOptionsHtml(m.a2, mini1TeamA),
            m_scoreA: (m.scoreA ?? ''), m_scoreB: (m.scoreB ?? ''), colorB1,
            generateVdvOptionsHtml_m_b1_mini1TeamB: generateVdvOptionsHtml(m.b1, mini1TeamB),
            colorB2, generateVdvOptionsHtml_m_b2_mini1TeamB: generateVdvOptionsHtml(m.b2, mini1TeamB),
            customKeoCell1, matchStatusHtml, resText
          });
        }).join('') : ''),
        summaryRowsHtml1,
        sumBringBack1: (sumBringBack1 > 0 ? `+${sumBringBack1}` : sumBringBack1),
        btcThuVeCalculated1: (btcThuVeCalculated1 > 0 ? `+${btcThuVeCalculated1}` : btcThuVeCalculated1),
        sumThucThu1,
        quyCon1: (quyCon1 > 0 ? `+${quyCon1}` : quyCon1)
      });

      container.innerHTML = colorizeHamText(html);
    }
