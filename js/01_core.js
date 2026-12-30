// ==========================================================================
// MODULE 01: CORE (Nạp Component HTML, Dữ liệu lõi & Điều hướng Tab)
// ==========================================================================
/* ████████████████ MODULE CORE · NẠP COMPONENT HTML ████████████████ */
/* ▼▼▼ KHỐI [CORE-COMPONENTS] · Nạp & ghép các component (components/*.html) ▼▼▼ BẮT ĐẦU */
    const COMPONENT_FILES = ['header', 'admin', 'autobackup', 'home', 'players', 'pickthu', 'setting', 'tonghop', 'minigame1', 'minigame2', 'common'];
    const COMPONENT_PARTS = {};

    // Registry hỗ trợ các sub-module tách từ 08_minigame1.js
    window.MINIGAME1_MODULES = window.MINIGAME1_MODULES || {};

    window.registerMiniGame1Tab = function registerMiniGame1Tab(key, renderFn) {
      if (key && typeof renderFn === 'function') {
        window.MINIGAME1_MODULES[key] = renderFn;
      }
    };

    window.renderMiniGame1ByKey = function renderMiniGame1ByKey(key, container, fallbackFn) {
      const fn = window.MINIGAME1_MODULES[key] || fallbackFn;
      if (typeof fn === 'function') {
        return fn(container);
      }
      if (container) {
        container.innerHTML = `<div class="card" style="padding:16px;color:#b91c1c;">Chưa nạp module MiniGame1: <b>${key}</b></div>`;
      }
    };

    async function loadComponents() {
      await Promise.all(COMPONENT_FILES.map(async (name) => {
        const res = await fetch('components/' + name + '.html', { cache: 'no-cache' });
        if (!res.ok) throw new Error('Không tải được components/' + name + '.html (HTTP ' + res.status + ')');
        const text = (await res.text()).replace(/\r\n/g, '\n');
        const re = /<!-- \[PART: ([\w.\-]+)\] -->\n([\s\S]*?)\n<!-- \[\/PART\] -->/g;
        let m;
        while ((m = re.exec(text)) !== null) {
          const partName = m[1].indexOf(name + '.') === 0 ? m[1].slice(name.length + 1) : m[1];
          COMPONENT_PARTS[name + '.' + partName] = m[2];
        }
      }));
    }

    function renderComponent(key, slots) {
      const tpl = COMPONENT_PARTS[key];
      if (tpl === undefined) {
        console.debug('Bỏ qua component chưa định nghĩa: ' + key);
        return '';
      }
      return tpl.replace(/\{\{\{(\w+)\}\}\}|\{\{(\w+)\}\}/g, (match, tripleName, doubleName) => {
        const slotName = tripleName || doubleName;
        return (slots && Object.prototype.hasOwnProperty.call(slots, slotName)) ? String(slots[slotName]) : match;
      });
    }

    function formatMoneyOrScore(val) {
      const num = parseFloat(val);
      if (isNaN(num) || val === "" || val === null || val === undefined) return val || "";
      const formattedNum = Number(num).toLocaleString('vi-VN');
      if (num > 0) {
        return `<span class="number-pos">+${formattedNum}</span>`;
      } else if (num < 0) {
        return `<span class="number-neg">${formattedNum}</span>`;
      } else {
        return `<span class="number-zero">0</span>`;
      }
    }

    function ensureHeaderNavStyles() {
      if (document.getElementById('cmtdHeaderNavStyles')) return;
      const style = document.createElement('style');
      style.id = 'cmtdHeaderNavStyles';
      style.textContent = `
        .top-nav {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 6px;
        }
        .cmtd-header-nav-group {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
          width: 100%;
          justify-content: flex-start;
        }
        @media (min-width: 768px) {
          .cmtd-header-nav-group {
            width: auto;
            margin-left: auto;
          }
        }
        .cmtd-hdr-fund-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 11px;
          border-radius: 9px;
          font-size: 11.5px;
          font-weight: 800;
          border: 1px solid rgba(110, 231, 183, 0.65);
          background: linear-gradient(135deg, #065f46, #047857);
          color: #ecfdf5;
          cursor: pointer;
          white-space: nowrap;
          box-shadow: 0 2px 8px rgba(4, 120, 87, 0.28);
          transition: transform 0.14s ease, box-shadow 0.16s ease, filter 0.16s ease;
        }
        .cmtd-hdr-fund-btn:hover {
          filter: brightness(1.08);
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(16, 185, 129, 0.38);
        }
        .cmtd-hdr-fund-btn:active {
          transform: scale(0.97);
        }
        .cmtd-hdr-2027-group {
          display: inline-flex;
          align-items: center;
          border-radius: 9px;
          overflow: hidden;
          border: 1px solid rgba(165, 180, 252, 0.6);
          background: linear-gradient(135deg, #312e81, #1e1b4b);
          box-shadow: 0 2px 8px rgba(49, 46, 129, 0.3);
          transition: transform 0.14s ease, box-shadow 0.16s ease;
        }
        .cmtd-hdr-2027-group:hover {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(79, 70, 229, 0.38);
        }
        .cmtd-hdr-2027-btn {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 6px 10px;
          font-size: 11.5px;
          font-weight: 800;
          background: transparent;
          color: #e0e7ff;
          border: none;
          cursor: pointer;
          white-space: nowrap;
        }
        .cmtd-hdr-2027-btn:hover {
          background: rgba(255, 255, 255, 0.08);
        }
        .cmtd-hdr-2027-select {
          padding: 6px 6px;
          font-size: 11px;
          font-weight: 800;
          background: #0f172a;
          color: #fde68a;
          border: none;
          border-left: 1px solid rgba(165, 180, 252, 0.35);
          cursor: pointer;
          outline: none;
        }
      `;
      document.head.appendChild(style);
    }

    function syncHeaderExtraControls() {
      const monthSelect = document.getElementById('headerSummary2027MonthSelect');
      if (monthSelect && typeof selectedSummary2027Month !== 'undefined') {
        monthSelect.value = String(selectedSummary2027Month || 1);
      }
      if (typeof calculateFundSummary === 'function') {
        calculateFundSummary();
      }
    }

    function mountShell() {
      ensureHeaderNavStyles();

      const navItems = [
        { key: 'pickthu', part: 'pickthu.nav' },
        { key: 'tonghop', part: 'tonghop.nav' },
        { key: 'minigame1', part: 'minigame1.nav' },
        { key: 'minigame2', part: 'minigame2.nav' },
        { key: 'setting', part: 'setting.nav' }
      ];

      navItems.forEach(item => {
        const targetContainer = document.getElementById(`component-nav-${item.key}`);
        if (targetContainer) {
          try {
            const rendered = renderComponent(item.part);
            if (rendered) targetContainer.innerHTML = rendered;
          } catch (e) {
            console.debug(`Bỏ qua component nav: ${item.key}`);
          }
        }
      });

      const adminBtnContainer = document.getElementById('component-admin-button');
      if (adminBtnContainer) {
        try {
          const adminHtml = renderComponent('admin.button');
          if (adminHtml) adminBtnContainer.innerHTML = adminHtml;
        } catch (e) {}
      }

      const cloudStatusContainer = document.getElementById('cloudStatus');
      if (cloudStatusContainer && !cloudStatusContainer.innerHTML.trim()) {
        try {
          const cloudHtml = renderComponent('autobackup.status');
          if (cloudHtml) cloudStatusContainer.outerHTML = cloudHtml;
        } catch (e) {}
      }

      // Gỡ nút Kèo tùy chọn dư trên thanh tiêu đề (đã có nút bật/tắt ngay dưới thanh tiêu đề)
      const legacyFreeBtn = document.getElementById('btnToggleDayFreeKeo');
      if (legacyFreeBtn && legacyFreeBtn.parentElement) {
        legacyFreeBtn.remove();
      }

      const topNavEl = document.querySelector('.top-nav');
      if (topNavEl && !document.getElementById('headerExtraNavGroup')) {
        const extraGroup = document.createElement('div');
        extraGroup.id = 'headerExtraNavGroup';
        extraGroup.className = 'cmtd-header-nav-group';
        const currentMonth = (typeof selectedSummary2027Month !== 'undefined') ? Number(selectedSummary2027Month) : (new Date().getMonth() + 1);
        const monthOpts = Array.from({ length: 12 }, (_, i) => {
          const m = i + 1;
          return `<option value="${m}" ${currentMonth === m ? 'selected' : ''}>T${m}/27</option>`;
        }).join('');
        extraGroup.innerHTML = `
          <button id="headerFundBalanceBadge" type="button" onclick="switchTab('quy_pick')" class="cmtd-hdr-fund-btn" title="Mở Quản lý Quỹ Pick">
            <i class="fa-solid fa-wallet text-amber-300"></i>
            <span id="headerFundBalanceLabel">Quỹ 2027:</span>
            <span id="headerFundBalanceValue">0đ</span>
          </button>
          <div class="cmtd-hdr-2027-group">
            <button type="button" onclick="switchTab('tonghop_2027')" class="cmtd-hdr-2027-btn">
              <i class="fa-solid fa-calendar-days text-amber-300"></i>
              <span>Tổng hợp 2027</span>
            </button>
            <select id="headerSummary2027MonthSelect" aria-label="Chọn tháng 2027" onchange="if(typeof openSummary2027View==='function'){currentTab='tonghop_2027';openSummary2027View(this.value);}" class="cmtd-hdr-2027-select">
              ${monthOpts}
            </select>
          </div>
        `;
        topNavEl.appendChild(extraGroup);
      }

      try {
        const modals = (renderComponent('common.game-modal') || '') + (renderComponent('players.modal') || '');
        if (modals && !document.getElementById('injectedModals')) {
          const wrapper = document.createElement('div');
          wrapper.id = 'injectedModals';
          wrapper.innerHTML = modals;
          document.body.appendChild(wrapper);
        }
      } catch (e) {}

      if (typeof updateFreeKeoHeaderButton === 'function') {
        updateFreeKeoHeaderButton(currentTab);
      }
      syncHeaderExtraControls();

      ensureDatesMenuRendered();
    }
/* ▲▲▲ KẾT THÚC KHỐI [CORE-COMPONENTS] ▲▲▲ */

/* ████████████████ MODULE CORE · LÕI HỆ THỐNG ████████████████ */
/* ▼▼▼ KHỐI [CORE-DATA] · Dữ liệu lõi: tiêu đề menu, tab hiện tại & đồng bộ BTC tổng hợp các ngày ▼▼▼ BẮT ĐẦU */
    let titlesConfig = {
      navMini1: "MINI GAME 1",
      subMini1: "Lịch Thi Đấu Team A & B",
      subSub1: "Minigame 20/10",
      subSub2: "Minigame 20/10 - 17 Trận",
      subOpen1: "Mini Game Open 1",
      subOpen2: "Mini Game Open 2",
      navMini2: "GIẢI ĐẤU MINI GAME 2",
      subMini2: "Giải Đấu Mini Game 2 (Chia Bảng A & B)",
      subTour1: "Giải Đấu Bổ Sung 1 (Nội Dung Khác)",
      subTour2: "Giải Đấu Bổ Sung 2 (Nội Dung Khác)"
    };

    let currentTab = "";
    let deletedDates = [];

    const SYSTEM_TABS = new Set([
      "tonghop",
      "tonghop_2027",
      "quy_pick",
      "players",
      "minigame1",
      "minigame1_sub1",
      "minigame1_sub2",
      "minigame1_open1",
      "minigame1_open2",
      "minigame2",
      "minigame2_tour1",
      "minigame2_tour2"
    ]);

    function isDayTabName(tab) {
      return Boolean(tab) && !SYSTEM_TABS.has(tab);
    }

    function parseDateKeyToTimestamp(dateStr) {
      if (!dateStr || typeof dateStr !== 'string') return 0;
      const parts = dateStr.trim().split('/');
      if (parts.length !== 3) return 0;
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      let year = parseInt(parts[2], 10);
      if (year < 100) year += 2000;
      const ts = new Date(year, month, day).getTime();
      return Number.isFinite(ts) ? ts : 0;
    }

    function getDeletedDatesSet() {
      const set = new Set();
      if (Array.isArray(deletedDates)) {
        deletedDates.forEach(d => { if (typeof d === 'string' && d.trim()) set.add(d.trim()); });
      }
      if (Array.isArray(window.__cmtdDeletedDates)) {
        window.__cmtdDeletedDates.forEach(d => { if (typeof d === 'string' && d.trim()) set.add(d.trim()); });
      }
      return set;
    }

    function getEffectiveDatesList() {
      const deletedSet = getDeletedDatesSet();
      const set = new Set();
      if (typeof dates !== 'undefined' && Array.isArray(dates)) {
        dates.forEach(d => {
          const key = typeof d === 'string' ? d.trim() : '';
          if (key && !SYSTEM_TABS.has(key) && !deletedSet.has(key)) {
            set.add(key);
          }
        });
      }
      if (typeof matchesData !== 'undefined' && matchesData && typeof matchesData === 'object') {
        Object.keys(matchesData).forEach(k => {
          const key = k ? k.trim() : '';
          if (key && !SYSTEM_TABS.has(key) && !deletedSet.has(key) && Array.isArray(matchesData[k]) && matchesData[k].length > 0) {
            set.add(key);
          }
        });
      }
      const list = Array.from(set);
      list.sort((a, b) => parseDateKeyToTimestamp(b) - parseDateKeyToTimestamp(a));
      return list;
    }
    window.getEffectiveDatesList = getEffectiveDatesList;

    function ensureDatesMenuRendered() {
      if (typeof dates !== 'undefined') {
        dates = getEffectiveDatesList();
      }
      if (typeof renderDatesMenu === 'function') {
        renderDatesMenu();
      }
    }
    window.ensureDatesMenuRendered = ensureDatesMenuRendered;

    function readYesNoChoice(dateStr, tableKey) {
      if (!dateStr || typeof paymentStatus !== 'object' || !paymentStatus) return "NO";
      const flatKey = `btc_yesno_${dateStr}_${tableKey}`;
      if (Object.prototype.hasOwnProperty.call(paymentStatus, flatKey)) {
        return paymentStatus[flatKey] === "YES" ? "YES" : "NO";
      }
      const o = paymentStatus[dateStr];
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
      if (!dateStr || typeof paymentStatus !== 'object' || !paymentStatus) return empty;

      const o = paymentStatus[dateStr];
      const breakdown = (o && typeof o === 'object' && o.btcThuVeBreakdown && typeof o.btcThuVeBreakdown === 'object')
        ? o.btcThuVeBreakdown
        : {};

      const normalVal = readYesNoChoice(dateStr, "normal_stat") === "YES"
        ? (Number(breakdown.normal_stat) || 0)
        : 0;
      const freeVal = readYesNoChoice(dateStr, "free_stat") === "YES"
        ? (Number(breakdown.free_stat) || 0)
        : 0;
      const dayMainVal = readYesNoChoice(dateStr, "day_main") === "YES"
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
/* ▲▲▲ KẾT THÚC KHỐI [CORE-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [CORE-NAV] · Điều hướng: đổi tiêu đề menu, mở/đóng menu, chuyển tab, router vẽ tab ▼▼▼ BẮT ĐẦU */
    function updateNavbarTitles() {
      if (document.getElementById("navLabelMini1")) document.getElementById("navLabelMini1").innerText = titlesConfig.navMini1;
      if (document.getElementById("subLabelMini1")) document.getElementById("subLabelMini1").innerText = titlesConfig.subMini1;
      if (document.getElementById("subLabelSub1")) document.getElementById("subLabelSub1").innerText = titlesConfig.subSub1;
      if (document.getElementById("subLabelSub2")) document.getElementById("subLabelSub2").innerText = titlesConfig.subSub2;
      if (document.getElementById("subLabelOpen1")) document.getElementById("subLabelOpen1").innerText = titlesConfig.subOpen1;
      if (document.getElementById("subLabelOpen2")) document.getElementById("subLabelOpen2").innerText = titlesConfig.subOpen2;
      if (document.getElementById("navLabelMini2")) document.getElementById("navLabelMini2").innerText = titlesConfig.navMini2;
      if (document.getElementById("subLabelMini2")) document.getElementById("subLabelMini2").innerText = titlesConfig.subMini2;
      if (document.getElementById("subLabelTour1")) document.getElementById("subLabelTour1").innerText = titlesConfig.subTour1;
      if (document.getElementById("subLabelTour2")) document.getElementById("subLabelTour2").innerText = titlesConfig.subTour2;
    }

    function editTitlePrompt(key, currentVal) {
      let newVal = prompt(`Sửa tên tiêu đề:`, currentVal);
      if (newVal !== null && newVal.trim() !== "") {
        titlesConfig[key] = newVal.trim();
        updateNavbarTitles();
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function toggleMenu(menuId, e) {
      if (e && e.stopPropagation) e.stopPropagation();
      const targetMenu = document.getElementById(menuId);
      if (!targetMenu) return;
      const isAlreadyShow = targetMenu.classList.contains("show");
      closeAllDropdowns();
      if (!isAlreadyShow) {
        if (menuId === "datesMenu" || menuId.toLowerCase().includes("date")) {
          ensureDatesMenuRendered();
        }
        targetMenu.classList.add("show");
      }
    }

    function closeAllDropdowns() {
      document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));
    }

    function switchTab(tab) {
      currentTab = tab;
      closeAllDropdowns();
      ensureDatesMenuRendered();
      renderCurrentTab();
    }

    function renderCurrentTab() {
      const content = document.getElementById("tabContent");
      if (!content) return;

      if (typeof updateFreeKeoHeaderButton === 'function') {
        updateFreeKeoHeaderButton(currentTab);
      }
      syncHeaderExtraControls();

      if (currentTab === "tonghop") {
        renderTongHopTab(content);
      } else if (currentTab === "tonghop_2027") {
        if (typeof renderSummary2027MonthView === 'function') {
          const m = (typeof selectedSummary2027Month !== 'undefined') ? selectedSummary2027Month : (new Date().getMonth() + 1);
          renderSummary2027MonthView(content, m);
        }
      } else if (currentTab === "quy_pick") {
        if (typeof renderPickFundView === 'function') {
          renderPickFundView(content);
        }
      } else if (currentTab === "players") {
        renderPlayersTab(content);
      } else if (currentTab === "minigame1") {
        renderMiniGame1ByKey("team", content, typeof renderMiniGame1Tab === "function" ? renderMiniGame1Tab : null);
      } else if (currentTab === "minigame1_sub1") {
        renderMiniGame1ByKey("sub1", content, typeof renderMiniGame1Sub1Tab === "function" ? renderMiniGame1Sub1Tab : null);
      } else if (currentTab === "minigame1_sub2") {
        renderMiniGame1ByKey("sub2", content, typeof renderMiniGame1Sub2Tab === "function" ? renderMiniGame1Sub2Tab : null);
      } else if (currentTab === "minigame1_open1") {
        renderMiniGame1ByKey("open1", content, typeof renderMiniGame1Open1Tab === "function" ? renderMiniGame1Open1Tab : null);
      } else if (currentTab === "minigame1_open2") {
        renderMiniGame1ByKey("open2", content, typeof renderMiniGame1Open2Tab === "function" ? renderMiniGame1Open2Tab : null);
      } else if (currentTab === "minigame2") {
        renderMiniGame2Tab(content);
      } else if (currentTab === "minigame2_tour1") {
        renderMiniGame2Tour1Tab(content);
      } else if (currentTab === "minigame2_tour2") {
        renderMiniGame2Tour2Tab(content);
      } else {
        renderSingleDayTab(content, currentTab);
      }
      if (typeof updateAdminUIState === 'function') updateAdminUIState();
      updateNavbarTitles();
      ensureDatesMenuRendered();
    }
/* ▲▲▲ KẾT THÚC KHỐI [CORE-NAV] ▲▲▲ */
