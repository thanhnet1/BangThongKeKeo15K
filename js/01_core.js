// ==========================================================================
// MODULE 01: CORE (Nạp Component HTML, Dữ liệu lõi & Điều hướng Tab)
// ==========================================================================
/* ████████████████ MODULE CORE · NẠP COMPONENT HTML ████████████████ */
/* ▼▼▼ KHỐI [CORE-COMPONENTS] · Nạp & ghép các component (components/*.html) ▼▼▼ BẮT ĐẦU */
    const COMPONENT_FILES = ['header', 'admin', 'autobackup', 'home', 'players', 'pickthu', 'setting', 'tonghop', 'minigame1', 'minigame2', 'common'];
    const COMPONENT_PARTS = {};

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

    function ensureHeaderCustomKeoButton() {
      if (document.getElementById('btnToggleCustomKeo')) {
        if (typeof syncCustomKeoHeaderButtonUI === 'function') syncCustomKeoHeaderButtonUI();
        return;
      }

      const btnHtml = `
        <button id="btnToggleCustomKeo" type="button" onclick="toggleCustomKeoFeature()"
          title="Bật/tắt Bảng Kèo Tùy Chọn & Thống Kê Kèo Tùy Chọn"
          class="px-2.5 py-1.5 rounded-lg text-xs font-extrabold border transition flex items-center gap-1.5 whitespace-nowrap bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100">
          <i class="fa-solid fa-sliders"></i>
          <span>Kèo Tùy Chọn</span>
          <span id="badgeCustomKeoState" class="text-[10px] px-1.5 py-0.2 rounded bg-white/90 border border-indigo-200">TẮT</span>
        </button>
      `;

      const explicitSlot = document.getElementById('component-nav-customkeo') || document.getElementById('headerCustomKeoSlot');
      if (explicitSlot) {
        explicitSlot.innerHTML = btnHtml;
        if (typeof syncCustomKeoHeaderButtonUI === 'function') syncCustomKeoHeaderButtonUI();
        return;
      }

      const navCandidates = [
        document.querySelector('header nav'),
        document.querySelector('.navbar .nav-items, .navbar, header .flex, header')
      ];
      for (const host of navCandidates) {
        if (host) {
          const wrap = document.createElement('div');
          wrap.id = 'injectedCustomKeoNavBtn';
          wrap.className = 'inline-flex items-center';
          wrap.innerHTML = btnHtml;
          const adminBtn = host.querySelector('#component-admin-button, [onclick*="Admin"]');
          if (adminBtn && adminBtn.parentElement === host) {
            host.insertBefore(wrap, adminBtn);
          } else {
            host.appendChild(wrap);
          }
          if (typeof syncCustomKeoHeaderButtonUI === 'function') syncCustomKeoHeaderButtonUI();
          break;
        }
      }
    }

    function mountShell() {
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

      ensureHeaderCustomKeoButton();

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

      try {
        const modals = (renderComponent('common.game-modal') || '') + (renderComponent('players.modal') || '');
        if (modals && !document.getElementById('injectedModals')) {
          const wrapper = document.createElement('div');
          wrapper.id = 'injectedModals';
          wrapper.innerHTML = modals;
          document.body.appendChild(wrapper);
        }
      } catch (e) {}
    }
/* ▲▲▲ KẾT THÚC KHỐI [CORE-COMPONENTS] ▲▲▲ */

/* ████████████████ MODULE CORE · LÕI HỆ THỐNG ████████████████ */
/* ▼▼▼ KHỐI [CORE-DATA] · Dữ liệu lõi: tiêu đề menu, tab hiện tại ▼▼▼ BẮT ĐẦU */
    let titlesConfig = {
      navMini1: "MINI GAME 1",
      subMini1: "Lịch Thi Đấu Team A & B",
      subSub1: "Minigame 20/10",
      subSub2: "Minigame 20/10 - 17 Trận",
      navMini2: "GIẢI ĐẤU MINI GAME 2",
      subMini2: "Giải Đấu Mini Game 2 (Chia Bảng A & B)",
      subTour1: "Giải Đấu Bổ Sung 1 (Nội Dung Khác)",
      subTour2: "Giải Đấu Bổ Sung 2 (Nội Dung Khác)"
    };

    let currentTab = "";
/* ▲▲▲ KẾT THÚC KHỐI [CORE-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [CORE-NAV] · Điều hướng: đổi tiêu đề menu, mở/đóng menu, chuyển tab, router vẽ tab ▼▼▼ BẮT ĐẦU */
    function updateNavbarTitles() {
      if (document.getElementById("navLabelMini1")) document.getElementById("navLabelMini1").innerText = titlesConfig.navMini1;
      if (document.getElementById("subLabelMini1")) document.getElementById("subLabelMini1").innerText = titlesConfig.subMini1;
      if (document.getElementById("subLabelSub1")) document.getElementById("subLabelSub1").innerText = titlesConfig.subSub1;
      if (document.getElementById("subLabelSub2")) document.getElementById("subLabelSub2").innerText = titlesConfig.subSub2;
      if (document.getElementById("navLabelMini2")) document.getElementById("navLabelMini2").innerText = titlesConfig.navMini2;
      if (document.getElementById("subLabelMini2")) document.getElementById("subLabelMini2").innerText = titlesConfig.subMini2;
      if (document.getElementById("subLabelTour1")) document.getElementById("subLabelTour1").innerText = titlesConfig.subTour1;
      if (document.getElementById("subLabelTour2")) document.getElementById("subLabelTour2").innerText = titlesConfig.subTour2;
      ensureHeaderCustomKeoButton();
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
        targetMenu.classList.add("show");
      }
    }

    function closeAllDropdowns() {
      document.querySelectorAll('.dropdown-menu').forEach(m => m.classList.remove('show'));
    }

    function switchTab(tab) {
      currentTab = tab;
      closeAllDropdowns();
      renderDatesMenu();
      renderCurrentTab();
    }

    function renderCurrentTab() {
      const content = document.getElementById("tabContent");
      if (!content) return;
      ensureHeaderCustomKeoButton();
      if (currentTab === "tonghop") {
        renderTongHopTab(content);
      } else if (currentTab === "players") {
        renderPlayersTab(content);
      } else if (currentTab === "minigame1") {
        renderMiniGame1Tab(content);
      } else if (currentTab === "minigame1_sub1") {
        renderMiniGame1Sub1Tab(content);
      } else if (currentTab === "minigame1_sub2") {
        renderMiniGame1Sub2Tab(content);
      } else if (currentTab === "minigame2") {
        renderMiniGame2Tab(content);
      } else if (currentTab === "minigame2_tour1") {
        renderMiniGame2Tour1Tab(content);
      } else if (currentTab === "minigame2_tour2") {
        renderMiniGame2Tour2Tab(content);
      } else {
        renderSingleDayTab(content, currentTab);
      }
      updateAdminUIState();
      updateNavbarTitles();
    }
/* ▲▲▲ KẾT THÚC KHỐI [CORE-NAV] ▲▲▲ */
