// ==========================================================================
// MINIGAME 1C: SUB 2 (MINIGAME 20/10)
// ==========================================================================
    const minigame2010Matches = [
      { id: 1, code: "M01", teamAKey: "nam_1", teamBKey: "nam_2", type: "Nam - Nam", group: "Nam Cao" },
      { id: 2, code: "M02", teamAKey: "nu_1", teamBKey: "nu_2", type: "Nữ - Nữ (Đơn)", group: "Nữ Đơn" },
      { id: 3, code: "M03", teamAKey: "nam_3", teamBKey: "nam_3", type: "Nam - Nam", group: "Nam Cân" },
      { id: 4, code: "M04", teamAKey: "nam_4", teamBKey: "nam_5", type: "Nam - Nam", group: "Nam Thấp" },
      { id: 5, code: "M05", teamAKey: "nam_1", teamBKey: "nam_3", type: "Nam - Nam", group: "Nam Cao" },
      { id: 6, code: "M06", teamAKey: "nu_1", teamBKey: "nam_1", type: "Nam - Nữ", group: "Hỗn Hợp" },
      { id: 7, code: "M07", teamAKey: "nam_2", teamBKey: "nam_4", type: "Nam - Nam", group: "Chéo Hạng" },
      { id: 8, code: "M08", teamAKey: "nu_2_doi", teamBKey: "nu_1_doi", type: "Nữ - Nữ (Đôi)", group: "Nữ Đôi" },
      { id: 9, code: "M09", teamAKey: "nam_3", teamBKey: "nam_5", type: "Nam - Nam", group: "Chéo Hạng" },
      { id: 10, code: "M10", teamAKey: "nam_1", teamBKey: "nam_2", type: "Nam - Nam", group: "Nam Cao" },
      { id: 11, code: "M11", teamAKey: "nam_4", teamBKey: "nam_4", type: "Nam - Nam", group: "Nam Thấp" },
      { id: 12, code: "M12", teamAKey: "nu_2", teamBKey: "nam_3", type: "Nam - Nữ", group: "Hỗn Hợp" },
      { id: 13, code: "M13", teamAKey: "nam_2", teamBKey: "nam_3", type: "Nam - Nam", group: "Nam Cao" },
      { id: 14, code: "M14", teamAKey: "nam_5", teamBKey: "nam_5", type: "Nam - Nam", group: "Nam Thấp" },
      { id: 15, code: "M15", teamAKey: "nu_1", teamBKey: "nam_2", type: "Nam - Nữ", group: "Hỗn Hợp" },
      { id: 16, code: "M16", teamAKey: "nam_1", teamBKey: "nam_5", type: "Nam - Nam", group: "Chéo Hạng" },
      { id: 17, code: "M17", teamAKey: "nam_3", teamBKey: "nam_4", type: "Nam - Nam", group: "Chéo Hạng" }
    ];

    let mini1Sub2TeamA = ["Tuấn La", "Phú Mỗ", "Tiến Thọ", "Châu Sĩ", "Long Diễn", "Vân Đình", "Minh Hạnh", "Cẩm Ly"];
    let mini1Sub2TeamB = ["Thành Sóc", "Trường Giang", "Trí Đỏ", "Lợi Trí", "Thanh Đàm", "Gà Tre", "Minh Vượng", "Hải Hà"];
    let mini1Sub2KeoMode = "default";
    let mini1Sub2Payment = {};
    let miniGame1Sub2Matches = [];

    function buildRosterFromTeams(teamA, teamB) {
      let malesA = teamA.filter(name => (players.find(x => x.name === name)?.gender ?? 'Nam') === 'Nam');
      let femalesA = teamA.filter(name => !malesA.includes(name));
      let malesB = teamB.filter(name => (players.find(x => x.name === name)?.gender ?? 'Nam') === 'Nam');
      let femalesB = teamB.filter(name => !malesB.includes(name));
      while (malesA.length < 5) malesA.push(""); while (femalesA.length < 3) femalesA.push("");
      while (malesB.length < 5) malesB.push(""); while (femalesB.length < 3) femalesB.push("");
      return {
        nam_1: malesA[0], nam_2: malesA[1], nam_3: malesA[2], nam_4: malesA[3], nam_5: malesA[4],
        nu_1: femalesA[0], nu_2: femalesA[1], nu_1_doi: femalesB[0] || femalesA[0], nu_2_doi: femalesB[1] || femalesA[1]
      };
    }
    window.getCurrentRoster = () => buildRosterFromTeams(mini1Sub2TeamA, mini1Sub2TeamB);

    function generateDynamicSub2Matches() {
      const currentRoster = buildRosterFromTeams(mini1Sub2TeamA, mini1Sub2TeamB);
      if (!miniGame1Sub2Matches || miniGame1Sub2Matches.length < 17) {
        miniGame1Sub2Matches = minigame2010Matches.map(match => ({
          id: match.id, code: match.code, category: match.type, group: match.group,
          a1: currentRoster[match.teamAKey] || "", a2: "", scoreA: "", scoreB: "",
          b1: currentRoster[match.teamBKey] || "", b2: "", customWin: 5, customLose: -15
        }));
      } else {
        miniGame1Sub2Matches = cloneMiniMatches(miniGame1Sub2Matches);
        miniGame1Sub2Matches.forEach((m, idx) => {
          const matchInfo = minigame2010Matches[idx];
          if (matchInfo) {
            if (!m.a1) m.a1 = currentRoster[matchInfo.teamAKey] || "";
            if (!m.b1) m.b1 = currentRoster[matchInfo.teamBKey] || "";
            if (!m.category) m.category = matchInfo.type;
          }
        });
      }
    }

    function toggleSub2Payment(payKey) {
      if (!isAdminVerified) return alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
      mini1Sub2Payment[payKey] = !mini1Sub2Payment[payKey]; triggerSyncSave(); renderCurrentTab();
    }
    function changeSub2KeoMode(mode) { mini1Sub2KeoMode = mode; triggerSyncSave(); renderCurrentTab(); }
    function updateSub2MatchKeo(idx, field, val) { if (miniGame1Sub2Matches[idx]) { miniGame1Sub2Matches[idx][field] = val; triggerSyncSave(); renderCurrentTab(); } }
    function addSub2Match() { miniGame1Sub2Matches.push({ id: miniGame1Sub2Matches.length + 1, category: "Đôi Nam Nữ", a1: "", a2: "", scoreA: "", scoreB: "", b1: "", b2: "", customWin: 5, customLose: -15 }); triggerSyncSave(); renderCurrentTab(); }
    function deleteSub2Match(idx) { if (confirm(`Bạn có chắc muốn xóa Trận ${idx + 1}?`)) { miniGame1Sub2Matches.splice(idx, 1); miniGame1Sub2Matches.forEach((m, i) => m.id = i + 1); triggerSyncSave(); renderCurrentTab(); } }
    function updateSub2Field(idx, field, val) { miniGame1Sub2Matches[idx][field] = val; triggerSyncSave(); renderCurrentTab(); }
    function updateSub2VdvField(idx, field, val) { miniGame1Sub2Matches[idx][field] = val; triggerSyncSave(); renderCurrentTab(); }

    function addSub2Vdv(team) {
      const vdvName = prompt(`Nhập tên VĐV thêm vào Team ${team}:`);
      if (vdvName && vdvName.trim() !== "") {
        const name = vdvName.trim();
        if (team === 'A') { if (mini1Sub2TeamB.includes(name)) return alert("⚠️ VĐV này đã có trong Team B!"); if (!mini1Sub2TeamA.includes(name)) mini1Sub2TeamA.push(name); }
        else { if (mini1Sub2TeamA.includes(name)) return alert("⚠️ VĐV này đã có trong Team A!"); if (!mini1Sub2TeamB.includes(name)) mini1Sub2TeamB.push(name); }
        if (!vdvs.includes(name)) { players.push({ id: players.length + 1, name, gender: "Nam" }); syncVdvsFromPlayers(); }
        triggerSyncSave(); renderCurrentTab();
      }
    }

    function editSub2Vdv(team, oldName) {
      const newName = prompt(`Sửa tên VĐV "${oldName}":`, oldName);
      if (newName && newName.trim() !== "" && newName.trim() !== oldName) {
        const trimmed = newName.trim();
        if (team === 'A') { const idx = mini1Sub2TeamA.indexOf(oldName); if (idx !== -1) mini1Sub2TeamA[idx] = trimmed; }
        else { const idx = mini1Sub2TeamB.indexOf(oldName); if (idx !== -1) mini1Sub2TeamB[idx] = trimmed; }
        miniGame1Sub2Matches.forEach(m => { if (m.a1 === oldName) m.a1 = trimmed; if (m.a2 === oldName) m.a2 = trimmed; if (m.b1 === oldName) m.b1 = trimmed; if (m.b2 === oldName) m.b2 = trimmed; });
        const pObj = players.find(p => p.name === oldName); if (pObj) pObj.name = trimmed;
        syncVdvsFromPlayers(); triggerSyncSave(); renderCurrentTab();
      }
    }

    function removeSub2Vdv(team, name) {
      if (confirm(`Xóa VĐV ${name} khỏi Team ${team}?`)) {
        if (team === 'A') mini1Sub2TeamA = mini1Sub2TeamA.filter(v => v !== name);
        else mini1Sub2TeamB = mini1Sub2TeamB.filter(v => v !== name);
        miniGame1Sub2Matches.forEach(m => { if (m.a1 === name) m.a1 = ""; if (m.a2 === name) m.a2 = ""; if (m.b1 === name) m.b1 = ""; if (m.b2 === name) m.b2 = ""; });
        triggerSyncSave(); renderCurrentTab();
      }
    }

    function moveSub2Vdv(team, index, direction) {
      const list = team === 'A' ? mini1Sub2TeamA : mini1Sub2TeamB;
      const targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      [list[index], list[targetIdx]] = [list[targetIdx], list[index]];
      triggerSyncSave(); renderCurrentTab();
    }

    function renderMiniGame1Sub2Tab(container) {
      generateDynamicSub2Matches();
      const comp = computeOpenStats(miniGame1Sub2Matches, mini1Sub2TeamA, mini1Sub2TeamB, mini1Sub2KeoMode);
      const { winA: winA2, winB: winB2, scoreAAll: scoreAAll2, scoreBAll: scoreBAll2, playedCount: playedCount2 } = comp;
      const totalM2 = miniGame1Sub2Matches.length;
      const isCompletedAll2 = (playedCount2 === totalM2 && totalM2 > 0);
      const statusA2 = winA2 > winB2 ? (isCompletedAll2 ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC") : (winB2 > winA2 ? (isCompletedAll2 ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : (isCompletedAll2 ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA"));
      const statusB2 = winB2 > winA2 ? (isCompletedAll2 ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC") : (winA2 > winB2 ? (isCompletedAll2 ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : (isCompletedAll2 ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA"));

      let sumBringBack2 = 0, sumThucThu2 = 0, sumAmThucTe2 = 0, summaryRowsHtml2 = "";
      comp.allVdvs.forEach(v => {
        const st = comp.stats[v];
        if (st && st.played > 0) {
          const payKey = `sub2_${v}`;
          const isPaid = mini1Sub2Payment[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';
          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack2 += bringBack; }
          if (st.total < 0) { sumAmThucTe2 += st.total; if (isPaid) sumThucThu2 += Math.abs(st.total); }
          const noteText = st.total < 0 ? (isPaid ? "Đã nộp" : "Chưa nộp") : (st.total > 0 ? (isPaid ? "Đã nhận" : "Chưa nhận quỹ") : "");
          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";
          summaryRowsHtml2 += renderComponent('minigame1.sub2-tab-tr-1', {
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

      const btcThuVeCalculated2 = sumAmThucTe2 + sumBringBack2;
      const quyCon2 = sumThucThu2 - Math.abs(btcThuVeCalculated2);

      const html = renderComponent('minigame1.sub2-tab', {
        titlesConfig_subSub2: titlesConfig.subSub2,
        playedCount2, totalM2, winA2, scoreAAll2,
        diffClass_scoreAAll2: ((scoreAAll2 - scoreBAll2) > 0 ? 'number-pos' : ((scoreAAll2 - scoreBAll2) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreAAll2: ((scoreAAll2 - scoreBAll2) > 0 ? `+${scoreAAll2 - scoreBAll2}` : (scoreAAll2 - scoreBAll2)),
        statusA2, winB2, scoreBAll2,
        diffClass_scoreBAll2: ((scoreBAll2 - scoreAAll2) > 0 ? 'number-pos' : ((scoreBAll2 - scoreAAll2) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreBAll2: ((scoreBAll2 - scoreAAll2) > 0 ? `+${scoreBAll2 - scoreAAll2}` : (scoreBAll2 - scoreAAll2)),
        statusB2,
        mini1Sub2TeamA_length: mini1Sub2TeamA.length,
        mini1Sub2TeamA_rows: mini1Sub2TeamA.map((v, index) => renderComponent('minigame1.sub2-tab-div-1', { color: vdvs.indexOf(v) !== -1 ? VDV_COLORS[vdvs.indexOf(v) % VDV_COLORS.length] : '#15803d', index_plus1: index + 1, v, index })).join(''),
        mini1Sub2TeamB_length: mini1Sub2TeamB.length,
        mini1Sub2TeamB_rows: mini1Sub2TeamB.map((v, index) => renderComponent('minigame1.sub2-tab-div-2', { color: vdvs.indexOf(v) !== -1 ? VDV_COLORS[vdvs.indexOf(v) % VDV_COLORS.length] : '#0369a1', index_plus1: index + 1, v, index })).join(''),
        renderKeoSelectDropdown: renderKeoSelectDropdown(mini1Sub2KeoMode, 'changeSub2KeoMode'),
        freeKeoHeader: (mini1Sub2KeoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        miniGame1Sub2Matches_rows: (mini1Sub2TeamA.length > 0 && mini1Sub2TeamB.length > 0 ? miniGame1Sub2Matches.map((m, idx) => {
          const sA = parseScoreVal(m.scoreA), sB = parseScoreVal(m.scoreB);
          let resText = "-", matchStatusHtml = renderComponent('minigame1.sub2-tab-span-5');
          if (!Number.isNaN(sA) && !Number.isNaN(sB)) {
            matchStatusHtml = renderComponent('minigame1.sub2-tab-span-6');
            resText = sA > sB ? "<span class='number-pos'>Đội A</span>" : (sB > sA ? "<span style='color:#0284c7; font-weight:bold;'>Đội B</span>" : "Hòa");
          }
          const customKeoCell = mini1Sub2KeoMode === 'free' ? renderComponent('minigame1.sub2-tab-td-1', { m_customWin_or_default: m.customWin ?? 5, idx, m_customLose_or_default: m.customLose ?? -15 }) : "";
          return renderComponent('minigame1.sub2-tab-tr-2', {
            idx, m_id: m.id, m_category: m.category,
            colorA1: m.a1 ? VDV_COLORS[vdvs.indexOf(m.a1) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_a1_mini1Sub2TeamA: generateVdvOptionsHtml(m.a1, mini1Sub2TeamA),
            colorA2: m.a2 ? VDV_COLORS[vdvs.indexOf(m.a2) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_a2_mini1Sub2TeamA: generateVdvOptionsHtml(m.a2, mini1Sub2TeamA),
            m_scoreA: m.scoreA ?? '', m_scoreB: m.scoreB ?? '',
            colorB1: m.b1 ? VDV_COLORS[vdvs.indexOf(m.b1) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_b1_mini1Sub2TeamB: generateVdvOptionsHtml(m.b1, mini1Sub2TeamB),
            colorB2: m.b2 ? VDV_COLORS[vdvs.indexOf(m.b2) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_b2_mini1Sub2TeamB: generateVdvOptionsHtml(m.b2, mini1Sub2TeamB),
            customKeoCell, matchStatusHtml, resText
          });
        }).join('') : ''),
        summaryRowsHtml2,
        sumBringBack2: sumBringBack2 > 0 ? `+${sumBringBack2}` : sumBringBack2,
        btcThuVeCalculated2: btcThuVeCalculated2 > 0 ? `+${btcThuVeCalculated2}` : btcThuVeCalculated2,
        sumThucThu2,
        quyCon2: quyCon2 > 0 ? `+${quyCon2}` : quyCon2
      });
      container.innerHTML = colorizeHamText(html);
    }
