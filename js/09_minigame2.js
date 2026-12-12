// ==========================================================================
// MODULE 09: MINIGAME 2 (Chia Bảng A & B, Vòng Knockout & Giải Bổ Sung 1, 2)
// ==========================================================================
/* ████████████████ MODULE MINIGAME2 · MINIGAME 2 ████████████████ */
/* ▼▼▼ KHỐI [MINIGAME2-DATA] ▼▼▼ BẮT ĐẦU */
    function createDefaultKnockout() {
      return {
        bkc1: { p1: "Nhất A", p2: "Nhì B", s1: "", s2: "" },
        bkc2: { p1: "Nhất B", p2: "Nhì A", s1: "", s2: "" },
        rank34: { p1: "Thua BK1", p2: "Thua BK2", s1: "", s2: "" },
        final: { p1: "Thắng BK1", p2: "Thắng BK2", s1: "", s2: "" },
        champion: "", runnerUp: "", thirdPlace: ""
      };
    }

    function mergeKnockoutData(baseObj, incomingObj) {
      const def = createDefaultKnockout();
      const base = baseObj && typeof baseObj === 'object' ? baseObj : def;
      const inc = incomingObj && typeof incomingObj === 'object' ? incomingObj : {};
      return {
        bkc1: Object.assign({}, def.bkc1, base.bkc1 || {}, inc.bkc1 || {}),
        bkc2: Object.assign({}, def.bkc2, base.bkc2 || {}, inc.bkc2 || {}),
        rank34: Object.assign({}, def.rank34, base.rank34 || {}, inc.rank34 || {}),
        final: Object.assign({}, def.final, base.final || {}, inc.final || {}),
        champion: inc.champion !== undefined ? inc.champion : (base.champion ?? ""),
        runnerUp: inc.runnerUp !== undefined ? inc.runnerUp : (base.runnerUp ?? ""),
        thirdPlace: inc.thirdPlace !== undefined ? inc.thirdPlace : (base.thirdPlace ?? "")
      };
    }

    let mini2PairsA = [
      { name: "Trí Đỏ - Tiến Thọ" },
      { name: "Điền Chèm - Lợi Trí" },
      { name: "Cẩm Ly - Hải Hà" },
      { name: "Châu Sĩ - Long Diễn" },
      { name: "Phú Mỗ - Dũng Ngạc" }
    ];
    let mini2PairsB = [
      { name: "Thành Sóc - Thành Sóc" },
      { name: "Tuấn La - Hà Giấy" },
      { name: "Vân Đình - Quỳnh Cool" },
      { name: "Minh Hạnh - Minh Vượng" },
      { name: "Tự Do" }
    ];
    let mini2MatchesA = [];
    let mini2MatchesB = [];
    let mini2Knockout = createDefaultKnockout();
    let mini2Tour1Content = "Nội dung chi tiết và lịch thi đấu của Giải Đấu Bổ Sung 1.";
    let mini2Tour2Content = "Nội dung chi tiết và lịch thi đấu của Giải Đấu Bổ Sung 2.";
    let mini2KeoMode = "default";
    let mini2Payment = {};
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME2-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME2-FUNCS] ▼▼▼ BẮT ĐẦU */
    function toggleMini2Payment(payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
        return;
      }
      mini2Payment[payKey] = !mini2Payment[payKey];
      saveDataToFirestore();
      renderCurrentTab();
    }

    function generateMini2MatchesForGroup(group) {
      let pairs = group === 'A' ? mini2PairsA : mini2PairsB;
      let matches = [];
      let matchId = 1;
      for (let i = 0; i < pairs.length; i++) {
        for (let j = i + 1; j < pairs.length; j++) {
          matches.push({ id: matchId++, pair1Index: i, pair2Index: j, score1: "", score2: "", customWin: 5, customLose: -15 });
        }
      }
      if (group === 'A') mini2MatchesA = matches;
      else mini2MatchesB = matches;
    }

    function setMini2PairCount(group, count) {
      count = parseInt(count);
      let pairs = group === 'A' ? mini2PairsA : mini2PairsB;
      const defaultNames = group === 'A'
        ? ['Trí Đỏ - Tiến Thọ', 'Điền Chèm - Lợi Trí', 'Cẩm Ly - Hải Hà', 'Châu Sĩ - Long Diễn', 'Phú Mỗ - Dũng Ngạc']
        : ['Thành Sóc - Thành Sóc', 'Tuấn La - Hà Giấy', 'Vân Đình - Quỳnh Cool', 'Minh Hạnh - Minh Vượng', 'Tự Do'];

      if (pairs.length < count) {
        while (pairs.length < count) {
          let nextIdx = pairs.length;
          pairs.push({ name: defaultNames[nextIdx] || (`Cặp ${nextIdx+1}`) });
        }
      } else if (pairs.length > count) {
        pairs.splice(count);
      }

      generateMini2MatchesForGroup(group);
      saveDataToFirestore();
      renderCurrentTab();
    }

    function editMini2PairName(group, index) {
      let pairs = group === 'A' ? mini2PairsA : mini2PairsB;
      if (!pairs[index]) return;
      let oldName = pairs[index].name;
      let newName = prompt(`Nhập tên mới cho Cặp/Đội (${oldName}):`, oldName);
      if (newName !== null && newName.trim() !== "") {
        pairs[index].name = newName.trim();
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function deleteMini2Pair(group, index) {
      let pairs = group === 'A' ? mini2PairsA : mini2PairsB;
      if (pairs.length <= 2) {
        alert("Bảng phải có ít nhất 2 cặp VĐV!");
        return;
      }
      if (confirm(`Bạn có chắc muốn xóa cặp VĐV "${pairs[index].name}"?`)) {
        pairs.splice(index, 1);
        generateMini2MatchesForGroup(group);
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function updateMini2MatchScore(group, matchIdx, field, val) {
      let matches = group === 'A' ? mini2MatchesA : mini2MatchesB;
      if (matches[matchIdx]) {
        matches[matchIdx][field] = val;
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function updateMini2MatchKeo(group, matchIdx, field, val) {
      let matches = group === 'A' ? mini2MatchesA : mini2MatchesB;
      if (matches[matchIdx]) {
        matches[matchIdx][field] = val;
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function changeMini2KeoMode(mode) {
      mini2KeoMode = mode;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function updateMini2Knockout(stage, field, val) {
      mini2Knockout = mergeKnockoutData(mini2Knockout, {});
      if (mini2Knockout[stage] && typeof mini2Knockout[stage] === 'object') {
        mini2Knockout[stage][field] = val;
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function updateMini2WinnerField(field, val) {
      mini2Knockout[field] = val;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function computeGroupStandings(pairs, matches) {
      let stats = pairs.map((p, idx) => ({ index: idx, name: p.name, points: 0, scoreFor: 0, scoreAgainst: 0, diff: 0 }));
      let headToHead = {};
      for (let i = 0; i < pairs.length; i++) { headToHead[i] = {}; }

      matches.forEach(m => {
        let s1 = parseInt(m.score1);
        let s2 = parseInt(m.score2);
        if (!isNaN(s1) && !isNaN(s2)) {
          let idx1 = m.pair1Index;
          let idx2 = m.pair2Index;

          if (stats[idx1] && stats[idx2]) {
            stats[idx1].scoreFor += s1; stats[idx1].scoreAgainst += s2;
            stats[idx2].scoreFor += s2; stats[idx2].scoreAgainst += s1;

            if (s1 > s2) {
              stats[idx1].points += 1;
              headToHead[idx1][idx2] = 1; headToHead[idx2][idx1] = -1;
            } else if (s2 > s1) {
              stats[idx2].points += 1;
              headToHead[idx2][idx1] = 1; headToHead[idx1][idx2] = -1;
            }
          }
        }
      });

      stats.forEach(s => { s.diff = s.scoreFor - s.scoreAgainst; });
      stats.sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.diff !== a.diff) return b.diff - a.diff;
        if (headToHead[a.index] && headToHead[a.index][b.index]) {
          return -headToHead[a.index][b.index];
        }
        return 0;
      });

      return stats;
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME2-FUNCS] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME2-TOUR] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame2Tour1Tab(container) {
      container.innerHTML = renderComponent('minigame2.tour1-tab', {
        titlesConfig_subTour1: titlesConfig.subTour1, mini2Tour1Content
      });
    }

    function saveTour1Content() {
      const inputEl = document.getElementById("tour1Input");
      mini2Tour1Content = inputEl ? inputEl.value : "";
      saveDataToFirestore();
      alert("✅ Đã cập nhật thành công Giải Đấu Bổ Sung 1!");
      renderCurrentTab();
    }

    function renderMiniGame2Tour2Tab(container) {
      container.innerHTML = renderComponent('minigame2.tour2-tab', {
        titlesConfig_subTour2: titlesConfig.subTour2, mini2Tour2Content
      });
    }

    function saveTour2Content() {
      const inputEl = document.getElementById("tour2Input");
      mini2Tour2Content = inputEl ? inputEl.value : "";
      saveDataToFirestore();
      alert("✅ Đã cập nhật thành công Giải Đấu Bổ Sung 2!");
      renderCurrentTab();
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME2-TOUR] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME2-TAB] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame2Tab(container) {
      mini2Knockout = mergeKnockoutData(mini2Knockout, {});
      let standingsA = computeGroupStandings(mini2PairsA, mini2MatchesA);
      let standingsB = computeGroupStandings(mini2PairsB, mini2MatchesB);

      let allMini2Individuals = [];
      const addIndividualFromPair = (pairName) => {
        if (!pairName) return;
        let parts = pairName.split('-');
        parts.forEach(p => {
          let trimmed = p.trim();
          if (trimmed && trimmed.toLowerCase() !== 'tự do' && !allMini2Individuals.includes(trimmed)) {
            allMini2Individuals.push(trimmed);
          }
        });
      };

      mini2PairsA.forEach(p => addIndividualFromPair(p.name));
      mini2PairsB.forEach(p => addIndividualFromPair(p.name));

      let mini2Stats = {};
      allMini2Individuals.forEach(indName => { mini2Stats[indName] = { played: 0, winK: 0, loseK: 0, total: 0 }; });

      const processMini2MatchStats = (m, pairsList) => {
        let s1 = parseInt(m.score1);
        let s2 = parseInt(m.score2);
        if (!isNaN(s1) && !isNaN(s2)) {
          let p1Obj = pairsList[m.pair1Index];
          let p2Obj = pairsList[m.pair2Index];
          if (!p1Obj || !p2Obj) return;

          let team1Members = p1Obj.name.split('-').map(x => x.trim()).filter(x => x && x.toLowerCase() !== 'tự do');
          let team2Members = p2Obj.name.split('-').map(x => x.trim()).filter(x => x && x.toLowerCase() !== 'tự do');
          let { winAmt, loseAmt } = getMiniKeoValues(mini2KeoMode, m);

          if (s1 > s2) {
            team1Members.forEach(ind => { if (mini2Stats[ind]) { mini2Stats[ind].played++; mini2Stats[ind].winK += winAmt; mini2Stats[ind].total += winAmt; } });
            team2Members.forEach(ind => { if (mini2Stats[ind]) { mini2Stats[ind].played++; mini2Stats[ind].loseK += loseAmt; mini2Stats[ind].total += loseAmt; } });
          } else if (s2 > s1) {
            team2Members.forEach(ind => { if (mini2Stats[ind]) { mini2Stats[ind].played++; mini2Stats[ind].winK += winAmt; mini2Stats[ind].total += winAmt; } });
            team1Members.forEach(ind => { if (mini2Stats[ind]) { mini2Stats[ind].played++; mini2Stats[ind].loseK += loseAmt; mini2Stats[ind].total += loseAmt; } });
          }
        }
      };

      mini2MatchesA.forEach(m => processMini2MatchStats(m, mini2PairsA));
      mini2MatchesB.forEach(m => processMini2MatchStats(m, mini2PairsB));

      let sumBringBack2 = 0, sumThucThu2 = 0, sumAmThucTe2 = 0;
      let summaryRowsHtml2 = "";

      allMini2Individuals.forEach(indName => {
        const st = mini2Stats[indName];
        if (st && st.played > 0) {
          const payKey = `mini2_ind_${indName}`;
          const isPaid = mini2Payment[payKey] || false;
          const vIndex = vdvs.indexOf(indName);
          const indColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack2 += bringBack; }
          if (st.total < 0) { sumAmThucTe2 += st.total; if (isPaid) sumThucThu2 += Math.abs(st.total); }

          let noteText = "";
          if (st.total < 0) {
            noteText = isPaid ? renderComponent('minigame2.tab-span-1') : renderComponent('minigame2.tab-span-2');
          } else if (st.total > 0) {
            noteText = isPaid ? renderComponent('minigame2.tab-span-3') : renderComponent('minigame2.tab-span-4');
          }

          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";

          summaryRowsHtml2 += renderComponent('minigame2.tab-tr-1', {
            indColor, indName, st_played: st.played,
            if_st_winK_0: (st.winK > 0 ? `+${st.winK}` : ''),
            if_st_loseK_0: (st.loseK < 0 ? st.loseK : ''),
            if_bringBack_0: (bringBack > 0 ? `+${bringBack}` : ''),
            if_st_total_0_class: (st.total < 0 ? 'number-neg' : (st.total > 0 ? 'number-pos' : 'number-zero')),
            st_total: (st.total > 0 ? `+${st.total}` : st.total),
            checkboxClass, if_isPaid: (isPaid ? 'checked' : ''), payKey,
            if_isAdminVerified: (isAdminVerified ? '' : 'Cần đăng nhập Admin'),
            noteText
          });
        }
      });

      let btcThuVeCalculated2 = sumAmThucTe2 + sumBringBack2;
      let quyCon2 = sumThucThu2 - Math.abs(btcThuVeCalculated2);

      let html = renderComponent('minigame2.tab', {
        titlesConfig_subMini2: titlesConfig.subMini2,
        renderKeoSelectDropdown: (renderKeoSelectDropdown(mini2KeoMode, 'changeMini2KeoMode')),
        selected_mini2PairsA_length_4: (mini2PairsA.length === 4 ? 'selected' : ''),
        selected_mini2PairsA_length_5: (mini2PairsA.length === 5 ? 'selected' : ''),
        standingsA_rows: (standingsA.map((st, i) => renderComponent('minigame2.tab-tr-2', {
          i_plus1: (i + 1), st_index_mod5: (st.index % 5), st_name: st.name, st_points: st.points,
          if_st_diff_0_color: (st.diff > 0 ? '#16a34a' : (st.diff < 0 ? '#dc2626' : '#334155')),
          if_st_diff_0: (st.diff > 0 ? `+${st.diff}` : st.diff), st_index: st.index
        })).join('')),
        mini2KeoMode_colspan: (mini2KeoMode === 'free' ? 5 : 4),
        freeKeoHeader: (mini2KeoMode === 'free' ? '<th style="width:110px;" class="th-money">MỆNH GIÁ</th>' : ''),
        mini2MatchesA_rows: (mini2MatchesA.map((m, idx) => {
          let customKeoA = "";
          if (mini2KeoMode === 'free') {
            customKeoA = renderComponent('minigame2.tab-td-1', {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }
          return renderComponent('minigame2.tab-tr-3', {
            m_id: m.id,
            if_mini2PairsA_m_pair1Index: (mini2PairsA[m.pair1Index] ? renderComponent('minigame2.tab-span-5', {
              m_pair1Index_mod5: (m.pair1Index % 5), mini2PairsA_m_pair1Index_name: (mini2PairsA[m.pair1Index].name)
            }) : ''),
            m_score1: (m.score1 ?? ''), idx, m_score2: (m.score2 ?? ''),
            if_mini2PairsA_m_pair2Index: (mini2PairsA[m.pair2Index] ? renderComponent('minigame2.tab-span-6', {
              m_pair2Index_mod5: (m.pair2Index % 5), mini2PairsA_m_pair2Index_name: (mini2PairsA[m.pair2Index].name)
            }) : ''),
            customKeoA
          });
        }).join('')),
        selected_mini2PairsB_length_4: (mini2PairsB.length === 4 ? 'selected' : ''),
        selected_mini2PairsB_length_5: (mini2PairsB.length === 5 ? 'selected' : ''),
        standingsB_rows: (standingsB.map((st, i) => renderComponent('minigame2.tab-tr-4', {
          i_plus1: (i + 1), st_index_mod5: (st.index % 5), st_name: st.name, st_points: st.points,
          if_st_diff_0_color: (st.diff > 0 ? '#16a34a' : (st.diff < 0 ? '#dc2626' : '#334155')),
          if_st_diff_0: (st.diff > 0 ? `+${st.diff}` : st.diff), st_index: st.index
        })).join('')),
        mini2MatchesB_rows: (mini2MatchesB.map((m, idx) => {
          let customKeoB = "";
          if (mini2KeoMode === 'free') {
            customKeoB = renderComponent('minigame2.tab-td-2', {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }
          return renderComponent('minigame2.tab-tr-5', {
            m_id: m.id,
            if_mini2PairsB_m_pair1Index: (mini2PairsB[m.pair1Index] ? renderComponent('minigame2.tab-span-7', {
              m_pair1Index_mod5: (m.pair1Index % 5), mini2PairsB_m_pair1Index_name: (mini2PairsB[m.pair1Index].name)
            }) : ''),
            m_score1: (m.score1 ?? ''), idx, m_score2: (m.score2 ?? ''),
            if_mini2PairsB_m_pair2Index: (mini2PairsB[m.pair2Index] ? renderComponent('minigame2.tab-span-8', {
              m_pair2Index_mod5: (m.pair2Index % 5), mini2PairsB_m_pair2Index_name: (mini2PairsB[m.pair2Index].name)
            }) : ''),
            customKeoB
          });
        }).join('')),
        mini2Knockout_bkc1_p1: (mini2Knockout.bkc1.p1 || 'Nhất A'),
        mini2Knockout_bkc1_s1: (mini2Knockout.bkc1.s1 ?? ''),
        mini2Knockout_bkc1_s2: (mini2Knockout.bkc1.s2 ?? ''),
        mini2Knockout_bkc1_p2: (mini2Knockout.bkc1.p2 || 'Nhì B'),
        mini2Knockout_bkc2_p1: (mini2Knockout.bkc2.p1 || 'Nhất B'),
        mini2Knockout_bkc2_s1: (mini2Knockout.bkc2.s1 ?? ''),
        mini2Knockout_bkc2_s2: (mini2Knockout.bkc2.s2 ?? ''),
        mini2Knockout_bkc2_p2: (mini2Knockout.bkc2.p2 || 'Nhì A'),
        mini2Knockout_rank34_p1: (mini2Knockout.rank34.p1 || 'Thua BK1'),
        mini2Knockout_rank34_s1: (mini2Knockout.rank34.s1 ?? ''),
        mini2Knockout_rank34_s2: (mini2Knockout.rank34.s2 ?? ''),
        mini2Knockout_rank34_p2: (mini2Knockout.rank34.p2 || 'Thua BK2'),
        mini2Knockout_final_p1: (mini2Knockout.final.p1 || 'Thắng BK1'),
        mini2Knockout_final_s1: (mini2Knockout.final.s1 ?? ''),
        mini2Knockout_final_s2: (mini2Knockout.final.s2 ?? ''),
        mini2Knockout_final_p2: (mini2Knockout.final.p2 || 'Thắng BK2'),
        mini2Knockout_champion: (mini2Knockout.champion || ''),
        mini2Knockout_runnerUp: (mini2Knockout.runnerUp || ''),
        mini2Knockout_thirdPlace: (mini2Knockout.thirdPlace || ''),
        summaryRowsHtml2,
        sumBringBack2: (sumBringBack2 > 0 ? `+${sumBringBack2}` : sumBringBack2),
        btcThuVeCalculated2: (btcThuVeCalculated2 > 0 ? `+${btcThuVeCalculated2}` : btcThuVeCalculated2),
        sumThucThu2,
        quyCon2: (quyCon2 > 0 ? `+${quyCon2}` : quyCon2)
      });

      container.innerHTML = colorizeHamText(html);
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME2-TAB] ▲▲▲ */
