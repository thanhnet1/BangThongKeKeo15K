// ==========================================================================
// MINIGAME 1E: OPEN 2 (9 HẠNG/TEAM · 28 TRẬN / 14 LƯỢT / 2 SÂN)
// ==========================================================================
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

    function open2EscapeHtml(str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    function open2EscapeJs(str) {
      return String(str == null ? "" : str).replace(/\\/g, "\\\\").replace(/'/g, "\\'");
    }

    function open2ColorizeHam(htmlStr) {
      return typeof colorizeHamText === "function" ? colorizeHamText(htmlStr) : String(htmlStr || "");
    }

    function open2IsAdmin() {
      return typeof isAdminVerified !== "undefined" ? Boolean(isAdminVerified) : false;
    }

    function open2CloneMatches(list) {
      if (typeof cloneMiniMatches === "function") return cloneMiniMatches(list);
      return Array.isArray(list) ? list.map(m => Object.assign({}, m)) : [];
    }

    function open2ComputeStats(matches, teamA, teamB, mode) {
      if (typeof computeOpenStats === "function") {
        return computeOpenStats(matches, teamA, teamB, mode);
      }
      let winA = 0, winB = 0, scoreAAll = 0, scoreBAll = 0, playedCount = 0;
      const stats = {};
      const allVdvs = Array.from(new Set([...(teamA || []), ...(teamB || [])].filter(Boolean)));
      allVdvs.forEach(v => { stats[v] = { played: 0, winK: 0, loseK: 0, total: 0, winCount: 0, loseCount: 0 }; });
      (matches || []).forEach(m => {
        const sA = Number(m.scoreA), sB = Number(m.scoreB);
        if (m.scoreA === "" || m.scoreB === "" || Number.isNaN(sA) || Number.isNaN(sB)) return;
        playedCount++;
        scoreAAll += sA;
        scoreBAll += sB;
        const winVal = mode === "free" ? Number(m.customWin ?? 5) : 5;
        const loseVal = mode === "free" ? Number(m.customLose ?? -15) : -15;
        const aWin = sA > sB;
        const bWin = sB > sA;
        if (aWin) winA++;
        if (bWin) winB++;
        [m.a1, m.a2].filter(Boolean).forEach(v => {
          if (!stats[v]) stats[v] = { played: 0, winK: 0, loseK: 0, total: 0, winCount: 0, loseCount: 0 };
          stats[v].played++;
          if (aWin) { stats[v].winCount++; stats[v].winK += winVal; stats[v].total += winVal; }
          else if (bWin) { stats[v].loseCount++; stats[v].loseK += loseVal; stats[v].total += loseVal; }
        });
        [m.b1, m.b2].filter(Boolean).forEach(v => {
          if (!stats[v]) stats[v] = { played: 0, winK: 0, loseK: 0, total: 0, winCount: 0, loseCount: 0 };
          stats[v].played++;
          if (bWin) { stats[v].winCount++; stats[v].winK += winVal; stats[v].total += winVal; }
          else if (aWin) { stats[v].loseCount++; stats[v].loseK += loseVal; stats[v].total += loseVal; }
        });
      });
      return { winA, winB, scoreAAll, scoreBAll, playedCount, stats, allVdvs };
    }

    function open2ParseScore(val) {
      if (typeof parseScoreVal === "function") return parseScoreVal(val);
      if (val === "" || val === null || val === undefined) return NaN;
      const n = Number(val);
      return Number.isFinite(n) ? n : NaN;
    }

    function getOpen2SummaryTitle() {
      if (mini1Open2Payment && typeof mini1Open2Payment.open2_summary_title === "string" && mini1Open2Payment.open2_summary_title.trim()) {
        return mini1Open2Payment.open2_summary_title.trim();
      }
      if (typeof titlesConfig !== "undefined" && titlesConfig && typeof titlesConfig.subOpen2 === "string" && titlesConfig.subOpen2.trim()) {
        return titlesConfig.subOpen2.trim();
      }
      return "Mini Game Open 2";
    }

    function updateOpen2SummaryTitle(nextTitle) {
      const trimmed = String(nextTitle || "").trim();
      if (!trimmed) return;
      if (!mini1Open2Payment || typeof mini1Open2Payment !== "object") mini1Open2Payment = {};
      mini1Open2Payment.open2_summary_title = trimmed;
      window.mini1Open2Payment = mini1Open2Payment;
      if (typeof titlesConfig !== "undefined" && titlesConfig) {
        titlesConfig.subOpen2 = trimmed;
      }
      persistOpen2Local();
      if (typeof triggerSyncSave === "function") triggerSyncSave();
      if (typeof renderCurrentTab === "function") renderCurrentTab();
    }
    window.updateOpen2SummaryTitle = updateOpen2SummaryTitle;

    function editOpen2SummaryTitle() {
      const current = getOpen2SummaryTitle();
      const next = prompt("Đổi tên bảng Tổng hợp kết quả Open 2:", current);
      if (next !== null && next.trim() !== "" && next.trim() !== current) {
        updateOpen2SummaryTitle(next.trim());
      }
    }
    window.editOpen2SummaryTitle = editOpen2SummaryTitle;

    function ensureOpen2ScheduleStyles() {
      try {
        if (document.getElementById("cmtd-open2-schedule-style")) return;
        const style = document.createElement("style");
        style.id = "cmtd-open2-schedule-style";
        style.textContent = `
          .open2-schedule-table { min-width: 1080px; border-collapse: separate; border-spacing: 0; }
          .open2-schedule-table th { white-space: nowrap; font-size: 11.5px; padding: 8px 6px; position: sticky; top: 0; z-index: 2; }
          .open2-schedule-table td { padding: 6px 6px; vertical-align: middle; font-size: 12.5px; transition: background-color 0.16s ease, box-shadow 0.16s ease; }
          .open2-schedule-table tbody tr:hover td { background: #f8fafc !important; }
          .open2-schedule-table tbody tr.open2-row-active td { background: #fefce8 !important; }
          .open2-vdv-pill {
            display: inline-flex; align-items: center; gap: 4px;
            padding: 2px 7px; border-radius: 999px;
            font-weight: 700; font-size: 12px; line-height: 1.3;
            border: 1px solid rgba(15, 23, 42, 0.16);
            background: #ffffff;
            cursor: pointer; white-space: nowrap;
            transition: transform 0.14s ease, box-shadow 0.14s ease, background-color 0.14s ease, color 0.14s ease;
          }
          .open2-vdv-pill:hover, .open2-vdv-pill.is-focus {
            transform: translateY(-1px) scale(1.03);
            box-shadow: 0 3px 10px rgba(15, 23, 42, 0.18);
          }
          .open2-vdv-pill::before {
            content: ""; width: 6px; height: 6px; border-radius: 999px;
            background: currentColor; opacity: 0.78; flex-shrink: 0;
          }
          .open2-court-badge {
            display: inline-block; padding: 2px 7px; border-radius: 6px;
            font-size: 11px; font-weight: 800; white-space: nowrap;
          }
          .open2-court-1 { background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0; }
          .open2-court-2 { background: #eff6ff; color: #1d4ed8; border: 1px solid #bfdbfe; }
          .open2-cat-badge {
            display: inline-block; padding: 2px 7px; border-radius: 999px;
            font-size: 11px; font-weight: 700; white-space: nowrap;
            background: #f1f5f9; color: #334155;
          }
          .open2-cat-mix { background: #fdf4ff; color: #a21caf; }
          .open2-cat-female { background: #fff1f2; color: #be123c; }
        `;
        (document.head || document.documentElement).appendChild(style);
      } catch (e) {}
    }

    function highlightOpen2Vdv(name, active) {
      const table = document.querySelector(".open2-schedule-table");
      if (!table) return;
      const target = String(name || "").trim();
      table.querySelectorAll(".open2-vdv-pill").forEach(el => {
        const match = target && el.dataset.vdvName === target;
        const baseColor = el.dataset.vdvColor || "#0f172a";
        if (active && match) {
          el.classList.add("is-focus");
          el.style.background = baseColor;
          el.style.color = "#ffffff";
          el.style.borderColor = baseColor;
        } else {
          el.classList.remove("is-focus");
          el.style.background = "#ffffff";
          el.style.color = baseColor;
          el.style.borderColor = "rgba(15, 23, 42, 0.16)";
        }
      });
      table.querySelectorAll("tbody tr[data-open2-match-idx]").forEach(tr => {
        if (!active || !target) {
          tr.classList.remove("open2-row-active");
          return;
        }
        const list = (tr.dataset.vdvList || "").split("|");
        tr.classList.toggle("open2-row-active", list.includes(target));
      });
    }
    window.highlightOpen2Vdv = highlightOpen2Vdv;

    function applyExternalOpen2Roster(team, rosterArr) {
      if (!Array.isArray(rosterArr) || rosterArr.length === 0) return;
      const base = team === 'A' ? DEFAULT_OPEN2_ROSTER_A : DEFAULT_OPEN2_ROSTER_B;
      const nextRoster = base.map((item, idx) => Object.assign({}, item, rosterArr[idx] || {}, {
        name: (rosterArr[idx] && rosterArr[idx].name !== undefined) ? String(rosterArr[idx].name).trim() : item.name
      }));
      if (team === 'A') {
        mini1Open2RosterA = nextRoster; window.mini1Open2RosterA = mini1Open2RosterA; mini1Open2TeamA = nextRoster.map(x => x.name);
      } else {
        mini1Open2RosterB = nextRoster; window.mini1Open2RosterB = mini1Open2RosterB; mini1Open2TeamB = nextRoster.map(x => x.name);
      }
      syncOpen2MatchesFromRoster(false);
    }
    window.applyExternalOpen2Roster = applyExternalOpen2Roster;

    function applyExternalOpen2Teams(team, list) {
      if (!Array.isArray(list) || list.length === 0) return;
      const base = team === 'A' ? DEFAULT_OPEN2_ROSTER_A : DEFAULT_OPEN2_ROSTER_B;
      applyExternalOpen2Roster(team, base.map((item, idx) => Object.assign({}, item, {
        name: (list[idx] !== undefined && String(list[idx]).trim() !== "") ? String(list[idx]).trim() : item.name
      })));
    }
    window.applyExternalOpen2Teams = applyExternalOpen2Teams;

    function applyExternalOpen2Matches(matches) {
      if (!Array.isArray(matches) || matches.length < OPEN2_MATCH_TEMPLATE.length) {
        syncOpen2MatchesFromRoster(true); return;
      }
      miniGame1Open2Matches = open2CloneMatches(matches).slice(0, OPEN2_MATCH_TEMPLATE.length);
      window.miniGame1Open2Matches = miniGame1Open2Matches;
      syncOpen2MatchesFromRoster(false);
    }
    window.applyExternalOpen2Matches = applyExternalOpen2Matches;

    function syncOpen2MatchesFromRoster(forceRebuild = false) {
      const mapA = {}, mapB = {};
      mini1Open2RosterA.forEach(item => { mapA[item.rankKey] = item.name; });
      mini1Open2RosterB.forEach(item => { mapB[item.rankKey] = item.name; });
      mini1Open2TeamA = mini1Open2RosterA.map(item => item.name);
      mini1Open2TeamB = mini1Open2RosterB.map(item => item.name);
      window.mini1Open2RosterA = mini1Open2RosterA;
      window.mini1Open2RosterB = mini1Open2RosterB;

      if (forceRebuild || !Array.isArray(miniGame1Open2Matches) || miniGame1Open2Matches.length !== OPEN2_MATCH_TEMPLATE.length) {
        miniGame1Open2Matches = OPEN2_MATCH_TEMPLATE.map(t => ({
          id: t.id, code: `M${String(t.id).padStart(2, '0')}`, round: t.round, court: t.court, category: t.category,
          group: `Lượt ${t.round}`, pairLabel: t.pairLabel, r1: t.r1, r2: t.r2,
          a1: mapA[t.r1] || "", a2: mapA[t.r2] || "", scoreA: "", scoreB: "",
          b1: mapB[t.r1] || "", b2: mapB[t.r2] || "", customWin: 5, customLose: -15
        }));
        window.miniGame1Open2Matches = miniGame1Open2Matches;
        return;
      }

      miniGame1Open2Matches.forEach((m, idx) => {
        const tpl = OPEN2_MATCH_TEMPLATE[idx];
        if (!tpl) return;
        Object.assign(m, {
          id: tpl.id, code: `M${String(tpl.id).padStart(2, '0')}`, round: tpl.round, court: tpl.court,
          category: tpl.category, group: `Lượt ${tpl.round}`, pairLabel: tpl.pairLabel, r1: tpl.r1, r2: tpl.r2,
          a1: mapA[tpl.r1] || "", a2: mapA[tpl.r2] || "", b1: mapB[t.r1] || "", b2: mapB[t.r2] || ""
        });
      });
      window.miniGame1Open2Matches = miniGame1Open2Matches;
    }
    window.syncOpen2MatchesFromRoster = syncOpen2MatchesFromRoster;

    function persistOpen2Local() {
      try {
        const now = Date.now();
        window.__open2LastSavedAt = now;
        if (typeof window.markOpen2Dirty === 'function') window.markOpen2Dirty();
        localStorage.setItem("cmtd_mini1_open2_v3", JSON.stringify({
          updatedAt: now, rosterA: mini1Open2RosterA, rosterB: mini1Open2RosterB,
          teamA: mini1Open2TeamA, teamB: mini1Open2TeamB, keoMode: mini1Open2KeoMode,
          payment: mini1Open2Payment, matches: miniGame1Open2Matches
        }));
        if (typeof persistOpenLocal === 'function') persistOpenLocal('open2');
      } catch (e) {}
    }
    window.persistOpen2Local = persistOpen2Local;

    function restoreOpen2Local() {
      try {
        const raw = localStorage.getItem("cmtd_mini1_open2_v3");
        if (!raw) { syncOpen2MatchesFromRoster(true); return; }
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.rosterA) && parsed.rosterA.length === 9) mini1Open2RosterA = parsed.rosterA.map((item, idx) => Object.assign({}, DEFAULT_OPEN2_ROSTER_A[idx], item));
        if (Array.isArray(parsed.rosterB) && parsed.rosterB.length === 9) mini1Open2RosterB = parsed.rosterB.map((item, idx) => Object.assign({}, DEFAULT_OPEN2_ROSTER_B[idx], item));
        if (parsed.keoMode) mini1Open2KeoMode = parsed.keoMode;
        if (parsed.payment && typeof parsed.payment === 'object') mini1Open2Payment = parsed.payment;
        if (Array.isArray(parsed.matches) && parsed.matches.length === OPEN2_MATCH_TEMPLATE.length) miniGame1Open2Matches = open2CloneMatches(parsed.matches);
        window.mini1Open2RosterA = mini1Open2RosterA; window.mini1Open2RosterB = mini1Open2RosterB;
        window.mini1Open2KeoMode = mini1Open2KeoMode; window.mini1Open2Payment = mini1Open2Payment;
        window.miniGame1Open2Matches = miniGame1Open2Matches;
        syncOpen2MatchesFromRoster(false);
      } catch (e) { syncOpen2MatchesFromRoster(true); }
    }
    window.restoreOpen2Local = restoreOpen2Local;

    function updateOpen2RosterName(team, index, val) {
      const roster = team === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
      if (!roster[index]) return;
      const oldName = roster[index].name;
      const trimmed = (val || "").trim();
      roster[index].name = trimmed;
      if (trimmed && typeof players !== "undefined" && Array.isArray(players) && typeof vdvs !== "undefined" && Array.isArray(vdvs) && !vdvs.includes(trimmed)) {
        players.push({ id: players.length + 1, name: trimmed, gender: roster[index].rankKey.startsWith("nữ") ? "Nữ" : "Nam" });
        if (typeof syncVdvsFromPlayers === "function") syncVdvsFromPlayers();
      }
      if (oldName && mini1Open2Payment[`open2_${oldName}`] !== undefined && trimmed) mini1Open2Payment[`open2_${trimmed}`] = mini1Open2Payment[`open2_${oldName}`];
      syncOpen2MatchesFromRoster(false); persistOpen2Local();
      if (typeof triggerSyncSave === "function") triggerSyncSave();
      if (typeof renderCurrentTab === "function") renderCurrentTab();
    }

    function editOpen2RosterPrompt(team, index) {
      const roster = team === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
      if (!roster[index]) return;
      const next = prompt(`Sửa tên VĐV (${roster[index].rankLabel} - Team ${team}):`, roster[index].name || "");
      if (next !== null && next.trim() !== "" && next.trim() !== (roster[index].name || "")) updateOpen2RosterName(team, index, next.trim());
    }

    function moveOpen2Roster(team, index, direction) {
      const roster = team === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
      const targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= roster.length) return;
      [roster[index].name, roster[targetIdx].name] = [roster[targetIdx].name, roster[index].name];
      [roster[index].color, roster[targetIdx].color] = [roster[targetIdx].color, roster[index].color];
      syncOpen2MatchesFromRoster(false); persistOpen2Local();
      if (typeof triggerSyncSave === "function") triggerSyncSave();
      if (typeof renderCurrentTab === "function") renderCurrentTab();
    }

    function clearOpen2Roster(team, index) {
      const roster = team === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
      if (!roster[index]) return;
      if (!confirm(`Xóa tên VĐV ${roster[index].name || "(trống)"} khỏi ${roster[index].rankLabel} (Team ${team})?`)) return;
      roster[index].name = "";
      syncOpen2MatchesFromRoster(false); persistOpen2Local();
      if (typeof triggerSyncSave === "function") triggerSyncSave();
      if (typeof renderCurrentTab === "function") renderCurrentTab();
    }

    function resetOpen2Roster() {
      if (!confirm("Khôi phục danh sách VĐV mặc định & 28 trận chuẩn của Mini Game Open 2?")) return;
      mini1Open2RosterA = DEFAULT_OPEN2_ROSTER_A.map(x => Object.assign({}, x));
      mini1Open2RosterB = DEFAULT_OPEN2_ROSTER_B.map(x => Object.assign({}, x));
      mini1Open2Payment = {};
      window.mini1Open2Payment = mini1Open2Payment;
      syncOpen2MatchesFromRoster(true); persistOpen2Local();
      if (typeof triggerSyncSave === "function") triggerSyncSave();
      if (typeof renderCurrentTab === "function") renderCurrentTab();
    }

    function changeOpen2KeoMode(mode) {
      mini1Open2KeoMode = mode; window.mini1Open2KeoMode = mode;
      persistOpen2Local();
      if (typeof triggerSyncSave === "function") triggerSyncSave();
      if (typeof renderCurrentTab === "function") renderCurrentTab();
    }

    function updateOpen2MatchKeo(idx, field, val) {
      if (miniGame1Open2Matches[idx]) {
        miniGame1Open2Matches[idx][field] = Number(val);
        persistOpen2Local();
        if (typeof triggerSyncSave === "function") triggerSyncSave();
        if (typeof renderCurrentTab === "function") renderCurrentTab();
      }
    }

    function updateOpen2Field(idx, field, val) {
      if (miniGame1Open2Matches[idx]) {
        miniGame1Open2Matches[idx][field] = val === "" ? "" : String(val).trim();
        persistOpen2Local();
        if (typeof triggerSyncSave === "function") triggerSyncSave();
        if (typeof renderCurrentTab === "function") renderCurrentTab();
      }
    }

    function toggleOpen2Payment(payKey) {
      if (!open2IsAdmin()) return alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
      mini1Open2Payment[payKey] = !mini1Open2Payment[payKey];
      persistOpen2Local();
      if (typeof triggerSyncSave === "function") triggerSyncSave();
      if (typeof renderCurrentTab === "function") renderCurrentTab();
    }
    window.toggleOpen2Payment = toggleOpen2Payment;

    function getOpen2BtcYesNo() {
      if (!mini1Open2Payment || typeof mini1Open2Payment !== "object") return "NO";
      return mini1Open2Payment["open2_btc_yesno"] === "YES" ? "YES" : "NO";
    }

    function handleOpen2BtcYesNoChange(selectEl) {
      if (!open2IsAdmin()) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
        if (typeof renderCurrentTab === "function") renderCurrentTab();
        return;
      }
      if (!mini1Open2Payment || typeof mini1Open2Payment !== "object") mini1Open2Payment = {};
      mini1Open2Payment["open2_btc_yesno"] = (selectEl && selectEl.value === "YES") ? "YES" : "NO";
      persistOpen2Local();
      if (typeof triggerSyncSave === "function") triggerSyncSave();
      if (typeof renderCurrentTab === "function") renderCurrentTab();
    }
    window.handleOpen2BtcYesNoChange = handleOpen2BtcYesNoChange;

    function buildOpen2TraditionalSummaryHtml(comp) {
      let sumBringBack = 0;
      let sumThucThu = 0;
      let negAfterBringBackSum = 0;
      let summaryRowsHtml = "";

      const vdvList = (typeof vdvs !== "undefined" && Array.isArray(vdvs)) ? vdvs : [];
      const colorList = (typeof VDV_COLORS !== "undefined" && Array.isArray(VDV_COLORS) && VDV_COLORS.length > 0)
        ? VDV_COLORS
        : ["#1e293b"];
      const adminOk = open2IsAdmin();

      const allNames = Array.from(new Set([
        ...(comp.allVdvs || []),
        ...mini1Open2RosterA.map(x => x.name).filter(Boolean),
        ...mini1Open2RosterB.map(x => x.name).filter(Boolean)
      ]));

      allNames.forEach((v) => {
        const st = comp.stats[v] || { played: 0, winK: 0, loseK: 0, total: 0 };
        const winCount = (typeof st.winCount === "number") ? st.winCount : (st.winK > 0 ? 1 : 0);
        const loseCount = (typeof st.loseCount === "number") ? st.loseCount : (st.loseK < 0 ? 1 : 0);

        if (st.played > 0) {
          const payKey = `open2_${v}`;
          const isPaid = !!(mini1Open2Payment && mini1Open2Payment[payKey]);
          const vIndex = vdvList.indexOf(v);
          const vColor = vIndex !== -1 ? colorList[vIndex % colorList.length] : "#1e293b";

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
          const checkboxClass = adminOk ? "checkbox-cell admin-active" : "checkbox-cell";
          const titleAttr = adminOk ? "" : "Cần đăng nhập Admin";
          const safeKey = open2EscapeJs(payKey);

          summaryRowsHtml += `
            <tr>
              <td class="text-left font-extrabold" style="color:${vColor};">${open2EscapeHtml(v)}</td>
              <td class="text-center font-bold">${st.played}</td>
              <td class="text-center">${winCount > 0 ? winCount : ""}</td>
              <td class="text-center">${loseCount > 0 ? loseCount : ""}</td>
              <td class="text-center font-bold ${bringBack > 0 ? "number-pos" : "text-slate-400"}">${bringBack > 0 ? `+${bringBack}` : "-"}</td>
              <td class="text-center font-extrabold ${totalClass}">${totalText}</td>
              <td class="text-center text-slate-400">-</td>
              <td class="text-center ${checkboxClass}" title="${titleAttr}">
                <input type="checkbox" ${isPaid ? "checked" : ""} onchange="toggleOpen2Payment('${safeKey}')" class="cursor-pointer" />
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
      const isYes = getOpen2BtcYesNo() === "YES";
      const isYesColor = isYes ? "#16a34a" : "#dc2626";
      const bringBackText = sumBringBack > 0 ? `+${sumBringBack}` : "-";
      const bringBackColor = sumBringBack > 0 ? "#059669" : "#94a3b8";
      const btcThuVeColor = btcThuVeValue < 0 ? "#dc2626" : "#0f172a";

      return `
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden mt-3 mb-4 sum-table-container">
          <div class="px-3 py-1.5 bg-slate-100/90 text-slate-800 border-b border-slate-200 flex items-center justify-between">
            <span class="text-[11px] font-black uppercase tracking-wide">
              <i class="fa-solid fa-square-poll-vertical text-slate-700 mr-1"></i>TỔNG HỢP KÈO TRUYỀN THỐNG
            </span>
            <span class="text-[10px] font-bold text-slate-500">OPEN 2</span>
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
                      <select onchange="handleOpen2BtcYesNoChange(this)" style="color:${isYesColor};" class="text-[10px] sm:text-[11px] font-extrabold bg-white border border-slate-300 rounded px-1.5 py-0.5 cursor-pointer">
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

    function handleOpen2ScoreInput(idx, field, val) {
      if (!miniGame1Open2Matches[idx]) return;
      miniGame1Open2Matches[idx][field] = val === "" ? "" : String(Math.max(0, parseInt(val, 10) || 0));
      persistOpen2Local();
      if (typeof triggerSyncSave === "function") triggerSyncSave();

      const row = document.querySelector(`tr[data-open2-match-idx="${idx}"]`);
      if (!row) return;
      const m = miniGame1Open2Matches[idx];
      const sA = open2ParseScore(m.scoreA), sB = open2ParseScore(m.scoreB);
      const resCell = row.querySelector('[data-open2-result="1"]');
      const cellA = row.querySelector('[data-open2-score-cell="A"]');
      const cellB = row.querySelector('[data-open2-score-cell="B"]');
      const inpA = row.querySelector('input[data-open2-side="A"]');
      const inpB = row.querySelector('input[data-open2-side="B"]');
      if (cellA) cellA.style.background = "#ffffff"; if (cellB) cellB.style.background = "#ffffff";
      if (inpA) inpA.style.color = "#0f172a"; if (inpB) inpB.style.color = "#0f172a";
      if (!resCell) return;
      if (!Number.isNaN(sA) && !Number.isNaN(sB)) {
        if (sA > sB) {
          resCell.innerHTML = "<span style='background:#dcfce7;color:#15803d;padding:3px 8px;border-radius:999px;font-weight:800;font-size:12px;'>Team A</span>";
          if (cellA) cellA.style.background = "#dcfce7"; if (cellB) cellB.style.background = "#fee2e2";
          if (inpA) inpA.style.color = "#15803d"; if (inpB) inpB.style.color = "#b91c1c";
        } else if (sB > sA) {
          resCell.innerHTML = "<span style='background:#e0f2fe;color:#0369a1;padding:3px 8px;border-radius:999px;font-weight:800;font-size:12px;'>Team B</span>";
          if (cellB) cellB.style.background = "#dcfce7"; if (cellA) cellA.style.background = "#fee2e2";
          if (inpB) inpB.style.color = "#15803d"; if (inpA) inpA.style.color = "#b91c1c";
        } else {
          resCell.innerHTML = "<span style='background:#fef9c3;color:#a16207;padding:3px 8px;border-radius:999px;font-weight:800;font-size:12px;'>Hòa</span>";
          if (cellA) cellA.style.background = "#fef9c3"; if (cellB) cellB.style.background = "#fef9c3";
        }
      } else {
        resCell.innerHTML = "<span style='color:#64748b;'>-</span>";
      }
    }

    function renderMiniGame1Open2ExcelTab(container) {
      if (!container) return;
      ensureOpen2ScheduleStyles();
      syncOpen2MatchesFromRoster(false);
      const matches = miniGame1Open2Matches;
      const comp = open2ComputeStats(matches, mini1Open2RosterA.map(x => x.name), mini1Open2RosterB.map(x => x.name), mini1Open2KeoMode);
      const { winA, winB, scoreAAll, scoreBAll, playedCount } = comp;
      const diffA = scoreAAll - scoreBAll, diffB = scoreBAll - scoreAAll;
      const isAllDone = playedCount === matches.length && matches.length > 0;
      const statusA = winA > winB ? (isAllDone ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC") : (winB > winA ? (isAllDone ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : "🤝 HÒA");
      const statusB = winB > winA ? (isAllDone ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC") : (winA > winB ? (isAllDone ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : "🤝 HÒA");
      const summaryTitle = getOpen2SummaryTitle();
      const safeSummaryTitle = open2EscapeHtml(summaryTitle);

      const colorByName = new Map();
      mini1Open2RosterA.forEach(x => { if (x.name) colorByName.set(x.name, x.color || "#15803d"); });
      mini1Open2RosterB.forEach(x => { if (x.name) colorByName.set(x.name, x.color || "#0369a1"); });

      const renderVdvPill = (name, fallbackColor) => {
        const clean = String(name || "").trim();
        if (!clean) return `<span style="color:#94a3b8;">-</span>`;
        const col = colorByName.get(clean) || fallbackColor;
        const safeName = open2EscapeHtml(clean);
        const safeJs = open2EscapeJs(clean);
        return `<span class="open2-vdv-pill" data-vdv-name="${safeName}" data-vdv-color="${col}" style="color:${col};background:#ffffff;" onmouseenter="highlightOpen2Vdv('${safeJs}',true)" onmouseleave="highlightOpen2Vdv('${safeJs}',false)">${safeName}</span>`;
      };

      const renderRosterCard = (roster, teamKey, title, headerBg, dotColor) => {
        const rows = roster.map((item, idx) => {
          const c = item.color || (teamKey === 'A' ? '#15803d' : '#0369a1');
          const safeName = open2EscapeHtml(item.name || "");
          return `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:8px 14px;border-bottom:1px solid #e2e8f0;background:${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};gap:8px;">
              <div style="display:flex;align-items:center;gap:8px;min-width:0;flex:1;">
                <span style="display:inline-block;width:9px;height:9px;border-radius:999px;background:${c};flex-shrink:0;"></span>
                <span style="font-weight:700;color:${c};white-space:nowrap;">${item.rankLabel}.</span>
                <input type="text" value="${safeName}" onchange="updateOpen2RosterName('${teamKey}', ${idx}, this.value)"
                  style="border:1px solid transparent;background:transparent;font-weight:700;color:${c};font-size:14px;width:100%;padding:2px 6px;border-radius:6px;"
                  onfocus="this.style.borderColor='#94a3b8';this.style.background='#fff';" onblur="this.style.borderColor='transparent';this.style.background='transparent';" />
              </div>
              <div style="display:flex;align-items:center;gap:4px;flex-shrink:0;">
                <button type="button" ${idx === 0 ? 'disabled' : ''} onclick="moveOpen2Roster('${teamKey}', ${idx}, -1)" style="border:none;background:transparent;cursor:pointer;opacity:${idx === 0 ? 0.3 : 1};">↑</button>
                <button type="button" ${idx === roster.length - 1 ? 'disabled' : ''} onclick="moveOpen2Roster('${teamKey}', ${idx}, 1)" style="border:none;background:transparent;cursor:pointer;opacity:${idx === roster.length - 1 ? 0.3 : 1};">↓</button>
                <button type="button" onclick="editOpen2RosterPrompt('${teamKey}', ${idx})" style="border:none;background:transparent;cursor:pointer;color:#2563eb;">✎</button>
                <button type="button" onclick="clearOpen2Roster('${teamKey}', ${idx})" style="border:none;background:transparent;cursor:pointer;color:#dc2626;">🗑</button>
              </div>
            </div>`;
        }).join('');
        return `<div style="border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;margin-bottom:12px;"><div style="background:${headerBg};color:#fff;padding:9px 14px;font-weight:800;font-size:13px;display:flex;align-items:center;gap:8px;"><span style="width:10px;height:10px;border-radius:999px;border:2px solid #fff;background:${dotColor};display:inline-block;"></span><span>${title} (${roster.filter(x => x.name).length} VĐV)</span></div><div>${rows}</div></div>`;
      };

      const scheduleRowsHtml = matches.map((m, idx) => {
        const sA = open2ParseScore(m.scoreA), sB = open2ParseScore(m.scoreB);
        let resText = "<span style='color:#64748b;'>-</span>", scoreABg = "#ffffff", scoreBBg = "#ffffff", scoreAColor = "#0f172a", scoreBColor = "#0f172a";
        if (!Number.isNaN(sA) && !Number.isNaN(sB)) {
          if (sA > sB) { resText = "<span style='background:#dcfce7;color:#15803d;padding:3px 8px;border-radius:999px;font-weight:800;font-size:12px;'>Team A</span>"; scoreABg = "#dcfce7"; scoreAColor = "#15803d"; scoreBBg = "#fee2e2"; scoreBColor = "#b91c1c"; }
          else if (sB > sA) { resText = "<span style='background:#e0f2fe;color:#0369a1;padding:3px 8px;border-radius:999px;font-weight:800;font-size:12px;'>Team B</span>"; scoreBBg = "#dcfce7"; scoreBColor = "#15803d"; scoreABg = "#fee2e2"; scoreAColor = "#b91c1c"; }
          else { resText = "<span style='background:#fef9c3;color:#a16207;padding:3px 8px;border-radius:999px;font-weight:800;font-size:12px;'>Hòa</span>"; scoreABg = "#fef9c3"; scoreBBg = "#fef9c3"; }
        }
        const keoCell = mini1Open2KeoMode === 'free' ? `<td style="text-align:center;white-space:nowrap;"><input type="number" value="${m.customWin}" onchange="updateOpen2MatchKeo(${idx}, 'customWin', this.value)" style="width:48px;" /> / <input type="number" value="${m.customLose}" onchange="updateOpen2MatchKeo(${idx}, 'customLose', this.value)" style="width:52px;" /></td>` : "";
        const courtClass = String(m.court || "").includes("2") ? "open2-court-2" : "open2-court-1";
        const catClass = m.category === "Đôi nam nữ" ? "open2-cat-mix" : (m.category === "Đôi nữ" ? "open2-cat-female" : "");
        const vdvListAttr = open2EscapeHtml([m.a1, m.a2, m.b1, m.b2].filter(Boolean).join("|"));
        return `
          <tr data-open2-match-idx="${idx}" data-vdv-list="${vdvListAttr}">
            <td style="text-align:center;font-weight:800;white-space:nowrap;">${m.code}</td>
            <td style="text-align:center;font-weight:800;background:#f1f5f9;white-space:nowrap;">${m.round}</td>
            <td style="text-align:center;">${renderVdvPill(m.a1, "#15803d")}</td>
            <td style="text-align:center;">${renderVdvPill(m.a2, "#15803d")}</td>
            <td style="text-align:center;">${renderVdvPill(m.b1, "#0369a1")}</td>
            <td style="text-align:center;">${renderVdvPill(m.b2, "#0369a1")}</td>
            <td data-open2-score-cell="A" style="text-align:center;background:${scoreABg};"><input type="number" min="0" data-open2-side="A" value="${m.scoreA}" oninput="handleOpen2ScoreInput(${idx}, 'scoreA', this.value)" onchange="updateOpen2Field(${idx}, 'scoreA', this.value)" style="width:54px;text-align:center;font-weight:800;color:${scoreAColor};background:transparent;border:1px solid #cbd5e1;border-radius:6px;padding:3px;" /></td>
            <td data-open2-score-cell="B" style="text-align:center;background:${scoreBBg};"><input type="number" min="0" data-open2-side="B" value="${m.scoreB}" oninput="handleOpen2ScoreInput(${idx}, 'scoreB', this.value)" onchange="updateOpen2Field(${idx}, 'scoreB', this.value)" style="width:54px;text-align:center;font-weight:800;color:${scoreBColor};background:transparent;border:1px solid #cbd5e1;border-radius:6px;padding:3px;" /></td>
            ${keoCell}
            <td data-open2-result="1" style="text-align:center;font-weight:700;white-space:nowrap;">${resText}</td>
            <td style="text-align:center;white-space:nowrap;"><span class="open2-court-badge ${courtClass}">${open2EscapeHtml(m.court)}</span></td>
            <td style="text-align:center;white-space:nowrap;"><span class="open2-cat-badge ${catClass}">${open2EscapeHtml(m.category)}</span></td>
            <td style="color:#475569;font-size:12px;white-space:nowrap;">${open2EscapeHtml(m.pairLabel)}</td>
          </tr>`;
      }).join('');

      const traditionalSummaryHtml = buildOpen2TraditionalSummaryHtml(comp);

      const buildTeamStats = (roster, side) => {
        let sumMale = 0, sumMixOrFemale = 0, sumTotal = 0, sumTarget = 0;
        const rows = roster.map(item => {
          const name = item.name; let maleCount = 0, otherCount = 0;
          matches.forEach(m => {
            const p1 = side === 'A' ? m.a1 : m.b1, p2 = side === 'A' ? m.a2 : m.b2;
            if (name && (p1 === name || p2 === name)) { if (m.category === "Đôi nam") maleCount++; else otherCount++; }
          });
          const total = maleCount + otherCount, ok = total === item.target;
          sumMale += maleCount; sumMixOrFemale += otherCount; sumTotal += total; sumTarget += item.target;
          const sideBadge = side === 'A' ? '<span style="background:#dcfce7;color:#15803d;padding:2px 8px;border-radius:999px;font-weight:700;font-size:12px;">Team A</span>' : '<span style="background:#e0f2fe;color:#0369a1;padding:2px 8px;border-radius:999px;font-weight:700;font-size:12px;">Team B</span>';
          return `<tr style="background:${ok ? '#f0fdf4' : '#fef2f2'};"><td style="text-align:center;">${sideBadge}</td><td style="text-align:center;font-weight:700;color:${item.color};">${item.rankLabel}</td><td style="font-weight:700;color:${item.color};">${open2EscapeHtml(name || "-")}</td><td style="text-align:center;background:#eff6ff;color:#1d4ed8;font-weight:700;">${maleCount}</td><td style="text-align:center;background:#fdf4ff;color:#a21caf;font-weight:700;">${otherCount}</td><td style="text-align:center;font-weight:800;background:${ok ? '#dcfce7' : '#fee2e2'};color:${ok ? '#15803d' : '#b91c1c'};">${total}</td><td style="text-align:center;font-weight:700;">${item.target}</td><td style="text-align:center;"><span style="display:inline-block;padding:2px 10px;border-radius:999px;font-weight:800;font-size:12px;background:${ok ? '#16a34a' : '#dc2626'};color:#fff;">${ok ? 'Đạt' : 'Kiểm tra'}</span></td></tr>`;
        }).join('');
        return { rows, sumMale, sumMixOrFemale, sumTotal, sumTarget };
      };

      const stA = buildTeamStats(mini1Open2RosterA, 'A'), stB = buildTeamStats(mini1Open2RosterB, 'B');
      const totalTurns = stA.sumTotal + stB.sumTotal;
      const keoDropdownHtml = typeof renderKeoSelectDropdown === 'function' ? renderKeoSelectDropdown(mini1Open2KeoMode, 'changeOpen2KeoMode') : "";

      container.innerHTML = open2ColorizeHam(`
        <div class="card" style="padding:16px;">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <h2 style="margin:0;">🏆 TỔNG HỢP KẾT QUẢ - ${safeSummaryTitle}</h2>
                <button type="button" onclick="editOpen2SummaryTitle()" title="Đổi tên bảng tổng hợp kết quả Open 2" style="border:1px solid #cbd5e1;background:#f8fafc;color:#2563eb;border-radius:8px;padding:3px 8px;font-size:13px;font-weight:700;cursor:pointer;line-height:1.2;">✎</button>
              </div>
              <div style="color:#d97706;font-size:13px;font-weight:600;">Đã đấu: ${playedCount}/${matches.length} Trận (14 lượt × 2 sân)</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">${keoDropdownHtml}<button class="btn" onclick="resetOpen2Roster()">↺ Khôi phục VĐV &amp; 28 trận mặc định</button></div>
          </div>
          <div class="table-wrap" style="margin-bottom:18px;"><table class="data-table"><thead><tr style="background:#0f172a;color:#fff;"><th>TÊN ĐỘI</th><th style="text-align:center;">SỐ TRẬN THẮNG</th><th style="text-align:center;">TỔNG ĐIỂM GHI ĐƯỢC</th><th style="text-align:center;">HIỆU SỐ ĐIỂM</th><th style="text-align:center;">TRẠNG THÁI</th></tr></thead><tbody><tr style="background:#f0fdf4;"><td style="font-weight:800;"><span style="display:inline-block;width:9px;height:9px;border-radius:999px;background:#16a34a;margin-right:8px;"></span>TEAM A</td><td style="text-align:center;font-weight:800;">${winA}</td><td style="text-align:center;font-weight:800;">${scoreAAll}</td><td style="text-align:center;font-weight:800;color:${diffA >= 0 ? '#15803d' : '#dc2626'};">${diffA > 0 ? `+${diffA}` : diffA}</td><td style="text-align:center;font-weight:800;">${statusA}</td></tr><tr style="background:#eff6ff;"><td style="font-weight:800;"><span style="display:inline-block;width:9px;height:9px;border-radius:999px;background:#0284c7;margin-right:8px;"></span>TEAM B</td><td style="text-align:center;font-weight:800;">${winB}</td><td style="text-align:center;font-weight:800;">${scoreBAll}</td><td style="text-align:center;font-weight:800;color:${diffB >= 0 ? '#15803d' : '#dc2626'};">${diffB > 0 ? `+${diffB}` : diffB}</td><td style="text-align:center;font-weight:800;">${statusB}</td></tr></tbody></table></div>
          <h3 style="margin-bottom:10px;">👥 DANH SÁCH VĐV - ${safeSummaryTitle}</h3>
          ${renderRosterCard(mini1Open2RosterA, 'A', 'DANH SÁCH TEAM A', '#15803d', '#16a34a')}
          ${renderRosterCard(mini1Open2RosterB, 'B', 'DANH SÁCH TEAM B', '#0369a1', '#0284c7')}
          <h3>2. Bảng Lịch Thi Đấu (${matches.length} trận / 14 lượt / 2 sân)</h3>
          <div class="table-wrap" style="margin-bottom:18px;max-height:640px;overflow:auto;">
            <table class="data-table open2-schedule-table">
              <thead>
                <tr>
                  <th style="width:58px;text-align:center;">Mã</th>
                  <th style="width:54px;text-align:center;">Lượt</th>
                  <th style="text-align:center;">Team A – VĐV 1</th>
                  <th style="text-align:center;">Team A – VĐV 2</th>
                  <th style="text-align:center;">Team B – VĐV 1</th>
                  <th style="text-align:center;">Team B – VĐV 2</th>
                  <th style="width:72px;text-align:center;">Điểm A</th>
                  <th style="width:72px;text-align:center;">Điểm B</th>
                  ${mini1Open2KeoMode === 'free' ? '<th style="width:124px;text-align:center;">Kèo W/L</th>' : ''}
                  <th style="width:98px;text-align:center;">Kết quả</th>
                  <th style="width:74px;text-align:center;">Sân</th>
                  <th style="width:98px;text-align:center;">Nội dung</th>
                  <th>Cặp hạng</th>
                </tr>
              </thead>
              <tbody>${scheduleRowsHtml}</tbody>
            </table>
          </div>
          <h3>3. Tổng Hợp Kèo Truyền Thống</h3>
          ${traditionalSummaryHtml}
          <h3>4. Thống Kê Số Trận &amp; Mục Tiêu VĐV</h3>
          <div class="table-wrap"><table class="data-table"><thead><tr><th style="text-align:center;">Team</th><th style="width:90px;text-align:center;">Hạng</th><th>Tên VĐV</th><th style="width:90px;text-align:center;">Đôi nam</th><th style="width:125px;text-align:center;">Nam nữ / Đôi nữ</th><th style="width:100px;text-align:center;">Tổng trận</th><th style="width:85px;text-align:center;">Mục tiêu</th><th style="width:95px;text-align:center;">Kiểm tra</th></tr></thead><tbody>${stA.rows}${stB.rows}</tbody><tfoot><tr><td colspan="3" style="font-weight:800;">TỔNG LƯỢT VĐV</td><td style="text-align:center;font-weight:800;">${stA.sumMale + stB.sumMale}</td><td style="text-align:center;font-weight:800;">${stA.sumMixOrFemale + stB.sumMixOrFemale}</td><td style="text-align:center;font-weight:800;">${totalTurns}</td><td style="text-align:center;font-weight:800;">/ 4 = ${totalTurns / 4} trận</td><td style="text-align:center;font-weight:800;">${matches.length} trận</td></tr></tfoot></table></div>
        </div>
      `);
    }
    window.renderMiniGame1Open2ExcelTab = renderMiniGame1Open2ExcelTab;

    function renderMiniGame1Open2Tab(container) { renderMiniGame1Open2ExcelTab(container); }
    window.renderMiniGame1Open2Tab = renderMiniGame1Open2Tab;
