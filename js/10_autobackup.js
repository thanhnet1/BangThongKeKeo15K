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
    const OPEN2_DIRTY_WINDOW_MS = 4500;
    window.__open2DirtyUntil = window.__open2DirtyUntil || 0;
    window.__open2LastSavedAt = window.__open2LastSavedAt || 0;

    window.markOpen2Dirty = function () {
      const now = Date.now();
      window.__open2DirtyUntil = now + OPEN2_DIRTY_WINDOW_MS;
      window.__open2LastSavedAt = now;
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

    function safeReadOpen2Local() {
      try {
        const raw = localStorage.getItem(OPEN2_LOCAL_KEY);
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    }

    function listenToFirestore() {
      docRef.onSnapshot((doc) => {
        if (doc && doc.exists) {
          const data = doc.data() || {};
          if (Array.isArray(data.players) && data.players.length > 0) {
            players = data.players;
          } else if (Array.isArray(data.vdvs) && data.vdvs.length > 0) {
            players = data.vdvs.map((v, idx) => ({ id: idx + 1, name: v, gender: "Nam" }));
          }
          syncVdvsFromPlayers();

          if (data.titlesConfig && typeof data.titlesConfig === 'object') {
            titlesConfig = Object.assign(titlesConfig, data.titlesConfig);
          }
          updateNavbarTitles();

          dates = Array.isArray(data.dates) ? data.dates : [];
          matchesData = (data.matchesData && typeof data.matchesData === 'object') ? data.matchesData : {};
          dateKeoMode = (data.dateKeoMode && typeof data.dateKeoMode === 'object') ? data.dateKeoMode : {};
          paymentStatus = (data.paymentStatus && typeof data.paymentStatus === 'object') ? data.paymentStatus : {};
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
            miniGame1Sub1Matches = typeof cloneMiniMatches === 'function'
              ? cloneMiniMatches(data.miniGame1Sub1Matches)
              : data.miniGame1Sub1Matches.slice();
          } else {
            generateDynamicSub1Matches();
          }

          if (data.mini1Sub2TeamA) mini1Sub2TeamA = data.mini1Sub2TeamA.slice();
          if (data.mini1Sub2TeamB) mini1Sub2TeamB = data.mini1Sub2TeamB.slice();
          if (data.mini1Sub2KeoMode) mini1Sub2KeoMode = data.mini1Sub2KeoMode;
          if (data.mini1Sub2Payment) mini1Sub2Payment = Object.assign({}, data.mini1Sub2Payment);

          if (Array.isArray(data.miniGame1Sub2Matches) && data.miniGame1Sub2Matches.length >= 17) {
            miniGame1Sub2Matches = typeof cloneMiniMatches === 'function'
              ? cloneMiniMatches(data.miniGame1Sub2Matches)
              : data.miniGame1Sub2Matches.slice();
          } else {
            generateDynamicSub2Matches();
          }

          // Đồng bộ độc lập Mini Game Open 1 (Tất Niên 2026)
          if (Array.isArray(data.mini1Open1TeamA)) mini1Open1TeamA = data.mini1Open1TeamA.slice();
          if (Array.isArray(data.mini1Open1TeamB)) mini1Open1TeamB = data.mini1Open1TeamB.slice();
          if (data.mini1Open1KeoMode) mini1Open1KeoMode = data.mini1Open1KeoMode;
          if (data.mini1Open1Payment && typeof data.mini1Open1Payment === 'object') {
            mini1Open1Payment = Object.assign({}, data.mini1Open1Payment);
          }
          if (Array.isArray(data.miniGame1Open1Matches) && data.miniGame1Open1Matches.length > 0) {
            miniGame1Open1Matches = typeof cloneMiniMatches === 'function'
              ? cloneMiniMatches(data.miniGame1Open1Matches)
              : data.miniGame1Open1Matches.slice();
          }

          // Đồng bộ độc lập Mini Game Open 2 (chỉ nhận nếu không đang dirty và remote mới hơn local)
          const isOpen2Dirty = Date.now() < (window.__open2DirtyUntil || 0);
          const localOpen2 = safeReadOpen2Local();
          const remoteUpdatedAt = Number(data.mini1Open2UpdatedAt || 0);
          const localUpdatedAt = Number((localOpen2 && localOpen2.updatedAt) || window.__open2LastSavedAt || 0);

          if (!isOpen2Dirty && remoteUpdatedAt >= localUpdatedAt) {
            if (Array.isArray(data.mini1Open2RosterA) && data.mini1Open2RosterA.length === 9 && typeof applyExternalOpen2Roster === 'function') {
              applyExternalOpen2Roster('A', data.mini1Open2RosterA);
            } else if (Array.isArray(data.mini1Open2TeamA) && typeof applyExternalOpen2Teams === 'function') {
              applyExternalOpen2Teams('A', data.mini1Open2TeamA);
            }

            if (Array.isArray(data.mini1Open2RosterB) && data.mini1Open2RosterB.length === 9 && typeof applyExternalOpen2Roster === 'function') {
              applyExternalOpen2Roster('B', data.mini1Open2RosterB);
            } else if (Array.isArray(data.mini1Open2TeamB) && typeof applyExternalOpen2Teams === 'function') {
              applyExternalOpen2Teams('B', data.mini1Open2TeamB);
            }

            if (data.mini1Open2KeoMode) mini1Open2KeoMode = data.mini1Open2KeoMode;
            if (data.mini1Open2Payment && typeof data.mini1Open2Payment === 'object') {
              mini1Open2Payment = Object.assign({}, data.mini1Open2Payment);
            }
            if (Array.isArray(data.miniGame1Open2Matches) && data.miniGame1Open2Matches.length >= 28 && typeof applyExternalOpen2Matches === 'function') {
              applyExternalOpen2Matches(data.miniGame1Open2Matches);
            } else if (typeof restoreOpen2Local === 'function') {
              restoreOpen2Local();
            }
          }

          if (Array.isArray(data.miniGame1Matches) && data.miniGame1Matches.length > 0) {
            miniGame1Matches = data.miniGame1Matches;
          } else {
            miniGame1Matches = DEFAULT_MINI1_DATA;
          }

          if (data.mini2PairsA) mini2PairsA = data.mini2PairsA;
          if (data.mini2PairsB) mini2PairsB = data.mini2PairsB;
          if (data.mini2MatchesA) mini2MatchesA = data.mini2MatchesA;
          if (data.mini2MatchesB) mini2MatchesB = data.mini2MatchesB;
          if (data.mini2Knockout) {
            mini2Knockout = mergeKnockoutData(mini2Knockout, data.mini2Knockout);
          } else {
            mini2Knockout = mergeKnockoutData(mini2Knockout, {});
          }
          if (data.mini2Tour1Content) mini2Tour1Content = data.mini2Tour1Content;
          if (data.mini2Tour2Content) mini2Tour2Content = data.mini2Tour2Content;
          if (data.mini2KeoMode) mini2KeoMode = data.mini2KeoMode;
          if (data.mini2Payment) mini2Payment = data.mini2Payment;

          if (!mini2MatchesA || mini2MatchesA.length === 0) generateMini2MatchesForGroup('A');
          if (!mini2MatchesB || mini2MatchesB.length === 0) generateMini2MatchesForGroup('B');

          try {
            autoBackupMemory = JSON.parse(JSON.stringify(data));
          } catch (e) {}

          const validTabs = [
            ...dates,
            "tonghop", "players",
            "minigame1", "minigame1_sub1", "minigame1_sub2", "minigame1_open1", "minigame1_open2",
            "minigame2", "minigame2_tour1", "minigame2_tour2"
          ];
          if (!currentTab || !validTabs.includes(currentTab)) {
            currentTab = getClosestOrCurrentDate(dates);
          }
          setCloudStatus("cloud-status cloud-online", "☁️ Tự Động Lưu (Firestore Online)");
          renderDatesMenu();

          // Tránh rerender đè mất ô input đang gõ tỷ số của Open 2
          const activeEl = document.activeElement;
          const isEditingOpen2Score = activeEl && activeEl.dataset && activeEl.dataset.open2Score === "1";
          if (!isEditingOpen2Score) {
            renderCurrentTab();
          }
        } else {
          initDefaultFirestore();
        }
      }, (error) => {
        console.error("Firestore error:", error);
        initDefaultFirestore();
      });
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
      mini2Knockout = createDefaultKnockout();

      miniGame1Matches = DEFAULT_MINI1_DATA;
      generateDynamicSub1Matches();
      generateDynamicSub2Matches();
      if (typeof ensureOpenMatches === 'function') {
        ensureOpenMatches('open1');
        ensureOpenMatches('open2');
      }
      if (typeof restoreOpen2Local === 'function') {
        restoreOpen2Local();
      }
      generateMini2MatchesForGroup('A');
      generateMini2MatchesForGroup('B');
      currentTab = todayStr;

      syncVdvsFromPlayers();
      renderDatesMenu();
      updateNavbarTitles();
      renderCurrentTab();
      saveDataToFirestore();
    }

    function saveDataToFirestore() {
      setCloudStatus("cloud-status cloud-syncing", "⏳ Đang tự động lưu...");

      syncVdvsFromPlayers();
      mini2Knockout = mergeKnockoutData(mini2Knockout, {});

      const open2UpdatedAt = Math.max(Date.now(), Number(window.__open2LastSavedAt || 0));
      const open2RosterA = Array.isArray(window.mini1Open2RosterA) ? window.mini1Open2RosterA : [];
      const open2RosterB = Array.isArray(window.mini1Open2RosterB) ? window.mini1Open2RosterB : [];
      const open2Matches = typeof cloneMiniMatches === 'function'
        ? cloneMiniMatches(miniGame1Open2Matches || [])
        : (miniGame1Open2Matches || []).slice();

      const payload = {
        players, vdvs, dates, matchesData, dateKeoMode, paymentStatus,
        miniGame1Content, miniGame2Content, titlesConfig,
        mini1TeamA, mini1TeamB, mini1KeoMode, mini1Payment,
        mini1Sub1TeamA, mini1Sub1TeamB, mini1Sub1KeoMode, mini1Sub1Payment, miniGame1Sub1Matches,
        mini1Sub2TeamA, mini1Sub2TeamB, mini1Sub2KeoMode, mini1Sub2Payment, miniGame1Sub2Matches,
        mini1Open1TeamA, mini1Open1TeamB, mini1Open1KeoMode, mini1Open1Payment, miniGame1Open1Matches,
        mini1Open2RosterA, mini1Open2RosterB,
        mini1Open2TeamA: open2RosterA.length ? open2RosterA.map(x => x.name) : mini1Open2TeamA,
        mini1Open2TeamB: open2RosterB.length ? open2RosterB.map(x => x.name) : mini1Open2TeamB,
        mini1Open2KeoMode, mini1Open2Payment,
        miniGame1Open2Matches: open2Matches,
        mini1Open2UpdatedAt: open2UpdatedAt,
        miniGame1Matches,
        mini2PairsA, mini2PairsB, mini2MatchesA, mini2MatchesB, mini2Knockout,
        mini2Tour1Content, mini2Tour2Content, mini2KeoMode, mini2Payment
      };

      try {
        localStorage.setItem(OPEN2_LOCAL_KEY, JSON.stringify({
          updatedAt: open2UpdatedAt,
          rosterA: open2RosterA,
          rosterB: open2RosterB,
          teamA: payload.mini1Open2TeamA,
          teamB: payload.mini1Open2TeamB,
          keoMode: mini1Open2KeoMode,
          payment: Object.assign({}, mini1Open2Payment || {}),
          matches: open2Matches
        }));
        autoBackupMemory = JSON.parse(JSON.stringify(payload));
      } catch (e) {}

      docRef.set(payload, { merge: true }).then(() => {
        setCloudStatus("cloud-status cloud-online", "☁️ Tự Động Lưu (Firestore Online)");
      }).catch((err) => {
        console.error("Lỗi khi tự động lưu dữ liệu:", err);
        setCloudStatus("cloud-status cloud-error", "⚠ Lỗi kết nối tự động lưu!");
      });
    }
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

      document.addEventListener('click', closeAllDropdowns);

      setTimeout(() => {
        const statusEl = document.getElementById("cloudStatus");
        if (statusEl && statusEl.innerText.includes("Khởi Tạo")) {
          initDefaultFirestore();
        }
      }, 3000);

      listenToFirestore();
    };
/* ▲▲▲ KẾT THÚC KHỐI [CORE-INIT] ▲▲▲ */
