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

    function ensureOpen2Styles() {
      if (document.getElementById("cmtdOpen2Styles")) return;
      const style = document.createElement("style");
      style.id = "cmtdOpen2Styles";
      style.textContent = `
        @keyframes cmtdVdvPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
          50% { box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.14); }
        }
        .cmtd-open2-card {
          padding: 12px;
          border-radius: 14px;
        }
        .cmtd-open2-header {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 12px;
        }
        .cmtd-open2-title {
          margin: 0;
          font-size: 16px;
          line-height: 1.3;
          font-weight: 800;
        }
        .cmtd-open2-vdv-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 2px 7px;
          border-radius: 999px;
          font-weight: 800;
          font-size: 11px;
          line-height: 1.25;
          color: var(--vdv-color, #0f172a);
          background: color-mix(in srgb, var(--vdv-color, #0f172a) 11%, #ffffff);
          border: 1px solid color-mix(in srgb, var(--vdv-color, #0f172a) 34%, transparent);
          text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
          transition: transform 0.16s ease, box-shadow 0.16s ease, background 0.16s ease;
          white-space: nowrap;
        }
        .cmtd-open2-vdv-chip::before {
          content: "";
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: var(--vdv-color, #0f172a);
          box-shadow: 0 0 6px var(--vdv-color, #0f172a);
          flex-shrink: 0;
        }
        .cmtd-open2-vdv-chip:hover {
          transform: translateY(-1px) scale(1.03);
          background: color-mix(in srgb, var(--vdv-color, #0f172a) 18%, #ffffff);
          box-shadow: 0 3px 10px color-mix(in srgb, var(--vdv-color, #0f172a) 28%, transparent);
          animation: cmtdVdvPulse 1.4s ease-in-out infinite;
        }
        .cmtd-open2-table-wrap {
          width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
        }
        .cmtd-open2-fund-wrap {
          width: 100%;
          max-width: 100%;
          overflow-x: hidden;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          background: #ffffff;
        }
        .cmtd-open2-schedule-table {
          width: 100%;
          min-width: 1180px;
          border-collapse: collapse;
          font-size: 11.5px;
        }
        .cmtd-open2-schedule-table th,
        .cmtd-open2-schedule-table td {
          padding: 6px 5px;
          border-bottom: 1px solid #e2e8f0;
          vertical-align: middle;
          white-space: nowrap;
        }
        .cmtd-open2-schedule-table thead th {
          background: #0f172a;
          color: #ffffff;
          font-weight: 800;
          font-size: 10.5px;
          position: sticky;
          top: 0;
          z-index: 2;
        }
        .cmtd-open2-schedule-table tbody tr:hover {
          background: #f8fafc;
        }
        .cmtd-open2-player-select {
          width: 100%;
          min-width: 102px;
          max-width: 128px;
          padding: 3px 6px;
          border-radius: 999px;
          font-size: 10.5px;
          font-weight: 800;
          color: var(--vdv-color, #0f172a);
          background: color-mix(in srgb, var(--vdv-color, #0f172a) 10%, #ffffff);
          border: 1px solid color-mix(in srgb, var(--vdv-color, #0f172a) 38%, transparent);
          cursor: pointer;
          outline: none;
        }
        .cmtd-open2-player-select:focus {
          border-color: var(--vdv-color, #2563eb);
          box-shadow: 0 0 0 2px color-mix(in srgb, var(--vdv-color, #2563eb) 22%, transparent);
        }
        .cmtd-open2-mini-input,
        .cmtd-open2-mini-select {
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 2px 4px;
          font-size: 10.5px;
          font-weight: 700;
          color: #0f172a;
          background: #ffffff;
        }
        .cmtd-open2-score-box {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 50px;
          height: 26px;
        }
        .cmtd-open2-score-input {
          width: 50px;
          height: 26px;
          text-align: center;
          font-weight: 800;
          font-size: 11.5px;
          background: transparent;
          border: 1px solid #cbd5e1;
          border-radius: 6px;
          padding: 2px 3px;
        }
        .cmtd-open2-score-box.is-ham .cmtd-open2-score-input {
          color: transparent !important;
          caret-color: #dc2626;
          background: #fee2e2;
          border-color: #ef4444;
        }
        .cmtd-open2-score-box.is-ham::after {
          content: "HẦM";
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #dc2626;
          font-weight: 900;
          font-size: 10.5px;
          letter-spacing: 0.4px;
          pointer-events: none;
        }
        .cmtd-open2-fund-table {
          width: 100%;
          max-width: 100%;
          min-width: 0;
          table-layout: fixed;
          border-collapse: collapse;
          font-size: 10.5px;
        }
        .cmtd-open2-fund-table th,
        .cmtd-open2-fund-table td {
          padding: 6px 3px;
          border-bottom: 1px solid #e2e8f0;
          vertical-align: middle;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .cmtd-open2-fund-table .cmtd-open2-vdv-chip {
          max-width: 100%;
          padding: 1.5px 5px;
          font-size: 9.5px;
          gap: 3px;
        }
        .cmtd-open2-fund-table .cmtd-open2-vdv-chip::before {
          width: 5px;
          height: 5px;
        }
        .cmtd-open2-stats-table {
          width: 100%;
          min-width: 520px;
          border-collapse: collapse;
          font-size: 11px;
        }
        .cmtd-open2-stats-table th,
        .cmtd-open2-stats-table td {
          padding: 6px 5px;
          border-bottom: 1px solid #e2e8f0;
          vertical-align: middle;
          white-space: nowrap;
        }
        .cmtd-open2-del-match-btn {
          border: 1px solid rgba(220, 38, 38, 0.35);
          background: #fef2f2;
          color: #dc2626;
          border-radius: 6px;
          padding: 2px 6px;
          font-size: 10px;
          font-weight: 800;
          cursor: pointer;
        }
        .cmtd-open2-del-match-btn:hover {
          background: #dc2626;
          color: #ffffff;
        }
        @media (max-width: 639px) {
          .cmtd-open2-card {
            padding: 8px;
            border-radius: 10px;
          }
          .cmtd-open2-title {
            font-size: 14px;
          }
          .cmtd-open2-vdv-chip {
            font-size: 10px;
            padding: 2px 5px;
          }
          .cmtd-open2-schedule-table,
          .cmtd-open2-stats-table {
            font-size: 10px;
          }
          .cmtd-open2-fund-table {
            font-size: 8.5px;
          }
          .cmtd-open2-fund-table th,
          .cmtd-open2-fund-table td {
            padding: 5px 1.5px;
          }
          .cmtd-open2-fund-table .cmtd-open2-vdv-chip {
            font-size: 8.5px;
            padding: 1px 3px;
            gap: 2px;
          }
          .cmtd-open2-schedule-table th,
          .cmtd-open2-schedule-table td,
          .cmtd-open2-stats-table th,
          .cmtd-open2-stats-table td {
            padding: 5px 4px;
          }
          .cmtd-open2-score-box,
          .cmtd-open2-score-input {
            width: 44px;
          }
        }
      `;
      document.head.appendChild(style);
    }

    function isOpen2ZeroScore(val) {
      if (val === "" || val === null || val === undefined) return false;
      const n = Number(val);
      return !Number.isNaN(n) && n === 0;
    }

    function getOpen2VdvColorMap() {
      const map = {};
      (mini1Open2RosterA || []).forEach(item => {
        if (item && item.name) map[item.name] = item.color || "#15803d";
      });
      (mini1Open2RosterB || []).forEach(item => {
        if (item && item.name) map[item.name] = item.color || "#0369a1";
      });
      return map;
    }

    function getOpen2SelectableNames(teamKey) {
      const roster = teamKey === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
      const otherRoster = teamKey === 'A' ? mini1Open2RosterB : mini1Open2RosterA;
      const names = [];
      const pushName = (n) => {
        const t = String(n || "").trim();
        if (t && !names.includes(t)) names.push(t);
      };
      (roster || []).forEach(x => pushName(x && x.name));
      if (Array.isArray(vdvs)) vdvs.forEach(pushName);
      (otherRoster || []).forEach(x => pushName(x && x.name));
      return names;
    }

    function renderOpen2PlayerSelect(idx, field, currentValue, teamKey, fallbackColor) {
      const colorMap = getOpen2VdvColorMap();
      const color = colorMap[currentValue] || fallbackColor;
      const optionsList = getOpen2SelectableNames(teamKey);
      const safeCurrent = String(currentValue || "").trim();
      const optionsHtml = [
        `<option value="">-- Chọn VĐV --</option>`,
        ...optionsList.map(nm => {
          const esc = nm.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
          const selected = nm === safeCurrent ? " selected" : "";
          return `<option value="${esc}"${selected}>${esc}</option>`;
        })
      ].join("");

      return `<select class="cmtd-open2-player-select" style="--vdv-color:${color};" onchange="updateOpen2Field(${idx}, '${field}', this.value)">${optionsHtml}</select>`;
    }

    function renderOpen2VdvChip(name, fallbackColor = "#0f172a") {
      if (!name) return `<span style="color:#94a3b8;">-</span>`;
      const colorMap = getOpen2VdvColorMap();
      const color = colorMap[name] || fallbackColor;
      const safeName = String(name).replace(/</g, "&lt;").replace(/>/g, "&gt;");
      return `<span class="cmtd-open2-vdv-chip" style="--vdv-color:${color};">${safeName}</span>`;
    }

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
      miniGame1Open2Matches = cloneMiniMatches(matches);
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

      if (forceRebuild || !Array.isArray(miniGame1Open2Matches) || miniGame1Open2Matches.length === 0) {
        miniGame1Open2Matches = OPEN2_MATCH_TEMPLATE.map(t => ({
          id: t.id, code: `M${String(t.id).padStart(2, '0')}`, round: t.round, court: t.court, category: t.category,
          group: `Lượt ${t.round}`, pairLabel: t.pairLabel, r1: t.r1, r2: t.r2,
          a1: mapA[t.r1] || "", a2: mapA[t.r2] || "", scoreA: "", scoreB: "",
          b1: mapB[t.r1] || "", b2: mapB[t.r2] || "", customWin: 5, customLose: -15,
          isCustomMatch: false, manualNames: false
        }));
        window.miniGame1Open2Matches = miniGame1Open2Matches;
        return;
      }

      miniGame1Open2Matches.forEach((m, idx) => {
        const tpl = OPEN2_MATCH_TEMPLATE[idx];
        if (tpl && !m.isCustomMatch) {
          Object.assign(m, {
            id: tpl.id,
            code: m.code || `M${String(tpl.id).padStart(2, '0')}`,
            round: m.round !== undefined ? m.round : tpl.round,
            court: m.court || tpl.court,
            category: m.category || tpl.category,
            group: `Lượt ${m.round !== undefined ? m.round : tpl.round}`,
            pairLabel: m.pairLabel || tpl.pairLabel,
            r1: tpl.r1,
            r2: tpl.r2
          });
        }
        if (!m.manualNames) {
          if (m.r1 && Object.prototype.hasOwnProperty.call(mapA, m.r1)) m.a1 = mapA[m.r1] || "";
          if (m.r2 && Object.prototype.hasOwnProperty.call(mapA, m.r2)) m.a2 = mapA[m.r2] || "";
          if (m.r1 && Object.prototype.hasOwnProperty.call(mapB, m.r1)) m.b1 = mapB[m.r1] || "";
          if (m.r2 && Object.prototype.hasOwnProperty.call(mapB, m.r2)) m.b2 = mapB[m.r2] || "";
        }
      });
      window.miniGame1Open2Matches = miniGame1Open2Matches;
    }
    window.syncOpen2MatchesFromRoster = syncOpen2MatchesFromRoster;

    function addOpen2CustomMatch() {
      const nextNum = miniGame1Open2Matches.length + 1;
      const lastMatch = miniGame1Open2Matches[miniGame1Open2Matches.length - 1];
      const nextRound = lastMatch ? (Number(lastMatch.round) || 14) : 14;
      const mapA = {}, mapB = {};
      mini1Open2RosterA.forEach(item => { mapA[item.rankKey] = item.name; });
      mini1Open2RosterB.forEach(item => { mapB[item.rankKey] = item.name; });

      miniGame1Open2Matches.push({
        id: nextNum,
        code: `M${String(nextNum).padStart(2, '0')}`,
        round: nextRound,
        court: "Sân 1",
        category: "Đôi nam",
        group: `Lượt ${nextRound}`,
        pairLabel: "Trận bổ sung",
        r1: "nam1",
        r2: "nam2",
        a1: mapA["nam1"] || "",
        a2: mapA["nam2"] || "",
        scoreA: "",
        scoreB: "",
        b1: mapB["nam1"] || "",
        b2: mapB["nam2"] || "",
        customWin: 5,
        customLose: -15,
        isCustomMatch: true,
        manualNames: false
      });
      window.miniGame1Open2Matches = miniGame1Open2Matches;
      persistOpen2Local(); triggerSyncSave(); renderCurrentTab();
    }

    function deleteOpen2Match(idx) {
      if (!miniGame1Open2Matches[idx]) return;
      const m = miniGame1Open2Matches[idx];
      if (!confirm(`Xóa trận ${m.code || (idx + 1)} khỏi bảng lịch thi đấu?`)) return;
      miniGame1Open2Matches.splice(idx, 1);
      window.miniGame1Open2Matches = miniGame1Open2Matches;
      persistOpen2Local(); triggerSyncSave(); renderCurrentTab();
    }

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
        persistOpenLocal('open2');
      } catch (e) {}
    }

    function restoreOpen2Local() {
      try {
        const raw = localStorage.getItem("cmtd_mini1_open2_v3");
        if (!raw) { syncOpen2MatchesFromRoster(true); return; }
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.rosterA) && parsed.rosterA.length === 9) mini1Open2RosterA = parsed.rosterA.map((item, idx) => Object.assign({}, DEFAULT_OPEN2_ROSTER_A[idx], item));
        if (Array.isArray(parsed.rosterB) && parsed.rosterB.length === 9) mini1Open2RosterB = parsed.rosterB.map((item, idx) => Object.assign({}, DEFAULT_OPEN2_ROSTER_B[idx], item));
        if (parsed.keoMode) mini1Open2KeoMode = parsed.keoMode;
        if (parsed.payment && typeof parsed.payment === 'object') mini1Open2Payment = parsed.payment;
        if (Array.isArray(parsed.matches) && parsed.matches.length > 0) miniGame1Open2Matches = cloneMiniMatches(parsed.matches);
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
      if (trimmed && Array.isArray(vdvs) && !vdvs.includes(trimmed)) {
        players.push({ id: players.length + 1, name: trimmed, gender: roster[index].rankKey.startsWith("nữ") ? "Nữ" : "Nam" });
        syncVdvsFromPlayers();
      }
      if (oldName && mini1Open2Payment[`open2_${oldName}`] !== undefined && trimmed) mini1Open2Payment[`open2_${trimmed}`] = mini1Open2Payment[`open2_${oldName}`];
      syncOpen2MatchesFromRoster(false); persistOpen2Local(); triggerSyncSave(); renderCurrentTab();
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
      syncOpen2MatchesFromRoster(false); persistOpen2Local(); triggerSyncSave(); renderCurrentTab();
    }

    function clearOpen2Roster(team, index) {
      const roster = team === 'A' ? mini1Open2RosterA : mini1Open2RosterB;
      if (!roster[index]) return;
      if (!confirm(`Xóa tên VĐV ${roster[index].name || "(trống)"} khỏi ${roster[index].rankLabel} (Team ${team})?`)) return;
      roster[index].name = "";
      syncOpen2MatchesFromRoster(false); persistOpen2Local(); triggerSyncSave(); renderCurrentTab();
    }

    function resetOpen2Roster() {
      if (!confirm("Khôi phục danh sách VĐV mặc định & 28 trận chuẩn của Mini Game Open 2?")) return;
      mini1Open2RosterA = DEFAULT_OPEN2_ROSTER_A.map(x => Object.assign({}, x));
      mini1Open2RosterB = DEFAULT_OPEN2_ROSTER_B.map(x => Object.assign({}, x));
      mini1Open2Payment = {};
      syncOpen2MatchesFromRoster(true); persistOpen2Local(); triggerSyncSave(); renderCurrentTab();
    }

    function changeOpen2KeoMode(mode) {
      mini1Open2KeoMode = mode; window.mini1Open2KeoMode = mode;
      persistOpen2Local(); triggerSyncSave(); renderCurrentTab();
    }

    function updateOpen2MatchKeo(idx, field, val) {
      if (miniGame1Open2Matches[idx]) { miniGame1Open2Matches[idx][field] = Number(val); persistOpen2Local(); triggerSyncSave(); renderCurrentTab(); }
    }

    function updateOpen2Field(idx, field, val) {
      if (miniGame1Open2Matches[idx]) {
        const m = miniGame1Open2Matches[idx];
        if (field === 'round') {
          const rNum = Math.max(1, parseInt(val, 10) || 1);
          m.round = rNum;
          m.group = `Lượt ${rNum}`;
        } else {
          m[field] = val === "" ? "" : String(val).trim();
        }
        if (field === 'a1' || field === 'a2' || field === 'b1' || field === 'b2') {
          m.manualNames = true;
        }
        persistOpen2Local(); triggerSyncSave(); renderCurrentTab();
      }
    }

    function toggleOpen2Payment(payKey) {
      if (!isAdminVerified) return alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
      mini1Open2Payment[payKey] = !mini1Open2Payment[payKey];
      persistOpen2Local(); triggerSyncSave(); renderCurrentTab();
    }

    function handleOpen2ScoreInput(idx, field, val) {
      if (!miniGame1Open2Matches[idx]) return;
      miniGame1Open2Matches[idx][field] = val === "" ? "" : String(Math.max(0, parseInt(val, 10) || 0));
      persistOpen2Local(); triggerSyncSave();

      const row = document.querySelector(`tr[data-open2-match-idx="${idx}"]`);
      if (!row) return;
      const m = miniGame1Open2Matches[idx];
      const sA = parseScoreVal(m.scoreA), sB = parseScoreVal(m.scoreB);
      const resCell = row.querySelector('[data-open2-result="1"]');
      const cellA = row.querySelector('[data-open2-score-cell="A"]');
      const cellB = row.querySelector('[data-open2-score-cell="B"]');
      const boxA = row.querySelector('[data-open2-score-box="A"]');
      const boxB = row.querySelector('[data-open2-score-box="B"]');
      const inpA = row.querySelector('input[data-open2-side="A"]');
      const inpB = row.querySelector('input[data-open2-side="B"]');
      if (boxA) boxA.classList.toggle("is-ham", isOpen2ZeroScore(m.scoreA));
      if (boxB) boxB.classList.toggle("is-ham", isOpen2ZeroScore(m.scoreB));
      if (cellA) cellA.style.background = "#ffffff"; if (cellB) cellB.style.background = "#ffffff";
      if (inpA) inpA.style.color = "#0f172a"; if (inpB) inpB.style.color = "#0f172a";
      if (!resCell) return;
      if (!Number.isNaN(sA) && !Number.isNaN(sB)) {
        if (sA > sB) {
          resCell.innerHTML = "<span style='background:#dcfce7;color:#15803d;padding:2px 7px;border-radius:999px;font-weight:800;font-size:11px;'>Team A</span>";
          if (cellA) cellA.style.background = "#dcfce7"; if (cellB) cellB.style.background = "#fee2e2";
          if (inpA) inpA.style.color = "#15803d"; if (inpB) inpB.style.color = "#b91c1c";
        } else if (sB > sA) {
          resCell.innerHTML = "<span style='background:#e0f2fe;color:#0369a1;padding:2px 7px;border-radius:999px;font-weight:800;font-size:11px;'>Team B</span>";
          if (cellB) cellB.style.background = "#dcfce7"; if (cellA) cellA.style.background = "#fee2e2";
          if (inpB) inpB.style.color = "#15803d"; if (inpA) inpA.style.color = "#b91c1c";
        } else {
          resCell.innerHTML = "<span style='background:#fef9c3;color:#a16207;padding:2px 7px;border-radius:999px;font-weight:800;font-size:11px;'>Hòa</span>";
          if (cellA) cellA.style.background = "#fef9c3"; if (cellB) cellB.style.background = "#fef9c3";
        }
      } else {
        resCell.innerHTML = "<span style='color:#64748b;'>-</span>";
      }
    }

    function renderMiniGame1Open2ExcelTab(container) {
      ensureOpen2Styles();
      syncOpen2MatchesFromRoster(false);
      const matches = miniGame1Open2Matches;
      const comp = computeOpenStats(matches, mini1Open2RosterA.map(x => x.name), mini1Open2RosterB.map(x => x.name), mini1Open2KeoMode);
      const { winA, winB, scoreAAll, scoreBAll, playedCount } = comp;
      const diffA = scoreAAll - scoreBAll, diffB = scoreBAll - scoreAAll;
      const isAllDone = playedCount === matches.length && matches.length > 0;
      const statusA = winA > winB ? (isAllDone ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC") : (winB > winA ? (isAllDone ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : "🤝 HÒA");
      const statusB = winB > winA ? (isAllDone ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC") : (winA > winB ? (isAllDone ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN") : "🤝 HÒA");

      const renderRosterCard = (roster, teamKey, title, headerBg, dotColor) => {
        const rows = roster.map((item, idx) => {
          const c = item.color || (teamKey === 'A' ? '#15803d' : '#0369a1');
          const safeName = (item.name || "").replace(/"/g, '&quot;');
          return `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:7px 10px;border-bottom:1px solid #e2e8f0;background:${idx % 2 === 0 ? '#ffffff' : '#f8fafc'};gap:6px;">
              <div style="display:flex;align-items:center;gap:6px;min-width:0;flex:1;">
                <span style="display:inline-block;width:8px;height:8px;border-radius:999px;background:${c};box-shadow:0 0 6px ${c};flex-shrink:0;"></span>
                <span style="font-weight:800;color:${c};white-space:nowrap;font-size:11.5px;">${item.rankLabel}.</span>
                <input type="text" value="${safeName}" onchange="updateOpen2RosterName('${teamKey}', ${idx}, this.value)"
                  style="border:1px solid color-mix(in srgb, ${c} 28%, transparent);background:color-mix(in srgb, ${c} 8%, #ffffff);font-weight:800;color:${c};font-size:12px;width:100%;padding:2px 7px;border-radius:999px;min-width:0;"
                  onfocus="this.style.borderColor='${c}';this.style.background='#fff';" onblur="this.style.borderColor='color-mix(in srgb, ${c} 28%, transparent)';this.style.background='color-mix(in srgb, ${c} 8%, #ffffff)';" />
              </div>
              <div style="display:flex;align-items:center;gap:3px;flex-shrink:0;font-size:12px;">
                <button type="button" ${idx === 0 ? 'disabled' : ''} onclick="moveOpen2Roster('${teamKey}', ${idx}, -1)" style="border:none;background:transparent;cursor:pointer;opacity:${idx === 0 ? 0.3 : 1};padding:0 2px;">↑</button>
                <button type="button" ${idx === roster.length - 1 ? 'disabled' : ''} onclick="moveOpen2Roster('${teamKey}', ${idx}, 1)" style="border:none;background:transparent;cursor:pointer;opacity:${idx === roster.length - 1 ? 0.3 : 1};padding:0 2px;">↓</button>
                <button type="button" onclick="editOpen2RosterPrompt('${teamKey}', ${idx})" style="border:none;background:transparent;cursor:pointer;color:#2563eb;padding:0 2px;">✎</button>
                <button type="button" onclick="clearOpen2Roster('${teamKey}', ${idx})" style="border:none;background:transparent;cursor:pointer;color:#dc2626;padding:0 2px;">🗑</button>
              </div>
            </div>`;
        }).join('');
        return `<div style="border:1px solid #cbd5e1;border-radius:10px;overflow:hidden;margin-bottom:10px;"><div style="background:${headerBg};color:#fff;padding:8px 12px;font-weight:800;font-size:12px;display:flex;align-items:center;gap:8px;"><span style="width:9px;height:9px;border-radius:999px;border:2px solid #fff;background:${dotColor};display:inline-block;"></span><span>${title} (${roster.filter(x => x.name).length} VĐV)</span></div><div>${rows}</div></div>`;
      };

      const scheduleRowsHtml = matches.map((m, idx) => {
        const sA = parseScoreVal(m.scoreA), sB = parseScoreVal(m.scoreB);
        let resText = "<span style='color:#64748b;'>-</span>", scoreABg = "#ffffff", scoreBBg = "#ffffff", scoreAColor = "#0f172a", scoreBColor = "#0f172a";
        if (!Number.isNaN(sA) && !Number.isNaN(sB)) {
          if (sA > sB) { resText = "<span style='background:#dcfce7;color:#15803d;padding:2px 7px;border-radius:999px;font-weight:800;font-size:10.5px;'>Team A</span>"; scoreABg = "#dcfce7"; scoreAColor = "#15803d"; scoreBBg = "#fee2e2"; scoreBColor = "#b91c1c"; }
          else if (sB > sA) { resText = "<span style='background:#e0f2fe;color:#0369a1;padding:2px 7px;border-radius:999px;font-weight:800;font-size:10.5px;'>Team B</span>"; scoreBBg = "#dcfce7"; scoreBColor = "#15803d"; scoreABg = "#fee2e2"; scoreAColor = "#b91c1c"; }
          else { resText = "<span style='background:#fef9c3;color:#a16207;padding:2px 7px;border-radius:999px;font-weight:800;font-size:10.5px;'>Hòa</span>"; scoreABg = "#fef9c3"; scoreBBg = "#fef9c3"; }
        }
        const hamA = isOpen2ZeroScore(m.scoreA) ? " is-ham" : "";
        const hamB = isOpen2ZeroScore(m.scoreB) ? " is-ham" : "";
        const keoCell = mini1Open2KeoMode === 'free'
          ? `<td><input type="number" value="${m.customWin}" onchange="updateOpen2MatchKeo(${idx}, 'customWin', this.value)" style="width:42px;font-size:10.5px;border:1px solid #cbd5e1;border-radius:4px;padding:2px;" /> / <input type="number" value="${m.customLose}" onchange="updateOpen2MatchKeo(${idx}, 'customLose', this.value)" style="width:46px;font-size:10.5px;border:1px solid #cbd5e1;border-radius:4px;padding:2px;" /></td>`
          : "";
        const safeCode = String(m.code || `M${String(idx + 1).padStart(2, '0')}`).replace(/"/g, '&quot;');
        const safePair = String(m.pairLabel || "").replace(/"/g, '&quot;');
        return `
          <tr data-open2-match-idx="${idx}">
            <td style="text-align:center;"><input type="text" value="${safeCode}" onchange="updateOpen2Field(${idx}, 'code', this.value)" class="cmtd-open2-mini-input" style="width:48px;text-align:center;" /></td>
            <td style="text-align:center;background:#f1f5f9;"><input type="number" min="1" value="${m.round || 1}" onchange="updateOpen2Field(${idx}, 'round', this.value)" class="cmtd-open2-mini-input" style="width:42px;text-align:center;" /></td>
            <td>${renderOpen2PlayerSelect(idx, 'a1', m.a1, 'A', '#15803d')}</td>
            <td>${renderOpen2PlayerSelect(idx, 'a2', m.a2, 'A', '#15803d')}</td>
            <td>${renderOpen2PlayerSelect(idx, 'b1', m.b1, 'B', '#0369a1')}</td>
            <td>${renderOpen2PlayerSelect(idx, 'b2', m.b2, 'B', '#0369a1')}</td>
            <td data-open2-score-cell="A" style="text-align:center;background:${scoreABg};"><div data-open2-score-box="A" class="cmtd-open2-score-box${hamA}"><input type="number" min="0" data-open2-side="A" value="${m.scoreA}" oninput="handleOpen2ScoreInput(${idx}, 'scoreA', this.value)" onchange="updateOpen2Field(${idx}, 'scoreA', this.value)" class="cmtd-open2-score-input" style="color:${scoreAColor};" /></div></td>
            <td data-open2-score-cell="B" style="text-align:center;background:${scoreBBg};"><div data-open2-score-box="B" class="cmtd-open2-score-box${hamB}"><input type="number" min="0" data-open2-side="B" value="${m.scoreB}" oninput="handleOpen2ScoreInput(${idx}, 'scoreB', this.value)" onchange="updateOpen2Field(${idx}, 'scoreB', this.value)" class="cmtd-open2-score-input" style="color:${scoreBColor};" /></div></td>
            ${keoCell}
            <td data-open2-result="1" style="text-align:center;font-weight:700;">${resText}</td>
            <td style="text-align:center;"><select onchange="updateOpen2Field(${idx}, 'court', this.value)" class="cmtd-open2-mini-select"><option value="Sân 1"${m.court === 'Sân 1' ? ' selected' : ''}>Sân 1</option><option value="Sân 2"${m.court === 'Sân 2' ? ' selected' : ''}>Sân 2</option><option value="Sân 3"${m.court === 'Sân 3' ? ' selected' : ''}>Sân 3</option></select></td>
            <td style="text-align:center;"><select onchange="updateOpen2Field(${idx}, 'category', this.value)" class="cmtd-open2-mini-select"><option value="Đôi nam"${m.category === 'Đôi nam' ? ' selected' : ''}>Đôi nam</option><option value="Đôi nam nữ"${m.category === 'Đôi nam nữ' ? ' selected' : ''}>Đôi nam nữ</option><option value="Đôi nữ"${m.category === 'Đôi nữ' ? ' selected' : ''}>Đôi nữ</option></select></td>
            <td><input type="text" value="${safePair}" onchange="updateOpen2Field(${idx}, 'pairLabel', this.value)" class="cmtd-open2-mini-input" style="width:140px;" /></td>
            <td style="text-align:center;"><button type="button" class="cmtd-open2-del-match-btn" onclick="deleteOpen2Match(${idx})">Xóa</button></td>
          </tr>`;
      }).join('');

      let sumBringBack = 0, sumThucThu = 0, sumAmThucTe = 0;
      const fundRowsHtml = comp.allVdvs.map(v => {
        const st = comp.stats[v] || { played: 0, winK: 0, loseK: 0, total: 0 };
        const payKey = `open2_${v}`; const isPaid = mini1Open2Payment[payKey] || false;
        let bringBack = 0;
        if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack += bringBack; }
        if (st.total < 0) { sumAmThucTe += st.total; if (isPaid) sumThucThu += Math.abs(st.total); }
        const noteText = st.total < 0 ? (isPaid ? "Đã nộp" : "Chưa nộp") : (st.total > 0 ? (isPaid ? "Đã nhận" : "Chưa nhận") : "-");
        return `<tr><td>${renderOpen2VdvChip(v)}</td><td style="text-align:center;">${st.played}</td><td style="text-align:right;" class="number-pos">${st.winK > 0 ? `+${st.winK}` : '-'}</td><td style="text-align:right;" class="number-neg">${st.loseK < 0 ? st.loseK : '-'}</td><td style="text-align:right;" class="number-pos">${bringBack > 0 ? `+${bringBack}` : '-'}</td><td style="text-align:right;font-weight:700;" class="${st.total < 0 ? 'number-neg' : (st.total > 0 ? 'number-pos' : 'number-zero')}">${st.total > 0 ? `+${st.total}` : st.total}</td><td style="text-align:center;"><input type="checkbox" ${isPaid ? 'checked' : ''} onclick="toggleOpen2Payment('${payKey}')" /></td><td style="text-align:center;">${noteText}</td></tr>`;
      }).join('');

      const btcThuVeCalculated = sumAmThucTe + sumBringBack;
      const quyCon = sumThucThu - Math.abs(btcThuVeCalculated);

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
          const sideBadge = side === 'A' ? '<span style="background:#dcfce7;color:#15803d;padding:2px 7px;border-radius:999px;font-weight:700;font-size:10.5px;">Team A</span>' : '<span style="background:#e0f2fe;color:#0369a1;padding:2px 7px;border-radius:999px;font-weight:700;font-size:10.5px;">Team B</span>';
          return `<tr style="background:${ok ? '#f0fdf4' : '#fef2f2'};"><td style="text-align:center;">${sideBadge}</td><td style="text-align:center;font-weight:700;color:${item.color};">${item.rankLabel}</td><td>${renderOpen2VdvChip(name, item.color)}</td><td style="text-align:center;background:#eff6ff;color:#1d4ed8;font-weight:700;">${maleCount}</td><td style="text-align:center;background:#fdf4ff;color:#a21caf;font-weight:700;">${otherCount}</td><td style="text-align:center;font-weight:800;background:${ok ? '#dcfce7' : '#fee2e2'};color:${ok ? '#15803d' : '#b91c1c'};">${total}</td><td style="text-align:center;font-weight:700;">${item.target}</td><td style="text-align:center;"><span style="display:inline-block;padding:2px 8px;border-radius:999px;font-weight:800;font-size:10.5px;background:${ok ? '#16a34a' : '#dc2626'};color:#fff;">${ok ? 'Đạt' : 'Kiểm tra'}</span></td></tr>`;
        }).join('');
        return { rows, sumMale, sumMixOrFemale, sumTotal, sumTarget };
      };

      const stA = buildTeamStats(mini1Open2RosterA, 'A'), stB = buildTeamStats(mini1Open2RosterB, 'B');
      const totalTurns = stA.sumTotal + stB.sumTotal;
      const keoDropdownHtml = typeof renderKeoSelectDropdown === 'function' ? renderKeoSelectDropdown(mini1Open2KeoMode, 'changeOpen2KeoMode') : "";

      container.innerHTML = colorizeHamText(`
        <div class="card cmtd-open2-card">
          <div class="cmtd-open2-header">
            <div>
              <h2 class="cmtd-open2-title">🏆 TỔNG HỢP KẾT QUẢ - ${titlesConfig.subOpen2 || "Mini Game Open 2"}</h2>
              <div style="color:#d97706;font-size:12px;font-weight:700;">Đã đấu: ${playedCount}/${matches.length} Trận (14 lượt × 2 sân)</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
              ${keoDropdownHtml}
              <button class="btn" style="font-size:11.5px;padding:6px 10px;background:#16a34a;color:#fff;" onclick="addOpen2CustomMatch()">+ Thêm trận</button>
              <button class="btn" style="font-size:11.5px;padding:6px 10px;" onclick="resetOpen2Roster()">↺ Khôi phục VĐV &amp; 28 trận mặc định</button>
            </div>
          </div>

          <div class="cmtd-open2-table-wrap" style="margin-bottom:14px;">
            <table class="cmtd-open2-stats-table" style="min-width:540px;">
              <thead>
                <tr style="background:#0f172a;color:#fff;">
                  <th>TÊN ĐỘI</th>
                  <th style="text-align:center;">TRẠNG THÁI</th>
                  <th style="text-align:center;">THẮNG</th>
                  <th style="text-align:center;">ĐIỂM</th>
                  <th style="text-align:center;">HIỆU SỐ</th>
                </tr>
              </thead>
              <tbody>
                <tr style="background:#f0fdf4;">
                  <td style="font-weight:800;"><span style="display:inline-block;width:8px;height:8px;border-radius:999px;background:#16a34a;margin-right:6px;"></span>TEAM A</td>
                  <td style="text-align:center;font-weight:800;">${statusA}</td>
                  <td style="text-align:center;font-weight:800;">${winA}</td>
                  <td style="text-align:center;font-weight:800;">${scoreAAll}</td>
                  <td style="text-align:center;font-weight:800;color:${diffA >= 0 ? '#15803d' : '#dc2626'};">${diffA > 0 ? `+${diffA}` : diffA}</td>
                </tr>
                <tr style="background:#eff6ff;">
                  <td style="font-weight:800;"><span style="display:inline-block;width:8px;height:8px;border-radius:999px;background:#0284c7;margin-right:6px;"></span>TEAM B</td>
                  <td style="text-align:center;font-weight:800;">${statusB}</td>
                  <td style="text-align:center;font-weight:800;">${winB}</td>
                  <td style="text-align:center;font-weight:800;">${scoreBAll}</td>
                  <td style="text-align:center;font-weight:800;color:${diffB >= 0 ? '#15803d' : '#dc2626'};">${diffB > 0 ? `+${diffB}` : diffB}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 style="margin:0 0 8px 0;font-size:13.5px;font-weight:800;">👥 DANH SÁCH VĐV - ${titlesConfig.subOpen2 || "Mini Game Open 2"}</h3>
          ${renderRosterCard(mini1Open2RosterA, 'A', 'DANH SÁCH TEAM A', '#15803d', '#16a34a')}
          ${renderRosterCard(mini1Open2RosterB, 'B', 'DANH SÁCH TEAM B', '#0369a1', '#0284c7')}

          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin:12px 0 6px 0;">
            <h3 style="margin:0;font-size:13.5px;font-weight:800;">2. Bảng Lịch Thi Đấu (${matches.length} trận / 14 lượt / 2 sân)</h3>
            <button class="btn" style="font-size:11px;padding:4px 9px;background:#16a34a;color:#fff;" onclick="addOpen2CustomMatch()">+ Thêm trận</button>
          </div>
          <div class="cmtd-open2-table-wrap" style="margin-bottom:14px;">
            <table class="cmtd-open2-schedule-table">
              <thead>
                <tr>
                  <th style="width:58px;text-align:center;">Mã</th>
                  <th style="width:54px;text-align:center;">Lượt</th>
                  <th style="width:126px;">Team A – VĐV 1</th>
                  <th style="width:126px;">Team A – VĐV 2</th>
                  <th style="width:126px;">Team B – VĐV 1</th>
                  <th style="width:126px;">Team B – VĐV 2</th>
                  <th style="width:62px;text-align:center;">Điểm A</th>
                  <th style="width:62px;text-align:center;">Điểm B</th>
                  ${mini1Open2KeoMode === 'free' ? '<th style="width:105px;text-align:center;">Kèo W/L</th>' : ''}
                  <th style="width:86px;text-align:center;">Kết quả</th>
                  <th style="width:76px;text-align:center;">Sân</th>
                  <th style="width:98px;text-align:center;">Nội dung</th>
                  <th style="width:152px;">Cặp hạng</th>
                  <th style="width:56px;text-align:center;">Xóa</th>
                </tr>
              </thead>
              <tbody>${scheduleRowsHtml}</tbody>
            </table>
          </div>

          <h3 style="margin:12px 0 6px 0;font-size:13.5px;font-weight:800;">3. Tổng Hợp Kèo &amp; Quỹ BTC</h3>
          <div class="cmtd-open2-fund-wrap" style="margin-bottom:14px;">
            <table class="cmtd-open2-fund-table">
              <colgroup>
                <col style="width:21%;" />
                <col style="width:9%;" />
                <col style="width:10%;" />
                <col style="width:10%;" />
                <col style="width:11%;" />
                <col style="width:11%;" />
                <col style="width:10%;" />
                <col style="width:18%;" />
              </colgroup>
              <thead>
                <tr style="background:#0f172a;color:#fff;">
                  <th style="text-align:left;">VĐV</th>
                  <th style="text-align:center;">Trận</th>
                  <th style="text-align:right;">Thắng</th>
                  <th style="text-align:right;">Thua</th>
                  <th style="text-align:right;">Về</th>
                  <th style="text-align:right;">Tổng</th>
                  <th style="text-align:center;">TT</th>
                  <th style="text-align:center;">Note</th>
                </tr>
              </thead>
              <tbody>${fundRowsHtml}</tbody>
              <tfoot>
                <tr style="background:#f8fafc;">
                  <td colspan="4" style="font-weight:800;">BTC: ${btcThuVeCalculated > 0 ? `+${btcThuVeCalculated}` : btcThuVeCalculated} | Thực: ${sumThucThu}</td>
                  <td style="text-align:right;font-weight:800;">${sumBringBack > 0 ? `+${sumBringBack}` : sumBringBack}</td>
                  <td colspan="3" style="text-align:right;font-weight:800;">Quỹ: ${quyCon > 0 ? `+${quyCon}` : quyCon}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <h3 style="margin:12px 0 6px 0;font-size:13.5px;font-weight:800;">4. Thống Kê Số Trận &amp; Mục Tiêu VĐV</h3>
          <div class="cmtd-open2-table-wrap">
            <table class="cmtd-open2-stats-table">
              <thead>
                <tr style="background:#0f172a;color:#fff;">
                  <th style="text-align:center;">Team</th>
                  <th style="text-align:center;">Hạng</th>
                  <th>Tên VĐV</th>
                  <th style="text-align:center;">Đôi nam</th>
                  <th style="text-align:center;">Nam nữ / Đôi nữ</th>
                  <th style="text-align:center;">Tổng trận</th>
                  <th style="text-align:center;">Mục tiêu</th>
                  <th style="text-align:center;">Kiểm tra</th>
                </tr>
              </thead>
              <tbody>${stA.rows}${stB.rows}</tbody>
              <tfoot>
                <tr style="background:#f8fafc;">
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
    function renderMiniGame1Open2Tab(container) { renderMiniGame1Open2ExcelTab(container); }
