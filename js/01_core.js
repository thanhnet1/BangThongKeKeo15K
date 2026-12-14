// ==========================================================================
// MODULE 01: CORE (Biến toàn cục, Khởi tạo, Điều hướng tab, Admin, Lưu/Tải dữ liệu)
// ==========================================================================
/* ████████████████ MODULE CORE · CORE (HỆ THỐNG & DỮ LIỆU CHUNG) ████████████████ */
/* ▼▼▼ KHỐI [CORE-GLOBALS] · Biến toàn cục hệ thống, pickthu, admin, tonghop, autobackup, Modal ▼▼▼ BẮT ĐẦU */
    let currentTab = "tonghop";
    let pickthuList = [];
    let vdvs = pickthuList;
    let adminVerified = false;
    let isAdminVerified = false;
    let pendingAdminAction = null;

    const PICKTHU_COLORS = [
      "#e11d48", "#2563eb", "#059669", "#d97706", "#7c3aed",
      "#db2777", "#0891b2", "#4f46e5", "#65a30d", "#dc2626",
      "#0284c7", "#9333ea", "#ea580c", "#16a34a", "#c026d3", "#0d9488"
    ];
    const VDV_COLORS = PICKTHU_COLORS;

    let allMinigames = {
      minigame1: null,
      minigame2: null,
      minigame2010: null
    };

    let miniGameState = {
      currentPage: 'intro',
      selectedGroupKey: null,
      selectedMatchId: null,
      scoreFilter: 'all',
      bracketFilter: 'all',
      knockoutFilter: 'all',
      isAdmin: false,
      adminCode: '',
      players: [],
      knockoutStage: []
    };

    let miniGameState2 = {
      currentPage: 'intro',
      selectedGroupKey: null,
      selectedMatchId: null,
      scoreFilter: 'all',
      bracketFilter: 'all',
      knockoutFilter: 'all',
      isAdmin: false,
      adminCode: '',
      players: [],
      knockoutStage: []
    };

    let miniGameState2010 = {
      currentPage: 'intro',
      selectedGroupKey: null,
      selectedMatchId: null,
      scoreFilter: 'all',
      bracketFilter: 'all',
      knockoutFilter: 'all',
      isAdmin: false,
      adminCode: '',
      players: [],
      knockoutStage: []
    };

    let isAddingNewMiniGame = false;
    let currentViewMiniGameId = 'minigame1';
    let lastSelectedMiniGame = 'minigame1';

    const CORE_LOCAL_STORAGE_KEY = "CMTD_PICKLEBALL_STATE_V1";
    const CORE_AUTOBACKUP_STORAGE_KEY = "CMTD_PICKLEBALL_AUTOBACKUP_V1";
    const CORE_AUTOBACKUP_INTERVAL_MS = 5 * 60 * 1000;
    let autobackupTimerId = null;
    let coreLastModifiedAt = 0;

    function syncSharedPickthuRefs(arr) {
      const nextArr = Array.isArray(arr) ? arr.slice() : [];
      pickthuList = nextArr;
      vdvs = nextArr;
      window.pickthuList = nextArr;
      window.vdvs = nextArr;
      return nextArr;
    }

    function getSafeDates() {
      if (typeof dates !== "undefined" && Array.isArray(dates)) return dates;
      return Array.isArray(window.dates) ? window.dates : [];
    }

    function getSafePaymentStatus() {
      if (typeof paymentStatus !== "undefined" && paymentStatus && typeof paymentStatus === "object") {
        return paymentStatus;
      }
      return (window.paymentStatus && typeof window.paymentStatus === "object") ? window.paymentStatus : {};
    }

    function getSafeMatchesData() {
      if (typeof matchesData !== "undefined" && matchesData && typeof matchesData === "object") {
        return matchesData;
      }
      return (window.matchesData && typeof window.matchesData === "object") ? window.matchesData : {};
    }

    function getSafeDateKeoMode() {
      if (typeof dateKeoMode !== "undefined" && dateKeoMode && typeof dateKeoMode === "object") {
        return dateKeoMode;
      }
      return (window.dateKeoMode && typeof window.dateKeoMode === "object") ? window.dateKeoMode : {};
    }
/* ▲▲▲ KẾT THÚC KHỐI [CORE-GLOBALS] ▲▲▲ */
/* ▼▼▼ KHỐI [CORE-TONGHOP-BTC] · Đọc giá trị BTC thu về chuyển sang bảng tonghop theo trạng thái CÓ/KHÔNG ▼▼▼ BẮT ĐẦU */
    function readYesNoForTongHop(dateStr, tableKey) {
      const payObj = getSafePaymentStatus();
      if (!dateStr || !payObj) return "NO";

      const flatKey = `btc_yesno_${dateStr}_${tableKey}`;
      if (Object.prototype.hasOwnProperty.call(payObj, flatKey)) {
        return payObj[flatKey] === "YES" ? "YES" : "NO";
      }

      const o = payObj[dateStr];
      if (o && typeof o === 'object' && o.btcYesNoByTable && typeof o.btcYesNoByTable[tableKey] === 'string') {
        return o.btcYesNoByTable[tableKey] === "YES" ? "YES" : "NO";
      }

      if (tableKey === "day_main" && o && typeof o === 'object' && typeof o.btcNoteAdminOption === 'string') {
        return o.btcNoteAdminOption === "YES" ? "YES" : "NO";
      }

      return "NO";
    }

    function getTransferredBtcBreakdownForDate(dateStr) {
      const empty = { normal_stat: 0, free_stat: 0, day_main: 0, total: 0 };
      const payObj = getSafePaymentStatus();
      if (!dateStr || !payObj) return empty;

      const o = payObj[dateStr];
      const breakdown = (o && typeof o === 'object' && o.btcThuVeBreakdown && typeof o.btcThuVeBreakdown === 'object')
        ? o.btcThuVeBreakdown
        : {};

      const normalVal = readYesNoForTongHop(dateStr, "normal_stat") === "YES"
        ? (Number(breakdown.normal_stat) || 0)
        : 0;
      const freeVal = readYesNoForTongHop(dateStr, "free_stat") === "YES"
        ? (Number(breakdown.free_stat) || 0)
        : 0;
      const dayMainVal = readYesNoForTongHop(dateStr, "day_main") === "YES"
        ? (Number(breakdown.day_main) || 0)
        : 0;

      return {
        normal_stat: normalVal,
        free_stat: freeVal,
        day_main: dayMainVal,
        total: normalVal + freeVal + dayMainVal
      };
    }

    function getTransferredBtcForDate(dateStr) {
      return getTransferredBtcBreakdownForDate(dateStr).total;
    }
/* ▲▲▲ KẾT THÚC KHỐI [CORE-TONGHOP-BTC] ▲▲▲ */
/* ▼▼▼ KHỐI [CORE-ADMIN] · Xác thực & điều khiển chế độ admin ▼▼▼ BẮT ĐẦU */
    function syncAdminFlags(verified) {
      const flag = !!verified;
      adminVerified = flag;
      isAdminVerified = flag;
      window.adminVerified = flag;
      window.isAdminVerified = flag;
      miniGameState.isAdmin = flag;
      miniGameState2.isAdmin = flag;
      miniGameState2010.isAdmin = flag;
    }

    function openAdminModal(actionCallback = null) {
      if (adminVerified || isAdminVerified) {
        syncAdminFlags(true);
        if (actionCallback) actionCallback();
        return;
      }
      pendingAdminAction = actionCallback;
      const modal = document.getElementById("adminModal");
      const input = document.getElementById("adminPasswordInput");
      const errEl = document.getElementById("adminErrorMsg");
      if (modal) {
        modal.classList.remove("hidden");
        modal.classList.add("flex");
      }
      if (errEl) errEl.classList.add("hidden");
      if (input) {
        input.value = "";
        setTimeout(() => input.focus(), 100);
      }
    }

    function closeAdminModal() {
      const modal = document.getElementById("adminModal");
      if (modal) {
        modal.classList.add("hidden");
        modal.classList.remove("flex");
      }
      pendingAdminAction = null;
    }

    function verifyAdminPassword() {
      const input = document.getElementById("adminPasswordInput");
      const errEl = document.getElementById("adminErrorMsg");
      if (!input) return;

      const pwd = input.value.trim();
      if (pwd === "1234" || pwd === "admin" || pwd === "cmtd" || pwd === "9999") {
        syncAdminFlags(true);
        updateAdminUI();
        closeAdminModal();
        if (typeof pendingAdminAction === "function") {
          const cb = pendingAdminAction;
          pendingAdminAction = null;
          cb();
        } else {
          renderCurrentTab();
        }
      } else {
        if (errEl) {
          errEl.textContent = "Mật khẩu chưa đúng! Vui lòng thử lại.";
          errEl.classList.remove("hidden");
        }
        input.focus();
      }
    }

    function logoutAdmin() {
      syncAdminFlags(false);
      updateAdminUI();
      renderCurrentTab();
    }

    function updateAdminUI() {
      const active = !!(adminVerified || isAdminVerified);
      syncAdminFlags(active);
      const badge = document.getElementById("adminStatusBadge");
      const btnLogin = document.getElementById("btnAdminLogin");
      const btnLogout = document.getElementById("btnAdminLogout");

      if (active) {
        if (badge) {
          badge.textContent = "ADMIN: ĐÃ MỞ";
          badge.className = "px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500 text-slate-950";
        }
        if (btnLogin) btnLogin.classList.add("hidden");
        if (btnLogout) btnLogout.classList.remove("hidden");
      } else {
        if (badge) {
          badge.textContent = "KHÁCH";
          badge.className = "px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-slate-700 text-slate-200";
        }
        if (btnLogin) btnLogin.classList.remove("hidden");
        if (btnLogout) btnLogout.classList.add("hidden");
      }
    }
/* ▲▲▲ KẾT THÚC KHỐI [CORE-ADMIN] ▲▲▲ */
/* ▼▼▼ KHỐI [CORE-TABS] · Quản lý danh sách tab, chuyển tab, render tonghop / pickthu / admin ▼▼▼ BẮT ĐẦU */
    function isDayTabName(tabName) {
      const dateList = getSafeDates();
      return typeof tabName === "string" && dateList.includes(tabName);
    }

    function resolveTongHopRenderer() {
      if (typeof window.renderTongHopTab === "function") return window.renderTongHopTab;
      if (typeof window.renderTongHopCacNgay === "function") return window.renderTongHopCacNgay;
      if (typeof window.renderSummaryAllDays === "function") return window.renderSummaryAllDays;
      return null;
    }

    function resolvePickThuRenderer() {
      if (typeof window.renderPickThuTab === "function") return window.renderPickThuTab;
      if (typeof window.renderQlVdvTab === "function") return window.renderQlVdvTab;
      return null;
    }

    function switchTab(tabName) {
      currentTab = tabName;
      renderTabs();
      renderCurrentTab();
    }

    function renderTabs() {
      const tabBar = document.getElementById("tabBar");
      if (!tabBar) return;

      const dateList = getSafeDates();
      const fixedTabs = [
        { id: "tonghop", label: "Tổng hợp", icon: "fa-layer-group" },
        { id: "minigame", label: "MiniGame", icon: "fa-trophy" },
        { id: "pickthu", label: "Pick thủ", icon: "fa-users" },
        { id: "ql_ngay", label: "QL Ngày", icon: "fa-calendar-days" },
        { id: "admin", label: "Mở Admin", icon: "fa-key" }
      ];

      const dateTabs = dateList.map(d => ({
        id: d,
        label: d,
        icon: "fa-calendar-check"
      }));

      const allTabs = [...dateTabs, ...fixedTabs];

      tabBar.innerHTML = allTabs.map(t => {
        const active = currentTab === t.id;
        return `
          <button type="button" onclick="switchTab('${String(t.id).replace(/'/g, "\\'")}')"
            class="px-3 py-1.5 rounded-lg text-xs font-extrabold flex items-center gap-1.5 whitespace-nowrap transition ${
              active
                ? "bg-amber-400 text-slate-950 shadow-sm"
                : "bg-slate-800/80 text-slate-200 hover:bg-slate-700"
            }">
            <i class="fa-solid ${t.icon} text-[11px]"></i>
            <span>${t.label}</span>
          </button>
        `;
      }).join("");
    }

    function renderCurrentTab() {
      const container = document.getElementById("tabContent");
      if (!container) return;

      syncSharedPickthuRefs(pickthuList);
      renderTabs();

      if (typeof window.updateFreeKeoHeaderButton === "function") {
        window.updateFreeKeoHeaderButton(currentTab);
      }

      if (isDayTabName(currentTab)) {
        if (typeof window.renderSingleDayTab === "function") {
          window.renderSingleDayTab(container, currentTab);
        }
        return;
      }

      if (currentTab === "tonghop") {
        const tongHopFn = resolveTongHopRenderer();
        if (tongHopFn) tongHopFn(container);
      } else if (currentTab === "minigame") {
        if (typeof window.renderMiniGameTab === "function") window.renderMiniGameTab(container);
      } else if (currentTab === "pickthu" || currentTab === "ql_vdv") {
        const pickThuFn = resolvePickThuRenderer();
        if (pickThuFn) pickThuFn(container);
      } else if (currentTab === "ql_ngay") {
        if (typeof window.renderQlNgayTab === "function") window.renderQlNgayTab(container);
      } else if (currentTab === "admin") {
        if (typeof window.renderAdminTab === "function") window.renderAdminTab(container);
      } else {
        const dateList = getSafeDates();
        const tongHopFn = resolveTongHopRenderer();
        if (dateList.length > 0 && typeof window.getClosestOrCurrentDate === "function") {
          currentTab = window.getClosestOrCurrentDate(dateList);
          renderTabs();
          if (isDayTabName(currentTab) && typeof window.renderSingleDayTab === "function") {
            window.renderSingleDayTab(container, currentTab);
          } else if (tongHopFn) {
            tongHopFn(container);
          }
        } else if (tongHopFn) {
          tongHopFn(container);
        }
      }
    }
/* ▲▲▲ KẾT THÚC KHỐI [CORE-TABS] ▲▲▲ */
/* ▼▼▼ KHỐI [CORE-STORAGE-AUTOBACKUP] · Đồng bộ LocalStorage, Firestore & autobackup ▼▼▼ BẮT ĐẦU */
    function buildSerializableState() {
      const activePickthu = Array.isArray(pickthuList) && pickthuList.length > 0
        ? pickthuList.slice()
        : (Array.isArray(vdvs) ? vdvs.slice() : []);

      const nowTs = Date.now();
      coreLastModifiedAt = Math.max(coreLastModifiedAt, nowTs);

      return {
        dates: getSafeDates().slice(),
        matchesData: Object.assign({}, getSafeMatchesData()),
        dateKeoMode: Object.assign({}, getSafeDateKeoMode()),
        paymentStatus: Object.assign({}, getSafePaymentStatus()),
        pickthuList: activePickthu,
        vdvs: activePickthu,
        allMinigames: allMinigames || { minigame1: null, minigame2: null, minigame2010: null },
        currentViewMiniGameId: currentViewMiniGameId || "minigame1",
        lastSelectedMiniGame: lastSelectedMiniGame || "minigame1",
        autobackupSavedAt: coreLastModifiedAt,
        updatedAt: coreLastModifiedAt
      };
    }

    function applyLoadedState(raw, incomingTs = 0) {
      if (!raw || typeof raw !== "object") return;
      const remoteTs = Number(raw.updatedAt || raw.autobackupSavedAt || incomingTs || 0);
      if (coreLastModifiedAt > 0 && remoteTs > 0 && remoteTs < coreLastModifiedAt) {
        return;
      }

      if (Array.isArray(raw.dates)) {
        const nextDates = raw.dates.slice();
        if (typeof dates !== "undefined") dates = nextDates;
        window.dates = nextDates;
      }
      if (raw.matchesData && typeof raw.matchesData === "object") {
        const nextMatches = Object.assign({}, raw.matchesData);
        if (typeof matchesData !== "undefined") matchesData = nextMatches;
        window.matchesData = nextMatches;
      }
      if (raw.dateKeoMode && typeof raw.dateKeoMode === "object") {
        const nextMode = Object.assign({}, raw.dateKeoMode);
        if (typeof dateKeoMode !== "undefined") dateKeoMode = nextMode;
        window.dateKeoMode = nextMode;
      }
      if (raw.paymentStatus && typeof raw.paymentStatus === "object") {
        const nextPay = Object.assign({}, raw.paymentStatus);
        if (typeof paymentStatus !== "undefined") paymentStatus = nextPay;
        window.paymentStatus = nextPay;
      }

      const loadedPickthu = Array.isArray(raw.pickthuList) && raw.pickthuList.length > 0
        ? raw.pickthuList.slice()
        : (Array.isArray(raw.vdvs) && raw.vdvs.length > 0 ? raw.vdvs.slice() : null);

      if (loadedPickthu) {
        syncSharedPickthuRefs(loadedPickthu);
      }

      if (raw.allMinigames && typeof raw.allMinigames === "object") {
        allMinigames = Object.assign({ minigame1: null, minigame2: null, minigame2010: null }, raw.allMinigames);
      }
      if (raw.currentViewMiniGameId) currentViewMiniGameId = raw.currentViewMiniGameId;
      if (raw.lastSelectedMiniGame) lastSelectedMiniGame = raw.lastSelectedMiniGame;
      if (remoteTs > coreLastModifiedAt) coreLastModifiedAt = remoteTs;
    }

    function getFirestoreDb() {
      try {
        if (typeof db !== "undefined" && db && typeof db.collection === "function") return db;
        if (window.db && typeof window.db.collection === "function") return window.db;
        if (typeof firebase !== "undefined" && firebase && typeof firebase.firestore === "function") {
          const fs = firebase.firestore();
          if (fs && typeof fs.collection === "function") return fs;
        }
      } catch (e) {}
      return null;
    }

    function runAutoBackupNow() {
      const payload = buildSerializableState();
      try {
        localStorage.setItem(CORE_AUTOBACKUP_STORAGE_KEY, JSON.stringify(payload));
      } catch (e) {}

      const fsDb = getFirestoreDb();
      if (fsDb) {
        try {
          fsDb.collection("cmtd_pickleball").doc("autobackup_state").set(payload, { merge: true }).catch(() => {});
        } catch (e) {}
      }
    }

    function startAutoBackup() {
      if (autobackupTimerId !== null) {
        clearInterval(autobackupTimerId);
        autobackupTimerId = null;
      }
      autobackupTimerId = setInterval(() => {
        runAutoBackupNow();
      }, CORE_AUTOBACKUP_INTERVAL_MS);
    }

    function stopAutoBackup() {
      if (autobackupTimerId !== null) {
        clearInterval(autobackupTimerId);
        autobackupTimerId = null;
      }
    }

    function saveDataToFirestore() {
      const payload = buildSerializableState();
      try {
        localStorage.setItem(CORE_LOCAL_STORAGE_KEY, JSON.stringify(payload));
        localStorage.setItem(CORE_AUTOBACKUP_STORAGE_KEY, JSON.stringify(payload));
      } catch (e) {}

      const fsDb = getFirestoreDb();
      if (fsDb) {
        try {
          fsDb.collection("cmtd_pickleball").doc("main_state").set(payload, { merge: true }).catch(() => {});
          fsDb.collection("cmtd_pickleball").doc("autobackup_state").set(payload, { merge: true }).catch(() => {});
        } catch (e) {}
      }
    }

    async function loadInitialData() {
      let loadedFromCloud = false;
      const fsDb = getFirestoreDb();

      if (fsDb) {
        try {
          const snap = await fsDb.collection("cmtd_pickleball").doc("main_state").get();
          if (snap && snap.exists && snap.data()) {
            applyLoadedState(snap.data());
            loadedFromCloud = true;
          }
        } catch (e) {}
      }

      if (!loadedFromCloud) {
        try {
          const localRaw = localStorage.getItem(CORE_LOCAL_STORAGE_KEY) || localStorage.getItem(CORE_AUTOBACKUP_STORAGE_KEY);
          if (localRaw) {
            applyLoadedState(JSON.parse(localRaw));
          }
        } catch (e) {}
      }

      if (!Array.isArray(pickthuList) || pickthuList.length === 0) {
        syncSharedPickthuRefs([
          "VĐV 1", "VĐV 2", "VĐV 3", "VĐV 4",
          "VĐV 5", "VĐV 6", "VĐV 7", "VĐV 8"
        ]);
      } else {
        syncSharedPickthuRefs(pickthuList);
      }

      if (typeof dates !== "undefined" && !Array.isArray(dates)) dates = [];
      if (!Array.isArray(window.dates)) window.dates = getSafeDates();

      if (typeof matchesData !== "undefined" && (!matchesData || typeof matchesData !== "object")) matchesData = {};
      if (!window.matchesData || typeof window.matchesData !== "object") window.matchesData = getSafeMatchesData();

      if (typeof dateKeoMode !== "undefined" && (!dateKeoMode || typeof dateKeoMode !== "object")) dateKeoMode = {};
      if (!window.dateKeoMode || typeof window.dateKeoMode !== "object") window.dateKeoMode = getSafeDateKeoMode();

      if (typeof paymentStatus !== "undefined" && (!paymentStatus || typeof paymentStatus !== "object")) paymentStatus = {};
      if (!window.paymentStatus || typeof window.paymentStatus !== "object") window.paymentStatus = getSafePaymentStatus();

      const dateList = getSafeDates();
      currentTab = typeof window.getClosestOrCurrentDate === "function"
        ? window.getClosestOrCurrentDate(dateList)
        : "tonghop";

      updateAdminUI();
      renderTabs();
      renderCurrentTab();
      startAutoBackup();
    }

    window.addEventListener("DOMContentLoaded", () => {
      if (document.getElementById("tabContent")) {
        loadInitialData();
      }
    });
/* ▲▲▲ KẾT THÚC KHỐI [CORE-STORAGE-AUTOBACKUP] ▲▲▲ */
