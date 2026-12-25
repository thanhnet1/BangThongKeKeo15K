// ==========================================================================
// MINIGAME 1B: SUB 1 (HOÀ LẠC)
// ==========================================================================
    let mini1Sub1TeamA = ["Tuấn La", "Phú Mỗ", "Tiến Thọ", "Châu Sĩ", "Long Diễn", "Vân Đình", "Minh Hạnh", "Cẩm Ly"];
    let mini1Sub1TeamB = ["Thành Sóc", "Trường Giang", "Trí Đỏ", "Lợi Trí", "Thanh Đàm", "Gà Tre", "Minh Vượng", "Hải Hà"];
    let mini1Sub1KeoMode = "default";
    let mini1Sub1Payment = {};
    let miniGame1Sub1Matches = [];

    function generateDynamicSub1Matches() {
      let malesA = mini1Sub1TeamA.filter(name => {
        const p = players.find(x => x.name === name);
        return p ? p.gender === 'Nam' : true;
      });
      let femalesA = mini1Sub1TeamA.filter(name => !malesA.includes(name));
      let malesB = mini1Sub1TeamB.filter(name => {
        const p = players.find(x => x.name === name);
        return p ? p.gender === 'Nam' : true;
      });
      let femalesB = mini1Sub1TeamB.filter(name => !malesB.includes(name));

      while (malesA.length < 5) malesA.push(""); if (malesA.length > 5) malesA = malesA.slice(0, 5);
      while (femalesA.length < 3) femalesA.push(""); if (femalesA.length > 3) femalesA = femalesA.slice(0, 3);
      while (malesB.length < 5) malesB.push(""); if (malesB.length > 5) malesB = malesB.slice(0, 5);
      while (femalesB.length < 3) femalesB.push(""); if (femalesB.length > 3) femalesB = femalesB.slice(0, 3);

      const templateRaw = [
        { cat: "Đôi Nam Nữ", a1: malesA[0], a2: femalesA[0], b1: malesB[0], b2: femalesB[0] },
        { cat: "Đôi Nam Nữ", a1: malesA[1], a2: femalesA[1], b1: malesB[1], b2: femalesB[1] },
        { cat: "Đôi Nam",     a1: malesA[2], a2: femalesA[3], b1: malesB[2], b2: femalesB[3] },
        { cat: "Đôi Nam",     a1: malesA[0], a2: femalesA[4], b1: malesB[0], b2: femalesB[4] },
        { cat: "Đôi Nam Nữ", a1: malesA[2], a2: femalesA[2], b1: malesB[2], b2: femalesB[2] },
        { cat: "Đôi Nam Nữ", a1: malesA[3], a2: femalesA[0], b1: malesB[3], b2: femalesB[0] },
        { cat: "Đôi Nam",     a1: malesA[1], a2: femalesA[2], b1: malesB[1], b2: femalesB[2] },
        { cat: "Đôi Nam Nữ", a1: malesA[4], a2: femalesA[1], b1: malesB[4], b2: femalesB[1] },
        { cat: "Đôi Nam",     a1: malesA[0], a2: femalesA[3], b1: malesB[0], b2: femalesB[3] },
        { cat: "Đôi Nam Nữ", a1: malesA[1], a2: femalesA[2], b1: malesB[1], b2: femalesB[2] },
        { cat: "Đôi Nam Nữ", a1: malesA[0], a2: femalesA[1], b1: malesB[0], b2: femalesB[1] },
        { cat: "Đôi Nam",     a1: malesA[2], a2: femalesA[4], b1: malesB[2], b2: femalesB[4] },
        { cat: "Đôi Nam Nữ", a1: malesA[3], a2: femalesA[2], b1: malesB[3], b2: femalesB[2] },
        { cat: "Đôi Nam Nữ", a1: malesA[1], a2: femalesA[0], b1: malesB[1], b2: femalesB[0] },
        { cat: "Đôi Nam",     a1: malesA[0], a2: femalesA[1], b1: malesB[0], b2: femalesB[1] },
        { cat: "Đôi Nam Nữ", a1: malesA[4], a2: femalesA[0], b1: malesB[4], b2: femalesB[0] },
        { cat: "Đôi Nam",     a1: malesA[3], a2: femalesA[4], b1: malesB[3], b2: femalesB[4] },
        { cat: "Đôi Nam Nữ", a1: malesA[2], a2: femalesA[1], b1: malesB[2], b2: femalesB[1] },
        { cat: "Đôi Nam",     a1: malesA[0], a2: femalesA[2], b1: malesB[0], b2: femalesB[2] },
        { cat: "Đôi Nam Nữ", a1: malesA[1], a2: femalesA[2], b1: malesB[1], b2: femalesB[2] },
        { cat: "Đôi Nam",     a1: malesA[3], a2: femalesA[1], b1: malesB[3], b2: femalesB[1] }
      ];

      miniGame1Sub1Matches = templateRaw.map((t, idx) => {
        const existing = miniGame1Sub1Matches[idx];
        return {
          id: idx + 1,
          category: t.cat,
          a1: existing && existing.a1 !== undefined ? existing.a1 : t.a1,
          a2: existing && existing.a2 !== undefined ? existing.a2 : t.a2,
          scoreA: existing ? existing.scoreA : "",
          scoreB: existing ? existing.scoreB : "",
          b1: existing && existing.b1 !== undefined ? existing.b1 : t.b1,
          b2: existing && existing.b2 !== undefined ? existing.b2 : t.b2,
          customWin: existing ? (existing.customWin !== undefined ? existing.customWin : 5) : 5,
          customLose: existing ? (existing.customLose !== undefined ? existing.customLose : -15) : -15
        };
      });
    }

    function toggleSub1Payment(payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
        return;
      }
      mini1Sub1Payment[payKey] = !mini1Sub1Payment[payKey];
      triggerSyncSave();
      renderCurrentTab();
    }

    function changeSub1KeoMode(mode) { mini1Sub1KeoMode = mode; triggerSyncSave(); renderCurrentTab(); }
    function updateSub1MatchKeo(idx, field, val) { if (miniGame1Sub1Matches[idx]) { miniGame1Sub1Matches[idx][field] = val; triggerSyncSave(); renderCurrentTab(); } }
    function updateSub1MatchVdv(idx, field, val) { if (miniGame1Sub1Matches[idx]) { miniGame1Sub1Matches[idx][field] = val; triggerSyncSave(); renderCurrentTab(); } }
    function updateSub1Field(idx, field, val) { miniGame1Sub1Matches[idx][field] = val; triggerSyncSave(); renderCurrentTab(); }

    function addSub1Vdv(team) {
      const vdvName = prompt(`Nhập tên VĐV thêm vào Team ${team}:`);
      if (vdvName && vdvName.trim() !== "") {
        const name = vdvName.trim();
        if (team === 'A') {
          if (mini1Sub1TeamB.includes(name)) return alert("⚠️ VĐV này đã có trong Team B!");
          if (!mini1Sub1TeamA.includes(name)) mini1Sub1TeamA.push(name);
        } else {
          if (mini1Sub1TeamA.includes(name)) return alert("⚠️ VĐV này đã có trong Team A!");
          if (!mini1Sub1TeamB.includes(name)) mini1Sub1TeamB.push(name);
        }
        if (!vdvs.includes(name)) { players.push({ id: players.length + 1, name, gender: "Nam" }); syncVdvsFromPlayers(); }
        generateDynamicSub1Matches(); triggerSyncSave(); renderCurrentTab();
      }
    }

    function editSub1Vdv(team, oldName) {
      const newName = prompt(`Sửa tên VĐV "${oldName}":`, oldName);
      if (newName && newName.trim() !== "" && newName.trim() !== oldName) {
        const trimmed = newName.trim();
        if (team === 'A') { const idx = mini1Sub1TeamA.indexOf(oldName); if (idx !== -1) mini1Sub1TeamA[idx] = trimmed; }
        else { const idx = mini1Sub1TeamB.indexOf(oldName); if (idx !== -1) mini1Sub1TeamB[idx] = trimmed; }
        const pObj = players.find(p => p.name === oldName);
        if (pObj) pObj.name = trimmed;
        syncVdvsFromPlayers(); generateDynamicSub1Matches(); triggerSyncSave(); renderCurrentTab();
      }
    }

    function removeSub1Vdv(team, name) {
      if (confirm(`Xóa VĐV ${name} khỏi Team ${team}?`)) {
        if (team === 'A') mini1Sub1TeamA = mini1Sub1TeamA.filter(v => v !== name);
        else mini1Sub1TeamB = mini1Sub1TeamB.filter(v => v !== name);
        generateDynamicSub1Matches(); triggerSyncSave(); renderCurrentTab();
      }
    }

    function moveSub1Vdv(team, index, direction) {
      const list = team === 'A' ? mini1Sub1TeamA : mini1Sub1TeamB;
      const targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      [list[index], list[targetIdx]] = [list[targetIdx], list[index]];
      generateDynamicSub1Matches(); triggerSyncSave(); renderCurrentTab();
    }

    function renderMiniGame1Sub1Tab(container) {
      generateDynamicSub1Matches();
      const comp = computeOpenStats(miniGame1Sub1Matches, mini1Sub1TeamA, mini1Sub1TeamB, mini1Sub1KeoMode);
      const { winA, winB, scoreAAll, scoreBAll, playedCount } = comp;
      const totalM = miniGame1Sub1Matches.length;
      const isCompletedAll = (playedCount === totalM && totalM > 0);
      const statusA = winA > winB ? (isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC") : (winB > winA ? (isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : (isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA"));
      const statusB = winB > winA ? (isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC") : (winA > winB ? (isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : (isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA"));

      let sumBringBack = 0, sumThucThu = 0, sumAmThucTe = 0, summaryRowsHtml = "";
      comp.allVdvs.forEach(v => {
        const st = comp.stats[v];
        if (st && st.played > 0) {
          const payKey = `sub1_${v}`;
          const isPaid = mini1Sub1Payment[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';
          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack += bringBack; }
          if (st.total < 0) { sumAmThucTe += st.total; if (isPaid) sumThucThu += Math.abs(st.total); }
          const noteText = st.total < 0 ? (isPaid ? "Đã nộp" : "Chưa nộp") : (st.total > 0 ? (isPaid ? "Đã nhận" : "Chưa nhận quỹ") : "");
          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";
          summaryRowsHtml += renderComponent('minigame1.sub1-tab-tr-1', {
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

      const html = renderComponent('minigame1.sub1-tab', {
        titlesConfig_subSub1: titlesConfig.subSub1,
        playedCount, totalM, winA, scoreAAll,
        diffClass_scoreAAll: ((scoreAAll - scoreBAll) > 0 ? 'number-pos' : ((scoreAAll - scoreBAll) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreAAll: ((scoreAAll - scoreBAll) > 0 ? `+${scoreAAll - scoreBAll}` : (scoreAAll - scoreBAll)),
        statusA, winB, scoreBAll,
        diffClass_scoreBAll: ((scoreBAll - scoreAAll) > 0 ? 'number-pos' : ((scoreBAll - scoreAAll) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreBAll: ((scoreBAll - scoreAAll) > 0 ? `+${scoreBAll - scoreAAll}` : (scoreBAll - scoreAAll)),
        statusB,
        mini1Sub1TeamA_length: mini1Sub1TeamA.length,
        mini1Sub1TeamA_rows: mini1Sub1TeamA.map((v, index) => renderComponent('minigame1.sub1-tab-div-1', { color: vdvs.indexOf(v) !== -1 ? VDV_COLORS[vdvs.indexOf(v) % VDV_COLORS.length] : '#15803d', index_plus1: index + 1, v, index })).join(''),
        mini1Sub1TeamB_length: mini1Sub1TeamB.length,
        mini1Sub1TeamB_rows: mini1Sub1TeamB.map((v, index) => renderComponent('minigame1.sub1-tab-div-2', { color: vdvs.indexOf(v) !== -1 ? VDV_COLORS[vdvs.indexOf(v) % VDV_COLORS.length] : '#0369a1', index_plus1: index + 1, v, index })).join(''),
        renderKeoSelectDropdown: renderKeoSelectDropdown(mini1Sub1KeoMode, 'changeSub1KeoMode'),
        freeKeoHeader: (mini1Sub1KeoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        miniGame1Sub1Matches_rows: (mini1Sub1TeamA.length > 0 && mini1Sub1TeamB.length > 0 ? miniGame1Sub1Matches.map((m, idx) => {
          const sA = parseScoreVal(m.scoreA), sB = parseScoreVal(m.scoreB);
          let resText = "-", matchStatusHtml = renderComponent('minigame1.sub1-tab-span-5');
          if (!Number.isNaN(sA) && !Number.isNaN(sB)) {
            matchStatusHtml = renderComponent('minigame1.sub1-tab-span-6');
            resText = sA > sB ? "<span class='number-pos'>Đội A</span>" : (sB > sA ? "<span style='color:#0284c7; font-weight:bold;'>Đội B</span>" : "Hòa");
          }
          const customKeoCell = mini1Sub1KeoMode === 'free' ? renderComponent('minigame1.sub1-tab-td-1', { m_customWin_or_default: m.customWin ?? 5, idx, m_customLose_or_default: m.customLose ?? -15 }) : "";
          return renderComponent('minigame1.sub1-tab-tr-2', {
            m_id: m.id, m_category: m.category,
            colorA1: m.a1 ? VDV_COLORS[vdvs.indexOf(m.a1) % VDV_COLORS.length] : "#334155", idx,
            generateVdvOptionsHtml_m_a1_mini1Sub1TeamA: generateVdvOptionsHtml(m.a1, mini1Sub1TeamA),
            colorA2: m.a2 ? VDV_COLORS[vdvs.indexOf(m.a2) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_a2_mini1Sub1TeamA: generateVdvOptionsHtml(m.a2, mini1Sub1TeamA),
            m_scoreA: m.scoreA ?? '', m_scoreB: m.scoreB ?? '',
            colorB1: m.b1 ? VDV_COLORS[vdvs.indexOf(m.b1) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_b1_mini1Sub1TeamB: generateVdvOptionsHtml(m.b1, mini1Sub1TeamB),
            colorB2: m.b2 ? VDV_COLORS[vdvs.indexOf(m.b2) % VDV_COLORS.length] : "#334155",
            generateVdvOptionsHtml_m_b2_mini1Sub1TeamB: generateVdvOptionsHtml(m.b2, mini1Sub1TeamB),
            customKeoCell, matchStatusHtml, resText
          });
        }).join('') : ''),
        summaryRowsHtml,
        sumBringBack: sumBringBack > 0 ? `+${sumBringBack}` : sumBringBack,
        btcThuVeCalculated: btcThuVeCalculated > 0 ? `+${btcThuVeCalculated}` : btcThuVeCalculated,
        sumThucThu,
        quyCon: quyCon > 0 ? `+${quyCon}` : quyCon
      });
      container.innerHTML = colorizeHamText(html);
    }
