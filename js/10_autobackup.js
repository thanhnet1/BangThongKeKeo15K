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
/* ▲▲▲ KẾT THÚC KHỐI [AUTOBACKUP-CONFIG] ▲▲▲ */
/* ▼▼▼ KHỐI [AUTOBACKUP-FUNCS] ▼▼▼ BẮT ĐẦU */
    function setCloudStatus(className, text) {
      const statusEl = document.getElementById("cloudStatus");
      if (statusEl) {
        statusEl.className = className;
        statusEl.innerHTML = text;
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

          if (data.mini1TeamA) mini1TeamA = data.mini1TeamA;
          if (data.mini1TeamB) mini1TeamB = data.mini1TeamB;
          if (data.mini1KeoMode) mini1KeoMode = data.mini1KeoMode;
          if (data.mini1Payment) mini1Payment = data.mini1Payment;

          if (data.mini1Sub1TeamA) mini1Sub1TeamA = data.mini1Sub1TeamA;
          if (data.mini1Sub1TeamB) mini1Sub1TeamB = data.mini1Sub1TeamB;
          if (data.mini1Sub1KeoMode) mini1Sub1KeoMode = data.mini1Sub1KeoMode;
          if (data.mini1Sub1Payment) mini1Sub1Payment = data.mini1Sub1Payment;

          if (Array.isArray(data.miniGame1Sub1Matches) && data.miniGame1Sub1Matches.length > 0) {
            miniGame1Sub1Matches = data.miniGame1Sub1Matches;
          } else {
            generateDynamicSub1Matches();
          }

          if (data.mini1Sub2TeamA) mini1Sub2TeamA = data.mini1Sub2TeamA;
          if (data.mini1Sub2TeamB) mini1Sub2TeamB = data.mini1Sub2TeamB;
          if (data.mini1Sub2KeoMode) mini1Sub2KeoMode = data.mini1Sub2KeoMode;
          if (data.mini1Sub2Payment) mini1Sub2Payment = data.mini1Sub2Payment;

          if (Array.isArray(data.miniGame1Sub2Matches) && data.miniGame1Sub2Matches.length >= 17) {
            miniGame1Sub2Matches = data.miniGame1Sub2Matches;
          } else {
            generateDynamicSub2Matches();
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

          const validTabs = [...dates, "tonghop", "players", "minigame1", "minigame1_sub1", "minigame1_sub2", "minigame2", "minigame2_tour1", "minigame2_tour2"];
          if (!currentTab || !validTabs.includes(currentTab)) {
            currentTab = getClosestOrCurrentDate(dates);
          }
          setCloudStatus("cloud-status cloud-online", "☁️ Tự Động Lưu (Firestore Online)");
          renderDatesMenu();
          renderCurrentTab();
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

      const payload = {
        players, vdvs, dates, matchesData, dateKeoMode, paymentStatus,
        miniGame1Content, miniGame2Content, titlesConfig,
        mini1TeamA, mini1TeamB, mini1KeoMode, mini1Payment,
        mini1Sub1TeamA, mini1Sub1TeamB, mini1Sub1KeoMode, mini1Sub1Payment, miniGame1Sub1Matches,
        mini1Sub2TeamA, mini1Sub2TeamB, mini1Sub2KeoMode, mini1Sub2Payment, miniGame1Sub2Matches,
        miniGame1Matches,
        mini2PairsA, mini2PairsB, mini2MatchesA, mini2MatchesB, mini2Knockout,
        mini2Tour1Content, mini2Tour2Content, mini2KeoMode, mini2Payment
      };

      try {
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
