// ==========================================================================
// MODULE 08 (ENTRY): SHARED HELPERS, REGISTRY & INIT FOR MINIGAME 1
// ==========================================================================
    function parseScoreVal(val) {
      if (val === null || val === undefined) return NaN;
      const str = String(val).trim();
      if (str === "") return NaN;
      const num = Number(str);
      return Number.isFinite(num) ? num : NaN;
    }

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
        scoreA: (m.scoreA === null || m.scoreA === undefined) ? "" : String(m.scoreA),
        scoreB: (m.scoreB === null || m.scoreB === undefined) ? "" : String(m.scoreB),
        b1: m.b1 || "",
        b2: m.b2 || "",
        customWin: m.customWin !== undefined ? Number(m.customWin) : 5,
        customLose: m.customLose !== undefined ? Number(m.customLose) : -15
      }));
    }
    window.cloneMiniMatches = cloneMiniMatches;

    function triggerSyncSave() {
      if (typeof window.saveDataToFirestore === "function") {
        window.saveDataToFirestore();
      }
      if (typeof window.autoBackupTick === "function") {
        window.autoBackupTick("minigame1");
      }
    }

    function computeOpenStats(matchesList, teamA, teamB, keoMode) {
      let winA = 0, winB = 0, scoreAAll = 0, scoreBAll = 0, playedCount = 0;
      const allVdvs = Array.from(new Set([...(teamA || []), ...(teamB || [])].filter(Boolean)));
      const stats = {};
      allVdvs.forEach(v => {
        stats[v] = { played: 0, winCount: 0, loseCount: 0, drawCount: 0, winK: 0, loseK: 0, total: 0 };
      });

      (matchesList || []).forEach(m => {
        const sA = parseScoreVal(m.scoreA);
        const sB = parseScoreVal(m.scoreB);
        if (!Number.isNaN(sA) && !Number.isNaN(sB)) {
          playedCount++;
          scoreAAll += sA;
          scoreBAll += sB;

          const { winAmt, loseAmt } = getMiniKeoValues(keoMode, m);
          const isHam = (sA === 0 || sB === 0);
          const effWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          const effLose = isHam ? loseAmt * 2 : loseAmt;
          const pairA = [m.a1, m.a2].filter(Boolean);
          const pairB = [m.b1, m.b2].filter(Boolean);

          if (sA > sB) {
            winA++;
            pairA.forEach(v => {
              if (stats[v]) { stats[v].played++; stats[v].winCount++; stats[v].winK += effWin; stats[v].total += effWin; }
            });
            pairB.forEach(v => {
              if (stats[v]) { stats[v].played++; stats[v].loseCount++; stats[v].loseK += effLose; stats[v].total += effLose; }
            });
          } else if (sB > sA) {
            winB++;
            pairB.forEach(v => {
              if (stats[v]) { stats[v].played++; stats[v].winCount++; stats[v].winK += effWin; stats[v].total += effWin; }
            });
            pairA.forEach(v => {
              if (stats[v]) { stats[v].played++; stats[v].loseCount++; stats[v].loseK += effLose; stats[v].total += effLose; }
            });
          } else {
            [...pairA, ...pairB].forEach(v => {
              if (stats[v]) { stats[v].played++; stats[v].drawCount++; }
            });
          }
        }
      });

      return { winA, winB, scoreAAll, scoreBAll, playedCount, allVdvs, stats };
    }
    window.computeOpenStats = computeOpenStats;

    if (!titlesConfig.subOpen1) titlesConfig.subOpen1 = "Minigame Tất Niên 2026";
    if (!titlesConfig.subOpen2) titlesConfig.subOpen2 = "Mini Game Open 2";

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
    window.OPEN_STATE_MAP = OPEN_STATE_MAP;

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

    function renderOpenTabByKey(container, openKey) {
      if (openKey === 'open2') {
        renderMiniGame1Open2ExcelTab(container);
        return;
      }
      renderMiniGame1Open1Tab(container, true);
    }

    window.addEventListener("DOMContentLoaded", () => {
      if (typeof ensureOpen1Matches === "function") ensureOpen1Matches();
      restoreOpenLocal('open1');
      if (typeof restoreOpen2Local === "function") restoreOpen2Local();
    });
