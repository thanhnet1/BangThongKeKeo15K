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

    if (typeof firebase !== "undefined" && !firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }

    const db = (typeof firebase !== "undefined") ? firebase.firestore() : null;
    if (db && typeof db.settings === "function") {
      try {
        db.settings({ experimentalAutoDetectLongPolling: true });
      } catch (e) {}
    }

    const docRef = db ? db.collection("clubs").doc("cmtd_main_data") : null;

    let autoBackupMemory = null;
    const OPEN2_LOCAL_KEY = "cmtd_mini1_open2_v3";
    const APP_LOCAL_KEY = "cmtd_main_state_v1";
    const BROADCAST_CHANNEL_NAME = "cmtd_firestore_sync_v1";
    const OPEN2_DIRTY_WINDOW_MS = 2500;
    const SAVE_DEBOUNCE_MS = 600;
    const MAX_RETRY_DELAY_MS = 20000;
    const SNAPSHOT_TIMEOUT_MS = 8000;

    window.__open2DirtyUntil = window.__open2DirtyUntil || 0;
    window.__open2LastSavedAt = window.__open2LastSavedAt || 0;

    let saveDebounceTimer = null;
    let retryTimer = null;
    let snapshotWatchdogTimer = null;
    let retryAttempt = 0;
    let isSavingToCloud = false;
    let hasPendingCloudSave = false;
    let lastSavedFingerprint = "";
    let unsubscribeFirestore = null;
    let hasReceivedSnapshot = false;
    let pendingRemoteRender = false;
    let syncChannel = null;
    let didBootstrapEmptyDoc = false;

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
    window.setCloudStatus = setCloudStatus;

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

    function isUserTypingField() {
      const activeEl = document.activeElement;
      if (!activeEl) return false;
      if (activeEl.dataset && (activeEl.dataset.open2Score === "1" || activeEl.dataset.open2Side)) return true;
      const tag = activeEl.tagName;
      return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || activeEl.isContentEditable;
    }

    function scheduleRenderWhenIdle() {
      if (typeof renderCurrentTab !== "function") return;
      if (!isUserTypingField()) {
        pendingRemoteRender = false;
        renderCurrentTab();
        return;
      }
      if (pendingRemoteRender) return;
      pendingRemoteRender = true;
      const activeEl = document.activeElement;
      const onBlur = () => {
        activeEl.removeEventListener("blur", onBlur);
        pendingRemoteRender = false;
        renderCurrentTab();
      };
      activeEl.addEventListener("blur", onBlur, { once: true });
    }

    function mergeDatesPreserveNonEmpty(incomingDates, incomingMatches, currentDates, currentMatches) {
      const set = new Set();
      const hasIncomingDates = Array.isArray(incomingDates) && incomingDates.length > 0;
      const hasCurrentDates = Array.isArray(currentDates) && currentDates.length > 0;

      if (hasIncomingDates) incomingDates.forEach(d => d && set.add(d));
      if (hasCurrentDates) currentDates.forEach(d => d && set.add(d));

      const matchSources = [incomingMatches, currentMatches];
      matchSources.forEach(src => {
        if (src && typeof src === "object") {
          Object.keys(src).forEach(k => {
            if (k && Array.isArray(src[k]) && src[k].length > 0) set.add(k);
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

      if (Array.isArray(data.players) && data.players.length > 0) {
        players = data.players;
      } else if (Array.isArray(data.vdvs) && data.vdvs.length > 0) {
        players = data.vdvs.map((v, idx) => ({ id: idx + 1, name: v, gender: "Nam" }));
      }
      if (typeof syncVdvsFromPlayers === "function") syncVdvsFromPlayers();

      if (data.titlesConfig && typeof data.titlesConfig === "object" && typeof titlesConfig !== "undefined") {
        titlesConfig = Object.assign(titlesConfig, data.titlesConfig);
      }
      if (typeof updateNavbarTitles === "function") updateNavbarTitles();

      const prevMatches = (typeof matchesData === "object" && matchesData) ? matchesData : {};
      const incomingMatches = (data.matchesData && typeof data.matchesData === "object") ? data.matchesData : {};
      if (Object.keys(incomingMatches).length > 0) {
        matchesData = Object.assign({}, prevMatches, incomingMatches);
      } else if (Object.keys(prevMatches).length === 0) {
        matchesData = {};
      }

      const prevKeo = (typeof dateKeoMode === "object" && dateKeoMode) ? dateKeoMode : {};
      const incomingKeo = (data.dateKeoMode && typeof data.dateKeoMode === "object") ? data.dateKeoMode : {};
      if (Object.keys(incomingKeo).length > 0) {
        dateKeoMode = Object.assign({}, prevKeo, incomingKeo);
      }

      const prevPay = (typeof paymentStatus === "object" && paymentStatus) ? paymentStatus : {};
      const incomingPay = (data.paymentStatus && typeof data.paymentStatus === "object") ? data.paymentStatus : {};
      if (Object.keys(incomingPay).length > 0) {
        paymentStatus = Object.assign({}, prevPay, incomingPay);
      }

      const currentDatesRef = (typeof dates !== "undefined" && Array.isArray(dates)) ? dates : [];
      const mergedDates = mergeDatesPreserveNonEmpty(data.dates, incomingMatches, currentDatesRef, matchesData);
      if (mergedDates.length > 0) {
        dates = mergedDates;
      } else if (Array.isArray(data.dates)) {
        dates = data.dates.slice();
      }

      if (typeof miniGame1Content !== "undefined") miniGame1Content = data.miniGame1Content || miniGame1Content;
      if (typeof miniGame2Content !== "undefined") miniGame2Content = data.miniGame2Content || miniGame2Content;

      if (data.mini1TeamA && typeof mini1TeamA !== "undefined") mini1TeamA = data.mini1TeamA.slice();
      if (data.mini1TeamB && typeof mini1TeamB !== "undefined") mini1TeamB = data.mini1TeamB.slice();
      if (data.mini1KeoMode && typeof mini1KeoMode !== "undefined") mini1KeoMode = data.mini1KeoMode;
      if (data.mini1Payment && typeof mini1Payment !== "undefined") mini1Payment = Object.assign({}, data.mini1Payment);

      if (data.mini1Sub1TeamA && typeof mini1Sub1TeamA !== "undefined") mini1Sub1TeamA = data.mini1Sub1TeamA.slice();
      if (data.mini1Sub1TeamB && typeof mini1Sub1TeamB !== "undefined") mini1Sub1TeamB = data.mini1Sub1TeamB.slice();
      if (data.mini1Sub1KeoMode && typeof mini1Sub1KeoMode !== "undefined") mini1Sub1KeoMode = data.mini1Sub1KeoMode;
      if (data.mini1Sub1Payment && typeof mini1Sub1Payment !== "undefined") mini1Sub1Payment = Object.assign({}, data.mini1Sub1Payment);

      if (Array.isArray(data.miniGame1Sub1Matches) && data.miniGame1Sub1Matches.length > 0 && typeof miniGame1Sub1Matches !== "undefined") {
        miniGame1Sub1Matches = typeof cloneMiniMatches === "function"
          ? cloneMiniMatches(data.miniGame1Sub1Matches)
          : data.miniGame1Sub1Matches.slice();
      } else if (typeof generateDynamicSub1Matches === "function") {
        generateDynamicSub1Matches();
      }

      if (data.mini1Sub2TeamA && typeof mini1Sub2TeamA !== "undefined") mini1Sub2TeamA = data.mini1Sub2TeamA.slice();
      if (data.mini1Sub2TeamB && typeof mini1Sub2TeamB !== "undefined") mini1Sub2TeamB = data.mini1Sub2TeamB.slice();
      if (data.mini1Sub2KeoMode && typeof mini1Sub2KeoMode !== "undefined") mini1Sub2KeoMode = data.mini1Sub2KeoMode;
      if (data.mini1Sub2Payment && typeof mini1Sub2Payment !== "undefined") mini1Sub2Payment = Object.assign({}, data.mini1Sub2Payment);

      if (Array.isArray(data.miniGame1Sub2Matches) && data.miniGame1Sub2Matches.length >= 17 && typeof miniGame1Sub2Matches !== "undefined") {
        miniGame1Sub2Matches = typeof cloneMiniMatches === "function"
          ? cloneMiniMatches(data.miniGame1Sub2Matches)
          : data.miniGame1Sub2Matches.slice();
      } else if (typeof generateDynamicSub2Matches === "function") {
        generateDynamicSub2Matches();
      }

      if (Array.isArray(data.mini1Open1TeamA) && typeof mini1Open1TeamA !== "undefined") mini1Open1TeamA = data.mini1Open1TeamA.slice();
      if (Array.isArray(data.mini1Open1TeamB) && typeof mini1Open1TeamB !== "undefined") mini1Open1TeamB = data.mini1Open1TeamB.slice();
      if (data.mini1Open1KeoMode && typeof mini1Open1KeoMode !== "undefined") mini1Open1KeoMode = data.mini1Open1KeoMode;
      if (data.mini1Open1Payment && typeof data.mini1Open1Payment === "object" && typeof mini1Open1Payment !== "undefined") {
        mini1Open1Payment = Object.assign({}, data.mini1Open1Payment);
      }
      if (Array.isArray(data.miniGame1Open1Matches) && data.miniGame1Open1Matches.length > 0 && typeof miniGame1Open1Matches !== "undefined") {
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
        if (Array.isArray(data.mini1Open2RosterA) && data.mini1Open2RosterA.length === 9 && typeof window.applyExternalOpen2Roster === "function") {
          window.applyExternalOpen2Roster("A", data.mini1Open2RosterA);
        } else if (Array.isArray(data.mini1Open2TeamA) && typeof window.applyExternalOpen2Teams === "function") {
          window.applyExternalOpen2Teams("A", data.mini1Open2TeamA);
        }

        if (Array.isArray(data.mini1Open2RosterB) && data.mini1Open2RosterB.length === 9 && typeof window.applyExternalOpen2Roster === "function") {
          window.applyExternalOpen2Roster("B", data.mini1Open2RosterB);
        } else if (Array.isArray(data.mini1Open2TeamB) && typeof window.applyExternalOpen2Teams === "function") {
          window.applyExternalOpen2Teams("B", data.mini1Open2TeamB);
        }

        if (data.mini1Open2KeoMode) {
          window.mini1Open2KeoMode = data.mini1Open2KeoMode;
          if (typeof mini1Open2KeoMode !== "undefined") mini1Open2KeoMode = data.mini1Open2KeoMode;
        }
        if (data.mini1Open2Payment && typeof data.mini1Open2Payment === "object") {
          window.mini1Open2Payment = Object.assign({}, data.mini1Open2Payment);
          if (typeof mini1Open2Payment !== "undefined") mini1Open2Payment = Object.assign({}, data.mini1Open2Payment);
        }
        if (Array.isArray(data.miniGame1Open2Matches) && data.miniGame1Open2Matches.length >= 28 && typeof window.applyExternalOpen2Matches === "function") {
          window.applyExternalOpen2Matches(data.miniGame1Open2Matches);
        } else if (typeof window.restoreOpen2Local === "function") {
          window.restoreOpen2Local();
        }
        if (remoteUpdatedAt > 0) {
          window.__open2LastSavedAt = Math.max(window.__open2LastSavedAt || 0, remoteUpdatedAt);
        }
      }

      if (Array.isArray(data.miniGame1Matches) && data.miniGame1Matches.length > 0 && typeof miniGame1Matches !== "undefined") {
        miniGame1Matches = data.miniGame1Matches;
      } else if (typeof DEFAULT_MINI1_DATA !== "undefined" && typeof miniGame1Matches !== "undefined") {
        miniGame1Matches = DEFAULT_MINI1_DATA;
      }

      if (data.mini2PairsA && typeof mini2PairsA !== "undefined") mini2PairsA = data.mini2PairsA;
      if (data.mini2PairsB && typeof mini2PairsB !== "undefined") mini2PairsB = data.mini2PairsB;
      if (data.mini2MatchesA && typeof mini2MatchesA !== "undefined") mini2MatchesA = data.mini2MatchesA;
      if (data.mini2MatchesB && typeof mini2MatchesB !== "undefined") mini2MatchesB = data.mini2MatchesB;
      if (typeof mergeKnockoutData === "function" && typeof mini2Knockout !== "undefined") {
        mini2Knockout = mergeKnockoutData(mini2Knockout, data.mini2Knockout || {});
      }
      if (data.mini2Tour1Content && typeof mini2Tour1Content !== "undefined") mini2Tour1Content = data.mini2Tour1Content;
      if (data.mini2Tour2Content && typeof mini2Tour2Content !== "undefined") mini2Tour2Content = data.mini2Tour2Content;
      if (data.mini2KeoMode && typeof mini2KeoMode !== "undefined") mini2KeoMode = data.mini2KeoMode;
      if (data.mini2Payment && typeof mini2Payment !== "undefined") mini2Payment = data.mini2Payment;

      if (typeof generateMini2MatchesForGroup === "function") {
        if (!mini2MatchesA || mini2MatchesA.length === 0) generateMini2MatchesForGroup("A");
        if (!mini2MatchesB || mini2MatchesB.length === 0) generateMini2MatchesForGroup("B");
      }

      try {
        const stored = Object.assign({}, data, { dates, matchesData, dateKeoMode, paymentStatus });
        autoBackupMemory = JSON.parse(JSON.stringify(stored));
        localStorage.setItem(APP_LOCAL_KEY, JSON.stringify(stored));
      } catch (e) {}

      const validDates = (typeof dates !== "undefined" && Array.isArray(dates)) ? dates : [];
      const validTabs = [
        ...validDates,
        "tonghop", "players",
        "minigame1", "minigame1_sub1", "minigame1_sub2", "minigame1_open1", "minigame1_open2",
        "minigame2", "minigame2_tour1", "minigame2_tour2"
      ];
      if (typeof currentTab !== "undefined" && (!currentTab || !validTabs.includes(currentTab))) {
        currentTab = typeof getClosestOrCurrentDate === "function"
          ? getClosestOrCurrentDate(validDates)
          : (validDates[0] || "tonghop");
      }

      if (typeof ensureDatesMenuRendered === "function") {
        ensureDatesMenuRendered();
      } else if (typeof renderDatesMenu === "function") {
        renderDatesMenu();
      }

      if (opts.render !== false) {
        scheduleRenderWhenIdle();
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

    function clearSnapshotWatchdog() {
      if (snapshotWatchdogTimer) {
        clearTimeout(snapshotWatchdogTimer);
        snapshotWatchdogTimer = null;
      }
    }

    function listenToFirestore(forceRestart = false) {
      if (!docRef) {
        setCloudStatus("cloud-status cloud-error", "⚠ Thiếu cấu hình Firestore (dùng bản máy)");
        return;
      }
      if (unsubscribeFirestore && !forceRestart) {
        return;
      }
      if (unsubscribeFirestore) {
        try { unsubscribeFirestore(); } catch (e) {}
        unsubscribeFirestore = null;
      }

      setCloudStatus("cloud-status cloud-syncing", "⏳ Đang kết nối Firestore...");
      clearSnapshotWatchdog();
      snapshotWatchdogTimer = setTimeout(() => {
        if (!hasReceivedSnapshot) {
          const isOnline = typeof navigator === "undefined" ? true : navigator.onLine;
          setCloudStatus(
            "cloud-status cloud-error",
            isOnline ? "⚠ Kết nối Cloud chậm (đang thử lại...)" : "⚠ Ngoại tuyến (đã lưu máy)"
          );
          scheduleRetrySave();
        }
      }, SNAPSHOT_TIMEOUT_MS);

      unsubscribeFirestore = docRef.onSnapshot(
        { includeMetadataChanges: true },
        (doc) => {
          hasReceivedSnapshot = true;
          clearSnapshotWatchdog();

          if (!doc || !doc.exists) {
            if (didBootstrapEmptyDoc) {
              setCloudStatus("cloud-status cloud-online", "☁️ Tự Động Lưu (Firestore Online)");
              return;
            }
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
          clearSnapshotWatchdog();
          console.error("Firestore snapshot error:", error);
          const isOnline = typeof navigator === "undefined" ? true : navigator.onLine;
          const code = error && error.code ? ` (${error.code})` : "";
          setCloudStatus(
            "cloud-status cloud-error",
            isOnline ? `⚠ Lỗi kết nối Cloud${code} - thử lại...` : "⚠ Mất mạng (đã lưu máy)"
          );
          const localSnap = safeReadAppLocal();
          if (localSnap && (typeof currentTab === "undefined" || !currentTab)) {
            applyDataSnapshot(localSnap, { force: true, render: true });
          }
          scheduleRetrySave();
        }
      );
    }

    function initDefaultFirestore() {
      const nowObj = new Date();
      const todayStr = `${nowObj.getDate()}/${nowObj.getMonth() + 1}/${nowObj.getFullYear().toString().substr(-2)}`;
      dates = [todayStr];
      matchesData = {};
      matchesData[todayStr] = [
        { id: 1, keoType: "normal", c1_p1: "Trí Đỏ", c1_p2: "Long Diễn", c2_p1: "Tuấn La", c2_p2: "Thành Sóc", score1: "11", score2: "9", customWin: 5, customLose: -15 }
      ];
      dateKeoMode[todayStr] = "default";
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
      if (typeof window.restoreOpen2Local === "function") {
        window.restoreOpen2Local();
      }
      if (typeof generateMini2MatchesForGroup === "function") {
        generateMini2MatchesForGroup("A");
        generateMini2MatchesForGroup("B");
      }
      currentTab = todayStr;

      if (typeof syncVdvsFromPlayers === "function") syncVdvsFromPlayers();
      if (typeof ensureDatesMenuRendered === "function") ensureDatesMenuRendered();
      if (typeof updateNavbarTitles === "function") updateNavbarTitles();
      if (typeof renderCurrentTab === "function") renderCurrentTab();
      saveDataToFirestore();
    }

    function buildPayload() {
      if (typeof syncVdvsFromPlayers === "function") syncVdvsFromPlayers();
      if (typeof mergeKnockoutData === "function" && typeof mini2Knockout !== "undefined") {
        mini2Knockout = mergeKnockoutData(mini2Knockout, {});
      }

      const nowTs = Date.now();
      const open2UpdatedAt = Math.max(nowTs, Number(window.__open2LastSavedAt || 0));
      const open2RosterA = Array.isArray(window.mini1Open2RosterA) ? window.mini1Open2RosterA : [];
      const open2RosterB = Array.isArray(window.mini1Open2RosterB) ? window.mini1Open2RosterB : [];
      const open2Matches = typeof cloneMiniMatches === "function"
        ? cloneMiniMatches(window.miniGame1Open2Matches || [])
        : (window.miniGame1Open2Matches || []).slice();

      const teamA2 = open2RosterA.length ? open2RosterA.map(x => x.name) : (typeof mini1Open2TeamA !== "undefined" ? mini1Open2TeamA : []);
      const teamB2 = open2RosterB.length ? open2RosterB.map(x => x.name) : (typeof mini1Open2TeamB !== "undefined" ? mini1Open2TeamB : []);

      const safeDates = mergeDatesPreserveNonEmpty(
        typeof dates !== "undefined" ? dates : [],
        typeof matchesData !== "undefined" ? matchesData : {},
        autoBackupMemory && autoBackupMemory.dates,
        autoBackupMemory && autoBackupMemory.matchesData
      );

      return sanitizeForFirestore({
        updatedAt: nowTs,
        players: typeof players !== "undefined" ? players : [],
        vdvs: typeof vdvs !== "undefined" ? vdvs : [],
        dates: safeDates,
        matchesData: typeof matchesData !== "undefined" ? matchesData : {},
        dateKeoMode: typeof dateKeoMode !== "undefined" ? dateKeoMode : {},
        paymentStatus: typeof paymentStatus !== "undefined" ? paymentStatus : {},
        miniGame1Content: typeof miniGame1Content !== "undefined" ? miniGame1Content : "",
        miniGame2Content: typeof miniGame2Content !== "undefined" ? miniGame2Content : "",
        titlesConfig: typeof titlesConfig !== "undefined" ? titlesConfig : {},
        mini1TeamA: typeof mini1TeamA !== "undefined" ? mini1TeamA : [],
        mini1TeamB: typeof mini1TeamB !== "undefined" ? mini1TeamB : [],
        mini1KeoMode: typeof mini1KeoMode !== "undefined" ? mini1KeoMode : "default",
        mini1Payment: typeof mini1Payment !== "undefined" ? mini1Payment : {},
        mini1Sub1TeamA: typeof mini1Sub1TeamA !== "undefined" ? mini1Sub1TeamA : [],
        mini1Sub1TeamB: typeof mini1Sub1TeamB !== "undefined" ? mini1Sub1TeamB : [],
        mini1Sub1KeoMode: typeof mini1Sub1KeoMode !== "undefined" ? mini1Sub1KeoMode : "default",
        mini1Sub1Payment: typeof mini1Sub1Payment !== "undefined" ? mini1Sub1Payment : {},
        miniGame1Sub1Matches: typeof miniGame1Sub1Matches !== "undefined" ? miniGame1Sub1Matches : [],
        mini1Sub2TeamA: typeof mini1Sub2TeamA !== "undefined" ? mini1Sub2TeamA : [],
        mini1Sub2TeamB: typeof mini1Sub2TeamB !== "undefined" ? mini1Sub2TeamB : [],
        mini1Sub2KeoMode: typeof mini1Sub2KeoMode !== "undefined" ? mini1Sub2KeoMode : "default",
        mini1Sub2Payment: typeof mini1Sub2Payment !== "undefined" ? mini1Sub2Payment : {},
        miniGame1Sub2Matches: typeof miniGame1Sub2Matches !== "undefined" ? miniGame1Sub2Matches : [],
        mini1Open1TeamA: typeof mini1Open1TeamA !== "undefined" ? mini1Open1TeamA : [],
        mini1Open1TeamB: typeof mini1Open1TeamB !== "undefined" ? mini1Open1TeamB : [],
        mini1Open1KeoMode: typeof mini1Open1KeoMode !== "undefined" ? mini1Open1KeoMode : "default",
        mini1Open1Payment: typeof mini1Open1Payment !== "undefined" ? mini1Open1Payment : {},
        miniGame1Open1Matches: typeof miniGame1Open1Matches !== "undefined" ? miniGame1Open1Matches : [],
        mini1Open2RosterA: open2RosterA,
        mini1Open2RosterB: open2RosterB,
        mini1Open2TeamA: teamA2,
        mini1Open2TeamB: teamB2,
        mini1Open2KeoMode: window.mini1Open2KeoMode || "default",
        mini1Open2Payment: window.mini1Open2Payment || {},
        miniGame1Open2Matches: open2Matches,
        mini1Open2UpdatedAt: open2UpdatedAt,
        miniGame1Matches: typeof miniGame1Matches !== "undefined" ? miniGame1Matches : [],
        mini2PairsA: typeof mini2PairsA !== "undefined" ? mini2PairsA : [],
        mini2PairsB: typeof mini2PairsB !== "undefined" ? mini2PairsB : [],
        mini2MatchesA: typeof mini2MatchesA !== "undefined" ? mini2MatchesA : [],
        mini2MatchesB: typeof mini2MatchesB !== "undefined" ? mini2MatchesB : [],
        mini2Knockout: typeof mini2Knockout !== "undefined" ? mini2Knockout : {},
        mini2Tour1Content: typeof mini2Tour1Content !== "undefined" ? mini2Tour1Content : "",
        mini2Tour2Content: typeof mini2Tour2Content !== "undefined" ? mini2Tour2Content : "",
        mini2KeoMode: typeof mini2KeoMode !== "undefined" ? mini2KeoMode : "default",
        mini2Payment: typeof mini2Payment !== "undefined" ? mini2Payment : {}
      });
    }

    function scheduleRetrySave() {
      if (retryTimer) return;
      retryAttempt = Math.min(retryAttempt + 1, 5);
      const delay = Math.min(1500 * Math.pow(2, retryAttempt - 1), MAX_RETRY_DELAY_MS);
      retryTimer = setTimeout(() => {
        retryTimer = null;
        if (!hasReceivedSnapshot) listenToFirestore(true);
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
        localStorage.setItem(OPEN2_LOCAL_KEY, JSON.stringify({
          updatedAt: payload.mini1Open2UpdatedAt,
          rosterA: payload.mini1Open2RosterA,
          rosterB: payload.mini1Open2RosterB,
          teamA: payload.mini1Open2TeamA,
          teamB: payload.mini1Open2TeamB,
          keoMode: payload.mini1Open2KeoMode,
          payment: Object.assign({}, payload.mini1Open2Payment || {}),
          matches: payload.miniGame1Open2Matches
        }));
        autoBackupMemory = JSON.parse(JSON.stringify(payload));
      } catch (e) {}

      if (syncChannel) {
        try {
          syncChannel.postMessage({ type: "STATE_SYNC", payload });
        } catch (e) {}
      }

      if (!docRef) {
        setCloudStatus("cloud-status cloud-error", "⚠ Thiếu Firestore (đã lưu máy)");
        isSavingToCloud = false;
        return;
      }

      if (!opts.forceWrite && fingerprint && fingerprint === lastSavedFingerprint) {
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
        const approxBytes = new Blob([JSON.stringify(payload)]).size;
        if (approxBytes > 950000) {
          console.warn("Payload Firestore gần chạm giới hạn 1MB:", approxBytes);
        }
        await docRef.set(payload, { merge: true });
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

    window.saveDataToFirestore = saveDataToFirestore;
    window.flushCloudSave = flushCloudSave;
    window.triggerSyncSave = saveDataToFirestore;
    window.autoBackupTick = function () {
      saveDataToFirestore();
    };
/* ▲▲▲ KẾT THÚC KHỐI [AUTOBACKUP-FUNCS] ▲▲▲ */

/* ████████████████ MODULE CORE · LÕI HỆ THỐNG ████████████████ */
/* ▼▼▼ KHỐI [CORE-INIT] · Khởi động: window.onload ▼▼▼ BẮT ĐẦU */
    window.onload = async function () {
      try {
        if (typeof loadComponents === "function") await loadComponents();
      } catch (err) {
        console.error(err);
        setCloudStatus("cloud-status cloud-error", "⚠ Lỗi tải giao diện");
        return;
      }
      if (typeof mountShell === "function") mountShell();
      setupBroadcastSync();

      if (typeof closeAllDropdowns === "function") {
        document.addEventListener("click", closeAllDropdowns);
      }

      const localSnap = safeReadAppLocal();
      if (localSnap) {
        applyDataSnapshot(localSnap, { force: true, render: true });
      }

      setTimeout(() => {
        if ((typeof currentTab === "undefined" || !currentTab) && !autoBackupMemory) {
          initDefaultFirestore();
        }
      }, 3500);

      listenToFirestore(false);

      window.addEventListener("online", () => {
        setCloudStatus("cloud-status cloud-syncing", "☁️ Có mạng lại, đang đồng bộ...");
        listenToFirestore(true);
        flushCloudSave({ forceWrite: true });
      });

      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") {
          if (saveDebounceTimer) {
            clearTimeout(saveDebounceTimer);
            saveDebounceTimer = null;
          }
          flushCloudSave();
        } else if (!hasReceivedSnapshot) {
          listenToFirestore(true);
        }
      });
    };
/* ▲▲▲ KẾT THÚC KHỐI [CORE-INIT] ▲▲▲ */
