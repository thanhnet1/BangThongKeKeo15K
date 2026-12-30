// ==========================================================================
// MODULE 10: AUTOBACKUP & INIT (Kết nối Firebase Firestore, Đồng bộ & Khởi động)
// ==========================================================================
/* ████████████████ MODULE AUTOBACKUP · TỰ ĐỘNG SAO LƯU FIRESTORE ONLINE ████████████████ */
/* ▼▼▼ KHỐI [AUTOBACKUP-CONFIG] ▼▼▼ BẮT ĐẦU */
    const firebaseConfig = {
      apiKey: "AIzaSyCXxjGAHhAOtIo2DoqW6u8LW9NOUOI7PqY",
      authDomain: "pickleball-cmtd.firebaseapp.com",
      projectId: "pickleball-cmtd",
      storageBucket: "pickleball-cmtd.appspot.com",
      messagingSenderId: "648591152243",
      appId: "1:648591152243:web:3343caf2da821373070606"
    };

    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }

    const db = firebase.firestore();
    db.settings({ experimentalAutoDetectLongPolling: true });

    const docRef = db.collection("clubs").doc("cmtd_main_data");

    let autoBackupMemory = null;
    const OPEN2_LOCAL_KEY = "cmtd_mini1_open2_v3";
    const APP_LOCAL_KEY = "cmtd_main_state_v1";
    const DELETED_DATES_KEY = "cmtd_deleted_dates_v1";
    const PLAYERS_LOCAL_KEY = "pb_players_list";
    const BROADCAST_CHANNEL_NAME = "cmtd_firestore_sync_v1";
    const OPEN2_DIRTY_WINDOW_MS = 2500;
    const SAVE_DEBOUNCE_MS = 600;
    const MAX_RETRY_DELAY_MS = 20000;

    window.__open2DirtyUntil = window.__open2DirtyUntil || 0;
    window.__open2LastSavedAt = window.__open2LastSavedAt || 0;
    window.__cmtdDeletedDates = window.__cmtdDeletedDates || [];

    let saveDebounceTimer = null;
    let retryTimer = null;
    let retryAttempt = 0;
    let isSavingToCloud = false;
    let hasPendingCloudSave = false;
    let lastSavedFingerprint = "";
    let unsubscribeFirestore = null;
    let pendingRemoteRender = false;
    let syncChannel = null;
    let didBootstrapEmptyDoc = false;
    let pendingFirestoreDeletes = {};

    function readDeletedDatesLocal() {
      try {
        const raw = localStorage.getItem(DELETED_DATES_KEY);
        const arr = raw ? JSON.parse(raw) : [];
        return Array.isArray(arr) ? arr.filter(d => typeof d === "string" && d.trim()) : [];
      } catch (e) {
        return [];
      }
    }

    function writeDeletedDatesLocal(list) {
      const clean = Array.from(new Set((list || []).filter(d => typeof d === "string" && d.trim())));
      window.__cmtdDeletedDates = clean;
      if (typeof deletedDates !== "undefined") {
        deletedDates = clean.slice();
      }
      try {
        localStorage.setItem(DELETED_DATES_KEY, JSON.stringify(clean));
      } catch (e) {}
      return clean;
    }

    function purgeDateFromState(dateStr) {
      if (!dateStr) return;
      if (typeof dates !== "undefined" && Array.isArray(dates)) {
        dates = dates.filter(d => d !== dateStr);
      }
      if (typeof matchesData !== "undefined" && matchesData && typeof matchesData === "object") {
        delete matchesData[dateStr];
      }
      if (typeof dateKeoMode !== "undefined" && dateKeoMode && typeof dateKeoMode === "object") {
        delete dateKeoMode[dateStr];
      }
      if (typeof paymentStatus !== "undefined" && paymentStatus && typeof paymentStatus === "object") {
        delete paymentStatus[dateStr];
        Object.keys(paymentStatus).forEach(k => {
          if (k.startsWith(`btc_yesno_${dateStr}_`)) delete paymentStatus[k];
        });
      }
      if (autoBackupMemory && typeof autoBackupMemory === "object") {
        if (Array.isArray(autoBackupMemory.dates)) {
          autoBackupMemory.dates = autoBackupMemory.dates.filter(d => d !== dateStr);
        }
        if (autoBackupMemory.matchesData) delete autoBackupMemory.matchesData[dateStr];
        if (autoBackupMemory.dateKeoMode) delete autoBackupMemory.dateKeoMode[dateStr];
        if (autoBackupMemory.paymentStatus) {
          delete autoBackupMemory.paymentStatus[dateStr];
          Object.keys(autoBackupMemory.paymentStatus).forEach(k => {
            if (k.startsWith(`btc_yesno_${dateStr}_`)) delete autoBackupMemory.paymentStatus[k];
          });
        }
      }
      const delField = firebase.firestore.FieldValue.delete();
      pendingFirestoreDeletes[`matchesData.${dateStr}`] = delField;
      pendingFirestoreDeletes[`dateKeoMode.${dateStr}`] = delField;
      pendingFirestoreDeletes[`paymentStatus.${dateStr}`] = delField;
    }

    window.markDateDeleted = function (dateStr) {
      if (!dateStr) return;
      const next = writeDeletedDatesLocal([...readDeletedDatesLocal(), ...(window.__cmtdDeletedDates || []), dateStr]);
      purgeDateFromState(dateStr);
      if (typeof ensureDatesMenuRendered === "function") ensureDatesMenuRendered();
      saveDataToFirestore();
      return next;
    };

    window.clearDeletedDate = function (dateStr) {
      if (!dateStr) return;
      const current = [...readDeletedDatesLocal(), ...(window.__cmtdDeletedDates || [])];
      const next = writeDeletedDatesLocal(current.filter(d => d !== dateStr));
      delete pendingFirestoreDeletes[`matchesData.${dateStr}`];
      delete pendingFirestoreDeletes[`dateKeoMode.${dateStr}`];
      delete pendingFirestoreDeletes[`paymentStatus.${dateStr}`];
      return next;
    };

    window.markOpen2Dirty = function () {
      const now = Date.now();
      window.__open2DirtyUntil = now + OPEN2_DIRTY_WINDOW_MS;
      window.__open2LastSavedAt = Math.max(window.__open2LastSavedAt || 0, now);
    };
/* ▲▲▲ KẾT THÚC KHỐI [AUTOBACKUP-CONFIG] ▲▲▲ */
/* ▼▼▼ KHỐI [AUTOBACKUP-FUNCS] ▼▼▼ BẮT ĐẦU */
    function setCloudStatus(className, text) {
      const statusEl = document.getElementById("cloudStatus");
      if (statusEl) {
        statusEl.className = className;
        statusEl.innerHTML = text;
      }
    }

    function sanitizeForFirestore(value, seen = new WeakSet()) {
      if (value === undefined) return null;
      if (value === null || typeof value === "boolean" || typeof value === "string") return value;
      if (typeof value === "number") return Number.isFinite(value) ? value : 0;
      if (Array.isArray(value)) {
        return value.map(item => sanitizeForFirestore(item, seen));
      }
      if (typeof value === "object") {
        if (seen.has(value)) return null;
        seen.add(value);
        const out = {};
        Object.keys(value).forEach((k) => {
          const v = value[k];
          if (typeof v === "function") return;
          out[k] = sanitizeForFirestore(v, seen);
        });
        seen.delete(value);
        return out;
      }
      return String(value);
    }

    function computePayloadFingerprint(payload) {
      try {
        const clone = Object.assign({}, payload);
        delete clone.updatedAt;
        delete clone.mini1Open2UpdatedAt;
        return JSON.stringify(clone);
      } catch (e) {
        return String(Date.now());
      }
    }

    function safeReadOpen2Local() {
      try {
        const raw = localStorage.getItem(OPEN2_LOCAL_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    }

    function safeReadAppLocal() {
      try {
        const raw = localStorage.getItem(APP_LOCAL_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    }

    function syncPlayersArrays(list) {
      if (!Array.isArray(list)) return;
      const clean = list.map((p, idx) => ({
        id: p && p.id !== undefined ? p.id : idx + 1,
        name: p && p.name ? String(p.name) : String(p || ""),
        gender: (p && p.gender) || "Nam"
      })).filter(p => p.name.trim());

      window.players = clean.slice();
      if (typeof players !== "undefined") {
        players = clean.slice();
      }
      if (typeof vdvs !== "undefined") {
        vdvs = clean.map(p => p.name);
      }
      try {
        localStorage.setItem(PLAYERS_LOCAL_KEY, JSON.stringify(clean));
      } catch (e) {}
      if (typeof syncVdvsFromPlayers === "function") syncVdvsFromPlayers();
    }

    function syncFundManagerStateToPaymentStatus(targetPay) {
      const pay = targetPay || (typeof paymentStatus !== "undefined" ? paymentStatus : window.paymentStatus);
      if (!pay || typeof pay !== "object") return;

      if (typeof ensureFundStateInitialized === "function") {
        ensureFundStateInitialized();
      }

      const prevState = (pay.__fundManagerState && typeof pay.__fundManagerState === "object")
        ? pay.__fundManagerState
        : {};

      const currentPlayers = Array.isArray(window.players)
        ? window.players.slice()
        : (Array.isArray(players) ? players.slice() : (prevState.players || []));

      pay.__fundManagerState = {
        initialFund: typeof window.initialFund === "number" ? window.initialFund : (Number(prevState.initialFund) || 0),
        fundYearFilter: window.fundYearFilter || prevState.fundYearFilter || "2027",
        activeQuarterColumns: Array.isArray(window.activeQuarterColumns)
          ? window.activeQuarterColumns.slice()
          : (prevState.activeQuarterColumns || []),
        fundFeeStatus: (window.fundFeeStatus && typeof window.fundFeeStatus === "object")
          ? Object.assign({}, window.fundFeeStatus)
          : Object.assign({}, prevState.fundFeeStatus || {}),
        fundIncomes: Array.isArray(window.fundIncomes)
          ? window.fundIncomes.slice()
          : (prevState.fundIncomes || []),
        fundExpenses: Array.isArray(window.fundExpenses)
          ? window.fundExpenses.slice()
          : (prevState.fundExpenses || []),
        players: currentPlayers,
        updatedAt: Date.now()
      };
    }

    function applyFundManagerStateFromSnapshot(incomingPay, incomingPlayers) {
      const state = incomingPay && incomingPay.__fundManagerState;
      if (!state || typeof state !== "object") return;

      if (typeof state.initialFund === "number") {
        window.initialFund = state.initialFund;
        try { localStorage.setItem("pb_initial_fund", String(state.initialFund)); } catch (e) {}
      }
      if (Array.isArray(state.activeQuarterColumns)) {
        window.activeQuarterColumns = state.activeQuarterColumns.slice();
        try { localStorage.setItem("pb_quarter_cols", JSON.stringify(window.activeQuarterColumns)); } catch (e) {}
      }
      if (state.fundFeeStatus && typeof state.fundFeeStatus === "object") {
        window.fundFeeStatus = Object.assign({}, state.fundFeeStatus);
        try { localStorage.setItem("pb_fee_status", JSON.stringify(window.fundFeeStatus)); } catch (e) {}
      }
      if (Array.isArray(state.fundIncomes)) {
        window.fundIncomes = state.fundIncomes.slice();
        try { localStorage.setItem("pb_incomes", JSON.stringify(window.fundIncomes)); } catch (e) {}
      }
      if (Array.isArray(state.fundExpenses)) {
        window.fundExpenses = state.fundExpenses.slice();
        try { localStorage.setItem("pb_expenses", JSON.stringify(window.fundExpenses)); } catch (e) {}
      }
      if (typeof state.fundYearFilter === "string" && !window.__fundYearLockedByUser) {
        window.fundYearFilter = state.fundYearFilter;
        try { localStorage.setItem("pb_fund_year_filter", state.fundYearFilter); } catch (e) {}
      }

      const stateUpdatedAt = Number(state.updatedAt || 0);
      const localPlayersUpdatedAt = Number(window.__fundPlayersUpdatedAt || 0);
      if (Array.isArray(state.players) && stateUpdatedAt >= localPlayersUpdatedAt && !Array.isArray(incomingPlayers)) {
        syncPlayersArrays(state.players);
      }
    }

    function refreshFundUiAfterSync() {
      if (currentTab === "quy_pick" && typeof updateFundDashboard === "function") {
        updateFundDashboard();
      } else if (typeof calculateFundSummary === "function") {
        calculateFundSummary();
      }
    }

    function isUserTypingField() {
      const activeEl = document.activeElement;
      if (!activeEl) return false;
      if (activeEl.dataset && activeEl.dataset.open2Score === "1") return true;
      const tag = activeEl.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || activeEl.isContentEditable;
    }

    function scheduleRenderWhenIdle() {
      if (!isUserTypingField()) {
        pendingRemoteRender = false;
        renderCurrentTab();
        refreshFundUiAfterSync();
        return;
      }
      if (pendingRemoteRender) return;
      pendingRemoteRender = true;
      const activeEl = document.activeElement;
      const onBlur = () => {
        activeEl.removeEventListener("blur", onBlur);
        pendingRemoteRender = false;
        renderCurrentTab();
        refreshFundUiAfterSync();
      };
      activeEl.addEventListener("blur", onBlur, { once: true });
    }

    function mergeDatesPreserveNonEmpty(incomingDates, incomingMatches, currentDates, currentMatches, deletedSet) {
      const del = deletedSet || new Set();
      const set = new Set();

      const addValid = (list) => {
        if (!Array.isArray(list)) return;
        list.forEach(d => {
          const key = typeof d === "string" ? d.trim() : "";
          if (key && !del.has(key)) set.add(key);
        });
      };

      addValid(incomingDates);
      addValid(currentDates);

      [incomingMatches, currentMatches].forEach(src => {
        if (src && typeof src === "object") {
          Object.keys(src).forEach(k => {
            const key = k ? k.trim() : "";
            if (key && !del.has(key) && Array.isArray(src[k]) && src[k].length > 0) {
              set.add(key);
            }
          });
        }
      });

      const merged = Array.from(set);
      if (typeof parseDateKeyToTimestamp === "function") {
        merged.sort((a, b) => parseDateKeyToTimestamp(b) - parseDateKeyToTimestamp(a));
      }
      return merged;
    }

    function applyDataSnapshot(data, opts = {}) {
      if (!data || typeof data !== "object") return;

      const mergedDeleted = writeDeletedDatesLocal([
        ...readDeletedDatesLocal(),
        ...(Array.isArray(data.deletedDates) ? data.deletedDates : []),
        ...(window.__cmtdDeletedDates || [])
      ]);
      const deletedSet = new Set(mergedDeleted);

      if (typeof selectedSummary2027Month !== "undefined" && data.selectedSummary2027Month) {
        const m = parseInt(data.selectedSummary2027Month, 10);
        if (m >= 1 && m <= 12) selectedSummary2027Month = m;
      }

      const incomingPlayers = Array.isArray(data.players)
        ? data.players
        : (Array.isArray(data.vdvs)
          ? data.vdvs.map((v, idx) => ({ id: idx + 1, name: v, gender: "Nam" }))
          : null);

      const snapshotTs = Number(data.updatedAt || 0);
      const localFundTs = Number(window.__fundPlayersUpdatedAt || 0);
      if (incomingPlayers && (!opts.force ? snapshotTs >= localFundTs : true)) {
        syncPlayersArrays(incomingPlayers);
      }

      if (data.titlesConfig && typeof data.titlesConfig === "object") {
        titlesConfig = Object.assign(titlesConfig, data.titlesConfig);
      }
      if (typeof updateNavbarTitles === "function") updateNavbarTitles();

      const prevMatches = (typeof matchesData === "object" && matchesData) ? matchesData : {};
      const incomingMatches = (data.matchesData && typeof data.matchesData === "object") ? data.matchesData : {};
      const nextMatches = {};
      Object.keys(prevMatches).forEach(k => { if (!deletedSet.has(k)) nextMatches[k] = prevMatches[k]; });
      Object.keys(incomingMatches).forEach(k => { if (!deletedSet.has(k)) nextMatches[k] = incomingMatches[k]; });
      matchesData = nextMatches;

      const prevKeo = (typeof dateKeoMode === "object" && dateKeoMode) ? dateKeoMode : {};
      const incomingKeo = (data.dateKeoMode && typeof data.dateKeoMode === "object") ? data.dateKeoMode : {};
      const nextKeo = {};
      Object.keys(prevKeo).forEach(k => { if (!deletedSet.has(k)) nextKeo[k] = prevKeo[k]; });
      Object.keys(incomingKeo).forEach(k => { if (!deletedSet.has(k)) nextKeo[k] = incomingKeo[k]; });
      dateKeoMode = nextKeo;

      const prevPay = (typeof paymentStatus === "object" && paymentStatus) ? paymentStatus : {};
      const incomingPay = (data.paymentStatus && typeof data.paymentStatus === "object") ? data.paymentStatus : {};
      const nextPay = Object.assign({}, prevPay, incomingPay);
      if (Array.isArray(incomingPay.__pickFundEntries)) {
        nextPay.__pickFundEntries = incomingPay.__pickFundEntries.slice();
      } else if (!Array.isArray(nextPay.__pickFundEntries)) {
        nextPay.__pickFundEntries = [];
      }
      deletedSet.forEach(d => {
        delete nextPay[d];
        Object.keys(nextPay).forEach(k => {
          if (k.startsWith(`btc_yesno_${d}_`)) delete nextPay[k];
        });
      });
      paymentStatus = nextPay;
      window.paymentStatus = paymentStatus;
      applyFundManagerStateFromSnapshot(nextPay, incomingPlayers);

      dates = mergeDatesPreserveNonEmpty(data.dates, matchesData, dates, matchesData, deletedSet);

      miniGame1Content = data.miniGame1Content || miniGame1Content;
      miniGame2Content = data.miniGame2Content || miniGame2Content;

      if (data.mini1TeamA) mini1TeamA = data.mini1TeamA.slice();
      if (data.mini1TeamB) mini1TeamB = data.mini1TeamB.slice();
      if (data.mini1KeoMode) mini1KeoMode = data.mini1KeoMode;
      if (data.mini1Payment) mini1Payment = Object.assign({}, data.mini1Payment);

      if (data.mini1Sub1TeamA) mini1Sub1TeamA = data.mini1Sub1TeamA.slice();
      if (data.mini1Sub1TeamB) mini1Sub1TeamB = data.mini1Sub1TeamB.slice();
      if (data.mini1Sub1KeoMode) mini1Sub1KeoMode = data.mini1Sub1KeoMode;
      if (data.mini1Sub1Payment) mini1Sub1Payment = Object.assign({}, data.mini1Sub1Payment);

      if (Array.isArray(data.miniGame1Sub1Matches) && data.miniGame1Sub1Matches.length > 0) {
        miniGame1Sub1Matches = typeof cloneMiniMatches === "function"
          ? cloneMiniMatches(data.miniGame1Sub1Matches)
          : data.miniGame1Sub1Matches.slice();
      } else if (typeof generateDynamicSub1Matches === "function") {
        generateDynamicSub1Matches();
      }

      if (data.mini1Sub2TeamA) mini1Sub2TeamA = data.mini1Sub2TeamA.slice();
      if (data.mini1Sub2TeamB) mini1Sub2TeamB = data.mini1Sub2TeamB.slice();
      if (data.mini1Sub2KeoMode) mini1Sub2KeoMode = data.mini1Sub2KeoMode;
      if (data.mini1Sub2Payment) mini1Sub2Payment = Object.assign({}, data.mini1Sub2Payment);

      if (Array.isArray(data.miniGame1Sub2Matches) && data.miniGame1Sub2Matches.length >= 17) {
        miniGame1Sub2Matches = typeof cloneMiniMatches === "function"
          ? cloneMiniMatches(data.miniGame1Sub2Matches)
          : data.miniGame1Sub2Matches.slice();
      } else if (typeof generateDynamicSub2Matches === "function") {
        generateDynamicSub2Matches();
      }

      if (Array.isArray(data.mini1Open1TeamA)) mini1Open1TeamA = data.mini1Open1TeamA.slice();
      if (Array.isArray(data.mini1Open1TeamB)) mini1Open1TeamB = data.mini1Open1TeamB.slice();
      if (data.mini1Open1KeoMode) mini1Open1KeoMode = data.mini1Open1KeoMode;
      if (data.mini1Open1Payment && typeof data.mini1Open1Payment === "object") {
        mini1Open1Payment = Object.assign({}, data.mini1Open1Payment);
      }
      if (Array.isArray(data.miniGame1Open1Matches) && data.miniGame1Open1Matches.length > 0) {
        miniGame1Open1Matches = typeof cloneMiniMatches === "function"
          ? cloneMiniMatches(data.miniGame1Open1Matches)
          : data.miniGame1Open1Matches.slice();
      }

      const isOpen2Dirty = Date.now() < (window.__open2DirtyUntil || 0);
      const localOpen2 = safeReadOpen2Local();
      const remoteUpdatedAt = Number(data.mini1Open2UpdatedAt || data.updatedAt || 0);
      const localUpdatedAt = Number((localOpen2 && localOpen2.updatedAt) || window.__open2LastSavedAt || 0);

      const shouldApplyOpen2 = opts.force || !isOpen2Dirty || remoteUpdatedAt > localUpdatedAt;
      if (shouldApplyOpen2) {
        if (Array.isArray(data.mini1Open2RosterA) && data.mini1Open2RosterA.length === 9 && typeof applyExternalOpen2Roster === "function") {
          applyExternalOpen2Roster("A", data.mini1Open2RosterA);
        } else if (Array.isArray(data.mini1Open2TeamA) && typeof applyExternalOpen2Teams === "function") {
          applyExternalOpen2Teams("A", data.mini1Open2TeamA);
        }

        if (Array.isArray(data.mini1Open2RosterB) && data.mini1Open2RosterB.length === 9 && typeof applyExternalOpen2Roster === "function") {
          applyExternalOpen2Roster("B", data.mini1Open2RosterB);
        } else if (Array.isArray(data.mini1Open2TeamB) && typeof applyExternalOpen2Teams === "function") {
          applyExternalOpen2Teams("B", data.mini1Open2TeamB);
        }

        if (data.mini1Open2KeoMode) mini1Open2KeoMode = data.mini1Open2KeoMode;
        if (data.mini1Open2Payment && typeof data.mini1Open2Payment === "object") {
          mini1Open2Payment = Object.assign({}, data.mini1Open2Payment);
        }
        if (Array.isArray(data.miniGame1Open2Matches) && data.miniGame1Open2Matches.length >= 28 && typeof applyExternalOpen2Matches === "function") {
          applyExternalOpen2Matches(data.miniGame1Open2Matches);
        } else if (typeof restoreOpen2Local === "function") {
          restoreOpen2Local();
        }
        if (remoteUpdatedAt > 0) {
          window.__open2LastSavedAt = Math.max(window.__open2LastSavedAt || 0, remoteUpdatedAt);
        }
      }

      if (Array.isArray(data.miniGame1Matches) && data.miniGame1Matches.length > 0) {
        miniGame1Matches = data.miniGame1Matches;
      } else if (typeof DEFAULT_MINI1_DATA !== "undefined") {
        miniGame1Matches = DEFAULT_MINI1_DATA;
      }

      if (data.mini2PairsA) mini2PairsA = data.mini2PairsA;
      if (data.mini2PairsB) mini2PairsB = data.mini2PairsB;
      if (data.mini2MatchesA) mini2MatchesA = data.mini2MatchesA;
      if (data.mini2MatchesB) mini2MatchesB = data.mini2MatchesB;
      if (typeof mergeKnockoutData === "function") {
        mini2Knockout = mergeKnockoutData(mini2Knockout, data.mini2Knockout || {});
      }
      if (data.mini2Tour1Content) mini2Tour1Content = data.mini2Tour1Content;
      if (data.mini2Tour2Content) mini2Tour2Content = data.mini2Tour2Content;
      if (data.mini2KeoMode) mini2KeoMode = data.mini2KeoMode;
      if (data.mini2Payment) mini2Payment = data.mini2Payment;

      if (!mini2MatchesA || mini2MatchesA.length === 0) generateMini2MatchesForGroup("A");
      if (!mini2MatchesB || mini2MatchesB.length === 0) generateMini2MatchesForGroup("B");

      try {
        const stored = Object.assign({}, data, {
          players, vdvs, dates, matchesData, dateKeoMode, paymentStatus, deletedDates: mergedDeleted
        });
        autoBackupMemory = JSON.parse(JSON.stringify(stored));
        localStorage.setItem(APP_LOCAL_KEY, JSON.stringify(stored));
      } catch (e) {}

      const validTabs = [
        ...dates,
        "tonghop", "tonghop_2027", "quy_pick", "players",
        "minigame1", "minigame1_sub1", "minigame1_sub2", "minigame1_open1", "minigame1_open2",
        "minigame2", "minigame2_tour1", "minigame2_tour2"
      ];
      if (!currentTab || !validTabs.includes(currentTab)) {
        currentTab = typeof getClosestOrCurrentDate === "function"
          ? getClosestOrCurrentDate(dates)
          : (dates[0] || "tonghop");
      }

      if (typeof ensureDatesMenuRendered === "function") {
        ensureDatesMenuRendered();
      } else if (typeof renderDatesMenu === "function") {
        renderDatesMenu();
      }

      if (opts.render !== false) {
        scheduleRenderWhenIdle();
      } else {
        refreshFundUiAfterSync();
      }
    }

    function setupBroadcastSync() {
      if (typeof BroadcastChannel !== "undefined" && !syncChannel) {
        try {
          syncChannel = new BroadcastChannel(BROADCAST_CHANNEL_NAME);
          syncChannel.onmessage = (event) => {
            const msg = event && event.data;
            if (!msg || msg.type !== "STATE_SYNC" || !msg.payload) return;
            const currentTs = Number((autoBackupMemory && autoBackupMemory.updatedAt) || 0);
            if (Number(msg.payload.updatedAt || 0) >= currentTs) {
              applyDataSnapshot(msg.payload, { render: true });
            }
          };
        } catch (e) {}
      }

      window.addEventListener("storage", (e) => {
        if (e.key === APP_LOCAL_KEY && e.newValue) {
          try {
            const snap = JSON.parse(e.newValue);
            applyDataSnapshot(snap, { render: true });
          } catch (err) {}
        }
      });
    }

    function listenToFirestore() {
      if (unsubscribeFirestore) {
        unsubscribeFirestore();
        unsubscribeFirestore = null;
      }

      unsubscribeFirestore = docRef.onSnapshot(
        { includeMetadataChanges: true },
        (doc) => {
          if (!doc || !doc.exists) {
            if (didBootstrapEmptyDoc) return;
            didBootstrapEmptyDoc = true;
            const localSnap = safeReadAppLocal();
            if (localSnap && Array.isArray(localSnap.dates) && localSnap.dates.length > 0) {
              applyDataSnapshot(localSnap, { force: true, render: true });
              setCloudStatus("cloud-status cloud-syncing", "☁️ Đang khôi phục lên Cloud...");
              saveDataToFirestore();
            } else {
              initDefaultFirestore();
            }
            return;
          }

          didBootstrapEmptyDoc = true;

          if (doc.metadata && doc.metadata.hasPendingWrites) {
            setCloudStatus("cloud-status cloud-syncing", "⏳ Đang gửi lên Firestore...");
            return;
          }

          const data = doc.data() || {};
          retryAttempt = 0;
          if (retryTimer) {
            clearTimeout(retryTimer);
            retryTimer = null;
          }
          applyDataSnapshot(data, { render: true });
          setCloudStatus("cloud-status cloud-online", "☁️ Tự Động Lưu (Firestore Online)");
        },
        (error) => {
          console.error("Firestore snapshot error:", error);
          const isOnline = typeof navigator === "undefined" ? true : navigator.onLine;
          setCloudStatus(
            "cloud-status cloud-error",
            isOnline ? "⚠ Lỗi kết nối Cloud (đang thử lại...)" : "⚠ Mất mạng (đã lưu máy)"
          );
          const localSnap = safeReadAppLocal();
          if (localSnap && !currentTab) {
            applyDataSnapshot(localSnap, { force: true, render: true });
          }
          scheduleRetrySave();
        }
      );
    }

    function initDefaultFirestore() {
      const nowObj = new Date();
      const todayStr = `${nowObj.getDate()}/${nowObj.getMonth() + 1}/${nowObj.getFullYear().toString().substr(-2)}`;
      const deletedSet = new Set(readDeletedDatesLocal());
      dates = deletedSet.has(todayStr) ? [] : [todayStr];
      matchesData = {};
      if (!deletedSet.has(todayStr)) {
        matchesData[todayStr] = [
          { id: 1, keoType: "normal", c1_p1: "Trí Đỏ", c1_p2: "Long Diễn", c2_p1: "Tuấn La", c2_p2: "Thành Sóc", score1: "11", score2: "9", customWin: 5, customLose: -15 }
        ];
        dateKeoMode[todayStr] = "default";
      }
      if (typeof createDefaultKnockout === "function") {
        mini2Knockout = createDefaultKnockout();
      }

      if (typeof DEFAULT_MINI1_DATA !== "undefined") miniGame1Matches = DEFAULT_MINI1_DATA;
      if (typeof generateDynamicSub1Matches === "function") generateDynamicSub1Matches();
      if (typeof generateDynamicSub2Matches === "function") generateDynamicSub2Matches();
      if (typeof ensureOpenMatches === "function") {
        ensureOpenMatches("open1");
        ensureOpenMatches("open2");
      }
      if (typeof restoreOpen2Local === "function") {
        restoreOpen2Local();
      }
      generateMini2MatchesForGroup("A");
      generateMini2MatchesForGroup("B");
      currentTab = dates[0] || "tonghop";

      if (typeof syncVdvsFromPlayers === "function") syncVdvsFromPlayers();
      if (typeof ensureDatesMenuRendered === "function") ensureDatesMenuRendered();
      if (typeof updateNavbarTitles === "function") updateNavbarTitles();
      renderCurrentTab();
      saveDataToFirestore();
    }

    function buildPayload() {
      if (typeof syncVdvsFromPlayers === "function") syncVdvsFromPlayers();
      if (typeof mergeKnockoutData === "function") {
        mini2Knockout = mergeKnockoutData(mini2Knockout, {});
      }

      const deletedList = writeDeletedDatesLocal([
        ...readDeletedDatesLocal(),
        ...(window.__cmtdDeletedDates || [])
      ]);
      const deletedSet = new Set(deletedList);

      const nowTs = Date.now();
      const open2UpdatedAt = Math.max(nowTs, Number(window.__open2LastSavedAt || 0));
      const open2RosterA = Array.isArray(window.mini1Open2RosterA) ? window.mini1Open2RosterA : [];
      const open2RosterB = Array.isArray(window.mini1Open2RosterB) ? window.mini1Open2RosterB : [];
      const open2Matches = typeof cloneMiniMatches === "function"
        ? cloneMiniMatches(miniGame1Open2Matches || [])
        : (miniGame1Open2Matches || []).slice();

      const teamA2 = open2RosterA.length ? open2RosterA.map(x => x.name) : mini1Open2TeamA;
      const teamB2 = open2RosterB.length ? open2RosterB.map(x => x.name) : mini1Open2TeamB;

      const safeDates = mergeDatesPreserveNonEmpty(
        dates,
        matchesData,
        autoBackupMemory && autoBackupMemory.dates,
        autoBackupMemory && autoBackupMemory.matchesData,
        deletedSet
      );

      const safeMatches = {};
      if (matchesData && typeof matchesData === "object") {
        Object.keys(matchesData).forEach(k => { if (!deletedSet.has(k)) safeMatches[k] = matchesData[k]; });
      }
      const safeKeo = {};
      if (dateKeoMode && typeof dateKeoMode === "object") {
        Object.keys(dateKeoMode).forEach(k => { if (!deletedSet.has(k)) safeKeo[k] = dateKeoMode[k]; });
      }
      const safePay = Object.assign({}, paymentStatus || {});
      deletedSet.forEach(d => {
        delete safePay[d];
        Object.keys(safePay).forEach(k => {
          if (k.startsWith(`btc_yesno_${d}_`)) delete safePay[k];
        });
      });
      syncFundManagerStateToPaymentStatus(safePay);

      const activePlayers = Array.isArray(window.players) ? window.players.slice() : players;
      const activeVdvs = activePlayers.map(p => (p && p.name ? p.name : String(p || ""))).filter(Boolean);

      return sanitizeForFirestore({
        updatedAt: nowTs,
        deletedDates: deletedList,
        selectedSummary2027Month: (typeof selectedSummary2027Month !== "undefined") ? selectedSummary2027Month : 1,
        players: activePlayers,
        vdvs: activeVdvs,
        dates: safeDates,
        matchesData: safeMatches,
        dateKeoMode: safeKeo,
        paymentStatus: safePay,
        miniGame1Content, miniGame2Content, titlesConfig,
        mini1TeamA, mini1TeamB, mini1KeoMode, mini1Payment,
        mini1Sub1TeamA, mini1Sub1TeamB, mini1Sub1KeoMode, mini1Sub1Payment, miniGame1Sub1Matches,
        mini1Sub2TeamA, mini1Sub2TeamB, mini1Sub2KeoMode, mini1Sub2Payment, miniGame1Sub2Matches,
        mini1Open1TeamA, mini1Open1TeamB, mini1Open1KeoMode, mini1Open1Payment, miniGame1Open1Matches,
        mini1Open2RosterA, mini1Open2RosterB,
        mini1Open2TeamA: teamA2,
        mini1Open2TeamB: teamB2,
        mini1Open2KeoMode, mini1Open2Payment,
        miniGame1Open2Matches: open2Matches,
        mini1Open2UpdatedAt: open2UpdatedAt,
        miniGame1Matches,
        mini2PairsA, mini2PairsB, mini2MatchesA, mini2MatchesB, mini2Knockout,
        mini2Tour1Content, mini2Tour2Content, mini2KeoMode, mini2Payment
      });
    }

    function scheduleRetrySave() {
      if (retryTimer) return;
      retryAttempt = Math.min(retryAttempt + 1, 5);
      const delay = Math.min(1500 * Math.pow(2, retryAttempt - 1), MAX_RETRY_DELAY_MS);
      retryTimer = setTimeout(() => {
        retryTimer = null;
        flushCloudSave({ forceWrite: true });
      }, delay);
    }

    async function flushCloudSave(opts = {}) {
      if (isSavingToCloud) {
        hasPendingCloudSave = true;
        return;
      }
      isSavingToCloud = true;
      hasPendingCloudSave = false;

      const payload = buildPayload();
      const fingerprint = computePayloadFingerprint(payload);

      try {
        localStorage.setItem(APP_LOCAL_KEY, JSON.stringify(payload));
        if (Array.isArray(payload.players)) {
          localStorage.setItem(PLAYERS_LOCAL_KEY, JSON.stringify(payload.players));
        }
        localStorage.setItem(OPEN2_LOCAL_KEY, JSON.stringify({
          updatedAt: payload.mini1Open2UpdatedAt,
          rosterA: payload.mini1Open2RosterA,
          rosterB: payload.mini1Open2RosterB,
          teamA: payload.mini1Open2TeamA,
          teamB: payload.mini1Open2TeamB,
          keoMode: mini1Open2KeoMode,
          payment: Object.assign({}, mini1Open2Payment || {}),
          matches: payload.miniGame1Open2Matches
        }));
        autoBackupMemory = JSON.parse(JSON.stringify(payload));
      } catch (e) {}

      if (syncChannel) {
        try {
          syncChannel.postMessage({ type: "STATE_SYNC", payload });
        } catch (e) {}
      }

      if (!opts.forceWrite && fingerprint && fingerprint === lastSavedFingerprint && Object.keys(pendingFirestoreDeletes).length === 0) {
        setCloudStatus("cloud-status cloud-online", "☁️ Tự Động Lưu (Firestore Online)");
        isSavingToCloud = false;
        return;
      }

      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        setCloudStatus("cloud-status cloud-syncing", "📴 Ngoại tuyến (đã lưu máy, chờ mạng)");
        scheduleRetrySave();
        isSavingToCloud = false;
        return;
      }

      try {
        const deletesToApply = Object.assign({}, pendingFirestoreDeletes);
        pendingFirestoreDeletes = {};

        await docRef.set(payload, { merge: true });
        if (Object.keys(deletesToApply).length > 0) {
          await docRef.update(deletesToApply);
        }

        lastSavedFingerprint = fingerprint;
        retryAttempt = 0;
        if (retryTimer) {
          clearTimeout(retryTimer);
          retryTimer = null;
        }
        setCloudStatus("cloud-status cloud-online", "☁️ Tự Động Lưu (Firestore Online)");
      } catch (err) {
        console.error("Lỗi khi tự động lưu dữ liệu:", err);
        const code = err && err.code ? ` (${err.code})` : "";
        setCloudStatus("cloud-status cloud-error", `⚠ Lỗi kết nối tự động lưu${code} - thử lại...`);
        scheduleRetrySave();
      } finally {
        isSavingToCloud = false;
        if (hasPendingCloudSave) {
          saveDataToFirestore();
        }
      }
    }

    function saveDataToFirestore() {
      window.markOpen2Dirty();
      setCloudStatus("cloud-status cloud-syncing", "⏳ Đang tự động lưu...");
      if (saveDebounceTimer) clearTimeout(saveDebounceTimer);
      saveDebounceTimer = setTimeout(() => {
        saveDebounceTimer = null;
        flushCloudSave();
      }, SAVE_DEBOUNCE_MS);
    }

    window.autoBackupTick = function () {
      saveDataToFirestore();
    };
    window.syncFundManagerStateToPaymentStatus = syncFundManagerStateToPaymentStatus;
/* ▲▲▲ KẾT THÚC KHỐI [AUTOBACKUP-FUNCS] ▲▲▲ */

/* ████████████████ MODULE CORE · LÕI HỆ THỐNG ████████████████ */
/* ▼▼▼ KHỐI [CORE-INIT] · Khởi động: window.onload ▼▼▼ BẮT ĐẦU */
    window.onload = async function() {
      try {
        await loadComponents();
      } catch (err) {
        console.error(err);
        return;
      }
      mountShell();
      setupBroadcastSync();

      document.addEventListener("click", closeAllDropdowns);

      const localSnap = safeReadAppLocal();
      if (localSnap) {
        applyDataSnapshot(localSnap, { force: true, render: true });
      }

      setTimeout(() => {
        if (!currentTab && !autoBackupMemory) {
          initDefaultFirestore();
        }
      }, 3500);

      listenToFirestore();

      window.addEventListener("online", () => {
        setCloudStatus("cloud-status cloud-syncing", "☁️ Có mạng lại, đang đồng bộ...");
        listenToFirestore();
        flushCloudSave({ forceWrite: true });
      });

      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") {
          if (saveDebounceTimer) {
            clearTimeout(saveDebounceTimer);
            saveDebounceTimer = null;
          }
          flushCloudSave();
        } else {
          listenToFirestore();
        }
      });
    };
/* ▲▲▲ KẾT THÚC KHỐI [CORE-INIT] ▲▲▲ */
