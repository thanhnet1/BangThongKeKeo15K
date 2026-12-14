// ==========================================================================
// MODULE 01: CORE (Biến toàn cục, Khởi tạo, Điều hướng tab, Admin, Lưu/Tải dữ liệu)
// ==========================================================================
/* ████████████████ MODULE CORE · CORE (HỆ THỐNG & DỮ LIỆU CHUNG) ████████████████ */
/* ▼▼▼ KHỐI [CORE-GLOBALS] · Biến toàn cục hệ thống, VĐV, Admin, Modal ▼▼▼ BẮT ĐẦU */
    let currentTab = "tonghop";
    let vdvs = [];
    let isAdminVerified = false;
    let pendingAdminAction = null;

    const VDV_COLORS = [
      "#e11d48", "#2563eb", "#059669", "#d97706", "#7c3aed",
      "#db2777", "#0891b2", "#4f46e5", "#65a30d", "#dc2626",
      "#0284c7", "#9333ea", "#ea580c", "#16a34a", "#c026d3", "#0d9488"
    ];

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
/* ▲▲▲ KẾT THÚC KHỐI [CORE-GLOBALS] ▲▲▲ */
/* ▼▼▼ KHỐI [CORE-BTC-TRANSFER] · Đọc giá trị BTC thu về chuyển sang bảng tổng hợp các ngày ▼▼▼ BẮT ĐẦU */
    function getTransferredBtcForDate(dateStr) {
      if (!dateStr) return 0;
      const o = paymentStatus && paymentStatus[dateStr];
      if (o && typeof o === 'object') {
        if (typeof o.btcNoteAdminOption === 'string' && o.btcNoteAdminOption !== 'YES') {
          return 0;
        }
        if (typeof o.btcThuVeTong === 'number' && !isNaN(o.btcThuVeTong)) {
          return o.btcThuVeTong;
        }
        if (o.btcThuVeBreakdown && typeof o.btcThuVeBreakdown === 'object') {
          const sumBreakdown =
            (Number(o.btcThuVeBreakdown.normal_stat) || 0) +
            (Number(o.btcThuVeBreakdown.free_stat) || 0) +
            (Number(o.btcThuVeBreakdown.day_main) || 0);
          if (!isNaN(sumBreakdown)) return sumBreakdown;
        }
      }
      const fallbackVal = paymentStatus && paymentStatus[`btc_tonghop_${dateStr}`];
      return typeof fallbackVal === 'number' && !isNaN(fallbackVal) ? fallbackVal : 0;
    }
/* ▲▲▲ KẾT THÚC KHỐI [CORE-BTC-TRANSFER] ▲▲▲ */
/* ▼▼▼ KHỐI [CORE-ADMIN] · Xác thực & điều khiển chế độ Admin ▼▼▼ BẮT ĐẦU */
    function openAdminModal(actionCallback = null) {
      if (isAdminVerified) {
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
        isAdminVerified = true;
        miniGameState.isAdmin = true;
        miniGameState2.isAdmin = true;
        miniGameState2010.isAdmin = true;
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
      isAdminVerified = false;
      miniGameState.isAdmin = false;
      miniGameState2.isAdmin = false;
      miniGameState2010.isAdmin = false;
      updateAdminUI();
      renderCurrentTab();
    }

    function updateAdminUI() {
      const badge = document.getElementById("adminStatusBadge");
      const btnLogin = document.getElementById("btnAdminLogin");
      const btnLogout = document.getElementById("btnAdminLogout");

      if (isAdminVerified) {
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
/* ▼▼▼ KHỐI [CORE-TABS] · Quản lý danh sách tab, chuyển tab, render tab hiện tại ▼▼▼ BẮT ĐẦU */
    function isDayTabName(tabName) {
      return typeof tabName === "string" && Array.isArray(dates) && dates.includes(tabName);
    }

    function switchTab(tabName) {
      currentTab = tabName;
      renderTabs();
      renderCurrentTab();
    }

    function renderTabs() {
      const tabBar = document.getElementById("tabBar");
      if (!tabBar) return;

      const fixedTabs = [
        { id: "tonghop", label: "Tổng hợp", icon: "fa-layer-group" },
        { id: "minigame", label: "MiniGame", icon: "fa-trophy" },
        { id: "ql_vdv", label: "QL VĐV", icon: "fa-users" },
        { id: "ql_ngay", label: "QL Ngày", icon: "fa-calendar-days" },
        { id: "admin", label: "Mở Admin", icon: "fa-key" }
      ];

      const dateTabs = (Array.isArray(dates) ? dates : []).map(d => ({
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

      renderTabs();

      if (typeof updateFreeKeoHeaderButton === "function") {
        updateFreeKeoHeaderButton(currentTab);
      }

      if (isDayTabName(currentTab)) {
        if (typeof renderSingleDayTab === "function") {
          renderSingleDayTab(container, currentTab);
        }
        return;
      }

      if (currentTab === "tonghop") {
        if (typeof renderTongHopTab === "function") renderTongHopTab(container);
      } else if (currentTab === "minigame") {
        if (typeof renderMiniGameTab === "function") renderMiniGameTab(container);
      } else if (currentTab === "ql_vdv") {
        if (typeof renderQlVdvTab === "function") renderQlVdvTab(container);
      } else if (currentTab === "ql_ngay") {
        if (typeof renderQlNgayTab === "function") renderQlNgayTab(container);
      } else if (currentTab === "admin") {
        if (typeof renderAdminTab === "function") renderAdminTab(container);
      } else if (Array.isArray(dates) && dates.length > 0) {
        currentTab = getClosestOrCurrentDate(dates);
        renderTabs();
        if (isDayTabName(currentTab) && typeof renderSingleDayTab === "function") {
          renderSingleDayTab(container, currentTab);
        } else if (typeof renderTongHopTab === "function") {
          renderTongHopTab(container);
        }
      } else if (typeof renderTongHopTab === "function") {
        renderTongHopTab(container);
      }
    }
/* ▲▲▲ KẾT THÚC KHỐI [CORE-TABS] ▲▲▲ */
/* ▼▼▼ KHỐI [CORE-STORAGE] · Đồng bộ LocalStorage & Firestore ▼▼▼ BẮT ĐẦU */
    const CORE_LOCAL_STORAGE_KEY = "CMTD_PICKLEBALL_STATE_V1";

    function buildSerializableState() {
      return {
        dates: Array.isArray(dates) ? dates : [],
        matchesData: matchesData && typeof matchesData === "object" ? matchesData : {},
        dateKeoMode: dateKeoMode && typeof dateKeoMode === "object" ? dateKeoMode : {},
        paymentStatus: paymentStatus && typeof paymentStatus === "object" ? paymentStatus : {},
        vdvs: Array.isArray(vdvs) ? vdvs : [],
        allMinigames: allMinigames || { minigame1: null, minigame2: null, minigame2010: null },
        currentViewMiniGameId: currentViewMiniGameId || "minigame1",
        lastSelectedMiniGame: lastSelectedMiniGame || "minigame1",
        updatedAt: Date.now()
      };
    }

    function applyLoadedState(raw) {
      if (!raw || typeof raw !== "object") return;
      if (Array.isArray(raw.dates)) dates = raw.dates.slice();
      if (raw.matchesData && typeof raw.matchesData === "object") matchesData = Object.assign({}, raw.matchesData);
      if (raw.dateKeoMode && typeof raw.dateKeoMode === "object") dateKeoMode = Object.assign({}, raw.dateKeoMode);
      if (raw.paymentStatus && typeof raw.paymentStatus === "object") paymentStatus = Object.assign({}, raw.paymentStatus);
      if (Array.isArray(raw.vdvs) && raw.vdvs.length > 0) vdvs = raw.vdvs.slice();
      if (raw.allMinigames && typeof raw.allMinigames === "object") {
        allMinigames = Object.assign({ minigame1: null, minigame2: null, minigame2010: null }, raw.allMinigames);
      }
      if (raw.currentViewMiniGameId) currentViewMiniGameId = raw.currentViewMiniGameId;
      if (raw.lastSelectedMiniGame) lastSelectedMiniGame = raw.lastSelectedMiniGame;
    }

    function saveDataToFirestore() {
      const payload = buildSerializableState();
      try {
        localStorage.setItem(CORE_LOCAL_STORAGE_KEY, JSON.stringify(payload));
      } catch (e) {}

      try {
        if (typeof db !== "undefined" && db && typeof db.collection === "function") {
          db.collection("cmtd_pickleball").doc("main_state").set(payload, { merge: true }).catch(() => {});
        }
      } catch (e) {}
    }

    async function loadInitialData() {
      let loadedFromCloud = false;
      try {
        if (typeof db !== "undefined" && db && typeof db.collection === "function") {
          const snap = await db.collection("cmtd_pickleball").doc("main_state").get();
          if (snap && snap.exists && snap.data()) {
            applyLoadedState(snap.data());
            loadedFromCloud = true;
          }
        }
      } catch (e) {}

      if (!loadedFromCloud) {
        try {
          const localRaw = localStorage.getItem(CORE_LOCAL_STORAGE_KEY);
          if (localRaw) {
            applyLoadedState(JSON.parse(localRaw));
          }
        } catch (e) {}
      }

      if (!Array.isArray(vdvs) || vdvs.length === 0) {
        vdvs = [
          "VĐV 1", "VĐV 2", "VĐV 3", "VĐV 4",
          "VĐV 5", "VĐV 6", "VĐV 7", "VĐV 8"
        ];
      }

      if (!Array.isArray(dates)) dates = [];
      if (!matchesData || typeof matchesData !== "object") matchesData = {};
      if (!dateKeoMode || typeof dateKeoMode !== "object") dateKeoMode = {};
      if (!paymentStatus || typeof paymentStatus !== "object") paymentStatus = {};

      currentTab = typeof getClosestOrCurrentDate === "function"
        ? getClosestOrCurrentDate(dates)
        : "tonghop";

      updateAdminUI();
      renderTabs();
      renderCurrentTab();
    }

    window.addEventListener("DOMContentLoaded", () => {
      if (document.getElementById("tabContent")) {
        loadInitialData();
      }
    });
/* ▲▲▲ KẾT THÚC KHỐI [CORE-STORAGE] ▲▲▲ */
