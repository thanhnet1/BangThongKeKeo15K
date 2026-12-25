// ==========================================================================
// MODULE 08: MINIGAME 1 (Team A/B chính, Minigame 20/10, Minigame Hoà Lạc, Mini Game Open 1 & 2)
// ==========================================================================
/* ████████████████ MODULE MINIGAME1 · MINIGAME 1 ████████████████ */
/* ▼▼▼ KHỐI [MINIGAME1-CLONE-HELPER] ▼▼▼ BẮT ĐẦU */
    function cloneMiniMatches(matches) {
      return (matches || []).map((m, idx) => ({
        id: m.id !== undefined ? m.id : idx + 1,
        code: m.code || `M${String(idx + 1).padStart(2, '0')}`,
        round: m.round,
        court: m.court || "",
        category: m.category || "Đôi Nam Nữ",
        group: m.group || "",
        pairLabel: m.pairLabel || "",
        r1: m.r1 || "",
        r2: m.r2 || "",
        a1: m.a1 || "",
        a2: m.a2 || "",
        scoreA: m.scoreA ?? "",
        scoreB: m.scoreB ?? "",
        b1: m.b1 || "",
        b2: m.b2 || "",
        customWin: m.customWin !== undefined ? m.customWin : 5,
        customLose: m.customLose !== undefined ? m.customLose : -15
      }));
    }
    window.cloneMiniMatches = cloneMiniMatches;

    function persistOpenLocal(openKey) {
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      try {
        localStorage.setItem(`cmtd_mini1_${openKey}`, JSON.stringify({
          updatedAt: Date.now(),
          teamA: cfg.getTeamA(),
          teamB: cfg.getTeamB(),
          keoMode: cfg.getKeo(),
          payment: cfg.getPayment(),
          matches: cfg.getMatches()
        }));
      } catch (e) {}
    }

    function restoreOpenLocal(openKey) {
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      try {
        const raw = localStorage.getItem(`cmtd_mini1_${openKey}`);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.teamA) && parsed.teamA.length > 0) cfg.setTeamA(parsed.teamA);
        if (Array.isArray(parsed.teamB) && parsed.teamB.length > 0) cfg.setTeamB(parsed.teamB);
        if (parsed.keoMode) cfg.setKeo(parsed.keoMode);
        if (parsed.payment && typeof parsed.payment === 'object') {
          const target = cfg.getPayment();
          Object.keys(target).forEach(k => delete target[k]);
          Object.assign(target, parsed.payment);
        }
        if (Array.isArray(parsed.matches) && parsed.matches.length > 0) {
          cfg.setMatches(parsed.matches);
        }
      } catch (e) {}
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-CLONE-HELPER] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-TEAM-DATA] ▼▼▼ BẮT ĐẦU */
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
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-TEAM-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-TEAM-FUNCS] ▼▼▼ BẮT ĐẦU */
    function triggerSyncSave() {
      if (typeof window.saveDataToFirestore === "function") {
        window.saveDataToFirestore();
      }
      if (typeof window.autoBackupTick === "function") {
        window.autoBackupTick("minigame1");
      }
    }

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
      const newId = miniGame1Matches.length + 1;
      miniGame1Matches.push({
        id: newId, category: "Trận tự chọn", a1: "", a2: "", scoreA: "", scoreB: "", b1: "", b2: "", customWin: 5, customLose: -15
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
          players.push({ id: players.length + 1, name: name, gender: "Nam" });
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
          let idx = mini1TeamA.indexOf(oldName);
          if (idx !== -1) mini1TeamA[idx] = trimmed;
        } else {
          let idx = mini1TeamB.indexOf(oldName);
          if (idx !== -1) mini1TeamB[idx] = trimmed;
        }
        miniGame1Matches.forEach(m => {
          if (m.a1 === oldName) m.a1 = trimmed;
          if (m.a2 === oldName) m.a2 = trimmed;
          if (m.b1 === oldName) m.b1 = trimmed;
          if (m.b2 === oldName) m.b2 = trimmed;
        });
        let pObj = players.find(p => p.name === oldName);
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
      let list = team === 'A' ? mini1TeamA : mini1TeamB;
      let targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      let temp = list[index];
      list[index] = list[targetIdx];
      list[targetIdx] = temp;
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
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-TEAM-FUNCS] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-TEAM-TAB] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame1Tab(container) {
      let wincountA = 0, wincountB = 0, totalScoreA = 0, totalScoreB = 0, matchesPlayedCount = 0;

      miniGame1Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        if (!isNaN(sA) && !isNaN(sB)) {
          matchesPlayedCount++;
          totalScoreA += sA;
          totalScoreB += sB;
          if (sA > sB) wincountA++;
          else if (sB > sA) wincountB++;
        }
      });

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

      let allMini1Vdvs = Array.from(new Set([...mini1TeamA, ...mini1TeamB]));
      let mini1Stats = {};
      allMini1Vdvs.forEach(v => { mini1Stats[v] = { played: 0, winK: 0, loseK: 0, total: 0 }; });

      miniGame1Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        let { winAmt, loseAmt } = getMiniKeoValues(mini1KeoMode, m);

        if (!isNaN(sA) && !isNaN(sB)) {
          let teamAPair = [m.a1, m.a2].filter(Boolean);
          let teamBPair = [m.b1, m.b2].filter(Boolean);
          let isHam = (sA === 0 || sB === 0);
          let effWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          let effLose = isHam ? loseAmt * 2 : loseAmt;

          if (sA > sB) {
            teamAPair.forEach(v => { if (mini1Stats[v]) { mini1Stats[v].played++; mini1Stats[v].winK += effWin; mini1Stats[v].total += effWin; } });
            teamBPair.forEach(v => { if (mini1Stats[v]) { mini1Stats[v].played++; mini1Stats[v].loseK += effLose; mini1Stats[v].total += effLose; } });
          } else if (sB > sA) {
            teamBPair.forEach(v => { if (mini1Stats[v]) { mini1Stats[v].played++; mini1Stats[v].winK += effWin; mini1Stats[v].total += effWin; } });
            teamAPair.forEach(v => { if (mini1Stats[v]) { mini1Stats[v].played++; mini1Stats[v].loseK += effLose; mini1Stats[v].total += effLose; } });
          }
        }
      });

      let sumBringBack1 = 0, sumThucThu1 = 0, sumAmThucTe1 = 0;
      let summaryRowsHtml1 = "";

      allMini1Vdvs.forEach(v => {
        const st = mini1Stats[v];
        if (st && st.played > 0) {
          const payKey = `mini1_${v}`;
          const isPaid = mini1Payment[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack1 += bringBack; }
          if (st.total < 0) { sumAmThucTe1 += st.total; if (isPaid) sumThucThu1 += Math.abs(st.total); }

          let noteText = "";
          if (st.total < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
          } else if (st.total > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận quỹ";
          }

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

      let btcThuVeCalculated1 = sumAmThucTe1 + sumBringBack1;
      let quyCon1 = sumThucThu1 - Math.abs(btcThuVeCalculated1);

      let html = renderComponent('minigame1.team-tab', {
        matchesPlayedCount, totalMatches, wincountA, totalScoreA,
        diffClass_totalScoreA: ((totalScoreA - totalScoreB) > 0 ? 'number-pos' : ((totalScoreA - totalScoreB) < 0 ? 'number-neg' : 'number-zero')),
        diffText_totalScoreA: ((totalScoreA - totalScoreB) > 0 ? `+${totalScoreA - totalScoreB}` : (totalScoreA - totalScoreB)),
        statusA, wincountB, totalScoreB,
        diffClass_totalScoreB: ((totalScoreB - totalScoreA) > 0 ? 'number-pos' : ((totalScoreB - totalScoreA) < 0 ? 'number-neg' : 'number-zero')),
        diffText_totalScoreB: ((totalScoreB - totalScoreA) > 0 ? `+${totalScoreB - totalScoreA}` : (totalScoreB - totalScoreA)),
        statusB,
        mini1TeamA_length: mini1TeamA.length,
        mini1TeamA_rows: (mini1TeamA.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#15803d';
          return renderComponent('minigame1.team-tab-div-1', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        mini1TeamB_length: mini1TeamB.length,
        mini1TeamB_rows: (mini1TeamB.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#0369a1';
          return renderComponent('minigame1.team-tab-div-2', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        titlesConfig_subMini1: titlesConfig.subMini1,
        renderKeoSelectDropdown: (renderKeoSelectDropdown(mini1KeoMode, 'changeMini1KeoMode')),
        freeKeoHeader: (mini1KeoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        miniGame1Matches_rows: (mini1TeamA.length > 0 && mini1TeamB.length > 0 ? miniGame1Matches.map((m, idx) => {
          let sA = parseInt(m.scoreA);
          let sB = parseInt(m.scoreB);
          let resText = "-";
          let matchStatusHtml = renderComponent('minigame1.team-tab-span-5');

          if (!isNaN(sA) && !isNaN(sB)) {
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
            generateVdvOptionsHtml_m_a1_mini1TeamA: (generateVdvOptionsHtml(m.a1, mini1TeamA)),
            colorA2, generateVdvOptionsHtml_m_a2_mini1TeamA: (generateVdvOptionsHtml(m.a2, mini1TeamA)),
            m_scoreA: (m.scoreA ?? ''), m_scoreB: (m.scoreB ?? ''), colorB1,
            generateVdvOptionsHtml_m_b1_mini1TeamB: (generateVdvOptionsHtml(m.b1, mini1TeamB)),
            colorB2, generateVdvOptionsHtml_m_b2_mini1TeamB: (generateVdvOptionsHtml(m.b2, mini1TeamB)),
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
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-TEAM-TAB] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB1-DATA] ▼▼▼ BẮT ĐẦU */
    let mini1Sub1TeamA = ["Tuấn La", "Phú Mỗ", "Tiến Thọ", "Châu Sĩ", "Long Diễn", "Vân Đình", "Minh Hạnh", "Cẩm Ly"];
    let mini1Sub1TeamB = ["Thành Sóc", "Trường Giang", "Trí Đỏ", "Lợi Trí", "Thanh Đàm", "Gà Tre", "Minh Vượng", "Hải Hà"];
    let mini1Sub1KeoMode = "default";
    let mini1Sub1Payment = {};
    let miniGame1Sub1Matches = [];
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB1-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB1-FUNCS] ▼▼▼ BẮT ĐẦU */
    function generateDynamicSub1Matches() {
      let malesA = mini1Sub1TeamA.filter(name => {
        let p = players.find(x => x.name === name);
        return p ? p.gender === 'Nam' : true;
      });
      let femalesA = mini1Sub1TeamA.filter(name => !malesA.includes(name));

      let malesB = mini1Sub1TeamB.filter(name => {
        let p = players.find(x => x.name === name);
        return p ? p.gender === 'Nam' : true;
      });
      let femalesB = mini1Sub1TeamB.filter(name => !malesB.includes(name));

      while (malesA.length < 5) malesA.push(""); if (malesA.length > 5) malesA = malesA.slice(0, 5);
      while (femalesA.length < 3) femalesA.push(""); if (femalesA.length > 3) femalesA = femalesA.slice(0, 3);
      while (malesB.length < 5) malesB.push(""); if (malesB.length > 5) malesB = malesB.slice(0, 5);
      while (femalesB.length < 3) femalesB.push(""); if (femalesB.length > 3) femalesB = femalesB.slice(0, 3);

      let templateRaw = [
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
        let existing = miniGame1Sub1Matches[idx];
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

    function changeSub1KeoMode(mode) {
      mini1Sub1KeoMode = mode;
      triggerSyncSave();
      renderCurrentTab();
    }

    function updateSub1MatchKeo(idx, field, val) {
      if (miniGame1Sub1Matches[idx]) {
        miniGame1Sub1Matches[idx][field] = val;
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function updateSub1MatchVdv(idx, field, val) {
      if (miniGame1Sub1Matches[idx]) {
        miniGame1Sub1Matches[idx][field] = val;
        triggerSyncSave();
        renderCurrentTab();
      }
    }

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
        if (!vdvs.includes(name)) {
          players.push({ id: players.length + 1, name: name, gender: "Nam" });
          syncVdvsFromPlayers();
        }
        generateDynamicSub1Matches();
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function editSub1Vdv(team, oldName) {
      const newName = prompt(`Sửa tên VĐV "${oldName}":`, oldName);
      if (newName && newName.trim() !== "" && newName.trim() !== oldName) {
        const trimmed = newName.trim();
        if (team === 'A') {
          let idx = mini1Sub1TeamA.indexOf(oldName);
          if (idx !== -1) mini1Sub1TeamA[idx] = trimmed;
        } else {
          let idx = mini1Sub1TeamB.indexOf(oldName);
          if (idx !== -1) mini1Sub1TeamB[idx] = trimmed;
        }
        let pObj = players.find(p => p.name === oldName);
        if (pObj) pObj.name = trimmed;
        syncVdvsFromPlayers();
        generateDynamicSub1Matches();
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function removeSub1Vdv(team, name) {
      if (confirm(`Xóa VĐV ${name} khỏi Team ${team}?`)) {
        if (team === 'A') mini1Sub1TeamA = mini1Sub1TeamA.filter(v => v !== name);
        else mini1Sub1TeamB = mini1Sub1TeamB.filter(v => v !== name);
        generateDynamicSub1Matches();
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function moveSub1Vdv(team, index, direction) {
      let list = team === 'A' ? mini1Sub1TeamA : mini1Sub1TeamB;
      let targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      let temp = list[index];
      list[index] = list[targetIdx];
      list[targetIdx] = temp;
      generateDynamicSub1Matches();
      triggerSyncSave();
      renderCurrentTab();
    }

    function updateSub1Field(idx, field, val) {
      miniGame1Sub1Matches[idx][field] = val;
      triggerSyncSave();
      renderCurrentTab();
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB1-FUNCS] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB1-TAB] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame1Sub1Tab(container) {
      generateDynamicSub1Matches();

      let winA = 0, winB = 0, scoreAAll = 0, scoreBAll = 0, playedCount = 0;

      miniGame1Sub1Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        if (!isNaN(sA) && !isNaN(sB)) {
          playedCount++;
          scoreAAll += sA;
          scoreBAll += sB;
          if (sA > sB) winA++;
          else if (sB > sA) winB++;
        }
      });

      const totalM = miniGame1Sub1Matches.length;
      const isCompletedAll = (playedCount === totalM && totalM > 0);
      let statusA = "", statusB = "";

      if (winA > winB) {
        statusA = isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusB = isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else if (winB > winA) {
        statusB = isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusA = isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else {
        statusA = isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
        statusB = isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
      }

      let allSub1Vdvs = Array.from(new Set([...mini1Sub1TeamA, ...mini1Sub1TeamB]));
      let sub1Stats = {};
      allSub1Vdvs.forEach(v => { sub1Stats[v] = { played: 0, winK: 0, loseK: 0, total: 0 }; });

      miniGame1Sub1Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        let { winAmt, loseAmt } = getMiniKeoValues(mini1Sub1KeoMode, m);

        if (!isNaN(sA) && !isNaN(sB)) {
          let teamAPair = [m.a1, m.a2].filter(Boolean);
          let teamBPair = [m.b1, m.b2].filter(Boolean);
          let isHam = (sA === 0 || sB === 0);
          let effWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          let effLose = isHam ? loseAmt * 2 : loseAmt;

          if (sA > sB) {
            teamAPair.forEach(v => { if (sub1Stats[v]) { sub1Stats[v].played++; sub1Stats[v].winK += effWin; sub1Stats[v].total += effWin; } });
            teamBPair.forEach(v => { if (sub1Stats[v]) { sub1Stats[v].played++; sub1Stats[v].loseK += effLose; sub1Stats[v].total += effLose; } });
          } else if (sB > sA) {
            teamBPair.forEach(v => { if (sub1Stats[v]) { sub1Stats[v].played++; sub1Stats[v].winK += effWin; sub1Stats[v].total += effWin; } });
            teamAPair.forEach(v => { if (sub1Stats[v]) { sub1Stats[v].played++; sub1Stats[v].loseK += effLose; sub1Stats[v].total += effLose; } });
          }
        }
      });

      let sumBringBack = 0, sumThucThu = 0, sumAmThucTe = 0;
      let summaryRowsHtml = "";

      allSub1Vdvs.forEach(v => {
        const st = sub1Stats[v];
        if (st && st.played > 0) {
          const payKey = `sub1_${v}`;
          const isPaid = mini1Sub1Payment[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack += bringBack; }
          if (st.total < 0) { sumAmThucTe += st.total; if (isPaid) sumThucThu += Math.abs(st.total); }

          let noteText = "";
          if (st.total < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
          } else if (st.total > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận quỹ";
          }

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

      let btcThuVeCalculated = sumAmThucTe + sumBringBack;
      let quyCon = sumThucThu - Math.abs(btcThuVeCalculated);

      let html = renderComponent('minigame1.sub1-tab', {
        titlesConfig_subSub1: titlesConfig.subSub1,
        playedCount, totalM, winA, scoreAAll,
        diffClass_scoreAAll: ((scoreAAll - scoreBAll) > 0 ? 'number-pos' : ((scoreAAll - scoreBAll) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreAAll: ((scoreAAll - scoreBAll) > 0 ? `+${scoreAAll - scoreBAll}` : (scoreAAll - scoreBAll)),
        statusA, winB, scoreBAll,
        diffClass_scoreBAll: ((scoreBAll - scoreAAll) > 0 ? 'number-pos' : ((scoreBAll - scoreAAll) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreBAll: ((scoreBAll - scoreAAll) > 0 ? `+${scoreBAll - scoreAAll}` : (scoreBAll - scoreAAll)),
        statusB,
        mini1Sub1TeamA_length: mini1Sub1TeamA.length,
        mini1Sub1TeamA_rows: (mini1Sub1TeamA.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#15803d';
          return renderComponent('minigame1.sub1-tab-div-1', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        mini1Sub1TeamB_length: mini1Sub1TeamB.length,
        mini1Sub1TeamB_rows: (mini1Sub1TeamB.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#0369a1';
          return renderComponent('minigame1.sub1-tab-div-2', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        renderKeoSelectDropdown: (renderKeoSelectDropdown(mini1Sub1KeoMode, 'changeSub1KeoMode')),
        freeKeoHeader: (mini1Sub1KeoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        miniGame1Sub1Matches_rows: (mini1Sub1TeamA.length > 0 && mini1Sub1TeamB.length > 0 ? miniGame1Sub1Matches.map((m, idx) => {
          let sA = parseInt(m.scoreA);
          let sB = parseInt(m.scoreB);
          let resText = "-";
          let matchStatusHtml = renderComponent('minigame1.sub1-tab-span-5');

          if (!isNaN(sA) && !isNaN(sB)) {
            matchStatusHtml = renderComponent('minigame1.sub1-tab-span-6');
            if (sA > sB) resText = "<span class='number-pos'>Đội A</span>";
            else if (sB > sA) resText = "<span style='color:#0284c7; font-weight:bold;'>Đội B</span>";
            else resText = "Hòa";
          }

          const colorA1 = m.a1 ? VDV_COLORS[vdvs.indexOf(m.a1) % VDV_COLORS.length] : "#334155";
          const colorA2 = m.a2 ? VDV_COLORS[vdvs.indexOf(m.a2) % VDV_COLORS.length] : "#334155";
          const colorB1 = m.b1 ? VDV_COLORS[vdvs.indexOf(m.b1) % VDV_COLORS.length] : "#334155";
          const colorB2 = m.b2 ? VDV_COLORS[vdvs.indexOf(m.b2) % VDV_COLORS.length] : "#334155";

          let customKeoCell = "";
          if (mini1Sub1KeoMode === 'free') {
            customKeoCell = renderComponent('minigame1.sub1-tab-td-1', {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }

          return renderComponent('minigame1.sub1-tab-tr-2', {
            m_id: m.id, m_category: m.category, colorA1, idx,
            generateVdvOptionsHtml_m_a1_mini1Sub1TeamA: (generateVdvOptionsHtml(m.a1, mini1Sub1TeamA)),
            colorA2, generateVdvOptionsHtml_m_a2_mini1Sub1TeamA: (generateVdvOptionsHtml(m.a2, mini1Sub1TeamA)),
            m_scoreA: (m.scoreA ?? ''), m_scoreB: (m.scoreB ?? ''), colorB1,
            generateVdvOptionsHtml_m_b1_mini1Sub1TeamB: (generateVdvOptionsHtml(m.b1, mini1Sub1TeamB)),
            colorB2, generateVdvOptionsHtml_m_b2_mini1Sub1TeamB: (generateVdvOptionsHtml(m.b2, mini1Sub1TeamB)),
            customKeoCell, matchStatusHtml, resText
          });
        }).join('') : ''),
        summaryRowsHtml,
        sumBringBack: (sumBringBack > 0 ? `+${sumBringBack}` : sumBringBack),
        btcThuVeCalculated: (btcThuVeCalculated > 0 ? `+${btcThuVeCalculated}` : btcThuVeCalculated),
        sumThucThu,
        quyCon: (quyCon > 0 ? `+${quyCon}` : quyCon)
      });

      container.innerHTML = colorizeHamText(html);
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB1-TAB] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB2-DATA] ▼▼▼ BẮT ĐẦU */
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
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB2-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB2-FUNCS] ▼▼▼ BẮT ĐẦU */
    function buildRosterFromTeams(teamA, teamB) {
      let malesA = teamA.filter(name => {
        let p = players.find(x => x.name === name);
        return p ? p.gender === 'Nam' : true;
      });
      let femalesA = teamA.filter(name => !malesA.includes(name));

      let malesB = teamB.filter(name => {
        let p = players.find(x => x.name === name);
        return p ? p.gender === 'Nam' : true;
      });
      let femalesB = teamB.filter(name => !malesB.includes(name));

      while (malesA.length < 5) malesA.push("");
      while (femalesA.length < 3) femalesA.push("");
      while (malesB.length < 5) malesB.push("");
      while (femalesB.length < 3) femalesB.push("");

      return {
        "nam_1": malesA[0], "nam_2": malesA[1], "nam_3": malesA[2], "nam_4": malesA[3], "nam_5": malesA[4],
        "nu_1": femalesA[0], "nu_2": femalesA[1], "nu_1_doi": femalesB[0] || femalesA[0], "nu_2_doi": femalesB[1] || femalesA[1]
      };
    }

    window.getCurrentRoster = function() {
      return buildRosterFromTeams(mini1Sub2TeamA, mini1Sub2TeamB);
    };

    function generateDynamicSub2Matches() {
      const currentRoster = buildRosterFromTeams(mini1Sub2TeamA, mini1Sub2TeamB);

      if (!miniGame1Sub2Matches || miniGame1Sub2Matches.length < 17) {
        miniGame1Sub2Matches = minigame2010Matches.map((match) => ({
          id: match.id,
          code: match.code,
          category: match.type,
          group: match.group,
          a1: currentRoster[match.teamAKey] || "",
          a2: "",
          scoreA: "",
          scoreB: "",
          b1: currentRoster[match.teamBKey] || "",
          b2: "",
          customWin: 5,
          customLose: -15
        }));
      } else {
        miniGame1Sub2Matches = cloneMiniMatches(miniGame1Sub2Matches);
        miniGame1Sub2Matches.forEach((m, idx) => {
          if (minigame2010Matches[idx]) {
            const matchInfo = minigame2010Matches[idx];
            if (!m.a1) m.a1 = currentRoster[matchInfo.teamAKey] || "";
            if (!m.b1) m.b1 = currentRoster[matchInfo.teamBKey] || "";
            if (!m.category) m.category = matchInfo.type;
          }
        });
      }
    }

    function toggleSub2Payment(payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
        return;
      }
      mini1Sub2Payment[payKey] = !mini1Sub2Payment[payKey];
      triggerSyncSave();
      renderCurrentTab();
    }

    function changeSub2KeoMode(mode) {
      mini1Sub2KeoMode = mode;
      triggerSyncSave();
      renderCurrentTab();
    }

    function updateSub2MatchKeo(idx, field, val) {
      if (miniGame1Sub2Matches[idx]) {
        miniGame1Sub2Matches[idx][field] = val;
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function addSub2Match() {
      const newId = miniGame1Sub2Matches.length + 1;
      miniGame1Sub2Matches.push({
        id: newId, category: "Đôi Nam Nữ", a1: "", a2: "", scoreA: "", scoreB: "", b1: "", b2: "", customWin: 5, customLose: -15
      });
      triggerSyncSave();
      renderCurrentTab();
    }

    function deleteSub2Match(idx) {
      if (confirm(`Bạn có chắc muốn xóa Trận ${idx + 1}?`)) {
        miniGame1Sub2Matches.splice(idx, 1);
        miniGame1Sub2Matches.forEach((m, i) => m.id = i + 1);
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function addSub2Vdv(team) {
      const vdvName = prompt(`Nhập tên VĐV thêm vào Team ${team}:`);
      if (vdvName && vdvName.trim() !== "") {
        const name = vdvName.trim();
        if (team === 'A') {
          if (mini1Sub2TeamB.includes(name)) return alert("⚠️ VĐV này đã có trong Team B!");
          if (!mini1Sub2TeamA.includes(name)) mini1Sub2TeamA.push(name);
        } else {
          if (mini1Sub2TeamA.includes(name)) return alert("⚠️ VĐV này đã có trong Team A!");
          if (!mini1Sub2TeamB.includes(name)) mini1Sub2TeamB.push(name);
        }
        if (!vdvs.includes(name)) {
          players.push({ id: players.length + 1, name: name, gender: "Nam" });
          syncVdvsFromPlayers();
        }
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function editSub2Vdv(team, oldName) {
      const newName = prompt(`Sửa tên VĐV "${oldName}":`, oldName);
      if (newName && newName.trim() !== "" && newName.trim() !== oldName) {
        const trimmed = newName.trim();
        if (team === 'A') {
          let idx = mini1Sub2TeamA.indexOf(oldName);
          if (idx !== -1) mini1Sub2TeamA[idx] = trimmed;
        } else {
          let idx = mini1Sub2TeamB.indexOf(oldName);
          if (idx !== -1) mini1Sub2TeamB[idx] = trimmed;
        }
        miniGame1Sub2Matches.forEach(m => {
          if (m.a1 === oldName) m.a1 = trimmed;
          if (m.a2 === oldName) m.a2 = trimmed;
          if (m.b1 === oldName) m.b1 = trimmed;
          if (m.b2 === oldName) m.b2 = trimmed;
        });
        let pObj = players.find(p => p.name === oldName);
        if (pObj) pObj.name = trimmed;
        syncVdvsFromPlayers();
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function removeSub2Vdv(team, name) {
      if (confirm(`Xóa VĐV ${name} khỏi Team ${team}?`)) {
        if (team === 'A') mini1Sub2TeamA = mini1Sub2TeamA.filter(v => v !== name);
        else mini1Sub2TeamB = mini1Sub2TeamB.filter(v => v !== name);
        miniGame1Sub2Matches.forEach(m => {
          if (m.a1 === name) m.a1 = "";
          if (m.a2 === name) m.a2 = "";
          if (m.b1 === name) m.b1 = "";
          if (m.b2 === name) m.b2 = "";
        });
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function moveSub2Vdv(team, index, direction) {
      let list = team === 'A' ? mini1Sub2TeamA : mini1Sub2TeamB;
      let targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      let temp = list[index];
      list[index] = list[targetIdx];
      list[targetIdx] = temp;
      triggerSyncSave();
      renderCurrentTab();
    }

    function updateSub2Field(idx, field, val) {
      miniGame1Sub2Matches[idx][field] = val;
      triggerSyncSave();
      renderCurrentTab();
    }

    function updateSub2VdvField(idx, field, val) {
      miniGame1Sub2Matches[idx][field] = val;
      triggerSyncSave();
      renderCurrentTab();
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB2-FUNCS] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB2-TAB] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame1Sub2Tab(container) {
      generateDynamicSub2Matches();

      let winA2 = 0, winB2 = 0, scoreAAll2 = 0, scoreBAll2 = 0, playedCount2 = 0;

      miniGame1Sub2Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        if (!isNaN(sA) && !isNaN(sB)) {
          playedCount2++;
          scoreAAll2 += sA;
          scoreBAll2 += sB;
          if (sA > sB) winA2++;
          else if (sB > sA) winB2++;
        }
      });

      const totalM2 = miniGame1Sub2Matches.length;
      const isCompletedAll2 = (playedCount2 === totalM2 && totalM2 > 0);
      let statusA2 = "", statusB2 = "";

      if (winA2 > winB2) {
        statusA2 = isCompletedAll2 ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusB2 = isCompletedAll2 ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else if (winB2 > winA2) {
        statusB2 = isCompletedAll2 ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusA2 = isCompletedAll2 ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else {
        statusA2 = isCompletedAll2 ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
        statusB2 = isCompletedAll2 ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
      }

      let allSub2Vdvs = Array.from(new Set([...mini1Sub2TeamA, ...mini1Sub2TeamB]));
      let sub2Stats = {};
      allSub2Vdvs.forEach(v => { sub2Stats[v] = { played: 0, winK: 0, loseK: 0, total: 0 }; });

      miniGame1Sub2Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        let { winAmt, loseAmt } = getMiniKeoValues(mini1Sub2KeoMode, m);

        if (!isNaN(sA) && !isNaN(sB)) {
          let teamAPair = [m.a1, m.a2].filter(Boolean);
          let teamBPair = [m.b1, m.b2].filter(Boolean);
          let isHam = (sA === 0 || sB === 0);
          let effWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          let effLose = isHam ? loseAmt * 2 : loseAmt;

          if (sA > sB) {
            teamAPair.forEach(v => { if (sub2Stats[v]) { sub2Stats[v].played++; sub2Stats[v].winK += effWin; sub2Stats[v].total += effWin; } });
            teamBPair.forEach(v => { if (sub2Stats[v]) { sub2Stats[v].played++; sub2Stats[v].loseK += effLose; sub2Stats[v].total += effLose; } });
          } else if (sB > sA) {
            teamBPair.forEach(v => { if (sub2Stats[v]) { sub2Stats[v].played++; sub2Stats[v].winK += effWin; sub2Stats[v].total += effWin; } });
            teamAPair.forEach(v => { if (sub2Stats[v]) { sub2Stats[v].played++; sub2Stats[v].loseK += effLose; sub2Stats[v].total += effLose; } });
          }
        }
      });

      let sumBringBack2 = 0, sumThucThu2 = 0, sumAmThucTe2 = 0;
      let summaryRowsHtml2 = "";

      allSub2Vdvs.forEach(v => {
        const st = sub2Stats[v];
        if (st && st.played > 0) {
          const payKey = `sub2_${v}`;
          const isPaid = mini1Sub2Payment[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack2 += bringBack; }
          if (st.total < 0) { sumAmThucTe2 += st.total; if (isPaid) sumThucThu2 += Math.abs(st.total); }

          let noteText = "";
          if (st.total < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
          } else if (st.total > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận quỹ";
          }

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

      let btcThuVeCalculated2 = sumAmThucTe2 + sumBringBack2;
      let quyCon2 = sumThucThu2 - Math.abs(btcThuVeCalculated2);

      let html = renderComponent('minigame1.sub2-tab', {
        titlesConfig_subSub2: titlesConfig.subSub2,
        playedCount2, totalM2, winA2, scoreAAll2,
        diffClass_scoreAAll2: ((scoreAAll2 - scoreBAll2) > 0 ? 'number-pos' : ((scoreAAll2 - scoreBAll2) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreAAll2: ((scoreAAll2 - scoreBAll2) > 0 ? `+${scoreAAll2 - scoreBAll2}` : (scoreAAll2 - scoreBAll2)),
        statusA2, winB2, scoreBAll2,
        diffClass_scoreBAll2: ((scoreBAll2 - scoreAAll2) > 0 ? 'number-pos' : ((scoreBAll2 - scoreAAll2) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreBAll2: ((scoreBAll2 - scoreAAll2) > 0 ? `+${scoreBAll2 - scoreAAll2}` : (scoreBAll2 - scoreAAll2)),
        statusB2,
        mini1Sub2TeamA_length: mini1Sub2TeamA.length,
        mini1Sub2TeamA_rows: (mini1Sub2TeamA.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#15803d';
          return renderComponent('minigame1.sub2-tab-div-1', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        mini1Sub2TeamB_length: mini1Sub2TeamB.length,
        mini1Sub2TeamB_rows: (mini1Sub2TeamB.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#0369a1';
          return renderComponent('minigame1.sub2-tab-div-2', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        renderKeoSelectDropdown: (renderKeoSelectDropdown(mini1Sub2KeoMode, 'changeSub2KeoMode')),
        freeKeoHeader: (mini1Sub2KeoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        miniGame1Sub2Matches_rows: (mini1Sub2TeamA.length > 0 && mini1Sub2TeamB.length > 0 ? miniGame1Sub2Matches.map((m, idx) => {
          let sA = parseInt(m.scoreA);
          let sB = parseInt(m.scoreB);
          let resText = "-";
          let matchStatusHtml = renderComponent('minigame1.sub2-tab-span-5');

          if (!isNaN(sA) && !isNaN(sB)) {
            matchStatusHtml = renderComponent('minigame1.sub2-tab-span-6');
            if (sA > sB) resText = "<span class='number-pos'>Đội A</span>";
            else if (sB > sA) resText = "<span style='color:#0284c7; font-weight:bold;'>Đội B</span>";
            else resText = "Hòa";
          }

          const colorA1 = m.a1 ? VDV_COLORS[vdvs.indexOf(m.a1) % VDV_COLORS.length] : "#334155";
          const colorA2 = m.a2 ? VDV_COLORS[vdvs.indexOf(m.a2) % VDV_COLORS.length] : "#334155";
          const colorB1 = m.b1 ? VDV_COLORS[vdvs.indexOf(m.b1) % VDV_COLORS.length] : "#334155";
          const colorB2 = m.b2 ? VDV_COLORS[vdvs.indexOf(m.b2) % VDV_COLORS.length] : "#334155";

          let customKeoCell = "";
          if (mini1Sub2KeoMode === 'free') {
            customKeoCell = renderComponent('minigame1.sub2-tab-td-1', {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }

          return renderComponent('minigame1.sub2-tab-tr-2', {
            idx, m_id: m.id, m_category: m.category, colorA1,
            generateVdvOptionsHtml_m_a1_mini1Sub2TeamA: (generateVdvOptionsHtml(m.a1, mini1Sub2TeamA)),
            colorA2, generateVdvOptionsHtml_m_a2_mini1Sub2TeamA: (generateVdvOptionsHtml(m.a2, mini1Sub2TeamA)),
            m_scoreA: (m.scoreA ?? ''), m_scoreB: (m.scoreB ?? ''), colorB1,
            generateVdvOptionsHtml_m_b1_mini1Sub2TeamB: (generateVdvOptionsHtml(m.b1, mini1Sub2TeamB)),
            colorB2, generateVdvOptionsHtml_m_b2_mini1Sub2TeamB: (generateVdvOptionsHtml(m.b2, mini1Sub2TeamB)),
            customKeoCell, matchStatusHtml, resText
          });
        }).join('') : ''),
        summaryRowsHtml2,
        sumBringBack2: (sumBringBack2 > 0 ? `+${sumBringBack2}` : sumBringBack2),
        btcThuVeCalculated2: (btcThuVeCalculated2 > 0 ? `+${btcThuVeCalculated2}` : btcThuVeCalculated2),
        sumThucThu2,
        quyCon2: (quyCon2 > 0 ? `+${quyCon2}` : quyCon2)
      });

      container.innerHTML = colorizeHamText(html);
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB2-TAB] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-OPEN-DATA] · Minigame Tất Niên 2026 (open1) & Open 2 (28 trận / 14 lượt / 2 sân) ▼▼▼ BẮT ĐẦU */
    if (!titlesConfig.subOpen1) titlesConfig.subOpen1 = "Minigame Tất Niên 2026";
    if (!titlesConfig.subOpen2) titlesConfig.subOpen2 = "Mini Game Open 2";

    const DEFAULT_OPEN1_TEAM_A = [
      "Tiến Thọ", "Thanh Đàm", "Giang Tống", "Long Diễn",
      "Lợi Trì", "Hà Giấy", "Châu Sĩ", "Vân Đình", "Gà Tre"
    ];
    const DEFAULT_OPEN1_TEAM_B = [
      "Trí Đỏ", "Thành Ong", "Phú Mỗ", "Khoa Đăng",
      "Duy Phú", "Điền Chèm", "Tuấn La", "Quỳnh Cool", "Cẩm Ly"
    ];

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

    /* --- Dữ liệu Open 2: 9 hạng/team (7 nam + 2 nữ), 28 trận / 14 lượt / 2 sân --- */
    const DEFAULT_OPEN2_ROSTER_A = [
      { rankKey: "nam1", rankLabel: "Hạng 1", name: "Tiến Thọ", target: 7, color: "#1d4ed8" },
      { rankKey: "nam2", rankLabel: "Hạng 2", name: "Thanh Đàm", target: 7, color: "#7c3aed" },
      { rankKey: "nam3", rankLabel: "Hạng 3", name: "Giang Tống", target: 7, color: "#0284c7" },
      { rankKey: "nam4", rankLabel: "Hạng 4", name: "Long Diễn", target: 7, color: "#db2777" },
      { rankKey: "nam5", rankLabel: "Hạng 5", name: "Lợi Trì", target: 6, color: "#d97706" },
      { rankKey: "nam6", rankLabel: "Hạng 6", name: "Hà Giấy", target: 6, color: "#ea580c" },
      { rankKey: "nam7", rankLabel: "Hạng 7", name: "Châu Sĩ", target: 6, color: "#0d9488" },
      { rankKey: "nữ8",  rankLabel: "Hạng 8", name: "Vân Đình", target: 5, color: "#dc2626" },
      { rankKey: "nữ9",  rankLabel: "Hạng 9", name: "Gà Tre", target: 5, color: "#4f46e5" }
    ];
    window.DEFAULT_OPEN2_ROSTER_A = DEFAULT_OPEN2_ROSTER_A;

    const DEFAULT_OPEN2_ROSTER_B = [
      { rankKey: "nam1", rankLabel: "Hạng 1", name: "Trí Đỏ", target: 7, color: "#1d4ed8" },
      { rankKey: "nam2", rankLabel: "Hạng 2", name: "Thành Ong", target: 7, color: "#0f766e" },
      { rankKey: "nam3", rankLabel: "Hạng 3", name: "Phú Mỗ", target: 7, color: "#2563eb" },
      { rankKey: "nam4", rankLabel: "Hạng 4", name: "Khoa Đăng", target: 7, color: "#059669" },
      { rankKey: "nam5", rankLabel: "Hạng 5", name: "Duy Phú", target: 6, color: "#4338ca" },
      { rankKey: "nam6", rankLabel: "Hạng 6", name: "Điền Chèm", target: 6, color: "#6d28d9" },
      { rankKey: "nam7", rankLabel: "Hạng 7", name: "Tuấn La", target: 6, color: "#0369a1" },
      { rankKey: "nữ8",  rankLabel: "Hạng 8", name: "Quỳnh Cool", target: 5, color: "#0e7490" },
      { rankKey: "nữ9",  rankLabel: "Hạng 9", name: "Cẩm Ly", target: 5, color: "#9333ea" }
    ];
    window.DEFAULT_OPEN2_ROSTER_B = DEFAULT_OPEN2_ROSTER_B;

    const OPEN2_MATCH_TEMPLATE = [
      { id: 1,  round: 1,  court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 6 + Nam hạng 7", r1: "nam6", r2: "nam7" },
      { id: 2,  round: 1,  court: "Sân 2", category: "Đôi nam",    pairLabel: "Nam hạng 2 + Nam hạng 3", r1: "nam2", r2: "nam3" },
      { id: 3,  round: 2,  court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 4 + Nam hạng 5", r1: "nam4", r2: "nam5" },
      { id: 4,  round: 2,  court: "Sân 2", category: "Đôi nam nữ", pairLabel: "Nam hạng 1 + Nữ hạng 9",  r1: "nam1", r2: "nữ9"  },
      { id: 5,  round: 3,  court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 2 + Nam hạng 7", r1: "nam2", r2: "nam7" },
      { id: 6,  round: 3,  court: "Sân 2", category: "Đôi nam nữ", pairLabel: "Nam hạng 3 + Nữ hạng 8",  r1: "nam3", r2: "nữ8"  },
      { id: 7,  round: 4,  court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 1 + Nam hạng 6", r1: "nam1", r2: "nam6" },
      { id: 8,  round: 4,  court: "Sân 2", category: "Đôi nam nữ", pairLabel: "Nam hạng 4 + Nữ hạng 9",  r1: "nam4", r2: "nữ9"  },
      { id: 9,  round: 5,  court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 2 + Nam hạng 4", r1: "nam2", r2: "nam4" },
      { id: 10, round: 5,  court: "Sân 2", category: "Đôi nam",    pairLabel: "Nam hạng 3 + Nam hạng 5", r1: "nam3", r2: "nam5" },
      { id: 11, round: 6,  court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 1 + Nam hạng 7", r1: "nam1", r2: "nam7" },
      { id: 12, round: 6,  court: "Sân 2", category: "Đôi nam nữ", pairLabel: "Nam hạng 4 + Nữ hạng 8",  r1: "nam4", r2: "nữ8"  },
      { id: 13, round: 7,  court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 2 + Nam hạng 6", r1: "nam2", r2: "nam6" },
      { id: 14, round: 7,  court: "Sân 2", category: "Đôi nam nữ", pairLabel: "Nam hạng 3 + Nữ hạng 9",  r1: "nam3", r2: "nữ9"  },
      { id: 15, round: 8,  court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 1 + Nam hạng 4", r1: "nam1", r2: "nam4" },
      { id: 16, round: 8,  court: "Sân 2", category: "Đôi nam",    pairLabel: "Nam hạng 5 + Nam hạng 7", r1: "nam5", r2: "nam7" },
      { id: 17, round: 9,  court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 3 + Nam hạng 6", r1: "nam3", r2: "nam6" },
      { id: 18, round: 9,  court: "Sân 2", category: "Đôi nam nữ", pairLabel: "Nam hạng 2 + Nữ hạng 8",  r1: "nam2", r2: "nữ8"  },
      { id: 19, round: 10, court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 5 + Nam hạng 6", r1: "nam5", r2: "nam6" },
      { id: 20, round: 10, court: "Sân 2", category: "Đôi nam",    pairLabel: "Nam hạng 4 + Nam hạng 7", r1: "nam4", r2: "nam7" },
      { id: 21, round: 11, court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 1 + Nam hạng 3", r1: "nam1", r2: "nam3" },
      { id: 22, round: 11, court: "Sân 2", category: "Đôi nữ",     pairLabel: "Nữ hạng 8 + Nữ hạng 9",   r1: "nữ8",  r2: "nữ9"  },
      { id: 23, round: 12, court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 4 + Nam hạng 6", r1: "nam4", r2: "nam6" },
      { id: 24, round: 12, court: "Sân 2", category: "Đôi nam",    pairLabel: "Nam hạng 2 + Nam hạng 5", r1: "nam2", r2: "nam5" },
      { id: 25, round: 13, court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 3 + Nam hạng 7", r1: "nam3", r2: "nam7" },
      { id: 26, round: 13, court: "Sân 2", category: "Đôi nam nữ", pairLabel: "Nam hạng 1 + Nữ hạng 8",  r1: "nam1", r2: "nữ8"  },
      { id: 27, round: 14, court: "Sân 1", category: "Đôi nam",    pairLabel: "Nam hạng 1 + Nam hạng 5", r1: "nam1", r2: "nam5" },
      { id: 28, round: 14, court: "Sân 2", category: "Đôi nam nữ", pairLabel: "Nam hạng 2 + Nữ hạng 9",  r1: "nam2", r2: "nữ9"  }
    ];

    let mini1Open2RosterA = DEFAULT_OPEN2_ROSTER_A.map(x => Object.assign({}, x));
    let mini1Open2RosterB = DEFAULT_OPEN2_ROSTER_B.map(x => Object.assign({}, x));
    let mini1Open2TeamA = mini1Open2RosterA.map(x => x.name);
    let mini1Open2TeamB = mini1Open2RosterB.map(x => x.name);
    let mini1Open2KeoMode = "default";
    let mini1Open2Payment = {};
    let miniGame1Open2Matches = [];

    window.mini1Open2RosterA = mini1Open2RosterA;
    window.mini1Open2RosterB = mini1Open2RosterB;
    window.mini1Open2KeoMode = mini1Open2KeoMode;
    window.mini1Open2Payment = mini1Open2Payment;
    window.miniGame1Open2Matches = miniGame1Open2Matches;

    const OPEN_STATE_MAP = {
      open1: {
        getTeamA: () => mini1Open1TeamA,
        setTeamA: (v) => { mini1Open1TeamA = v.slice(); },
        getTeamB: () => mini1Open1TeamB,
        setTeamB: (v) => { mini1Open1TeamB = v.slice(); },
        getKeo: () => mini1Open1KeoMode,
        setKeo: (v) => { mini1Open1KeoMode = v; },
        getPayment: () => mini1Open1Payment,
        getMatches: () => miniGame1Open1Matches,
        setMatches: (v) => { miniGame1Open1Matches = cloneMiniMatches(v); },
        partPrefix: "open1-tab",
        payPrefix: "open1",
        titleKey: "subOpen1",
        defaultLabel: "Minigame Tất Niên 2026",
        changeKeoFnName: "changeOpen1KeoMode"
      },
      open2: {
        getTeamA: () => mini1Open2TeamA,
        setTeamA: (v) => { applyExternalOpen2Teams('A', v); },
        getTeamB: () => mini1Open2TeamB,
        setTeamB: (v) => { applyExternalOpen2Teams('B', v); },
        getKeo: () => mini1Open2KeoMode,
        setKeo: (v) => { mini1Open2KeoMode = v; },
        getPayment: () => mini1Open2Payment,
        getMatches: () => miniGame1Open2Matches,
        setMatches: (v) => { applyExternalOpen2Matches(v); },
        partPrefix: "open2-tab",
        payPrefix: "open2",
        titleKey: "subOpen2",
        defaultLabel: "Mini Game Open 2",
        changeKeoFnName: "changeOpen2KeoMode"
      }
    };
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-OPEN-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-OPEN-FUNCS] ▼▼▼ BẮT ĐẦU */
    function applyExternalOpen2Teams(team, list) {
      if (!Array.isArray(list) || list.length === 0) return;
      const base = team === 'A' ? DEFAULT_OPEN2_ROSTER_A : DEFAULT_OPEN2_ROSTER_B;
      const nextRoster = base.map((item, idx) => Object.assign({}, item, {
        name: (list[idx] !== undefined && String(list[idx]).trim() !== "") ? String(list[idx]).trim() : item.name
      }));
      if (team === 'A') {
        mini1Open2RosterA = nextRoster;
        window.mini1Open2RosterA = mini1Open2RosterA;
        mini1Open2TeamA = nextRoster.map(x => x.name);
      } else {
        mini1Open2RosterB = nextRoster;
        window.mini1Open2RosterB = mini1Open2RosterB;
        mini1Open2TeamB = nextRoster.map(x => x.name);
      }
      syncOpen2MatchesFromRoster(false);
    }

    function applyExternalOpen2Matches(matches) {
      if (!Array.isArray(matches) || matches.length < OPEN2_MATCH_TEMPLATE.length) {
        syncOpen2MatchesFromRoster(true);
        return;
      }
      miniGame1Open2Matches = cloneMiniMatches(matches).slice(0, OPEN2_MATCH_TEMPLATE.length);
      window.miniGame1Open2Matches = miniGame1Open2Matches;
      syncOpen2MatchesFromRoster(false);
    }

    function syncOpen2MatchesFromRoster(forceRebuild = false) {
      const mapA = {};
      const mapB = {};
      mini1Open2RosterA.forEach(item => { mapA[item.rankKey] = item.name; });
      mini1Open2RosterB.forEach(item => { mapB[item.rankKey] = item.name; });
      mini1Open2TeamA = mini1Open2RosterA.map(item => item.name);
      mini1Open2TeamB = mini1Open2RosterB.map(item => item.name);
      window.mini1Open2RosterA = mini1Open2RosterA;
      window.mini1Open2RosterB = mini1Open2RosterB;

      if (forceRebuild || !Array.isArray(miniGame1Open2Matches) || miniGame1Open2Matches.length !== OPEN2_MATCH_TEMPLATE.length) {
        miniGame1Open2Matches = OPEN2_MATCH_TEMPLATE.map(t => ({
          id: t.id,
          code: `M${String(t.id).padStart(2, '0')}`,
          round: t.round,
          court: t.court,
          category: t.category,
          group: `Lượt ${t.round}`,
          pairLabel: t.pairLabel,
          r1: t.r1,
          r2: t.r2,
          a1: mapA[t.r1] || "",
          a2: mapA[t.r2] || "",
          scoreA: "",
          scoreB: "",
          b1: mapB[t.r1] || "",
          b2: mapB[t.r2] || "",
          customWin: 5,
          customLose: -15
        }));
        window.miniGame1Open2Matches = miniGame1Open2Matches;
        return;
      }

      miniGame1Open2Matches.forEach((m, idx) => {
        const tpl = OPEN2_MATCH_TEMPLATE[idx];
        if (!tpl) return;
        m.id = tpl.id;
        m.code = `M${String(tpl.id).padStart(2, '0')}`;
        m.round = tpl.round;
        m.court = tpl.court;
        m.category = tpl.category;
        m.group = `Lượt ${tpl.round}`;
        m.pairLabel = tpl.pairLabel;
        m.r1 = tpl.r1;
        m.r2 = tpl.r2;
        m.a1 = mapA[tpl.r1] || "";
        m.a2 = mapA[tpl.r2] || "";
        m.b1 = mapB[tpl.r1] || "";
        m.b2 = mapB[tpl.r2] || "";
      });
      window.miniGame1Open2Matches = miniGame1Open2Matches;
    }
    window.syncOpen2MatchesFromRoster = syncOpen2MatchesFromRoster;

    function persistOpen2Local() {
      try {
        const payload = {
          updatedAt: Date.now(),
          rosterA: mini1Open2RosterA,
          rosterB: mini1Open2RosterB,
          teamA: mini1Open2TeamA,
          teamB: mini1Open2TeamB,
          keoMode: mini1Open2KeoMode,
          payment: mini1Open2Payment,
          matches: miniGame1Open2Matches
        };
        localStorage.setItem("cmtd_mini1_open2_v3", JSON.stringify(payload));
        if (typeof window.markOpen2Dirty === 'function') window.markOpen2Dirty();
        persistOpenLocal('open2');
      } catch (e) {}
    }

    function restoreOpen2Local() {
      try {
        const raw = localStorage.getItem("cmtd_mini1_open2_v3");
        if (!raw) {
          syncOpen2MatchesFromRoster(true);
          return;
        }
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.rosterA) && parsed.rosterA.length === 9) {
          mini1Open2RosterA = parsed.rosterA.map((item, idx) => Object.assign({}, DEFAULT_OPEN2_ROSTER_A[idx], item));
        }
        if (Array.isArray(parsed.rosterB) && parsed.rosterB.length === 9) {
          mini1Open2RosterB = parsed.rosterB.map((item, idx) => Object.assign({}, DEFAULT_OPEN2_ROSTER_B[idx], item));
        }
        if (parsed.keoMode) mini1Open2KeoMode = parsed.keoMode;
        if (parsed.payment && typeof parsed.payment === 'object') mini1Open2Payment = parsed.payment;
        if (Array.isArray(parsed.matches) && parsed.matches.length === OPEN2_MATCH_TEMPLATE.length) {
          miniGame1Open2Matches = cloneMiniMatches(parsed.matches);
        }
        window.mini1Open2RosterA = mini1Open2RosterA;
        window.mini1Open2RosterB = mini1Open2RosterB;
        window.mini1Open2KeoMode = mini1Open2KeoMode;
        window.mini1Open2Payment = mini1Open2Payment;
        window.miniGame1Open2Matches = miniGame1Open2Matches;
        syncOpen2MatchesFromRoster(false);
      } catch (e) {
        syncOpen2MatchesFromRoster(true);
      }
    }

    function updateOpen2RosterName(team, index, val) {
      const roster = team === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
      if (!roster[index]) return;
      const oldName = roster[index].name;
      const trimmed = (val || "").trim();
      roster[index].name = trimmed;
      if (trimmed && Array.isArray(vdvs) && !vdvs.includes(trimmed)) {
        players.push({ id: players.length + 1, name: trimmed, gender: roster[index].rankKey.startsWith("nữ") ? "Nữ" : "Nam" });
        syncVdvsFromPlayers();
      }
      if (oldName && mini1Open2Payment[`open2_${oldName}`] !== undefined && trimmed) {
        mini1Open2Payment[`open2_${trimmed}`] = mini1Open2Payment[`open2_${oldName}`];
      }
      syncOpen2MatchesFromRoster(false);
      persistOpen2Local();
      triggerSyncSave();
      renderCurrentTab();
    }

    function editOpen2RosterPrompt(team, index) {
      const roster = team === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
      if (!roster[index]) return;
      const current = roster[index].name || "";
      const next = prompt(`Sửa tên VĐV (${roster[index].rankLabel} - Team ${team}):`, current);
      if (next !== null && next.trim() !== "" && next.trim() !== current) {
        updateOpen2RosterName(team, index, next.trim());
      }
    }

    function moveOpen2Roster(team, index, direction) {
      const roster = team === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
      const targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= roster.length) return;
      // Hoán đổi tên & màu nhưng giữ rankKey/rankLabel/target đúng theo thứ hạng
      const tempName = roster[index].name;
      const tempColor = roster[index].color;
      roster[index].name = roster[targetIdx].name;
      roster[index].color = roster[targetIdx].color;
      roster[targetIdx].name = tempName;
      roster[targetIdx].color = tempColor;
      syncOpen2MatchesFromRoster(false);
      persistOpen2Local();
      triggerSyncSave();
      renderCurrentTab();
    }

    function clearOpen2Roster(team, index) {
      const roster = team === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
      if (!roster[index]) return;
      const name = roster[index].name || "(trống)";
      if (!confirm(`Xóa tên VĐV ${name} khỏi ${roster[index].rankLabel} (Team ${team})?`)) return;
      roster[index].name = "";
      syncOpen2MatchesFromRoster(false);
      persistOpen2Local();
      triggerSyncSave();
      renderCurrentTab();
    }

    function resetOpen2Roster() {
      if (!confirm("Khôi phục danh sách VĐV mặc định & 28 trận chuẩn của Mini Game Open 2?")) return;
      mini1Open2RosterA = DEFAULT_OPEN2_ROSTER_A.map(x => Object.assign({}, x));
      mini1Open2RosterB = DEFAULT_OPEN2_ROSTER_B.map(x => Object.assign({}, x));
      mini1Open2Payment = {};
      syncOpen2MatchesFromRoster(true);
      persistOpen2Local();
      triggerSyncSave();
      renderCurrentTab();
    }

    function ensureOpenMatches(openKey) {
      if (openKey === 'open2') {
        syncOpen2MatchesFromRoster(false);
        return;
      }
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      let list = cfg.getMatches();
      if (!Array.isArray(list) || list.length === 0) {
        if (openKey === 'open1') {
          cfg.setMatches(DEFAULT_OPEN1_MATCHES);
          return;
        }
        const roster = buildRosterFromTeams(cfg.getTeamA(), cfg.getTeamB());
        const initialMatches = minigame2010Matches.map((match) => ({
          id: match.id,
          code: match.code,
          category: match.type,
          group: match.group,
          a1: roster[match.teamAKey] || "",
          a2: "",
          scoreA: "",
          scoreB: "",
          b1: roster[match.teamBKey] || "",
          b2: "",
          customWin: 5,
          customLose: -15
        }));
        cfg.setMatches(initialMatches);
      }
    }

    function toggleOpenPayment(openKey, payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
        return;
      }
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      const paymentObj = cfg.getPayment();
      paymentObj[payKey] = !paymentObj[payKey];
      if (openKey === 'open2') persistOpen2Local();
      else persistOpenLocal(openKey);
      triggerSyncSave();
      renderCurrentTab();
    }

    function setOpenKeoMode(openKey, mode) {
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      cfg.setKeo(mode);
      if (openKey === 'open2') {
        mini1Open2KeoMode = mode;
        window.mini1Open2KeoMode = mode;
        persistOpen2Local();
      } else {
        persistOpenLocal(openKey);
      }
      triggerSyncSave();
      renderCurrentTab();
    }

    function updateOpenMatchKeo(openKey, idx, field, val) {
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      const list = cfg.getMatches();
      if (list[idx]) {
        list[idx][field] = val;
        if (openKey === 'open2') persistOpen2Local();
        else persistOpenLocal(openKey);
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function addOpenMatch(openKey) {
      if (openKey === 'open2') return alert("Lịch Open 2 cố định 28 trận (14 lượt × 2 sân) theo mẫu Excel.");
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      const list = cfg.getMatches();
      list.push({
        id: list.length + 1,
        category: "Đôi Nam Nữ",
        a1: "",
        a2: "",
        scoreA: "",
        scoreB: "",
        b1: "",
        b2: "",
        customWin: 5,
        customLose: -15
      });
      persistOpenLocal(openKey);
      triggerSyncSave();
      renderCurrentTab();
    }

    function deleteOpenMatch(openKey, idx) {
      if (openKey === 'open2') return alert("Lịch Open 2 cố định 28 trận theo mẫu Excel.");
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      const list = cfg.getMatches();
      if (list[idx] && confirm(`Bạn có chắc muốn xóa Trận ${idx + 1}?`)) {
        list.splice(idx, 1);
        list.forEach((m, i) => m.id = i + 1);
        persistOpenLocal(openKey);
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function addOpenVdv(openKey, team) {
      if (openKey === 'open2') return alert("Open 2 dùng 9 hạng cố định/team. Hãy sửa tên trực tiếp ở danh sách VĐV.");
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      const vdvName = prompt(`Nhập tên VĐV thêm vào Team ${team}:`);
      if (vdvName && vdvName.trim() !== "") {
        const name = vdvName.trim();
        const teamA = cfg.getTeamA();
        const teamB = cfg.getTeamB();
        if (team === 'A') {
          if (teamB.includes(name)) return alert("⚠️ VĐV này đã có trong Team B!");
          if (!teamA.includes(name)) cfg.setTeamA([...teamA, name]);
        } else {
          if (teamA.includes(name)) return alert("⚠️ VĐV này đã có trong Team A!");
          if (!teamB.includes(name)) cfg.setTeamB([...teamB, name]);
        }
        if (!vdvs.includes(name)) {
          players.push({ id: players.length + 1, name: name, gender: "Nam" });
          syncVdvsFromPlayers();
        }
        persistOpenLocal(openKey);
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function editOpenVdv(openKey, team, oldName) {
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      const newName = prompt(`Sửa tên VĐV "${oldName}":`, oldName);
      if (newName && newName.trim() !== "" && newName.trim() !== oldName) {
        const trimmed = newName.trim();
        if (openKey === 'open2') {
          const roster = team === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
          const idx = roster.findIndex(x => x.name === oldName);
          if (idx !== -1) {
            updateOpen2RosterName(team, idx, trimmed);
            return;
          }
        }
        if (team === 'A') {
          const nextA = cfg.getTeamA().map(x => x === oldName ? trimmed : x);
          cfg.setTeamA(nextA);
        } else {
          const nextB = cfg.getTeamB().map(x => x === oldName ? trimmed : x);
          cfg.setTeamB(nextB);
        }
        cfg.getMatches().forEach(m => {
          if (m.a1 === oldName) m.a1 = trimmed;
          if (m.a2 === oldName) m.a2 = trimmed;
          if (m.b1 === oldName) m.b1 = trimmed;
          if (m.b2 === oldName) m.b2 = trimmed;
        });
        const pObj = players.find(p => p.name === oldName);
        if (pObj) pObj.name = trimmed;
        syncVdvsFromPlayers();
        persistOpenLocal(openKey);
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function removeOpenVdv(openKey, team, name) {
      if (openKey === 'open2') return alert("Open 2 giữ đủ 9 hạng/team theo mẫu Excel.");
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      if (confirm(`Xóa VĐV ${name} khỏi Team ${team}?`)) {
        if (team === 'A') cfg.setTeamA(cfg.getTeamA().filter(v => v !== name));
        else cfg.setTeamB(cfg.getTeamB().filter(v => v !== name));
        cfg.getMatches().forEach(m => {
          if (m.a1 === name) m.a1 = "";
          if (m.a2 === name) m.a2 = "";
          if (m.b1 === name) m.b1 = "";
          if (m.b2 === name) m.b2 = "";
        });
        persistOpenLocal(openKey);
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    function moveOpenVdv(openKey, team, index, direction) {
      if (openKey === 'open2') return;
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      const list = (team === 'A' ? cfg.getTeamA() : cfg.getTeamB()).slice();
      const targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      const temp = list[index];
      list[index] = list[targetIdx];
      list[targetIdx] = temp;
      if (team === 'A') cfg.setTeamA(list);
      else cfg.setTeamB(list);
      persistOpenLocal(openKey);
      triggerSyncSave();
      renderCurrentTab();
    }

    function updateOpenField(openKey, idx, field, val) {
      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      const list = cfg.getMatches();
      if (list[idx]) {
        list[idx][field] = val;
        if (openKey === 'open2') persistOpen2Local();
        else persistOpenLocal(openKey);
        triggerSyncSave();
        renderCurrentTab();
      }
    }

    // Lưu tức thì khi đang gõ tỷ số (không mất focus), chỉ rerender khi đổi giá trị/blur
    function handleOpen2ScoreInput(idx, field, val) {
      if (!miniGame1Open2Matches[idx]) return;
      miniGame1Open2Matches[idx][field] = val === "" ? "" : String(Math.max(0, parseInt(val, 10) || 0));
      persistOpen2Local();
      triggerSyncSave();
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-OPEN-FUNCS] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-OPEN-TAB] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame1Open2ExcelTab(container) {
      syncOpen2MatchesFromRoster(false);

      const matches = miniGame1Open2Matches;
      let winA = 0, winB = 0, scoreAAll = 0, scoreBAll = 0, playedCount = 0;

      const allOpen2Vdvs = Array.from(new Set([
        ...mini1Open2RosterA.map(x => x.name),
        ...mini1Open2RosterB.map(x => x.name)
      ].filter(Boolean)));
      const open2Stats = {};
      allOpen2Vdvs.forEach(v => { open2Stats[v] = { played: 0, winK: 0, loseK: 0, total: 0 }; });

      matches.forEach(m => {
        const sA = parseInt(m.scoreA);
        const sB = parseInt(m.scoreB);
        if (!isNaN(sA) && !isNaN(sB)) {
          playedCount++;
          scoreAAll += sA;
          scoreBAll += sB;
          if (sA > sB) winA++;
          else if (sB > sA) winB++;

          const { winAmt, loseAmt } = getMiniKeoValues(mini1Open2KeoMode, m);
          const isHam = (sA === 0 || sB === 0);
          const effWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          const effLose = isHam ? loseAmt * 2 : loseAmt;
          const pairA = [m.a1, m.a2].filter(Boolean);
          const pairB = [m.b1, m.b2].filter(Boolean);
          if (sA > sB) {
            pairA.forEach(v => { if (open2Stats[v]) { open2Stats[v].played++; open2Stats[v].winK += effWin; open2Stats[v].total += effWin; } });
            pairB.forEach(v => { if (open2Stats[v]) { open2Stats[v].played++; open2Stats[v].loseK += effLose; open2Stats[v].total += effLose; } });
          } else if (sB > sA) {
            pairB.forEach(v => { if (open2Stats[v]) { open2Stats[v].played++; open2Stats[v].winK += effWin; open2Stats[v].total += effWin; } });
            pairA.forEach(v => { if (open2Stats[v]) { open2Stats[v].played++; open2Stats[v].loseK += effLose; open2Stats[v].total += effLose; } });
          }
        }
      });

      const diffA = scoreAAll - scoreBAll;
      const diffB = scoreBAll - scoreAAll;
      const isAllDone = playedCount === matches.length && matches.length > 0;

      const statusA = winA > winB
        ? (isAllDone ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC")
        : (winB > winA ? (isAllDone ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : "🤝 HÒA");
      const statusB = winB > winA
        ? (isAllDone ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC")
        : (winA > winB ? (isAllDone ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : "🤝 HÒA");

      const renderRosterCard = (roster, teamKey, title, headerBg, dotColor) => {
        const rows = roster.map((item, idx) => {
          const c = item.color || (teamKey === 'A' ? '#15803d' : '#0369a1');
          const safeName = (item.name || "").replace(/"/g, '&quot;');
          return `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 14px;border-bottom:1px solid #e2e8f0;background:${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};gap:8px;">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                <span style="display:inline-block;width:9px;height:9px;border-radius:999px;background:${c};flex-shrink:0;"></span>
                <span style="font-weight:700;color:${c};white-space:nowrap;">${item.rankLabel}.</span>
                <input type="text" value="${safeName}"
                  onchange="updateOpen2RosterName('${teamKey}', ${idx}, this.value)"
                  style="border:1px solid transparent;background:transparent;font-weight:700;color:${c};font-size:14px;width:100%;padding:2px 6px;border-radius:6px;"
                  onfocus="this.style.borderColor='#94a3b8';this.style.background='#fff';"
                  onblur="this.style.borderColor='transparent';this.style.background='transparent';" />
              </div>
              <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                <button type="button" title="Lên hạng" ${idx === 0 ? 'disabled' : ''} onclick="moveOpen2Roster('${teamKey}', ${idx}, -1)"
                  style="border:none;background:transparent;cursor:pointer;color:#475569;font-size:13px;padding:2px 4px;opacity:${idx === 0 ? 0.3 : 1};">↑</button>
                <button type="button" title="Xuống hạng" ${idx === roster.length - 1 ? 'disabled' : ''} onclick="moveOpen2Roster('${teamKey}', ${idx}, 1)"
                  style="border:none;background:transparent;cursor:pointer;color:#475569;font-size:13px;padding:2px 4px;opacity:${idx === roster.length - 1 ? 0.3 : 1};">↓</button>
                <button type="button" title="Sửa tên" onclick="editOpen2RosterPrompt('${teamKey}', ${idx})"
                  style="border:none;background:transparent;cursor:pointer;color:#2563eb;font-size:13px;padding:2px 4px;">✎</button>
                <button type="button" title="Xóa tên VĐV" onclick="clearOpen2Roster('${teamKey}', ${idx})"
                  style="border:none;background:transparent;cursor:pointer;color:#dc2626;font-size:13px;padding:2px 4px;">🗑</button>
              </div>
            </div>
          `;
        }).join('');

        return `
          <div style="border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;margin-bottom:12px;">
            <div style="background:${headerBg};color:#fff;padding:9px 14px;font-weight:800;font-size:13px;display:flex;align-items:center;gap:8px;">
              <span style="width:10px;height:10px;border-radius:999px;border:2px solid #fff;background:${dotColor};display:inline-block;"></span>
              <span>${title} (${roster.filter(x => x.name).length} VĐV)</span>
            </div>
            <div>${rows}</div>
          </div>
        `;
      };

      const scheduleRowsHtml = matches.map((m, idx) => {
        const sA = parseInt(m.scoreA);
        const sB = parseInt(m.scoreB);
        let resText = "<span style='color:#64748b;'>-</span>";
        let scoreABg = "#ffffff", scoreBBg = "#ffffff", scoreAColor = "#0f172a", scoreBColor = "#0f172a";

        if (!isNaN(sA) && !isNaN(sB)) {
          if (sA > sB) {
            resText = "<span style='background:#dcfce7;color:#15803d;padding:3px 8px;border-radius:999px;font-weight:800;font-size:12px;'>Team A</span>";
            scoreABg = "#dcfce7"; scoreAColor = "#15803d";
            scoreBBg = "#fee2e2"; scoreBColor = "#b91c1c";
          } else if (sB > sA) {
            resText = "<span style='background:#e0f2fe;color:#0369a1;padding:3px 8px;border-radius:999px;font-weight:800;font-size:12px;'>Team B</span>";
            scoreBBg = "#dcfce7"; scoreBColor = "#15803d";
            scoreABg = "#fee2e2"; scoreAColor = "#b91c1c";
          } else {
            resText = "<span style='background:#fef9c3;color:#a16207;padding:3px 8px;border-radius:999px;font-weight:800;font-size:12px;'>Hòa</span>";
            scoreABg = "#fef9c3"; scoreBBg = "#fef9c3";
          }
        }

        const keoCell = mini1Open2KeoMode === 'free'
          ? `<td>
               <input type="number" value="${m.customWin}" onchange="updateOpenMatchKeo('open2', ${idx}, 'customWin', Number(this.value))" style="width:52px;" /> /
               <input type="number" value="${m.customLose}" onchange="updateOpenMatchKeo('open2', ${idx}, 'customLose', Number(this.value))" style="width:56px;" />
             </td>`
          : "";

        return `
          <tr>
            <td style="text-align:center;font-weight:700;">${m.code || `M${String(idx + 1).padStart(2, '0')}`}</td>
            <td style="text-align:center;font-weight:700;background:#f1f5f9;">${m.round}</td>
            <td style="text-align:center;">${m.court}</td>
            <td>${m.category}</td>
            <td style="color:#475569;font-size:12px;">${m.pairLabel}</td>
            <td style="font-weight:700;color:#15803d;">${m.a1 || "-"}</td>
            <td style="font-weight:700;color:#15803d;">${m.a2 || "-"}</td>
            <td style="font-weight:700;color:#0369a1;">${m.b1 || "-"}</td>
            <td style="font-weight:700;color:#0369a1;">${m.b2 || "-"}</td>
            <td style="text-align:center;background:${scoreABg};">
              <input type="number" min="0" value="${m.scoreA}"
                oninput="handleOpen2ScoreInput(${idx}, 'scoreA', this.value)"
                onchange="updateOpenField('open2', ${idx}, 'scoreA', this.value)"
                style="width:56px;text-align:center;font-weight:800;color:${scoreAColor};background:transparent;border:1px solid #cbd5e1;border-radius:6px;padding:3px;" />
            </td>
            <td style="text-align:center;background:${scoreBBg};">
              <input type="number" min="0" value="${m.scoreB}"
                oninput="handleOpen2ScoreInput(${idx}, 'scoreB', this.value)"
                onchange="updateOpenField('open2', ${idx}, 'scoreB', this.value)"
                style="width:56px;text-align:center;font-weight:800;color:${scoreBColor};background:transparent;border:1px solid #cbd5e1;border-radius:6px;padding:3px;" />
            </td>
            ${keoCell}
            <td style="text-align:center;font-weight:700;">${resText}</td>
          </tr>
        `;
      }).join('');

      let sumBringBack = 0, sumThucThu = 0, sumAmThucTe = 0;
      const fundRowsHtml = allOpen2Vdvs.map(v => {
        const st = open2Stats[v] || { played: 0, winK: 0, loseK: 0, total: 0 };
        const payKey = `open2_${v}`;
        const isPaid = mini1Open2Payment[payKey] || false;
        let bringBack = 0;
        if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack += bringBack; }
        if (st.total < 0) { sumAmThucTe += st.total; if (isPaid) sumThucThu += Math.abs(st.total); }
        const noteText = st.total < 0 ? (isPaid ? "Đã nộp" : "Chưa nộp") : (st.total > 0 ? (isPaid ? "Đã nhận" : "Chưa nhận quỹ") : "-");
        return `
          <tr>
            <td style="font-weight:700;">${v}</td>
            <td style="text-align:center;">${st.played}</td>
            <td style="text-align:right;" class="number-pos">${st.winK > 0 ? `+${st.winK}` : ''}</td>
            <td style="text-align:right;" class="number-neg">${st.loseK < 0 ? st.loseK : ''}</td>
            <td style="text-align:right;" class="number-pos">${bringBack > 0 ? `+${bringBack}` : ''}</td>
            <td style="text-align:right;font-weight:700;" class="${st.total < 0 ? 'number-neg' : (st.total > 0 ? 'number-pos' : 'number-zero')}">${st.total > 0 ? `+${st.total}` : st.total}</td>
            <td style="text-align:center;">
              <input type="checkbox" ${isPaid ? 'checked' : ''} onclick="toggleOpenPayment('open2', '${payKey}')" />
            </td>
            <td style="text-align:center;">${noteText}</td>
          </tr>
        `;
      }).join('');

      const btcThuVeCalculated = sumAmThucTe + sumBringBack;
      const quyCon = sumThucThu - Math.abs(btcThuVeCalculated);

      const buildTeamStats = (roster, side) => {
        let sumMale = 0, sumMixOrFemale = 0, sumTotal = 0, sumTarget = 0;
        const rows = roster.map(item => {
          const name = item.name;
          let maleCount = 0, otherCount = 0;
          matches.forEach(m => {
            const p1 = side === 'A' ? m.a1 : m.b1;
            const p2 = side === 'A' ? m.a2 : m.b2;
            if (name && (p1 === name || p2 === name)) {
              if (m.category === "Đôi nam") maleCount++;
              else otherCount++;
            }
          });
          const total = maleCount + otherCount;
          const ok = total === item.target;
          sumMale += maleCount;
          sumMixOrFemale += otherCount;
          sumTotal += total;
          sumTarget += item.target;

          const sideBadge = side === 'A'
            ? '<span style="background:#dcfce7;color:#15803d;padding:2px 8px;border-radius:999px;font-weight:700;font-size:12px;">Team A</span>'
            : '<span style="background:#e0f2fe;color:#0369a1;padding:2px 8px;border-radius:999px;font-weight:700;font-size:12px;">Team B</span>';

          return `
            <tr style="background:${ok ? '#f0fdf4' : '#fef2f2'};">
              <td style="text-align:center;">${sideBadge}</td>
              <td style="text-align:center;font-weight:700;color:${item.color || '#334155'};">${item.rankLabel}</td>
              <td style="font-weight:700;color:${item.color || '#0f172a'};">${name || "-"}</td>
              <td style="text-align:center;background:#eff6ff;color:#1d4ed8;font-weight:700;">${maleCount}</td>
              <td style="text-align:center;background:#fdf4ff;color:#a21caf;font-weight:700;">${otherCount}</td>
              <td style="text-align:center;font-weight:800;background:${ok ? '#dcfce7' : '#fee2e2'};color:${ok ? '#15803d' : '#b91c1c'};">${total}</td>
              <td style="text-align:center;font-weight:700;">${item.target}</td>
              <td style="text-align:center;">
                <span style="display:inline-block;padding:2px 10px;border-radius:999px;font-weight:800;font-size:12px;background:${ok ? '#16a34a' : '#dc2626'};color:#fff;">
                  ${ok ? 'Đạt' : 'Kiểm tra'}
                </span>
              </td>
            </tr>
          `;
        }).join('');
        return { rows, sumMale, sumMixOrFemale, sumTotal, sumTarget };
      };

      const stA = buildTeamStats(mini1Open2RosterA, 'A');
      const stB = buildTeamStats(mini1Open2RosterB, 'B');
      const totalTurns = stA.sumTotal + stB.sumTotal;

      const keoDropdownHtml = typeof renderKeoSelectDropdown === 'function'
        ? renderKeoSelectDropdown(mini1Open2KeoMode, 'changeOpen2KeoMode')
        : "";

      container.innerHTML = colorizeHamText(`
        <div class="card" style="padding:16px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;">
            <div>
              <h2 style="margin:0;">🏆 TỔNG HỢP KẾT QUẢ - ${titlesConfig.subOpen2 || "Mini Game Open 2"}</h2>
              <div style="color:#d97706;font-size:13px;font-weight:600;">Đã đấu: ${playedCount}/${matches.length} Trận (14 lượt × 2 sân)</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
              ${keoDropdownHtml}
              <button class="btn" onclick="resetOpen2Roster()">↺ Khôi phục VĐV &amp; 28 trận mặc định</button>
            </div>
          </div>

          <div class="table-wrap" style="margin-bottom:18px;">
            <table class="data-table">
              <thead>
                <tr style="background:#0f172a;color:#fff;">
                  <th>TÊN ĐỘI</th>
                  <th style="text-align:center;">SỐ TRẬN THẮNG</th>
                  <th style="text-align:center;">TỔNG ĐIỂM GHI ĐƯỢC</th>
                  <th style="text-align:center;">HIỆU SỐ ĐIỂM</th>
                  <th style="text-align:center;">TRẠNG THÁI</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background:#f0fdf4;">
                  <td style="font-weight:800;"><span style="display:inline-block;width:9px;height:9px;border-radius:999px;background:#16a34a;margin-right:8px;"></span>TEAM A</td>
                  <td style="text-align:center;font-weight:800;">${winA}</td>
                  <td style="text-align:center;font-weight:800;">${scoreAAll}</td>
                  <td style="text-align:center;font-weight:800;color:${diffA >= 0 ? '#15803d' : '#dc2626'};">${diffA > 0 ? `+${diffA}` : diffA}</td>
                  <td style="text-align:center;font-weight:800;">${statusA}</td>
                </tr>
                <tr style="background:#eff6ff;">
                  <td style="font-weight:800;"><span style="display:inline-block;width:9px;height:9px;border-radius:999px;background:#0284c7;margin-right:8px;"></span>TEAM B</td>
                  <td style="text-align:center;font-weight:800;">${winB}</td>
                  <td style="text-align:center;font-weight:800;">${scoreBAll}</td>
                  <td style="text-align:center;font-weight:800;color:${diffB >= 0 ? '#15803d' : '#dc2626'};">${diffB > 0 ? `+${diffB}` : diffB}</td>
                  <td style="text-align:center;font-weight:800;">${statusB}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 style="margin-bottom:10px;">👥 DANH SÁCH VĐV - ${titlesConfig.subOpen2 || "Mini Game Open 2"}</h3>
          ${renderRosterCard(mini1Open2RosterA, 'A', 'DANH SÁCH TEAM A', '#15803d', '#16a34a')}
          ${renderRosterCard(mini1Open2RosterB, 'B', 'DANH SÁCH TEAM B', '#0369a1', '#0284c7')}

          <h3>2. Bảng Lịch Thi Đấu (${matches.length} trận / 14 lượt / 2 sân)</h3>
          <div class="table-wrap" style="margin-bottom:18px;">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:65px;text-align:center;">Mã</th>
                  <th style="width:60px;text-align:center;">Lượt</th>
                  <th style="width:75px;text-align:center;">Sân</th>
                  <th style="width:105px;">Nội dung</th>
                  <th>Cặp hạng</th>
                  <th>Team A – VĐV 1</th>
                  <th>Team A – VĐV 2</th>
                  <th>Team B – VĐV 1</th>
                  <th>Team B – VĐV 2</th>
                  <th style="width:76px;text-align:center;">Điểm A</th>
                  <th style="width:76px;text-align:center;">Điểm B</th>
                  ${mini1Open2KeoMode === 'free' ? '<th style="width:125px;">Kèo W/L</th>' : ''}
                  <th style="width:110px;text-align:center;">Kết quả</th>
                </tr>
              </thead>
              <tbody>${scheduleRowsHtml}</tbody>
            </table>
          </div>

          <h3>3. Tổng Hợp Kèo &amp; Quỹ BTC</h3>
          <div class="table-wrap" style="margin-bottom:18px;">
            <table class="data-table">
              <thead>
                <tr>
                  <th>VĐV</th>
                  <th style="width:80px;text-align:center;">Số trận</th>
                  <th style="width:95px;text-align:right;">Thắng kèo</th>
                  <th style="width:95px;text-align:right;">Thua kèo</th>
                  <th style="width:105px;text-align:right;">Mang về</th>
                  <th style="width:105px;text-align:right;">Tổng</th>
                  <th style="width:85px;text-align:center;">Xác nhận</th>
                  <th style="width:120px;text-align:center;">Trạng thái</th>
                </tr>
              </thead>
              <tbody>${fundRowsHtml}</tbody>
              <tfoot>
                <tr>
                  <td colspan="4" style="font-weight:800;">BTC thu về: ${btcThuVeCalculated > 0 ? `+${btcThuVeCalculated}` : btcThuVeCalculated} | Thực thu: ${sumThucThu}</td>
                  <td style="text-align:right;font-weight:800;">${sumBringBack > 0 ? `+${sumBringBack}` : sumBringBack}</td>
                  <td colspan="3" style="text-align:right;font-weight:800;">Quỹ còn: ${quyCon > 0 ? `+${quyCon}` : quyCon}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <h3>4. Thống Kê Số Trận &amp; Mục Tiêu VĐV</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="text-align:center;">Team</th>
                  <th style="width:90px;text-align:center;">Hạng</th>
                  <th>Tên VĐV</th>
                  <th style="width:90px;text-align:center;">Đôi nam</th>
                  <th style="width:125px;text-align:center;">Nam nữ / Đôi nữ</th>
                  <th style="width:100px;text-align:center;">Tổng trận</th>
                  <th style="width:85px;text-align:center;">Mục tiêu</th>
                  <th style="width:95px;text-align:center;">Kiểm tra</th>
                </tr>
              </thead>
              <tbody>
                ${stA.rows}
                ${stB.rows}
              </tbody>
              <tfoot>
                <tr>
                  <td colspan="3" style="font-weight:800;">TỔNG LƯỢT VĐV</td>
                  <td style="text-align:center;font-weight:800;">${stA.sumMale + stB.sumMale}</td>
                  <td style="text-align:center;font-weight:800;">${stA.sumMixOrFemale + stB.sumMixOrFemale}</td>
                  <td style="text-align:center;font-weight:800;">${totalTurns}</td>
                  <td style="text-align:center;font-weight:800;">/ 4 = ${totalTurns / 4} trận</td>
                  <td style="text-align:center;font-weight:800;">${matches.length} trận</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      `);
    }

    function renderOpenTabByKey(container, openKey) {
      if (openKey === 'open2') {
        renderMiniGame1Open2ExcelTab(container);
        return;
      }

      const cfg = OPEN_STATE_MAP[openKey];
      if (!cfg) return;
      ensureOpenMatches(openKey);

      const teamA = cfg.getTeamA();
      const teamB = cfg.getTeamB();
      const keoMode = cfg.getKeo();
      const paymentObj = cfg.getPayment();
      const matchesList = cfg.getMatches();
      const partPrefix = cfg.partPrefix;
      const payPrefix = cfg.payPrefix;
      const titleVal = titlesConfig[cfg.titleKey] || cfg.defaultLabel;

      let winA = 0, winB = 0, scoreAAll = 0, scoreBAll = 0, playedCount = 0;

      matchesList.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        if (!isNaN(sA) && !isNaN(sB)) {
          playedCount++;
          scoreAAll += sA;
          scoreBAll += sB;
          if (sA > sB) winA++;
          else if (sB > sA) winB++;
        }
      });

      const totalM = matchesList.length;
      const isCompletedAll = (playedCount === totalM && totalM > 0);
      let statusA = "", statusB = "";

      if (winA > winB) {
        statusA = isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusB = isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else if (winB > winA) {
        statusB = isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusA = isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else {
        statusA = isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
        statusB = isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
      }

      const allOpenVdvs = Array.from(new Set([...teamA, ...teamB]));
      const openStats = {};
      allOpenVdvs.forEach(v => { openStats[v] = { played: 0, winK: 0, loseK: 0, total: 0 }; });

      matchesList.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        let { winAmt, loseAmt } = getMiniKeoValues(keoMode, m);

        if (!isNaN(sA) && !isNaN(sB)) {
          let teamAPair = [m.a1, m.a2].filter(Boolean);
          let teamBPair = [m.b1, m.b2].filter(Boolean);
          let isHam = (sA === 0 || sB === 0);
          let effWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          let effLose = isHam ? loseAmt * 2 : loseAmt;

          if (sA > sB) {
            teamAPair.forEach(v => { if (openStats[v]) { openStats[v].played++; openStats[v].winK += effWin; openStats[v].total += effWin; } });
            teamBPair.forEach(v => { if (openStats[v]) { openStats[v].played++; openStats[v].loseK += effLose; openStats[v].total += effLose; } });
          } else if (sB > sA) {
            teamBPair.forEach(v => { if (openStats[v]) { openStats[v].played++; openStats[v].winK += effWin; openStats[v].total += effWin; } });
            teamAPair.forEach(v => { if (openStats[v]) { openStats[v].played++; openStats[v].loseK += effLose; openStats[v].total += effLose; } });
          }
        }
      });

      let sumBringBack = 0, sumThucThu = 0, sumAmThucTe = 0;
      let summaryRowsHtml = "";

      allOpenVdvs.forEach(v => {
        const st = openStats[v];
        if (st && st.played > 0) {
          const payKey = `${payPrefix}_${v}`;
          const isPaid = paymentObj[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack += bringBack; }
          if (st.total < 0) { sumAmThucTe += st.total; if (isPaid) sumThucThu += Math.abs(st.total); }

          let noteText = "";
          if (st.total < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
          } else if (st.total > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận quỹ";
          }

          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";

          summaryRowsHtml += renderComponent(`minigame1.${partPrefix}-tr-1`, {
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

      let btcThuVeCalculated = sumAmThucTe + sumBringBack;
      let quyCon = sumThucThu - Math.abs(btcThuVeCalculated);

      let html = renderComponent(`minigame1.${partPrefix}`, {
        titlesConfig_subOpen: titleVal,
        playedCount, totalM, winA, scoreAAll,
        diffClass_scoreAAll: ((scoreAAll - scoreBAll) > 0 ? 'number-pos' : ((scoreAAll - scoreBAll) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreAAll: ((scoreAAll - scoreBAll) > 0 ? `+${scoreAAll - scoreBAll}` : (scoreAAll - scoreBAll)),
        statusA, winB, scoreBAll,
        diffClass_scoreBAll: ((scoreBAll - scoreAAll) > 0 ? 'number-pos' : ((scoreBAll - scoreAAll) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreBAll: ((scoreBAll - scoreAAll) > 0 ? `+${scoreBAll - scoreAAll}` : (scoreBAll - scoreAAll)),
        statusB,
        teamA_length: teamA.length,
        teamA_rows: teamA.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#15803d';
          return renderComponent(`minigame1.${partPrefix}-div-1`, { color, index_plus1: (index + 1), v, index });
        }).join(''),
        teamB_length: teamB.length,
        teamB_rows: teamB.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#0369a1';
          return renderComponent(`minigame1.${partPrefix}-div-2`, { color, index_plus1: (index + 1), v, index });
        }).join(''),
        renderKeoSelectDropdown: renderKeoSelectDropdown(keoMode, cfg.changeKeoFnName),
        freeKeoHeader: (keoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        matches_rows: (teamA.length > 0 && teamB.length > 0 ? matchesList.map((m, idx) => {
          let sA = parseInt(m.scoreA);
          let sB = parseInt(m.scoreB);
          let resText = "-";
          let matchStatusHtml = renderComponent(`minigame1.${partPrefix}-span-5`);

          if (!isNaN(sA) && !isNaN(sB)) {
            matchStatusHtml = renderComponent(`minigame1.${partPrefix}-span-6`);
            if (sA > sB) resText = "<span class='number-pos'>Đội A</span>";
            else if (sB > sA) resText = "<span style='color:#0284c7; font-weight:bold;'>Đội B</span>";
            else resText = "Hòa";
          }

          const colorA1 = m.a1 ? VDV_COLORS[vdvs.indexOf(m.a1) % VDV_COLORS.length] : "#334155";
          const colorA2 = m.a2 ? VDV_COLORS[vdvs.indexOf(m.a2) % VDV_COLORS.length] : "#334155";
          const colorB1 = m.b1 ? VDV_COLORS[vdvs.indexOf(m.b1) % VDV_COLORS.length] : "#334155";
          const colorB2 = m.b2 ? VDV_COLORS[vdvs.indexOf(m.b2) % VDV_COLORS.length] : "#334155";

          let customKeoCell = "";
          if (keoMode === 'free') {
            customKeoCell = renderComponent(`minigame1.${partPrefix}-td-1`, {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }

          return renderComponent(`minigame1.${partPrefix}-tr-2`, {
            idx, m_id: m.id, m_category: m.category, colorA1,
            generateVdvOptionsHtml_m_a1_teamA: generateVdvOptionsHtml(m.a1, teamA),
            colorA2, generateVdvOptionsHtml_m_a2_teamA: generateVdvOptionsHtml(m.a2, teamA),
            m_scoreA: (m.scoreA ?? ''), m_scoreB: (m.scoreB ?? ''), colorB1,
            generateVdvOptionsHtml_m_b1_teamB: generateVdvOptionsHtml(m.b1, teamB),
            colorB2, generateVdvOptionsHtml_m_b2_teamB: generateVdvOptionsHtml(m.b2, teamB),
            customKeoCell, matchStatusHtml, resText
          });
        }).join('') : ''),
        summaryRowsHtml,
        sumBringBack: (sumBringBack > 0 ? `+${sumBringBack}` : sumBringBack),
        btcThuVeCalculated: (btcThuVeCalculated > 0 ? `+${btcThuVeCalculated}` : btcThuVeCalculated),
        sumThucThu,
        quyCon: (quyCon > 0 ? `+${quyCon}` : quyCon)
      });

      container.innerHTML = colorizeHamText(html);
    }

    ensureOpenMatches('open1');
    restoreOpenLocal('open1');
    restoreOpen2Local();

    function changeOpen1KeoMode(mode) { setOpenKeoMode('open1', mode); }
    function changeOpen2KeoMode(mode) { setOpenKeoMode('open2', mode); }
    function renderMiniGame1Open1Tab(container) { renderOpenTabByKey(container, 'open1'); }
    function renderMiniGame1Open2Tab(container) { renderOpenTabByKey(container, 'open2'); }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-OPEN-TAB] ▲▲▲ */
