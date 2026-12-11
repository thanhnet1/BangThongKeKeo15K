/* ==========================================================================
   CLB PICKLEBALL - CMTD · js/main.js — FILE XỬ LÝ CHÍNH DUY NHẤT.
   Giao diện (HTML) nằm trong thư mục components/.
   ========================================================================== */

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

/* ████████████████ MODULE ADMIN · ADMIN ████████████████ */
/* ▼▼▼ KHỐI [ADMIN-DATA] · Dữ liệu Admin: mật mã + trạng thái đăng nhập ▼▼▼ BẮT ĐẦU */
    const ADMIN_PASSCODE = "123456";
    let isAdminVerified = false;
/* ▲▲▲ KẾT THÚC KHỐI [ADMIN-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [ADMIN-FUNCS] · Đăng nhập Admin, cập nhật giao diện khóa/mở, xác nhận BTC chuyển tổng ngày ▼▼▼ BẮT ĐẦU */
    function toggleAdminPermission() {
      if (!isAdminVerified) {
        const pass = prompt("🔑 Nhập mật khẩu Quản trị viên:");
        if (pass === ADMIN_PASSCODE) {
          isAdminVerified = true;
          alert("✅ Đã cấp quyền Quản trị viên thành công!");
        } else if (pass !== null) {
          alert("❌ Mật khẩu không đúng!");
        }
      } else {
        if (confirm("🔒 Bạn có muốn khóa lại quyền Quản trị viên không?")) {
          isAdminVerified = false;
          alert("🔒 Đã khóa quyền Quản trị viên.");
        }
      }
      updateAdminUIState();
      renderCurrentTab();
    }

    function updateAdminUIState() {
      const btn = document.getElementById("adminAuthBtn");
      const icon = document.getElementById("adminLockIcon");
      const text = document.getElementById("adminBtnText");
      if (btn && icon && text) {
        if (isAdminVerified) {
          btn.style.backgroundColor = "#16a34a";
          icon.className = "fa-solid fa-lock-open";
          text.innerText = "Admin (Đã mở)";
        } else {
          btn.style.backgroundColor = "#334155";
          icon.className = "fa-solid fa-lock";
          text.innerText = "Đăng Nhập Admin";
        }
      }
    }

    function handleBtcNoteAdminChange(date, selectElement) {
      const selectedValue = selectElement ? selectElement.value : "NO";
      if (selectedValue === "YES") {
        if (!isAdminVerified) {
          alert("🔒 Tính năng này đang bị khóa. Vui lòng nhập mật khẩu ở mục 'Mở Admin' hoặc bấm nút 'Đăng Nhập Admin' ở góc trên.");
          if (selectElement) selectElement.value = "NO";
          return;
        } else {
          updateBtcNoteAdminPermission(date, "YES");
        }
      } else {
        updateBtcNoteAdminPermission(date, "NO");
      }
    }

    function updateBtcNoteAdminPermission(date, status) {
      if (!paymentStatus[date]) {
        paymentStatus[date] = {};
      } else if (typeof paymentStatus[date] !== 'object') {
        const oldVal = paymentStatus[date];
        paymentStatus[date] = { paid: oldVal };
      }
      paymentStatus[date].btcNoteAdminOption = status;
      saveDataToFirestore();
      renderCurrentTab();
    }
/* ▲▲▲ KẾT THÚC KHỐI [ADMIN-FUNCS] ▲▲▲ */

/* ████████████████ MODULE PICKTHU · PICK THỦ ████████████████ */
/* ▼▼▼ KHỐI [PICKTHU-DATA] · Dữ liệu Pick Thủ: màu VĐV, danh sách players, vdvs ▼▼▼ BẮT ĐẦU */
    const VDV_COLORS = [
      "#d97706", "#2563eb", "#059669", "#dc2626", "#7c3aed",
      "#db2777", "#0284c7", "#15803d", "#b45309", "#4338ca",
      "#c026d3", "#0d9488", "#ea580c", "#4f46e5"
    ];

    let players = [
      { id: 1, name: "Tiến Thọ", gender: "Nam" },
      { id: 2, name: "Châu Sĩ", gender: "Nam" },
      { id: 3, name: "Vân Đình", gender: "Nữ" },
      { id: 4, name: "Cẩm Ly", gender: "Nữ" },
      { id: 5, name: "Phú Mỗ", gender: "Nam" },
      { id: 6, name: "Hà Giấy", gender: "Nam" },
      { id: 7, name: "Long Diễn", gender: "Nam" },
      { id: 8, name: "Tuấn La", gender: "Nam" },
      { id: 9, name: "Trí Đỏ", gender: "Nam" },
      { id: 10, name: "Thành Sóc", gender: "Nam" },
      { id: 11, name: "Quỳnh Cool", gender: "Nữ" },
      { id: 12, name: "Hải Hà", gender: "Nữ" },
      { id: 13, name: "Dũng Ngạc", gender: "Nam" },
      { id: 14, name: "Lợi Trí", gender: "Nam" },
      { id: 15, name: "Thanh Đàm", gender: "Nam" },
      { id: 16, name: "Điền Chèm", gender: "Nam" },
      { id: 17, name: "Minh Hạnh", gender: "Nữ" },
      { id: 18, name: "Minh Vượng", gender: "Nam" },
      { id: 19, name: "Gà Tre", gender: "Nữ" },
      { id: 20, name: "Trường Giang", gender: "Nam" }
    ];

    let vdvs = players.map(p => p.name);
/* ▲▲▲ KẾT THÚC KHỐI [PICKTHU-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [PICKTHU-FUNCS] · Thêm / sửa / xóa Pick Thủ + bảng Pick Thủ ▼▼▼ BẮT ĐẦU */
    function syncVdvsFromPlayers() {
      vdvs = players.map(p => p.name);
      const btn = document.getElementById("vdvCountBtn");
      if (btn) btn.innerText = players.length;
    }

    function openPlayerModal() {
      const titleEl = document.getElementById('modal-title');
      const idEl = document.getElementById('player-id');
      const nameEl = document.getElementById('player-name');
      const genderEl = document.getElementById('player-gender');
      const modalEl = document.getElementById('player-modal');
      if (titleEl) titleEl.innerText = "Thêm Pick Thủ Mới";
      if (idEl) idEl.value = "";
      if (nameEl) nameEl.value = "";
      if (genderEl) genderEl.value = "Nam";
      if (modalEl) modalEl.classList.remove('hidden');
    }

    function closePlayerModal() {
      const modalEl = document.getElementById('player-modal');
      if (modalEl) modalEl.classList.add('hidden');
    }

    function savePlayer() {
      const idEl = document.getElementById('player-id');
      const nameEl = document.getElementById('player-name');
      const genderEl = document.getElementById('player-gender');
      const id = idEl ? idEl.value : "";
      const name = nameEl ? nameEl.value.trim() : "";
      const gender = genderEl ? genderEl.value : "Nam";

      if (!name) {
        alert("Vui lòng nhập tên Pick Thủ!");
        return;
      }

      if (id) {
        const player = players.find(p => p.id == id);
        if (player) {
          player.name = name;
          player.gender = gender;
        }
      } else {
        const newId = players.length ? Math.max(...players.map(p => p.id)) + 1 : 1;
        players.push({ id: newId, name, gender });
      }

      closePlayerModal();
      saveDataToFirestore();
      renderCurrentTab();
    }

    function editPlayer(id) {
      const player = players.find(p => p.id == id);
      if (player) {
        const titleEl = document.getElementById('modal-title');
        const idEl = document.getElementById('player-id');
        const nameEl = document.getElementById('player-name');
        const genderEl = document.getElementById('player-gender');
        const modalEl = document.getElementById('player-modal');
        if (titleEl) titleEl.innerText = "Chỉnh Sửa Pick Thủ";
        if (idEl) idEl.value = player.id;
        if (nameEl) nameEl.value = player.name;
        if (genderEl) genderEl.value = player.gender;
        if (modalEl) modalEl.classList.remove('hidden');
      }
    }

    function deletePlayer(id) {
      if (confirm("Bạn có chắc chắn muốn xóa Pick Thủ này khỏi danh sách?")) {
        players = players.filter(p => p.id != id);
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function renderPlayersTab(container) {
      syncVdvsFromPlayers();
      let html = renderComponent('players.tab', {
        players_rows: (players.map((p, index) => {
          const color = VDV_COLORS[index % VDV_COLORS.length];
          return renderComponent('players.tab-tr-1', {
            index_plus1: (index + 1),
            color,
            p_name: p.name,
            if_p_gender_Nam_class: (p.gender === 'Nam' ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-pink-50 text-pink-700 border border-pink-200'),
            p_gender: p.gender,
            p_id: p.id
          });
        }).join(''))
      });
      container.innerHTML = html;
    }
/* ▲▲▲ KẾT THÚC KHỐI [PICKTHU-FUNCS] ▲▲▲ */

/* ████████████████ MODULE HOME · HOME (TRANG CHỦ & CÁC TAB NGÀY) ████████████████ */
/* ▼▼▼ KHỐI [HOME-DATA] · Dữ liệu ngày: dates, matchesData, dateKeoMode, paymentStatus, mức phạt nghỉ ▼▼▼ BẮT ĐẦU */
    let dates = [];
    let matchesData = {};
    let dateKeoMode = {};
    let paymentStatus = {};
    const ABSENT_FINE_K = 30;
/* ▲▲▲ KẾT THÚC KHỐI [HOME-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [HOME-NAV] · Trang chủ: tìm ngày gần nhất + nút HOME ▼▼▼ BẮT ĐẦU */
    function getClosestOrCurrentDate(dateArray) {
      if (!dateArray || dateArray.length === 0) return "tonghop";
      const now = new Date();
      const todayStr = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear().toString().substr(-2)}`;

      if (dateArray.includes(todayStr)) return todayStr;

      let closestDate = dateArray[0];
      let minDiff = Infinity;

      const parseDateStr = (str) => {
        const parts = String(str || '').split('/');
        if (parts.length === 3) {
          let day = parseInt(parts[0], 10);
          let month = parseInt(parts[1], 10) - 1;
          let year = parseInt(parts[2], 10);
          if (year < 100) year += 2000;
          return new Date(year, month, day);
        }
        return new Date(0);
      };

      dateArray.forEach(dStr => {
        const dObj = parseDateStr(dStr);
        const diff = Math.abs(now - dObj);
        if (diff < minDiff) {
          minDiff = diff;
          closestDate = dStr;
        }
      });
      return closestDate;
    }

    function goHome() {
      currentTab = getClosestOrCurrentDate(dates);
      renderCurrentTab();
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-NAV] ▲▲▲ */
/* ▼▼▼ KHỐI [HOME-MATCH-OPS] · Thao tác trận trong ngày: đổi kèo, thêm/xóa/sửa trận, tích nộp ▼▼▼ BẮT ĐẦU */
    function ensureMatchRowStyles() {
      if (document.getElementById('cmtdMatchRowStyles')) return;
      const style = document.createElement('style');
      style.id = 'cmtdMatchRowStyles';
      style.textContent = `
        #tabContent table td,
        #tabContent table th {
          white-space: nowrap;
          vertical-align: middle;
        }
        .cmtd-score-box {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 5px;
          white-space: nowrap;
          padding: 2px 5px;
          border-radius: 8px;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
        }
        .cmtd-score-sep {
          font-weight: 900;
          color: #64748b;
          font-size: 12px;
          user-select: none;
        }
        .cmtd-score-input,
        #tabContent input[type="text"][id*="score"],
        #tabContent input[type="number"][id*="score"],
        #tabContent .score-input {
          width: 44px !important;
          min-width: 44px !important;
          height: 28px !important;
          padding: 0 4px !important;
          text-align: center !important;
          font-weight: 800 !important;
          font-size: 12px !important;
          line-height: 26px !important;
          border-radius: 6px !important;
          transition: all 0.16s ease !important;
        }
        .cmtd-score-c1 {
          border: 1.5px solid #93c5fd !important;
          background: #eff6ff !important;
          color: #1d4ed8 !important;
          box-shadow: inset 0 1px 2px rgba(37, 99, 235, 0.08) !important;
        }
        .cmtd-score-c1.cmtd-score-filled {
          border-color: #2563eb !important;
          background: #dbeafe !important;
          color: #1e3a8a !important;
        }
        .cmtd-score-c2 {
          border: 1.5px solid #c4b5fd !important;
          background: #f5f3ff !important;
          color: #6d28d9 !important;
          box-shadow: inset 0 1px 2px rgba(124, 58, 237, 0.08) !important;
        }
        .cmtd-score-c2.cmtd-score-filled {
          border-color: #7c3aed !important;
          background: #ede9fe !important;
          color: #4c1d95 !important;
        }
        .cmtd-score-input:hover,
        #tabContent input[type="text"][id*="score"]:hover,
        #tabContent input[type="number"][id*="score"]:hover,
        #tabContent .score-input:hover {
          filter: brightness(0.97);
          transform: translateY(-1px);
        }
        .cmtd-score-input:focus,
        #tabContent input[type="text"][id*="score"]:focus,
        #tabContent input[type="number"][id*="score"]:focus,
        #tabContent .score-input:focus {
          outline: none !important;
          border-color: #0284c7 !important;
          background: #fef08a !important;
          color: #0f172a !important;
          box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.25), 0 2px 6px rgba(2, 132, 199, 0.2) !important;
          transform: translateY(-1px) scale(1.05);
        }
        .cmtd-score-ham,
        .cmtd-score-c1.cmtd-score-ham,
        .cmtd-score-c2.cmtd-score-ham,
        .score-ham {
          border: 1.5px solid #ef4444 !important;
          background: #fee2e2 !important;
          color: #dc2626 !important;
          font-weight: 900 !important;
          box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.16) !important;
        }
        .cmtd-ham-label {
          color: #dc2626 !important;
          font-weight: 900 !important;
        }
        .cmtd-keo-inline {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 4px;
          white-space: nowrap;
        }
        .cmtd-keo-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-width: 52px;
          padding: 2px 7px;
          border-radius: 999px;
          font-weight: 800;
          font-size: 11px;
          white-space: nowrap;
        }
      `;
      document.head.appendChild(style);
    }

    function changeKeoMode(dateStr, mode) {
      dateKeoMode[dateStr] = mode || 'default';
      saveDataToFirestore();
      renderCurrentTab();
    }

    function reindexDayMatches(dateStr) {
      if (!Array.isArray(matchesData[dateStr])) return;
      matchesData[dateStr].forEach((m, idx) => { m.id = idx + 1; });
    }

    function addMatch(dateStr) {
      if (!Array.isArray(matchesData[dateStr])) matchesData[dateStr] = [];
      matchesData[dateStr].push({
        id: matchesData[dateStr].length + 1, keoType: "normal",
        c1_p1: "", c1_p2: "", c2_p1: "", c2_p2: "", score1: "", score2: "", customWin: 5, customLose: -15
      });
      reindexDayMatches(dateStr);
      saveDataToFirestore();
      renderCurrentTab();
    }

    function addFreeMatch(dateStr) {
      if (!Array.isArray(matchesData[dateStr])) matchesData[dateStr] = [];
      matchesData[dateStr].push({
        id: matchesData[dateStr].length + 1, keoType: "free",
        c1_p1: "", c1_p2: "", c2_p1: "", c2_p2: "", score1: "", score2: "", customWin: 5, customLose: -15
      });
      reindexDayMatches(dateStr);
      saveDataToFirestore();
      renderCurrentTab();
    }

    function deleteSpecificMatch(dateStr, matchIndex) {
      if (Array.isArray(matchesData[dateStr]) && matchesData[dateStr][matchIndex]) {
        if (confirm(`Bạn có chắc muốn xóa Trận ${matchIndex + 1}?`)) {
          matchesData[dateStr].splice(matchIndex, 1);
          reindexDayMatches(dateStr);
          saveDataToFirestore();
          renderCurrentTab();
        }
      }
    }

    function updateMatch(dateStr, matchIndex, field, value) {
      if (!Array.isArray(matchesData[dateStr])) matchesData[dateStr] = [];
      if (!matchesData[dateStr][matchIndex]) return;
      if (field === 'score1' || field === 'score2') {
        let t = String(value == null ? '' : value).trim();
        const low = t.toLowerCase();
        if (low === 'hầm' || low === 'ham' || low === 'hâm') t = '0';
        t = t.replace(/\D/g, '');
        value = (t === '') ? '' : String(parseInt(t, 10));
      }
      matchesData[dateStr][matchIndex][field] = value;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function togglePayment(payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng nhập mật khẩu ở mục 'Mở Admin' hoặc bấm nút 'Đăng Nhập Admin' ở góc trên.");
        return;
      }
      paymentStatus[payKey] = !paymentStatus[payKey];
      saveDataToFirestore();
      renderCurrentTab();
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-MATCH-OPS] ▲▲▲ */
/* ▼▼▼ KHỐI [HOME-KEO-HELPERS] · Hàm hỗ trợ: danh sách VĐV màu + giá trị kèo ▼▼▼ BẮT ĐẦU */
    function generateVdvOptionsHtml(selectedValue, filterList = null) {
      const listToRender = filterList || vdvs;
      return listToRender.map((v) => {
        const i = vdvs.indexOf(v);
        const color = i !== -1 ? VDV_COLORS[i % VDV_COLORS.length] : "#1e293b";
        const isSelected = selectedValue === v ? 'selected' : '';
        return renderComponent('home.vdv-option', {
          v,
          isSelected,
          color
        });
      }).join('');
    }

    function getKeoValues(mode, matchObj) {
      let winAmt = 5, loseAmt = -15;
      if (mode === "k25") { winAmt = 0; loseAmt = -25; }
      else if (mode === "no_keo") { winAmt = 0; loseAmt = 0; }
      else if (mode === "free") {
        winAmt = matchObj && matchObj.customWin !== undefined && matchObj.customWin !== "" ? parseInt(matchObj.customWin) : 5;
        loseAmt = matchObj && matchObj.customLose !== undefined && matchObj.customLose !== "" ? parseInt(matchObj.customLose) : -15;
        if (isNaN(winAmt)) winAmt = 5;
        if (isNaN(loseAmt)) loseAmt = -15;
      }
      return { winAmt, loseAmt };
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-KEO-HELPERS] ▲▲▲ */
/* ▼▼▼ KHỐI [HOME-DAYTAB] · Bảng Kèo Truyền Thống + Tổng Hợp Truyền Thống + Quản Lý Nghỉ + Kèo Tùy Chọn + Thống Kê Tùy Chọn ▼▼▼ BẮT ĐẦU */
    function colorizeHamText(htmlStr) {
      return String(htmlStr || '').replace(
        /(>[^<]*?)\bHẦM\b([^<]*?<)/gi,
        '$1<span class="cmtd-ham-label" style="color:#dc2626;font-weight:900;">HẦM</span>$2'
      );
    }

    function reorderNormalTableColumnsToSideBySide(htmlStr) {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = htmlStr;

      const tbody = wrapper.querySelector('#normalMatchesTbody');
      if (!tbody) return htmlStr;

      const table = tbody.closest('table');
      if (!table) return htmlStr;

      const rows = Array.from(table.querySelectorAll('tr'));
      rows.forEach(tr => {
        const cells = Array.from(tr.children);
        if (cells.length < 6) return;

        let idxC1 = -1, idxScore = -1, idxC2 = -1, idxCustomKeo = -1, idxKeo = -1, idxDelete = -1;

        cells.forEach((cell, i) => {
          if (i === 0) return;
          const txt = (cell.textContent || '').trim().toLowerCase();
          const hasScoreInput = !!cell.querySelector('input[id*="score"], .cmtd-score-box, .cmtd-score-input');
          const hasC1 = !!cell.querySelector('select[id*="c1_p1"], select[id*="c1_p2"]');
          const hasC2 = !!cell.querySelector('select[id*="c2_p1"], select[id*="c2_p2"]');
          const hasCustomKeo = !!cell.querySelector('input[id*="customWin"], input[id*="customLose"], .cmtd-keo-inline');
          const hasDeleteBtn = !!cell.querySelector('button[onclick*="deleteSpecificMatch"]');

          if (hasC1 || txt.includes('cặp 1')) idxC1 = i;
          else if (hasScoreInput || txt.includes('tỷ số') || txt.includes('ty so')) idxScore = i;
          else if (hasC2 || txt.includes('cặp 2')) idxC2 = i;
          else if (hasCustomKeo || txt.includes('mức kèo') || txt.includes('mệnh giá')) idxCustomKeo = i;
          else if (hasDeleteBtn || txt === 'xóa' || txt === 'xoa') idxDelete = i;
          else if (txt === 'kèo' || txt === 'keo' || cell.querySelector('.cmtd-keo-badge')) idxKeo = i;
        });

        if (idxC1 === -1 && cells.length >= 6) {
          idxC1 = 1;
          idxScore = 2;
          idxC2 = 3;
          if (cells.length === 7) {
            idxCustomKeo = 4;
            idxKeo = 5;
            idxDelete = 6;
          } else {
            idxKeo = 4;
            idxDelete = 5;
          }
        }

        const ordered = [];
        if (cells[0]) ordered.push(cells[0]);
        if (idxC1 > -1 && cells[idxC1]) ordered.push(cells[idxC1]);
        if (idxC2 > -1 && cells[idxC2]) ordered.push(cells[idxC2]);
        if (idxScore > -1 && cells[idxScore]) ordered.push(cells[idxScore]);
        if (idxCustomKeo > -1 && cells[idxCustomKeo]) ordered.push(cells[idxCustomKeo]);
        if (idxKeo > -1 && cells[idxKeo]) ordered.push(cells[idxKeo]);
        if (idxDelete > -1 && cells[idxDelete]) ordered.push(cells[idxDelete]);

        cells.forEach((cell, i) => {
          if (!ordered.includes(cell)) ordered.push(cell);
        });

        tr.innerHTML = '';
        ordered.forEach(c => tr.appendChild(c));
      });

      return wrapper.innerHTML;
    }

    function buildMatchRowHtml(dateStr, m, idx, mode) {
      ensureMatchRowStyles();
      const safeMatch = m || {};
      const val1 = (safeMatch.score1 || "").toString().trim();
      const val2 = (safeMatch.score2 || "").toString().trim();

      const s1 = parseInt(val1);
      const s2 = parseInt(val2);

      let keo1 = 0;
      let keo2 = 0;

      let { winAmt, loseAmt } = getKeoValues(mode, safeMatch);

      if (!isNaN(s1) && !isNaN(s2)) {
        let isHam = (s1 === 0 || s2 === 0);
        let effectiveWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
        let effectiveLose = isHam ? loseAmt * 2 : loseAmt;

        if (s1 > s2) { keo1 = effectiveWin; keo2 = effectiveLose; }
        else if (s2 > s1) { keo1 = effectiveLose; keo2 = effectiveWin; }
        else { keo1 = 0; keo2 = 0; }
      }

      const displayScore1 = (s1 === 0 ? "HẦM" : (isNaN(s1) ? '' : String(s1)));
      const displayScore2 = (s2 === 0 ? "HẦM" : (isNaN(s2) ? '' : String(s2)));

      const score1ColorClass = (s1 === 0)
        ? "cmtd-score-input cmtd-score-c1 cmtd-score-ham score-ham"
        : (!isNaN(s1) ? "cmtd-score-input cmtd-score-c1 cmtd-score-filled" : "cmtd-score-input cmtd-score-c1");

      const score2ColorClass = (s2 === 0)
        ? "cmtd-score-input cmtd-score-c2 cmtd-score-ham score-ham"
        : (!isNaN(s2) ? "cmtd-score-input cmtd-score-c2 cmtd-score-filled" : "cmtd-score-input cmtd-score-c2");

      const rawScore1Html = renderComponent('home.day-tab-input-1', {
        displayScore1, score1ColorClass, dateStr, idx
      });
      const rawScore2Html = renderComponent('home.day-tab-input-2', {
        displayScore2, score2ColorClass, dateStr, idx
      });

      const score1Inner = `<span class="cmtd-score-box">${rawScore1Html}<span class="cmtd-score-sep">:</span>${rawScore2Html}</span>`;
      const score2Inner = '';

      const c1_p1_color = safeMatch.c1_p1 ? VDV_COLORS[vdvs.indexOf(safeMatch.c1_p1) % VDV_COLORS.length] : "#334155";
      const c1_p2_color = safeMatch.c1_p2 ? VDV_COLORS[vdvs.indexOf(safeMatch.c1_p2) % VDV_COLORS.length] : "#334155";
      const c2_p1_color = safeMatch.c2_p1 ? VDV_COLORS[vdvs.indexOf(safeMatch.c2_p1) % VDV_COLORS.length] : "#334155";
      const c2_p2_color = safeMatch.c2_p2 ? VDV_COLORS[vdvs.indexOf(safeMatch.c2_p2) % VDV_COLORS.length] : "#334155";

      let customKeoInputHtml = "";
      if (mode === 'free') {
        customKeoInputHtml = `<span class="cmtd-keo-inline">` + renderComponent('home.day-tab-td-1', {
          m_customWin_or_default: (safeMatch.customWin !== undefined ? safeMatch.customWin : winAmt), dateStr, idx,
          m_customLose_or_default: (safeMatch.customLose !== undefined ? safeMatch.customLose : loseAmt)
        }) + `</span>`;
      }

      const keo1Str = keo1 > 0 ? `+${keo1}` : `${keo1}`;
      const keo2Str = keo2 > 0 ? `+${keo2}` : `${keo2}`;
      const keo1Class = keo1 > 0 ? 'number-pos' : (keo1 < 0 ? 'number-neg' : 'number-zero');
      const keo2Class = keo2 > 0 ? 'number-pos' : (keo2 < 0 ? 'number-neg' : 'number-zero');

      return renderComponent('home.day-tab-tr-1', {
        dateStr, idx, m_id: safeMatch.id || (idx + 1), c1_p1_color,
        generateVdvOptionsHtml_m_c1_p1: (generateVdvOptionsHtml(safeMatch.c1_p1)), c1_p2_color,
        generateVdvOptionsHtml_m_c1_p2: (generateVdvOptionsHtml(safeMatch.c1_p2)), c2_p1_color,
        generateVdvOptionsHtml_m_c2_p1: (generateVdvOptionsHtml(safeMatch.c2_p1)), c2_p2_color,
        generateVdvOptionsHtml_m_c2_p2: (generateVdvOptionsHtml(safeMatch.c2_p2)), score1Inner, score2Inner, customKeoInputHtml,
        winLoseClass_keo1: keo1Class,
        keo1: `<span class="cmtd-keo-badge ${keo1Class}">${keo1Str}</span>`,
        winLoseClass_keo2: keo2Class,
        keo2: `<span class="cmtd-keo-badge ${keo2Class}">${keo2Str}</span>`
      });
    }

    function computeFilteredStats(matchesList, forceMode = null, fallbackMode = "default") {
      const stMap = {};
      vdvs.forEach(v => {
        stMap[v] = { played: 0, wincount: 0, losecount: 0, total: 0 };
      });

      (matchesList || []).forEach(m => {
        if (!m) return;
        const s1 = parseInt(m.score1);
        const s2 = parseInt(m.score2);
        const modeToUse = forceMode || ((m.keoType === "free") ? "free" : fallbackMode);
        const { winAmt, loseAmt } = getKeoValues(modeToUse, m);

        if (!isNaN(s1) && !isNaN(s2)) {
          const pair1 = [m.c1_p1, m.c1_p2].filter(Boolean);
          const pair2 = [m.c2_p1, m.c2_p2].filter(Boolean);
          const isHam = (s1 === 0 || s2 === 0);
          const effectiveWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          const effectiveLose = isHam ? loseAmt * 2 : loseAmt;

          if (s1 > s2) {
            pair1.forEach(v => { if (stMap[v]) { stMap[v].played++; stMap[v].wincount++; stMap[v].total += effectiveWin; } });
            pair2.forEach(v => { if (stMap[v]) { stMap[v].played++; stMap[v].losecount++; stMap[v].total += effectiveLose; } });
          } else if (s2 > s1) {
            pair2.forEach(v => { if (stMap[v]) { stMap[v].played++; stMap[v].wincount++; stMap[v].total += effectiveWin; } });
            pair1.forEach(v => { if (stMap[v]) { stMap[v].played++; stMap[v].losecount++; stMap[v].total += effectiveLose; } });
          }
        }
      });

      return stMap;
    }

    /* ▼▼▼ HÀM DÙNG CHUNG DỰNG BẢNG TỔNG HỢP / THỐNG KÊ THEO ĐÚNG CẤU TRÚC BẢNG TỔNG HỢP NGÀY ▼▼▼ */
    function buildDailyStyleSummaryBlockHtml(options) {
      const {
        dateStr,
        matchesList,
        forceMode = null,
        fallbackMode = "default",
        includeAbsent = false,
        payPrefix = "day_normal",
        titleText = "TỔNG HỢP KÈO TRUYỀN THỐNG",
        iconClass = "fa-square-poll-vertical text-slate-700",
        headerBgClass = "bg-slate-100/90 text-slate-800 border-slate-200",
        badgeTextClass = "text-slate-500",
        wrapperBorderClass = "border-slate-200 bg-slate-50/60"
      } = options;

      const stMap = computeFilteredStats(matchesList, forceMode, fallbackMode);
      const uniqueVdvs = Array.from(new Set(vdvs));
      const fineMap = includeAbsent ? getAbsentFineMap(dateStr) : {};
      const infoAbsent = includeAbsent ? getAbsentInfo(dateStr) : { count: 0, players: [], status: {} };
      const dJs = escAbsentJs(dateStr);

      let sumBringBack = 0, sumThucThu = 0, sumFine = 0;
      let btcThuVeCalculated = 0;
      let quyDuChuaDuTieuChi = 0;
      let summaryRowsHtml = "";

      uniqueVdvs.forEach((v) => {
        const st = stMap[v] || { played: 0, wincount: 0, losecount: 0, total: 0 };
        const isAbsent = includeAbsent && Object.prototype.hasOwnProperty.call(fineMap, v);

        if (st.played > 0 || isAbsent) {
          const payKey = `${payPrefix}_${dateStr}_${v}`;
          const isPaid = !!(paymentStatus && paymentStatus[payKey]);
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : "#1e293b";

          const fine = isAbsent ? fineMap[v] : 0;
          const netTotal = st.total + fine;
          sumFine += fine;

          let bringBack = 0;
          if (st.played >= 4 && netTotal > 0) {
            bringBack = netTotal;
            sumBringBack += bringBack;
          } else if (st.played < 4 && netTotal > 0) {
            quyDuChuaDuTieuChi += netTotal;
          }

          if (isPaid) {
            sumThucThu += netTotal;
            if (netTotal < 0) {
              btcThuVeCalculated += Math.abs(netTotal);
            }
          }

          let noteText = "";
          let noteStyle = "";
          let noteClass = "";

          if (isAbsent && st.played === 0) {
            if (fine < 0) {
              noteText = isPaid ? "Đã nộp phạt" : "Chưa nộp";
              noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#dc2626; font-weight:700;";
            } else {
              noteText = "Nghỉ 0k";
              noteStyle = "color:#64748b; font-weight:600;";
            }
          } else if (netTotal < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
            noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#dc2626; font-weight:700;";
          } else if (netTotal > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận";
            noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#0284c7; font-weight:700;";
          } else {
            noteText = "-";
            noteStyle = "color:#94a3b8;";
          }

          let xinNghiCell = "-";
          if (isAbsent) {
            let slotIdx = infoAbsent.players.indexOf(v);
            let isUnexcused = (infoAbsent.status[v] !== 'excused');
            xinNghiCell = `
              <select onchange="setAbsentStatus('${dJs}', ${slotIdx}, this.value)" class="text-[9.5px] font-extrabold rounded border border-slate-300 px-0.5 py-0.5 bg-white text-center w-full" style="color: ${isUnexcused ? '#dc2626' : '#16a34a'};">
                <option value="unexcused" ${isUnexcused ? 'selected' : ''}>-30k</option>
                <option value="excused" ${!isUnexcused ? 'selected' : ''}>0k</option>
              </select>
            `;
          }

          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";

          summaryRowsHtml += renderComponent('home.summary-tr-1', {
            vColor, v,
            st_played: st.played > 0 ? st.played : (isAbsent ? 0 : '-'),
            st_wincount: st.wincount > 0 ? st.wincount : '',
            st_losecount: st.losecount > 0 ? st.losecount : '',
            if_bringBack_0: (bringBack > 0 ? `${bringBack}` : ''),
            if_st_total_0_class: (netTotal < 0 ? 'number-neg' : (netTotal > 0 ? 'number-pos' : 'number-zero')),
            st_total: `${netTotal}`,
            xinNghiCell,
            checkboxClass, if_isPaid: (isPaid ? 'checked' : ''), payKey,
            if_isAdminVerified: (isAdminVerified ? '' : 'Cần đăng nhập Admin'), noteText, noteStyle, noteClass
          });
        }
      });

      if (!summaryRowsHtml) {
        summaryRowsHtml = `<tr><td colspan="9" class="py-2.5 px-2 text-center text-slate-400 italic text-[11px]">Chưa có dữ liệu thống kê.</td></tr>`;
      }

      const pStatus = paymentStatus[dateStr];
      const currentBtcAdminOption = (pStatus && typeof pStatus === 'object' && pStatus.btcNoteAdminOption) ? pStatus.btcNoteAdminOption : "NO";
      const isYes = currentBtcAdminOption === "YES";

      const absentFooterHtml = includeAbsent ? `
        <div class="px-2.5 sm:px-3 py-2 bg-white border-t border-slate-200 flex flex-wrap items-center gap-2 text-[10.5px] sm:text-xs">
          <span class="font-black text-rose-600 uppercase tracking-tight flex items-center gap-1 whitespace-nowrap">
            <i class="fa-solid fa-user-slash text-xs"></i>PICK THỦ NGHỈ:
          </span>
          <div class="flex flex-wrap items-center gap-1.5">
            <select onchange="setAbsentCount('${dJs}', this.value)" class="text-[10px] font-bold text-slate-800 bg-white border border-slate-300 rounded px-1.5 py-0.5">
              ${ABSENT_COUNT_OPTIONS.map(n => `<option value="${n}" ${infoAbsent.count === n ? 'selected' : ''}>${n === 0 ? 'Không' : n + ' VĐV'}</option>`).join('')}
            </select>
            ${infoAbsent.players.map((cur, i) => {
              const names = Array.from(new Set(vdvs));
              const optHtml = names.map(nm => `<option value="${escAbsentAttr(nm)}" ${cur === nm ? 'selected' : ''}>${nm}</option>`).join('');
              return `
                <select onchange="setAbsentPlayerSlot('${dJs}', ${i}, this.value)" class="text-[10px] font-bold border border-slate-300 rounded px-1 py-0.5 bg-white max-w-[82px] truncate">
                  <option value="">-- Chọn --</option>
                  ${optHtml}
                </select>
              `;
            }).join('')}
          </div>
        </div>
      ` : '';

      const sumFineColor = sumFine < 0 ? '#dc2626' : '#64748b';
      const sumFineValue = sumFine !== 0 ? `${sumFine}k` : '0k';
      const quyConColor = quyDuChuaDuTieuChi > 0 ? '#059669' : '#64748b';
      const quyConVal = quyDuChuaDuTieuChi > 0 ? `${quyDuChuaDuTieuChi}` : '0';
      const isYesColor = isYes ? '#16a34a' : '#dc2626';

      return `
        <div class="border-t ${wrapperBorderClass} sum-table-container">
          <div class="px-3 py-1.5 ${headerBgClass} border-b flex items-center justify-between">
            <span class="text-[11px] font-black uppercase tracking-wide">
              <i class="fa-solid ${iconClass} mr-1"></i>${titleText}
            </span>
            <span class="text-[10px] font-bold ${badgeTextClass}">${dateStr}</span>
          </div>

          <div class="w-full sum-table-container">
            <table class="day-summary-table sum-table-responsive">
              <colgroup>
                <col style="width:17%;" />
                <col style="width:7.5%;" />
                <col style="width:7.5%;" />
                <col style="width:8.5%;" />
                <col style="width:10%;" />
                <col style="width:10.5%;" />
                <col style="width:9.5%;" />
                <col style="width:8.5%;" />
                <col style="width:21%;" />
              </colgroup>
              <thead>
                <tr>
                  <th class="text-left">PICK THỦ</th>
                  <th class="text-center">TRẬN</th>
                  <th class="text-center">WIN</th>
                  <th class="text-center">LOSE</th>
                  <th class="text-center">BỎ TÚI</th>
                  <th class="text-center">TỔNG</th>
                  <th class="text-center">NGHỈ</th>
                  <th class="text-center">THỰC</th>
                  <th class="text-center">NOTE</th>
                </tr>
              </thead>
              <tbody>
                ${summaryRowsHtml}
              </tbody>
            </table>
          </div>

          ${absentFooterHtml}

          <div class="day-summary-foot-grid bg-slate-50 border-t border-slate-200 grid grid-cols-12 items-center px-1.5 sm:px-3 py-2 text-[10px] sm:text-xs font-black">
            <div class="col-span-5 text-slate-900 uppercase leading-tight">
              TỔNG BTC THU VỀ
            </div>
            <div class="col-span-1 text-center text-slate-400">-</div>
            <div class="col-span-1 text-center text-slate-400">-</div>
            <div class="col-span-1 text-center text-slate-800">${btcThuVeCalculated}</div>
            <div class="col-span-1 text-center" style="color:${sumFineColor};">${sumFineValue}</div>
            <div class="col-span-1 text-center" style="color:${quyConColor};">${quyConVal}</div>
            <div class="col-span-2 flex items-center justify-end gap-1">
              <span class="inline-block w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full shrink-0" style="background:${isYesColor};"></span>
              <select onchange="handleBtcNoteAdminChange('${dJs}', this)" style="color:${isYesColor};" class="text-[9.5px] sm:text-[11px] font-extrabold bg-white border border-slate-300 rounded px-1 py-0.5 max-w-[64px] sm:max-w-none">
                <option value="YES" ${isYes ? 'selected' : ''}>CÓ</option>
                <option value="NO" ${!isYes ? 'selected' : ''}>KHÔNG</option>
              </select>
            </div>
          </div>

          <div class="px-2.5 sm:px-3 py-2.5 bg-white border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm font-black">
            <span class="text-slate-900 uppercase tracking-tight">TỔNG BTC THỰC THU:</span>
            <span class="text-slate-900">${sumThucThu}</span>
          </div>
        </div>
      `;
    }

    function buildNormalSummaryTableHtml(dateStr, normalMatches, normalMode) {
      return buildDailyStyleSummaryBlockHtml({
        dateStr,
        matchesList: normalMatches,
        forceMode: null,
        fallbackMode: normalMode,
        includeAbsent: true,
        payPrefix: "normal_stat",
        titleText: "TỔNG HỢP KÈO TRUYỀN THỐNG",
        iconClass: "fa-square-poll-vertical text-slate-700",
        headerBgClass: "bg-slate-100/90 text-slate-800 border-slate-200",
        badgeTextClass: "text-slate-500",
        wrapperBorderClass: "border-slate-200 bg-slate-50/60"
      });
    }

    function buildFreeMatchTableHtml(dateStr, freeRowsWithIdx) {
      const hasFree = freeRowsWithIdx.length > 0;
      const freeMatchesOnly = freeRowsWithIdx.map(item => item.m);

      const bodyHtml = hasFree
        ? freeRowsWithIdx.map(({ m, idx }) => buildMatchRowHtml(dateStr, m, idx, "free")).join('')
        : `<tr><td colspan="7" class="py-3 px-2 text-center text-slate-400 italic text-[11px]">Chưa có trận kèo tùy chọn nào. Bấm "+ Thêm Trận" để tạo.</td></tr>`;

      const statsBlockHtml = buildDailyStyleSummaryBlockHtml({
        dateStr,
        matchesList: freeMatchesOnly,
        forceMode: "free",
        fallbackMode: "free",
        includeAbsent: false,
        payPrefix: "free_stat",
        titleText: "THỐNG KÊ KÈO TÙY CHỌN",
        iconClass: "fa-chart-simple text-indigo-700",
        headerBgClass: "bg-indigo-100/80 text-indigo-950 border-indigo-200",
        badgeTextClass: "text-indigo-700",
        wrapperBorderClass: "border-indigo-200 bg-indigo-50/40"
      });

      return `
        <div class="bg-white rounded-xl shadow-sm border border-indigo-200 overflow-hidden mt-3">
          <div class="px-3 py-2 bg-gradient-to-r from-indigo-900 to-blue-800 text-white flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              <i class="fa-solid fa-sliders text-amber-300 text-xs"></i>
              <span class="font-extrabold text-xs sm:text-sm tracking-tight">KÈO TÙY CHỌN · {{dateStr}}</span>
            </div>
            <button type="button" onclick="addFreeMatch('${escAbsentJs(dateStr)}')" class="bg-amber-400 hover:bg-amber-500 text-slate-900 text-[11px] font-extrabold px-2.5 py-1 rounded-md flex items-center gap-1">
              <i class="fa-solid fa-plus text-[10px]"></i>
              <span>Thêm Trận</span>
            </button>
          </div>
          <div class="w-full overflow-x-auto">
            <table class="min-w-[780px] w-full border-collapse text-[11px]">
              <thead>
                <tr class="bg-indigo-50 text-indigo-950 border-b border-indigo-200 font-extrabold text-[10px] uppercase whitespace-nowrap">
                  <th class="w-10 py-2 px-1.5 text-center">#</th>
                  <th class="min-w-[204px] py-2 px-2 text-left">Cặp 1 (VĐV 1 - VĐV 2)</th>
                  <th class="w-32 py-2 px-1.5 text-center">Tỷ số</th>
                  <th class="min-w-[204px] py-2 px-2 text-left">Cặp 2 (VĐV 1 - VĐV 2)</th>
                  <th class="w-36 py-2 px-1.5 text-center">Mức Kèo (+ / -)</th>
                  <th class="w-24 py-2 px-1.5 text-center">Kèo</th>
                  <th class="w-11 py-2 px-1 text-center">Xóa</th>
                </tr>
              </thead>
              <tbody id="freeMatchesTbody">
                ${bodyHtml}
              </tbody>
            </table>
          </div>

          <!-- BẢNG THỐNG KÊ KÈO TÙY CHỌN ĐỒNG BỘ CẤU TRÚC BẢNG TỔNG HỢP NGÀY -->
          ${statsBlockHtml}
        </div>
      `.replace(/\{\{\{dateStr\}\}\}/g, dateStr).replace(/\{\{dateStr\}\}/g, dateStr);
    }

    function renderSingleDayTab(container, dateStr) {
      ensureMatchRowStyles();
      const matches = Array.isArray(matchesData[dateStr]) ? matchesData[dateStr] : [];
      const normalMode = dateKeoMode[dateStr] || "default";

      let normalRows = "";
      let normalMatchesOnly = [];
      let freeRowsWithIdx = [];

      matches.forEach((m, idx) => {
        if (m && m.keoType === "free") {
          freeRowsWithIdx.push({ m, idx });
        } else {
          normalRows += buildMatchRowHtml(dateStr, m, idx, normalMode);
          normalMatchesOnly.push(m);
        }
      });

      const normalCustomKeoHeaderHtml = normalMode === 'free'
        ? '<th class="w-36 py-2 px-1.5 text-center">Mức Kèo (+ / -)</th>'
        : '';

      let html = renderComponent('home.day-tab', {
        dateStr,
        normalCustomKeoHeader: normalCustomKeoHeaderHtml,
        selected_currentMode_default: (normalMode === 'default' ? 'selected' : ''),
        selected_currentMode_k25: (normalMode === 'k25' ? 'selected' : ''),
        selected_currentMode_no_keo: (normalMode === 'no_keo' ? 'selected' : ''),
        selected_currentMode_free: (normalMode === 'free' ? 'selected' : '')
      });

      html = html
        .replace(/\{\{\{normalCustomKeoHeader\}\}\}/g, normalCustomKeoHeaderHtml)
        .replace(/\{\{normalCustomKeoHeader\}\}/g, normalCustomKeoHeaderHtml);

      if (html.indexOf('value="free"') === -1) {
        const freeOptHtml = `<option value="free" ${normalMode === 'free' ? 'selected' : ''}>Kèo tùy chọn</option>`;
        if (html.indexOf('</select>') !== -1) {
          html = html.replace(/<\/select>/, freeOptHtml + '</select>');
        }
      }

      html += normalRows;
      html += renderComponent('home.day-tab-end-tbody-1');
      html += buildAbsentSelectorRow(dateStr, 0);
      html += `</div>`;
      html += buildNormalSummaryTableHtml(dateStr, normalMatchesOnly, normalMode);
      html += `</div>`;
      html = reorderNormalTableColumnsToSideBySide(html);
      html += buildFreeMatchTableHtml(dateStr, freeRowsWithIdx);
      html = colorizeHamText(html);

      renderSingleDaySummaryTable(dateStr, html, container);
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-DAYTAB] ▲▲▲ */
/* ▼▼▼ KHỐI [HOME-ABSENT] · VĐV XIN NGHỈ ▼▼▼ BẮT ĐẦU */
    const ABSENT_COUNT_OPTIONS = [0, 1, 2, 3, 4, 5];

    function escAbsentAttr(str) {
      return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function escAbsentJs(str) {
      return String(str == null ? '' : str).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    }

    function getDayStatusObj(dateStr, create) {
      let o = paymentStatus[dateStr];
      if (!o || typeof o !== 'object') {
        if (!create) return null;
        o = (o === undefined || o === null || o === false) ? {} : { paid: o };
        paymentStatus[dateStr] = o;
      }
      return o;
    }

    function getAbsentInfo(dateStr) {
      const o = getDayStatusObj(dateStr, false) || {};
      let playersList = Array.isArray(o.absentPlayers) ? o.absentPlayers.map(x => x || '') : [];
      let count = parseInt(o.absentCount);
      if (isNaN(count)) count = playersList.filter(Boolean).length;
      while (playersList.length < count) playersList.push('');
      if (playersList.length > count) playersList = playersList.slice(0, count);
      return { count: count, players: playersList, status: o.absentStatusMap || {} };
    }

    function getAbsentFineMap(dateStr) {
      const info = getAbsentInfo(dateStr);
      const valid = new Set(vdvs);
      const map = {};
      info.players.forEach(name => {
        if (!name || !valid.has(name)) return;
        map[name] = (info.status[name] === 'excused') ? 0 : -ABSENT_FINE_K;
      });
      return map;
    }

    function persistAbsentChange() {
      saveDataToFirestore();
      renderCurrentTab();
    }

    function setAbsentCount(dateStr, val) {
      const n = Math.max(0, parseInt(val) || 0);
      const o = getDayStatusObj(dateStr, true);
      const info = getAbsentInfo(dateStr);
      let playersList = info.players.slice(0, n);
      while (playersList.length < n) playersList.push('');
      o.absentCount = n;
      o.absentPlayers = playersList;
      const status = o.absentStatusMap || {};
      Object.keys(status).forEach(k => { if (!playersList.includes(k)) delete status[k]; });
      o.absentStatusMap = status;
      persistAbsentChange();
    }

    function setAbsentPlayerSlot(dateStr, slotIdx, name) {
      const o = getDayStatusObj(dateStr, true);
      const info = getAbsentInfo(dateStr);
      const playersList = info.players.slice();
      if (slotIdx < 0 || slotIdx >= playersList.length) return;
      if (name && playersList.some((p, i) => i !== slotIdx && p === name)) {
        alert("VĐV này đã được chọn nghỉ ở ô khác!");
        renderCurrentTab();
        return;
      }
      const oldName = playersList[slotIdx];
      playersList[slotIdx] = name || '';
      o.absentCount = info.count;
      o.absentPlayers = playersList;
      const status = o.absentStatusMap || {};
      if (oldName && oldName !== name && !playersList.includes(oldName)) delete status[oldName];
      if (name && !status[name]) status[name] = 'unexcused';
      o.absentStatusMap = status;
      persistAbsentChange();
    }

    function setAbsentStatus(dateStr, slotIdx, statusValue) {
      const o = getDayStatusObj(dateStr, true);
      const info = getAbsentInfo(dateStr);
      const playerName = info.players[slotIdx];
      if (!o.absentStatusMap) o.absentStatusMap = {};
      if (playerName) {
        o.absentStatusMap[playerName] = (statusValue === 'excused') ? 'excused' : 'unexcused';
      }
      persistAbsentChange();
    }

    function buildAbsentSelectorRow(dateStr, colspan) {
      const info = getAbsentInfo(dateStr);
      const d = escAbsentJs(dateStr);
      const names = Array.from(new Set(vdvs));

      const countOpts = ABSENT_COUNT_OPTIONS.slice();
      if (!countOpts.includes(info.count)) { countOpts.push(info.count); countOpts.sort((a, b) => a - b); }
      const countSelect = renderComponent('home.absent-select-row-select-1', {
        d,
        countOpts_rows: (countOpts.map(n => renderComponent('home.absent-select-row-option-1', {
          n, selected_info_count_n: (info.count === n ? 'selected' : ''), if_n_0: (n === 0 ? 'Không' : n + ' VĐV')
        })).join(''))
      });

      const slots = info.players.map((cur, i) => {
        const opts = names.map(nm => {
          const idx = vdvs.indexOf(nm);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : "#1e293b";
          const taken = info.players.some((p, j) => j !== i && p === nm);
          return renderComponent('home.absent-select-row-option-3', {
            escAbsentAttr_nm: (escAbsentAttr(nm)), selected_cur_nm: (cur === nm ? 'selected' : ''), if_taken: (taken ? 'disabled' : ''), color, nm
          });
        }).join('');

        const isUnexcused = (info.status[cur] !== 'excused');
        const fineColor = isUnexcused ? '#dc2626' : '#16a34a';

        return renderComponent('home.absent-select-row-option-2', {
          d, i, i_plus1: (i + 1), opts, color: cur ? VDV_COLORS[vdvs.indexOf(cur) % VDV_COLORS.length] : '#334155', fine_color: fineColor,
          selected_unexcused: (isUnexcused ? 'selected' : ''), selected_excused: (!isUnexcused ? 'selected' : '')
        });
      }).join('');

      return renderComponent('home.absent-select-row', { colspan, countSelect, slots });
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-ABSENT] ▲▲▲ */

/* ▼▼▼ XÁC THỰC ADMIN QUA Ô INPUT TRỰC TIẾP TRÊN BẢNG ▼▼▼ BẮT ĐẦU */
    function verifyAdminByInput() {
      const inputEl = document.getElementById("adminPassInput");
      if (!inputEl) return;
      const pass = inputEl.value.trim();
      if (pass === ADMIN_PASSCODE) {
        isAdminVerified = true;
        alert("✅ Đã mở khóa quyền Quản trị viên thành công!");
        updateAdminUIState();
        renderCurrentTab();
      } else {
        alert("❌ Mật khẩu không đúng!");
      }
      inputEl.value = "";
    }
/* ▲▲▲ KẾT THÚC XÁC THỰC ADMIN ▲▲▲ */

/* ▼▼▼ KHỐI [HOME-SUMMARY] · Bảng Tổng Hợp Kèo Ngày (Giữ nguyên nội dung cấu trúc hiển thị) ▼▼▼ BẮT ĐẦU */
    function renderSingleDaySummaryTable(dateStr, matchesHtml, container) {
      const targetContainer = container || document.getElementById("tabContent");
      if (!targetContainer) return;

      const matches = Array.isArray(matchesData[dateStr]) ? matchesData[dateStr] : [];
      const currentMode = dateKeoMode[dateStr] || "default";
      let stats = {};

      vdvs.forEach(v => { stats[v] = { played: 0, wincount: 0, losecount: 0, winK: 0, loseK: 0, total: 0 }; });

      matches.forEach(m => {
        if (!m) return;
        const s1 = parseInt(m.score1);
        const s2 = parseInt(m.score2);
        const effectiveMode = (m.keoType === "free") ? "free" : currentMode;
        let { winAmt, loseAmt } = getKeoValues(effectiveMode, m);

        if (!isNaN(s1) && !isNaN(s2)) {
          const pair1 = [m.c1_p1, m.c1_p2].filter(Boolean);
          const pair2 = [m.c2_p1, m.c2_p2].filter(Boolean);
          let isHam = (s1 === 0 || s2 === 0);
          let effectiveWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          let effectiveLose = isHam ? loseAmt * 2 : loseAmt;

          if (s1 > s2) {
            pair1.forEach(v => { if (stats[v]) { stats[v].played++; stats[v].wincount++; stats[v].total += effectiveWin; } });
            pair2.forEach(v => { if (stats[v]) { stats[v].played++; stats[v].losecount++; stats[v].total += effectiveLose; } });
          } else if (s2 > s1) {
            pair2.forEach(v => { if (stats[v]) { stats[v].played++; stats[v].wincount++; stats[v].total += effectiveWin; } });
            pair1.forEach(v => { if (stats[v]) { stats[v].played++; stats[v].losecount++; stats[v].total += effectiveLose; } });
          }
        }
      });

      let sumBringBack = 0, sumThucThu = 0, sumFine = 0;
      let btcThuVeCalculated = 0;
      let quyDuChuaDuTieuChi = 0;
      const fineMap = getAbsentFineMap(dateStr);
      let summaryRowsHtml = "";

      const uniqueVdvs = Array.from(new Set(vdvs));
      const infoAbsent = getAbsentInfo(dateStr);
      const dJs = escAbsentJs(dateStr);

      uniqueVdvs.forEach((v) => {
        const st = stats[v];
        const isAbsent = Object.prototype.hasOwnProperty.call(fineMap, v);

        if (st && (st.played > 0 || isAbsent)) {
          const payKey = `${dateStr}_${v}`;
          const isPaid = !!(paymentStatus && paymentStatus[payKey]);
          const vIndex = vdvs.indexOf(v);
          const vColor = VDV_COLORS[vIndex % VDV_COLORS.length];

          const fine = isAbsent ? fineMap[v] : 0;
          const netTotal = st.total + fine;
          sumFine += fine;

          let bringBack = 0;
          if (st.played >= 4 && netTotal > 0) {
            bringBack = netTotal;
            sumBringBack += bringBack;
          } else if (st.played < 4 && netTotal > 0) {
            quyDuChuaDuTieuChi += netTotal;
          }

          if (isPaid) {
            sumThucThu += netTotal;
            if (netTotal < 0) {
              btcThuVeCalculated += Math.abs(netTotal);
            }
          }

          let noteText = "";
          let noteStyle = "";
          let noteClass = "";

          if (isAbsent && st.played === 0) {
            if (fine < 0) {
              noteText = isPaid ? "Đã nộp phạt" : "Chưa nộp";
              noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#dc2626; font-weight:700;";
            } else {
              noteText = "Nghỉ 0k";
              noteStyle = "color:#64748b; font-weight:600;";
            }
          } else if (netTotal < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
            noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#dc2626; font-weight:700;";
          } else if (netTotal > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận";
            noteStyle = isPaid ? "color:#16a34a; font-weight:700;" : "color:#0284c7; font-weight:700;";
          } else {
            noteText = "-";
            noteStyle = "color:#94a3b8;";
          }

          let xinNghiCell = "-";
          if (isAbsent) {
            let slotIdx = infoAbsent.players.indexOf(v);
            let isUnexcused = (infoAbsent.status[v] !== 'excused');
            xinNghiCell = `
              <select onchange="setAbsentStatus('${dJs}', ${slotIdx}, this.value)" class="text-[9.5px] font-extrabold rounded border border-slate-300 px-0.5 py-0.5 bg-white text-center w-full" style="color: ${isUnexcused ? '#dc2626' : '#16a34a'};">
                <option value="unexcused" ${isUnexcused ? 'selected' : ''}>-30k</option>
                <option value="excused" ${!isUnexcused ? 'selected' : ''}>0k</option>
              </select>
            `;
          }

          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";

          summaryRowsHtml += renderComponent('home.summary-tr-1', {
            vColor, v,
            st_played: st.played > 0 ? st.played : (isAbsent ? 0 : '-'),
            st_wincount: st.wincount > 0 ? st.wincount : '',
            st_losecount: st.losecount > 0 ? st.losecount : '',
            if_bringBack_0: (bringBack > 0 ? `${bringBack}` : ''),
            if_st_total_0_class: (netTotal < 0 ? 'number-neg' : (netTotal > 0 ? 'number-pos' : 'number-zero')),
            st_total: `${netTotal}`,
            xinNghiCell,
            checkboxClass, if_isPaid: (isPaid ? 'checked' : ''), payKey,
            if_isAdminVerified: (isAdminVerified ? '' : 'Cần đăng nhập Admin'), noteText, noteStyle, noteClass
          });
        }
      });

      const pStatus = paymentStatus[dateStr];
      const currentBtcAdminOption = (pStatus && typeof pStatus === 'object' && pStatus.btcNoteAdminOption) ? pStatus.btcNoteAdminOption : "NO";
      const isYes = currentBtcAdminOption === "YES";

      let countOpts = ABSENT_COUNT_OPTIONS.slice();
      let countSelect = `
        <select onchange="setAbsentCount('${dJs}', this.value)" class="text-[10px] font-bold text-slate-800 bg-white border border-slate-300 rounded px-1.5 py-0.5">
          ${countOpts.map(n => `<option value="${n}" ${infoAbsent.count === n ? 'selected' : ''}>${n === 0 ? 'Không' : n + ' VĐV'}</option>`).join('')}
        </select>
      `;

      let slots = infoAbsent.players.map((cur, i) => {
        let names = Array.from(new Set(vdvs));
        let optHtml = names.map(nm => `<option value="${escAbsentAttr(nm)}" ${cur === nm ? 'selected' : ''}>${nm}</option>`).join('');
        return `
          <select onchange="setAbsentPlayerSlot('${dJs}', ${i}, this.value)" class="text-[10px] font-bold border border-slate-300 rounded px-1 py-0.5 bg-white max-w-[82px] truncate">
            <option value="">-- Chọn --</option>
            ${optHtml}
          </select>
        `;
      }).join('');

      let summaryTableHtml = renderComponent('home.summary', {
        summaryRowsHtml,
        countSelect,
        slots,
        sumBringBack: sumBringBack > 0 ? `${sumBringBack}` : '-',
        btcThuVeCalculated: `${btcThuVeCalculated}`,
        sumFine_color: (sumFine < 0 ? '#dc2626' : '#64748b'),
        sumFine_value: sumFine !== 0 ? `${sumFine}k` : '0k',
        dateStr: dJs,
        isYes_color: (isYes ? '#16a34a' : '#dc2626'),
        selected_isYes: (isYes ? 'selected' : ''),
        selected_not_isYes: (!isYes ? 'selected' : ''),
        quyCon_color: quyDuChuaDuTieuChi > 0 ? '#059669' : '#64748b',
        quyCon: quyDuChuaDuTieuChi > 0 ? `${quyDuChuaDuTieuChi}` : '0',
        sumThucThu: `${sumThucThu}`
      });

      targetContainer.innerHTML = colorizeHamText((matchesHtml || "") + (summaryTableHtml || ""));
    }
/* ▲▲▲ KẾT THÚC KHỐI [HOME-SUMMARY] ▲▲▲ */

/* ████████████████ MODULE SETTING · SETTING ████████████████ */
/* ▼▼▼ KHỐI [SETTING-DATES] · Thêm / sửa tên / xóa ngày ▼▼▼ BẮT ĐẦU */
    function addDateTab() {
      closeAllDropdowns();
      const dateStr = prompt("Nhập ngày đấu mới (VD: 28/9/26):");
      if (dateStr && !dates.includes(dateStr)) {
        dates.push(dateStr);
        matchesData[dateStr] = Array.from({ length: 5 }, (_, i) => ({
          id: i + 1, keoType: "normal", c1_p1: "", c1_p2: "", c2_p1: "", c2_p2: "", score1: "", score2: "", customWin: 5, customLose: -15
        }));
        dateKeoMode[dateStr] = "default";
        currentTab = dateStr;
        saveDataToFirestore();
      }
    }

    function renameCurrentDate() {
      closeAllDropdowns();
      const nonDateTabs = ["tonghop", "players", "minigame1", "minigame1_sub1", "minigame1_sub2", "minigame2", "minigame2_tour1", "minigame2_tour2"];
      if (nonDateTabs.includes(currentTab)) return alert("⚠ Không thể đổi tên tab này!");
      const oldDate = currentTab;
      const newDate = prompt(`Nhập tên mới cho ngày "${oldDate}":`, oldDate);
      if (newDate && newDate.trim() !== "" && newDate !== oldDate) {
        const trimmed = newDate.trim();
        if (dates.includes(trimmed)) return alert("⚠ Tên ngày này đã tồn tại!");
        const idx = dates.indexOf(oldDate);
        if (idx !== -1) dates[idx] = trimmed;
        matchesData[trimmed] = matchesData[oldDate];
        dateKeoMode[trimmed] = dateKeoMode[oldDate];
        delete matchesData[oldDate];
        delete dateKeoMode[oldDate];
        currentTab = trimmed;
        saveDataToFirestore();
      }
    }

    function deleteCurrentDate() {
      closeAllDropdowns();
      const nonDateTabs = ["tonghop", "players", "minigame1", "minigame1_sub1", "minigame1_sub2", "minigame2", "minigame2_tour1", "minigame2_tour2"];
      if (nonDateTabs.includes(currentTab)) return alert("⚠ Không thể xóa tab này!");
      const dateToDelete = currentTab;
      if (confirm(`❌ Bạn có chắc chắn muốn XÓA TOÀN BỘ dữ liệu ngày "${dateToDelete}"?`)) {
        dates = dates.filter(d => d !== dateToDelete);
        delete matchesData[dateToDelete];
        delete dateKeoMode[dateToDelete];
        currentTab = getClosestOrCurrentDate(dates);
        saveDataToFirestore();
      }
    }
/* ▲▲▲ KẾT THÚC KHỐI [SETTING-DATES] ▲▲▲ */
/* ▼▼▼ KHỐI [SETTING-EXCEL] · Xuất dữ liệu Excel ▼▼▼ BẮT ĐẦU */
    function exportToExcel() {
      closeAllDropdowns();
      let wb = XLSX.utils.book_new();

      dates.forEach(d => {
        let matches = matchesData[d] || [];
        let rows = matches.map((m, idx) => ({
          "Trận": idx + 1,
          "Loại kèo": m && m.keoType === "free" ? "Kèo tự do" : "Kèo thường",
          "Cặp 1 - VĐV 1": (m && m.c1_p1) || "",
          "Cặp 1 - VĐV 2": (m && m.c1_p2) || "",
          "Cặp 2 - VĐV 1": (m && m.c2_p1) || "",
          "Cặp 2 - VĐV 2": (m && m.c2_p2) || "",
          "Điểm 1": (m && m.score1) || "",
          "Điểm 2": (m && m.score2) || ""
        }));
        let ws = XLSX.utils.json_to_sheet(rows);
        XLSX.utils.book_append_sheet(wb, ws, String(d).replace(/\//g, "-"));
      });

      XLSX.writeFile(wb, `CLB_Pickleball_CMTD_ThongKe.xlsx`);
    }
/* ▲▲▲ KẾT THÚC KHỐI [SETTING-EXCEL] ▲▲▲ */
/* ▼▼▼ KHỐI [SETTING-JSON-BACKUP] · Sao lưu / phục hồi file JSON ▼▼▼ BẮT ĐẦU */
    function backupDataJSON() {
      closeAllDropdowns();
      const backupData = autoBackupMemory || {
        players, vdvs, dates, matchesData, dateKeoMode, paymentStatus,
        miniGame1Content, miniGame2Content, titlesConfig, mini1TeamA, mini1TeamB, mini1KeoMode, mini1Payment, mini1Sub1TeamA, mini1Sub1TeamB, mini1Sub1KeoMode, mini1Sub1Payment, miniGame1Sub1Matches, mini1Sub2TeamA, mini1Sub2TeamB, mini1Sub2KeoMode, mini1Sub2Payment, miniGame1Sub2Matches,
        miniGame1Matches, mini2PairsA, mini2PairsB, mini2MatchesA, mini2MatchesB, mini2Knockout,
        mini2Tour1Content, mini2Tour2Content, mini2KeoMode, mini2Payment,
        exportAt: new Date().toISOString()
      };

      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backupData, null, 2));
      const downloadAnchor = document.createElement('a');
      const dateTag = new Date().toISOString().slice(0, 10);
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `CMTD_Pickleball_AutoBackup_${dateTag}.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
    }

    function triggerRestoreJSON() {
      closeAllDropdowns();
      const input = document.getElementById('restoreFileInput');
      if (input) input.click();
    }

    function handleRestoreJSON(event) {
      const file = event && event.target && event.target.files ? event.target.files[0] : null;
      if (!file) return;

      const reader = new FileReader();
      reader.onload = function(e) {
        try {
          const data = JSON.parse(e.target.result);
          if (confirm("⚠️ Bạn có chắc muốn khôi phục dữ liệu từ file sao lưu này? Dữ liệu hiện tại sẽ bị thay thế!")) {
            if (data.players) players = data.players;
            if (data.vdvs) vdvs = data.vdvs;
            if (data.dates) dates = data.dates;
            if (data.matchesData) matchesData = data.matchesData;
            if (data.dateKeoMode) dateKeoMode = data.dateKeoMode;
            if (data.paymentStatus) paymentStatus = data.paymentStatus;
            if (data.miniGame1Content) miniGame1Content = data.miniGame1Content;
            if (data.miniGame2Content) miniGame2Content = data.miniGame2Content;
            if (data.titlesConfig) titlesConfig = Object.assign(titlesConfig, data.titlesConfig);
            if (data.mini1TeamA) mini1TeamA = data.mini1TeamA;
            if (data.mini1TeamB) mini1TeamB = data.mini1TeamB;
            if (data.mini1KeoMode) mini1KeoMode = data.mini1KeoMode;
            if (data.mini1Payment) mini1Payment = data.mini1Payment;
            if (data.mini1Sub1TeamA) mini1Sub1TeamA = data.mini1Sub1TeamA;
            if (data.mini1Sub1TeamB) mini1Sub1TeamB = data.mini1Sub1TeamB;
            if (data.mini1Sub1KeoMode) mini1Sub1KeoMode = data.mini1Sub1KeoMode;
            if (data.mini1Sub1Payment) mini1Sub1Payment = data.mini1Sub1Payment;
            if (data.miniGame1Sub1Matches) miniGame1Sub1Matches = data.miniGame1Sub1Matches;
            if (data.mini1Sub2TeamA) mini1Sub2TeamA = data.mini1Sub2TeamA;
            if (data.mini1Sub2TeamB) mini1Sub2TeamB = data.mini1Sub2TeamB;
            if (data.mini1Sub2KeoMode) mini1Sub2KeoMode = data.mini1Sub2KeoMode;
            if (data.mini1Sub2Payment) mini1Sub2Payment = data.mini1Sub2Payment;
            if (data.miniGame1Sub2Matches) miniGame1Sub2Matches = data.miniGame1Sub2Matches;
            if (data.mini2PairsA) mini2PairsA = data.mini2PairsA;
            if (data.mini2PairsB) mini2PairsB = data.mini2PairsB;
            if (data.mini2MatchesA) mini2MatchesA = data.mini2MatchesA;
            if (data.mini2MatchesB) mini2MatchesB = data.mini2MatchesB;
            if (data.mini2Knockout) {
              mini2Knockout = mergeKnockoutData(mini2Knockout, data.mini2Knockout);
            }
            if (data.mini2Tour1Content) mini2Tour1Content = data.mini2Tour1Content;
            if (data.mini2Tour2Content) mini2Tour2Content = data.mini2Tour2Content;
            if (data.mini2KeoMode) mini2KeoMode = data.mini2KeoMode;
            if (data.mini2Payment) mini2Payment = data.mini2Payment;

            syncVdvsFromPlayers();
            updateNavbarTitles();
            currentTab = getClosestOrCurrentDate(dates);
            saveDataToFirestore();
            alert("✅ Phục hồi dữ liệu thành công!");
          }
        } catch (err) {
          alert("❌ File sao lưu không hợp lệ hoặc bị lỗi!");
          console.error(err);
        }
      };
      reader.readAsText(file);
      event.target.value = '';
    }
/* ▲▲▲ KẾT THÚC KHỐI [SETTING-JSON-BACKUP] ▲▲▲ */

/* ████████████████ MODULE TONGHOP · TỔNG HỢP CÁC NGÀY (CHỈ KÈO TRUYỀN THỐNG) ████████████████ */
/* ▼▼▼ KHỐI [TONGHOP-MENU] · Danh sách ngày trong menu ▼▼▼ BẮT ĐẦU */
    function renderDatesMenu() {
      const container = document.getElementById("datesMenuList");
      if (!container) return;
      container.innerHTML = dates.map(d => renderComponent('tonghop.dates-menu-item', {
        if_currentTab_d_class: (currentTab === d ? 'number-pos font-bold' : ''), d
      })).join('');
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-MENU] ▲▲▲ */
/* ▼▼▼ KHỐI [TONGHOP-TAB] · Bảng Tổng Hợp Các Ngày (Chỉ tính kèo truyền thống) ▼▼▼ BẮT ĐẦU */
    function renderTongHopTab(container) {
      let activeDates = dates.filter(d => {
        const pStatus = paymentStatus[d];
        return (pStatus && typeof pStatus === 'object' && pStatus.btcNoteAdminOption === "YES");
      });

      if (activeDates.length === 0) {
        container.innerHTML = renderComponent('tonghop.tab-head-div-1');
        return;
      }

      let vdvDayTotals = {};
      let vdvRowKeoSum = {};
      const uniqueVdvs = Array.from(new Set(vdvs));

      uniqueVdvs.forEach(v => {
        vdvDayTotals[v] = {};
        vdvRowKeoSum[v] = 0;
        activeDates.forEach(d => { vdvDayTotals[v][d] = 0; });
      });

      let dayTotalsSum = {};
      activeDates.forEach(d => { dayTotalsSum[d] = 0; });

      activeDates.forEach(d => {
        const allMatches = Array.isArray(matchesData[d]) ? matchesData[d] : [];
        const normalMatchesOnly = allMatches.filter(m => m && m.keoType !== "free");
        const normalMode = dateKeoMode[d] || "default";

        let statsDay = {};
        uniqueVdvs.forEach(v => { statsDay[v] = { played: 0, total: 0 }; });

        normalMatchesOnly.forEach(m => {
          const s1 = parseInt(m.score1);
          const s2 = parseInt(m.score2);
          let { winAmt, loseAmt } = getKeoValues(normalMode, m);

          if (!isNaN(s1) && !isNaN(s2)) {
            const pair1 = [m.c1_p1, m.c1_p2].filter(Boolean);
            const pair2 = [m.c2_p1, m.c2_p2].filter(Boolean);

            let isHam = (s1 === 0 || s2 === 0);
            let effectiveWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
            let effectiveLose = isHam ? loseAmt * 2 : loseAmt;

            if (s1 > s2) {
              pair1.forEach(v => { if (statsDay[v]) { statsDay[v].played++; statsDay[v].total += effectiveWin; } });
              pair2.forEach(v => { if (statsDay[v]) { statsDay[v].played++; statsDay[v].total += effectiveLose; } });
            } else if (s2 > s1) {
              pair2.forEach(v => { if (statsDay[v]) { statsDay[v].played++; statsDay[v].total += effectiveWin; } });
              pair1.forEach(v => { if (statsDay[v]) { statsDay[v].played++; statsDay[v].total += effectiveLose; } });
            }
          }
        });

        const fineMapDay = getAbsentFineMap(d);
        uniqueVdvs.forEach(v => {
          if (Object.prototype.hasOwnProperty.call(fineMapDay, v)) {
            statsDay[v].total += fineMapDay[v];
            statsDay[v].absent = true;
          }
        });

        let btcThuVeCalculatedDay = 0;

        uniqueVdvs.forEach(v => {
          let st = statsDay[v];
          if (st.played > 0 || st.absent) {
            vdvDayTotals[v][d] = st.total;
            vdvRowKeoSum[v] += st.total;

            btcThuVeCalculatedDay += st.total;
          }
        });

        dayTotalsSum[d] = btcThuVeCalculatedDay;
      });

      let grandTotalAllDays = 0;

      let html = renderComponent('tonghop.tab-head', {
        activeDates_rows: (activeDates.map(d => `<th>NGÀY ${d}</th>`).join(''))
      });

      uniqueVdvs.forEach((v, index) => {
        let dayCells = activeDates.map(d => {
          let val = vdvDayTotals[v][d];
          let cls = val > 0 ? 'number-pos' : (val < 0 ? 'number-neg' : 'number-zero');
          let displayVal = val !== 0 ? (val > 0 ? `+${val}K` : `${val}K`) : '-';
          return `<td class="${cls}">${displayVal}</td>`;
        }).join('');

        let rowSum = vdvRowKeoSum[v];
        let totalCls = rowSum > 0 ? 'number-pos' : (rowSum < 0 ? 'number-neg' : 'number-zero');
        let vdvColor = VDV_COLORS[index % VDV_COLORS.length];

        html += renderComponent('tonghop.tab-head-tr-1', {
          vdvColor, v, dayCells, totalCls,
          rowSum_text: (rowSum !== 0 ? (rowSum > 0 ? `+${rowSum}K` : `${rowSum}K`) : '0K')
        });
      });

      let daySumCells = activeDates.map(d => {
        let val = dayTotalsSum[d];
        grandTotalAllDays += val;
        let cls = val < 0 ? 'number-neg' : (val > 0 ? 'number-pos' : 'number-zero');
        return renderComponent('tonghop.tab-head-td-1', {
          cls, val_text: (val !== 0 ? (val > 0 ? `+${val}K` : `${val}K`) : '0K')
        });
      }).join('');

      let grandTotalCls = grandTotalAllDays < 0 ? 'number-neg' : (grandTotalAllDays > 0 ? 'number-pos' : 'number-zero');

      html += renderComponent('tonghop.tab-head-tr-2', {
        daySumCells, grandTotalCls,
        grandTotalAllDays_text: (grandTotalAllDays !== 0 ? (grandTotalAllDays > 0 ? `+${grandTotalAllDays}K` : `${grandTotalAllDays}K`) : '0K')
      });

      container.innerHTML = html;
    }
/* ▲▲▲ KẾT THÚC KHỐI [TONGHOP-TAB] ▲▲▲ */

/* ████████████████ MODULE MINIGAME · MINIGAME - DÙNG CHUNG ████████████████ */
/* ▼▼▼ KHỐI [MINIGAME-COMMON-DATA] · Dữ liệu chung ▼▼▼ BẮT ĐẦU */
    let miniGame1Content = "Lịch Thi Đấu Team A & Team B Xoay V vòng.";
    let miniGame2Content = "Giải đấu Chia 2 Bảng A & B Thi đấu vòng tròn.";
    let activeGameEditing = 1;
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME-COMMON-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME-COMMON-FUNCS] · Hộp thoại thể lệ + kèo ▼▼▼ BẮT ĐẦU */
    function openGameModal(gameId) {
      closeAllDropdowns();
      activeGameEditing = gameId;
      const titleEl = document.getElementById("gameModalTitle");
      const inputEl = document.getElementById("gameContentInput");
      const modalEl = document.getElementById("gameModal");
      if (titleEl) titleEl.innerText = `Chỉnh Sửa Mini Game ${gameId}`;
      if (inputEl) inputEl.value = gameId === 1 ? miniGame1Content : miniGame2Content;
      if (modalEl) modalEl.classList.add("show");
    }

    function closeGameModal() {
      const modalEl = document.getElementById("gameModal");
      if (modalEl) modalEl.classList.remove("show");
    }

    function saveGameContent() {
      const inputEl = document.getElementById("gameContentInput");
      const val = inputEl ? inputEl.value : "";
      if (activeGameEditing === 1) miniGame1Content = val;
      else miniGame2Content = val;
      saveDataToFirestore();
      closeGameModal();
    }

    function getMiniKeoValues(mode, matchObj) {
      let winAmt = 5, loseAmt = -15;
      if (mode === "k25") { winAmt = 0; loseAmt = -25; }
      else if (mode === "no_keo") { winAmt = 0; loseAmt = 0; }
      else if (mode === "free") {
        winAmt = matchObj && matchObj.customWin !== undefined ? parseInt(matchObj.customWin) : 5;
        loseAmt = matchObj && matchObj.customLose !== undefined ? parseInt(matchObj.customLose) : -15;
      }
      return { winAmt, loseAmt };
    }

    function renderKeoSelectDropdown(currentMode, onChangeFuncStr) {
      return renderComponent('common.keo-select', {
        onChangeFuncStr,
        selected_currentMode_default: (currentMode === 'default' ? 'selected' : ''),
        selected_currentMode_k25: (currentMode === 'k25' ? 'selected' : ''),
        selected_currentMode_no_keo: (currentMode === 'no_keo' ? 'selected' : ''),
        selected_currentMode_free: (currentMode === 'free' ? 'selected' : '')
      });
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME-COMMON-FUNCS] ▲▲▲ */

/* ████████████████ MODULE MINIGAME1 · MINIGAME 1 ████████████████ */
/* ▼▼▼ KHỐI [MINIGAME1-TEAM-DATA] ▼▼▼ BẮT ĐẦU */
    let mini1TeamA = ["Tiến Thọ", "Long Diễn", "Phú Mỗ", "Hà Giấy", "Tuấn La", "Châu Sĩ", "Vân Đình", "Cẩm Ly", "Minh Hạnh"];
    let mini1TeamB = ["Trí Đỏ", "Thành Sóc", "Dũng Ngạc", "Lợi Trí", "Điền Chèm", "Quỳnh Cool", "Hải Hà", "Minh Vượng"];
    let mini1KeoMode = "default";
    let mini1Payment = {};
    let miniGame1Matches = [];

    const DEFAULT_MINI1_DATA = [
      { id: 1, category: "Nam xoay vòng", a1: "Tiến Thọ", a2: "Long Diễn", scoreA: "8", scoreB: "11", b1: "Trí Đỏ", b2: "Thành Sóc", customWin: 5, customLose: -15 },
      { id: 2, category: "Nam xoay vòng", a1: "Phú Mỗ", a2: "Hà Giấy", scoreA: "5", scoreB: "11", b1: "Dũng Ngạc", b2: "Lợi Trí", customWin: 5, customLose: -15 },
      { id: 3, category: "Nam xoay vòng", a1: "Tuấn La", a2: "Châu Sĩ", scoreA: "6", scoreB: "11", b1: "Điền Chèm", b2: "Thành Sóc", customWin: 5, customLose: -15 }
    ];
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-TEAM-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-TEAM-FUNCS] ▼▼▼ BẮT ĐẦU */
    function toggleMini1Payment(payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
        return;
      }
      mini1Payment[payKey] = !mini1Payment[payKey];
      saveDataToFirestore();
      renderCurrentTab();
    }

    function addMini1Match() {
      const newId = miniGame1Matches.length + 1;
      miniGame1Matches.push({
        id: newId, category: "Trận tự chọn", a1: "", a2: "", scoreA: "", scoreB: "", b1: "", b2: "", customWin: 5, customLose: -15
      });
      saveDataToFirestore();
      renderCurrentTab();
    }

    function deleteMini1Match(index) {
      if (confirm(`Bạn có chắc muốn xóa Trận ${index + 1} khỏi Mini Game 1?`)) {
        miniGame1Matches.splice(index, 1);
        miniGame1Matches.forEach((m, idx) => m.id = idx + 1);
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function addMini1Vdv(team) {
      const vdvName = prompt(`Nhập tên VĐV thêm vào Team ${team}:`);
      if (vdvName && vdvName.trim() !== "") {
        const name = vdvName.trim();
        if (team === 'A') {
          if (mini1TeamB.includes(name)) return alert("⚠️ VĐV này đã có trong Team B!");
          if (!mini1TeamA.includes(name)) mini1TeamA.push(name);
        } else {
          if (mini1TeamA.includes(name)) return alert("⚠️ VĐV này đã có trong Team A!");
          if (!mini1TeamB.includes(name)) mini1TeamB.push(name);
        }
        if (!vdvs.includes(name)) {
          players.push({ id: players.length + 1, name: name, gender: "Nam" });
          syncVdvsFromPlayers();
        }
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function editMini1Vdv(team, oldName) {
      const newName = prompt(`Sửa tên VĐV "${oldName}":`, oldName);
      if (newName && newName.trim() !== "" && newName.trim() !== oldName) {
        const trimmed = newName.trim();
        if (team === 'A') {
          let idx = mini1TeamA.indexOf(oldName);
          if (idx !== -1) mini1TeamA[idx] = trimmed;
        } else {
          let idx = mini1TeamB.indexOf(oldName);
          if (idx !== -1) mini1TeamB[idx] = trimmed;
        }
        miniGame1Matches.forEach(m => {
          if (m.a1 === oldName) m.a1 = trimmed;
          if (m.a2 === oldName) m.a2 = trimmed;
          if (m.b1 === oldName) m.b1 = trimmed;
          if (m.b2 === oldName) m.b2 = trimmed;
        });
        let pObj = players.find(p => p.name === oldName);
        if (pObj) pObj.name = trimmed;
        syncVdvsFromPlayers();
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function removeMini1Vdv(team, name) {
      if (confirm(`Xóa VĐV ${name} khỏi Team ${team}?`)) {
        if (team === 'A') mini1TeamA = mini1TeamA.filter(v => v !== name);
        else mini1TeamB = mini1TeamB.filter(v => v !== name);
        miniGame1Matches.forEach(m => {
          if (m.a1 === name) m.a1 = "";
          if (m.a2 === name) m.a2 = "";
          if (m.b1 === name) m.b1 = "";
          if (m.b2 === name) m.b2 = "";
        });
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function moveMini1Vdv(team, index, direction) {
      let list = team === 'A' ? mini1TeamA : mini1TeamB;
      let targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      let temp = list[index];
      list[index] = list[targetIdx];
      list[targetIdx] = temp;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function updateMini1Score(index, field, val) {
      miniGame1Matches[index][field] = val;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function updateMini1Vdv(index, field, val) {
      miniGame1Matches[index][field] = val;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function changeMini1KeoMode(mode) {
      mini1KeoMode = mode;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function updateMini1MatchKeo(idx, field, val) {
      if (miniGame1Matches[idx]) {
        miniGame1Matches[idx][field] = val;
        saveDataToFirestore();
        renderCurrentTab();
      }
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-TEAM-FUNCS] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-TEAM-TAB] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame1Tab(container) {
      let wincountA = 0, wincountB = 0, totalScoreA = 0, totalScoreB = 0, matchesPlayedCount = 0;

      miniGame1Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        if (!isNaN(sA) && !isNaN(sB)) {
          matchesPlayedCount++;
          totalScoreA += sA;
          totalScoreB += sB;
          if (sA > sB) wincountA++;
          else if (sB > sA) wincountB++;
        }
      });

      const totalMatches = miniGame1Matches.length;
      const isCompletedAll = (matchesPlayedCount === totalMatches && totalMatches > 0);
      let statusA = "", statusB = "";

      if (wincountA > wincountB) {
        statusA = isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusB = isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else if (wincountB > wincountA) {
        statusB = isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusA = isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else {
        statusA = isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
        statusB = isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
      }

      let allMini1Vdvs = Array.from(new Set([...mini1TeamA, ...mini1TeamB]));
      let mini1Stats = {};
      allMini1Vdvs.forEach(v => { mini1Stats[v] = { played: 0, winK: 0, loseK: 0, total: 0 }; });

      miniGame1Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        let { winAmt, loseAmt } = getMiniKeoValues(mini1KeoMode, m);

        if (!isNaN(sA) && !isNaN(sB)) {
          let teamAPair = [m.a1, m.a2].filter(Boolean);
          let teamBPair = [m.b1, m.b2].filter(Boolean);
          let isHam = (sA === 0 || sB === 0);
          let effWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          let effLose = isHam ? loseAmt * 2 : loseAmt;

          if (sA > sB) {
            teamAPair.forEach(v => { if (mini1Stats[v]) { mini1Stats[v].played++; mini1Stats[v].winK += effWin; mini1Stats[v].total += effWin; } });
            teamBPair.forEach(v => { if (mini1Stats[v]) { mini1Stats[v].played++; mini1Stats[v].loseK += effLose; mini1Stats[v].total += effLose; } });
          } else if (sB > sA) {
            teamBPair.forEach(v => { if (mini1Stats[v]) { mini1Stats[v].played++; mini1Stats[v].winK += effWin; mini1Stats[v].total += effWin; } });
            teamAPair.forEach(v => { if (mini1Stats[v]) { mini1Stats[v].played++; mini1Stats[v].loseK += effLose; mini1Stats[v].total += effLose; } });
          }
        }
      });

      let sumBringBack1 = 0, sumThucThu1 = 0, sumAmThucTe1 = 0;
      let summaryRowsHtml1 = "";

      allMini1Vdvs.forEach(v => {
        const st = mini1Stats[v];
        if (st && st.played > 0) {
          const payKey = `mini1_${v}`;
          const isPaid = mini1Payment[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack1 += bringBack; }
          if (st.total < 0) { sumAmThucTe1 += st.total; if (isPaid) sumThucThu1 += Math.abs(st.total); }

          let noteText = "";
          if (st.total < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
          } else if (st.total > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận quỹ";
          }

          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";

          summaryRowsHtml1 += renderComponent('minigame1.team-tab-tr-1', {
            vColor, v, st_played: st.played,
            if_st_winK_0: (st.winK > 0 ? `+${st.winK}` : ''),
            if_st_loseK_0: (st.loseK < 0 ? st.loseK : ''),
            if_bringBack_0: (bringBack > 0 ? `+${bringBack}` : ''),
            if_st_total_0_class: (st.total < 0 ? 'number-neg' : (st.total > 0 ? 'number-pos' : 'number-zero')),
            st_total: (st.total > 0 ? `+${st.total}` : st.total),
            checkboxClass, if_isPaid: (isPaid ? 'checked' : ''), payKey,
            if_isAdminVerified: (isAdminVerified ? '' : 'Cần đăng nhập Admin'), noteText
          });
        }
      });

      let btcThuVeCalculated1 = sumAmThucTe1 + sumBringBack1;
      let quyCon1 = sumThucThu1 - Math.abs(btcThuVeCalculated1);

      let html = renderComponent('minigame1.team-tab', {
        matchesPlayedCount, totalMatches, wincountA, totalScoreA,
        diffClass_totalScoreA: ((totalScoreA - totalScoreB) > 0 ? 'number-pos' : ((totalScoreA - totalScoreB) < 0 ? 'number-neg' : 'number-zero')),
        diffText_totalScoreA: ((totalScoreA - totalScoreB) > 0 ? `+${totalScoreA - totalScoreB}` : (totalScoreA - totalScoreB)),
        statusA, wincountB, totalScoreB,
        diffClass_totalScoreB: ((totalScoreB - totalScoreA) > 0 ? 'number-pos' : ((totalScoreB - totalScoreA) < 0 ? 'number-neg' : 'number-zero')),
        diffText_totalScoreB: ((totalScoreB - totalScoreA) > 0 ? `+${totalScoreB - totalScoreA}` : (totalScoreB - totalScoreA)),
        statusB,
        mini1TeamA_length: mini1TeamA.length,
        mini1TeamA_rows: (mini1TeamA.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#15803d';
          return renderComponent('minigame1.team-tab-div-1', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        mini1TeamB_length: mini1TeamB.length,
        mini1TeamB_rows: (mini1TeamB.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#0369a1';
          return renderComponent('minigame1.team-tab-div-2', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        titlesConfig_subMini1: titlesConfig.subMini1,
        renderKeoSelectDropdown: (renderKeoSelectDropdown(mini1KeoMode, 'changeMini1KeoMode')),
        freeKeoHeader: (mini1KeoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        miniGame1Matches_rows: (mini1TeamA.length > 0 && mini1TeamB.length > 0 ? miniGame1Matches.map((m, idx) => {
          let sA = parseInt(m.scoreA);
          let sB = parseInt(m.scoreB);
          let resText = "-";
          let matchStatusHtml = renderComponent('minigame1.team-tab-span-5');

          if (!isNaN(sA) && !isNaN(sB)) {
            matchStatusHtml = renderComponent('minigame1.team-tab-span-6');
            if (sA > sB) resText = "<span class='number-pos'>Đội A</span>";
            else if (sB > sA) resText = "<span style='color:#0284c7; font-weight:bold;'>Đội B</span>";
            else resText = "Hòa";
          }

          const colorA1 = m.a1 ? VDV_COLORS[vdvs.indexOf(m.a1) % VDV_COLORS.length] : "#334155";
          const colorA2 = m.a2 ? VDV_COLORS[vdvs.indexOf(m.a2) % VDV_COLORS.length] : "#334155";
          const colorB1 = m.b1 ? VDV_COLORS[vdvs.indexOf(m.b1) % VDV_COLORS.length] : "#334155";
          const colorB2 = m.b2 ? VDV_COLORS[vdvs.indexOf(m.b2) % VDV_COLORS.length] : "#334155";

          let customKeoCell1 = "";
          if (mini1KeoMode === 'free') {
            customKeoCell1 = renderComponent('minigame1.team-tab-td-1', {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }

          return renderComponent('minigame1.team-tab-tr-2', {
            idx, m_id: m.id, m_category: m.category, colorA1,
            generateVdvOptionsHtml_m_a1_mini1TeamA: (generateVdvOptionsHtml(m.a1, mini1TeamA)),
            colorA2, generateVdvOptionsHtml_m_a2_mini1TeamA: (generateVdvOptionsHtml(m.a2, mini1TeamA)),
            m_scoreA: (m.scoreA ?? ''), m_scoreB: (m.scoreB ?? ''), colorB1,
            generateVdvOptionsHtml_m_b1_mini1TeamB: (generateVdvOptionsHtml(m.b1, mini1TeamB)),
            colorB2, generateVdvOptionsHtml_m_b2_mini1TeamB: (generateVdvOptionsHtml(m.b2, mini1TeamB)),
            customKeoCell1, matchStatusHtml, resText
          });
        }).join('') : ''),
        summaryRowsHtml1,
        sumBringBack1: (sumBringBack1 > 0 ? `+${sumBringBack1}` : sumBringBack1),
        btcThuVeCalculated1: (btcThuVeCalculated1 > 0 ? `+${btcThuVeCalculated1}` : btcThuVeCalculated1),
        sumThucThu1,
        quyCon1: (quyCon1 > 0 ? `+${quyCon1}` : quyCon1)
      });

      container.innerHTML = colorizeHamText(html);
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-TEAM-TAB] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB1-DATA] ▼▼▼ BẮT ĐẦU */
    let mini1Sub1TeamA = ["Tuấn La", "Phú Mỗ", "Tiến Thọ", "Châu Sĩ", "Long Diễn", "Vân Đình", "Minh Hạnh", "Cẩm Ly"];
    let mini1Sub1TeamB = ["Thành Sóc", "Trường Giang", "Trí Đỏ", "Lợi Trí", "Thanh Đàm", "Gà Tre", "Minh Vượng", "Hải Hà"];
    let mini1Sub1KeoMode = "default";
    let mini1Sub1Payment = {};
    let miniGame1Sub1Matches = [];
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB1-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB1-FUNCS] ▼▼▼ BẮT ĐẦU */
    function generateDynamicSub1Matches() {
      let malesA = mini1Sub1TeamA.filter(name => {
        let p = players.find(x => x.name === name);
        return p ? p.gender === 'Nam' : true;
      });
      let femalesA = mini1Sub1TeamA.filter(name => !malesA.includes(name));

      let malesB = mini1Sub1TeamB.filter(name => {
        let p = players.find(x => x.name === name);
        return p ? p.gender === 'Nam' : true;
      });
      let femalesB = mini1Sub1TeamB.filter(name => !malesB.includes(name));

      while (malesA.length < 5) malesA.push(""); if (malesA.length > 5) malesA = malesA.slice(0, 5);
      while (femalesA.length < 3) femalesA.push(""); if (femalesA.length > 3) femalesA = femalesA.slice(0, 3);
      while (malesB.length < 5) malesB.push(""); if (malesB.length > 5) malesB = malesB.slice(0, 5);
      while (femalesB.length < 3) femalesB.push(""); if (femalesB.length > 3) femalesB = femalesB.slice(0, 3);

      let templateRaw = [
        { cat: "Đôi Nam Nữ", a1: malesA[0], a2: femalesA[0], b1: malesB[0], b2: femalesB[0] },
        { cat: "Đôi Nam Nữ", a1: malesA[1], a2: femalesA[1], b1: malesB[1], b2: femalesB[1] },
        { cat: "Đôi Nam",     a1: malesA[2], a2: femalesA[3], b1: malesB[2], b2: femalesB[3] },
        { cat: "Đôi Nam",     a1: malesA[0], a2: femalesA[4], b1: malesB[0], b2: femalesB[4] },
        { cat: "Đôi Nam Nữ", a1: malesA[2], a2: femalesA[2], b1: malesB[2], b2: femalesB[2] },
        { cat: "Đôi Nam Nữ", a1: malesA[3], a2: femalesA[0], b1: malesB[3], b2: femalesB[0] },
        { cat: "Đôi Nam",     a1: malesA[1], a2: femalesA[2], b1: malesB[1], b2: femalesB[2] },
        { cat: "Đôi Nam Nữ", a1: malesA[4], a2: femalesA[1], b1: malesB[4], b2: femalesB[1] },
        { cat: "Đôi Nam",     a1: malesA[0], a2: femalesA[3], b1: malesB[0], b2: femalesB[3] },
        { cat: "Đôi Nam Nữ", a1: malesA[1], a2: femalesA[2], b1: malesB[1], b2: femalesB[2] },
        { cat: "Đôi Nam Nữ", a1: malesA[0], a2: femalesA[1], b1: malesB[0], b2: femalesB[1] },
        { cat: "Đôi Nam",     a1: malesA[2], a2: femalesA[4], b1: malesB[2], b2: femalesB[4] },
        { cat: "Đôi Nam Nữ", a1: malesA[3], a2: femalesA[2], b1: malesB[3], b2: femalesB[2] },
        { cat: "Đôi Nam Nữ", a1: malesA[1], a2: femalesA[0], b1: malesB[1], b2: femalesB[0] },
        { cat: "Đôi Nam",     a1: malesA[0], a2: femalesA[1], b1: malesB[0], b2: femalesB[1] },
        { cat: "Đôi Nam Nữ", a1: malesA[4], a2: femalesA[0], b1: malesB[4], b2: femalesB[0] },
        { cat: "Đôi Nam",     a1: malesA[3], a2: femalesA[4], b1: malesB[3], b2: femalesB[4] },
        { cat: "Đôi Nam Nữ", a1: malesA[2], a2: femalesA[1], b1: malesB[2], b2: femalesB[1] },
        { cat: "Đôi Nam",     a1: malesA[0], a2: femalesA[2], b1: malesB[0], b2: femalesB[2] },
        { cat: "Đôi Nam Nữ", a1: malesA[1], a2: femalesA[2], b1: malesB[1], b2: femalesB[2] },
        { cat: "Đôi Nam",     a1: malesA[3], a2: femalesA[1], b1: malesB[3], b2: femalesB[1] }
      ];

      miniGame1Sub1Matches = templateRaw.map((t, idx) => {
        let existing = miniGame1Sub1Matches[idx];
        return {
          id: idx + 1,
          category: t.cat,
          a1: existing && existing.a1 !== undefined ? existing.a1 : t.a1,
          a2: existing && existing.a2 !== undefined ? existing.a2 : t.a2,
          scoreA: existing ? existing.scoreA : "",
          scoreB: existing ? existing.scoreB : "",
          b1: existing && existing.b1 !== undefined ? existing.b1 : t.b1,
          b2: existing && existing.b2 !== undefined ? existing.b2 : t.b2,
          customWin: existing ? (existing.customWin !== undefined ? existing.customWin : 5) : 5,
          customLose: existing ? (existing.customLose !== undefined ? existing.customLose : -15) : -15
        };
      });
    }

    function toggleSub1Payment(payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
        return;
      }
      mini1Sub1Payment[payKey] = !mini1Sub1Payment[payKey];
      saveDataToFirestore();
      renderCurrentTab();
    }

    function changeSub1KeoMode(mode) {
      mini1Sub1KeoMode = mode;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function updateSub1MatchKeo(idx, field, val) {
      if (miniGame1Sub1Matches[idx]) {
        miniGame1Sub1Matches[idx][field] = val;
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function updateSub1MatchVdv(idx, field, val) {
      if (miniGame1Sub1Matches[idx]) {
        miniGame1Sub1Matches[idx][field] = val;
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function addSub1Vdv(team) {
      const vdvName = prompt(`Nhập tên VĐV thêm vào Team ${team}:`);
      if (vdvName && vdvName.trim() !== "") {
        const name = vdvName.trim();
        if (team === 'A') {
          if (mini1Sub1TeamB.includes(name)) return alert("⚠️ VĐV này đã có trong Team B!");
          if (!mini1Sub1TeamA.includes(name)) mini1Sub1TeamA.push(name);
        } else {
          if (mini1Sub1TeamA.includes(name)) return alert("⚠️ VĐV này đã có trong Team A!");
          if (!mini1Sub1TeamB.includes(name)) mini1Sub1TeamB.push(name);
        }
        if (!vdvs.includes(name)) {
          players.push({ id: players.length + 1, name: name, gender: "Nam" });
          syncVdvsFromPlayers();
        }
        generateDynamicSub1Matches();
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function editSub1Vdv(team, oldName) {
      const newName = prompt(`Sửa tên VĐV "${oldName}":`, oldName);
      if (newName && newName.trim() !== "" && newName.trim() !== oldName) {
        const trimmed = newName.trim();
        if (team === 'A') {
          let idx = mini1Sub1TeamA.indexOf(oldName);
          if (idx !== -1) mini1Sub1TeamA[idx] = trimmed;
        } else {
          let idx = mini1Sub1TeamB.indexOf(oldName);
          if (idx !== -1) mini1Sub1TeamB[idx] = trimmed;
        }
        let pObj = players.find(p => p.name === oldName);
        if (pObj) pObj.name = trimmed;
        syncVdvsFromPlayers();
        generateDynamicSub1Matches();
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function removeSub1Vdv(team, name) {
      if (confirm(`Xóa VĐV ${name} khỏi Team ${team}?`)) {
        if (team === 'A') mini1Sub1TeamA = mini1Sub1TeamA.filter(v => v !== name);
        else mini1Sub1TeamB = mini1Sub1TeamB.filter(v => v !== name);
        generateDynamicSub1Matches();
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function moveSub1Vdv(team, index, direction) {
      let list = team === 'A' ? mini1Sub1TeamA : mini1Sub1TeamB;
      let targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      let temp = list[index];
      list[index] = list[targetIdx];
      list[targetIdx] = temp;
      generateDynamicSub1Matches();
      saveDataToFirestore();
      renderCurrentTab();
    }

    function updateSub1Field(idx, field, val) {
      miniGame1Sub1Matches[idx][field] = val;
      saveDataToFirestore();
      renderCurrentTab();
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB1-FUNCS] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB1-TAB] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame1Sub1Tab(container) {
      generateDynamicSub1Matches();

      let winA = 0, winB = 0, scoreAAll = 0, scoreBAll = 0, playedCount = 0;

      miniGame1Sub1Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        if (!isNaN(sA) && !isNaN(sB)) {
          playedCount++;
          scoreAAll += sA;
          scoreBAll += sB;
          if (sA > sB) winA++;
          else if (sB > sA) winB++;
        }
      });

      const totalM = miniGame1Sub1Matches.length;
      const isCompletedAll = (playedCount === totalM && totalM > 0);
      let statusA = "", statusB = "";

      if (winA > winB) {
        statusA = isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusB = isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else if (winB > winA) {
        statusB = isCompletedAll ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusA = isCompletedAll ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else {
        statusA = isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
        statusB = isCompletedAll ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
      }

      let allSub1Vdvs = Array.from(new Set([...mini1Sub1TeamA, ...mini1Sub1TeamB]));
      let sub1Stats = {};
      allSub1Vdvs.forEach(v => { sub1Stats[v] = { played: 0, winK: 0, loseK: 0, total: 0 }; });

      miniGame1Sub1Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        let { winAmt, loseAmt } = getMiniKeoValues(mini1Sub1KeoMode, m);

        if (!isNaN(sA) && !isNaN(sB)) {
          let teamAPair = [m.a1, m.a2].filter(Boolean);
          let teamBPair = [m.b1, m.b2].filter(Boolean);
          let isHam = (sA === 0 || sB === 0);
          let effWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          let effLose = isHam ? loseAmt * 2 : loseAmt;

          if (sA > sB) {
            teamAPair.forEach(v => { if (sub1Stats[v]) { sub1Stats[v].played++; sub1Stats[v].winK += effWin; sub1Stats[v].total += effWin; } });
            teamBPair.forEach(v => { if (sub1Stats[v]) { sub1Stats[v].played++; sub1Stats[v].loseK += effLose; sub1Stats[v].total += effLose; } });
          } else if (sB > sA) {
            teamBPair.forEach(v => { if (sub1Stats[v]) { sub1Stats[v].played++; sub1Stats[v].winK += effWin; sub1Stats[v].total += effWin; } });
            teamAPair.forEach(v => { if (sub1Stats[v]) { sub1Stats[v].played++; sub1Stats[v].loseK += effLose; sub1Stats[v].total += effLose; } });
          }
        }
      });

      let sumBringBack = 0, sumThucThu = 0, sumAmThucTe = 0;
      let summaryRowsHtml = "";

      allSub1Vdvs.forEach(v => {
        const st = sub1Stats[v];
        if (st && st.played > 0) {
          const payKey = `sub1_${v}`;
          const isPaid = mini1Sub1Payment[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack += bringBack; }
          if (st.total < 0) { sumAmThucTe += st.total; if (isPaid) sumThucThu += Math.abs(st.total); }

          let noteText = "";
          if (st.total < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
          } else if (st.total > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận quỹ";
          }

          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";

          summaryRowsHtml += renderComponent('minigame1.sub1-tab-tr-1', {
            vColor, v, st_played: st.played,
            if_st_winK_0: (st.winK > 0 ? `+${st.winK}` : ''),
            if_st_loseK_0: (st.loseK < 0 ? st.loseK : ''),
            if_bringBack_0: (bringBack > 0 ? `+${bringBack}` : ''),
            if_st_total_0_class: (st.total < 0 ? 'number-neg' : (st.total > 0 ? 'number-pos' : 'number-zero')),
            st_total: (st.total > 0 ? `+${st.total}` : st.total),
            checkboxClass, if_isPaid: (isPaid ? 'checked' : ''), payKey,
            if_isAdminVerified: (isAdminVerified ? '' : 'Cần đăng nhập Admin'), noteText
          });
        }
      });

      let btcThuVeCalculated = sumAmThucTe + sumBringBack;
      let quyCon = sumThucThu - Math.abs(btcThuVeCalculated);

      let html = renderComponent('minigame1.sub1-tab', {
        titlesConfig_subSub1: titlesConfig.subSub1,
        playedCount, totalM, winA, scoreAAll,
        diffClass_scoreAAll: ((scoreAAll - scoreBAll) > 0 ? 'number-pos' : ((scoreAAll - scoreBAll) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreAAll: ((scoreAAll - scoreBAll) > 0 ? `+${scoreAAll - scoreBAll}` : (scoreAAll - scoreBAll)),
        statusA, winB, scoreBAll,
        diffClass_scoreBAll: ((scoreBAll - scoreAAll) > 0 ? 'number-pos' : ((scoreBAll - scoreAAll) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreBAll: ((scoreBAll - scoreAAll) > 0 ? `+${scoreBAll - scoreAAll}` : (scoreBAll - scoreAAll)),
        statusB,
        mini1Sub1TeamA_length: mini1Sub1TeamA.length,
        mini1Sub1TeamA_rows: (mini1Sub1TeamA.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#15803d';
          return renderComponent('minigame1.sub1-tab-div-1', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        mini1Sub1TeamB_length: mini1Sub1TeamB.length,
        mini1Sub1TeamB_rows: (mini1Sub1TeamB.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#0369a1';
          return renderComponent('minigame1.sub1-tab-div-2', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        renderKeoSelectDropdown: (renderKeoSelectDropdown(mini1Sub1KeoMode, 'changeSub1KeoMode')),
        freeKeoHeader: (mini1Sub1KeoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        miniGame1Sub1Matches_rows: (mini1Sub1TeamA.length > 0 && mini1Sub1TeamB.length > 0 ? miniGame1Sub1Matches.map((m, idx) => {
          let sA = parseInt(m.scoreA);
          let sB = parseInt(m.scoreB);
          let resText = "-";
          let matchStatusHtml = renderComponent('minigame1.sub1-tab-span-5');

          if (!isNaN(sA) && !isNaN(sB)) {
            matchStatusHtml = renderComponent('minigame1.sub1-tab-span-6');
            if (sA > sB) resText = "<span class='number-pos'>Đội A</span>";
            else if (sB > sA) resText = "<span style='color:#0284c7; font-weight:bold;'>Đội B</span>";
            else resText = "Hòa";
          }

          const colorA1 = m.a1 ? VDV_COLORS[vdvs.indexOf(m.a1) % VDV_COLORS.length] : "#334155";
          const colorA2 = m.a2 ? VDV_COLORS[vdvs.indexOf(m.a2) % VDV_COLORS.length] : "#334155";
          const colorB1 = m.b1 ? VDV_COLORS[vdvs.indexOf(m.b1) % VDV_COLORS.length] : "#334155";
          const colorB2 = m.b2 ? VDV_COLORS[vdvs.indexOf(m.b2) % VDV_COLORS.length] : "#334155";

          let customKeoCell = "";
          if (mini1Sub1KeoMode === 'free') {
            customKeoCell = renderComponent('minigame1.sub1-tab-td-1', {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }

          return renderComponent('minigame1.sub1-tab-tr-2', {
            m_id: m.id, m_category: m.category, colorA1, idx,
            generateVdvOptionsHtml_m_a1_mini1Sub1TeamA: (generateVdvOptionsHtml(m.a1, mini1Sub1TeamA)),
            colorA2, generateVdvOptionsHtml_m_a2_mini1Sub1TeamA: (generateVdvOptionsHtml(m.a2, mini1Sub1TeamA)),
            m_scoreA: (m.scoreA ?? ''), m_scoreB: (m.scoreB ?? ''), colorB1,
            generateVdvOptionsHtml_m_b1_mini1Sub1TeamB: (generateVdvOptionsHtml(m.b1, mini1Sub1TeamB)),
            colorB2, generateVdvOptionsHtml_m_b2_mini1Sub1TeamB: (generateVdvOptionsHtml(m.b2, mini1Sub1TeamB)),
            customKeoCell, matchStatusHtml, resText
          });
        }).join('') : ''),
        summaryRowsHtml,
        sumBringBack: (sumBringBack > 0 ? `+${sumBringBack}` : sumBringBack),
        btcThuVeCalculated: (btcThuVeCalculated > 0 ? `+${btcThuVeCalculated}` : btcThuVeCalculated),
        sumThucThu,
        quyCon: (quyCon > 0 ? `+${quyCon}` : quyCon)
      });

      container.innerHTML = colorizeHamText(html);
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB1-TAB] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB2-DATA] ▼▼▼ BẮT ĐẦU */
    const minigame2010Matches = [
      { id: 1, code: "M01", teamAKey: "nam_1", teamBKey: "nam_2", type: "Nam - Nam", group: "Nam Cao" },
      { id: 2, code: "M02", teamAKey: "nu_1", teamBKey: "nu_2", type: "Nữ - Nữ (Đơn)", group: "Nữ Đơn" },
      { id: 3, code: "M03", teamAKey: "nam_3", teamBKey: "nam_3", type: "Nam - Nam", group: "Nam Cân" },
      { id: 4, code: "M04", teamAKey: "nam_4", teamBKey: "nam_5", type: "Nam - Nam", group: "Nam Thấp" },
      { id: 5, code: "M05", teamAKey: "nam_1", teamBKey: "nam_3", type: "Nam - Nam", group: "Nam Cao" },
      { id: 6, code: "M06", teamAKey: "nu_1", teamBKey: "nam_1", type: "Nam - Nữ", group: "Hỗn Hợp" },
      { id: 7, code: "M07", teamAKey: "nam_2", teamBKey: "nam_4", type: "Nam - Nam", group: "Chéo Hạng" },
      { id: 8, code: "M08", teamAKey: "nu_2_doi", teamBKey: "nu_1_doi", type: "Nữ - Nữ (Đôi)", group: "Nữ Đôi" },
      { id: 9, code: "M09", teamAKey: "nam_3", teamBKey: "nam_5", type: "Nam - Nam", group: "Chéo Hạng" },
      { id: 10, code: "M10", teamAKey: "nam_1", teamBKey: "nam_2", type: "Nam - Nam", group: "Nam Cao" },
      { id: 11, code: "M11", teamAKey: "nam_4", teamBKey: "nam_4", type: "Nam - Nam", group: "Nam Thấp" },
      { id: 12, code: "M12", teamAKey: "nu_2", teamBKey: "nam_3", type: "Nam - Nữ", group: "Hỗn Hợp" },
      { id: 13, code: "M13", teamAKey: "nam_2", teamBKey: "nam_3", type: "Nam - Nam", group: "Nam Cao" },
      { id: 14, code: "M14", teamAKey: "nam_5", teamBKey: "nam_5", type: "Nam - Nam", group: "Nam Thấp" },
      { id: 15, code: "M15", teamAKey: "nu_1", teamBKey: "nam_2", type: "Nam - Nữ", group: "Hỗn Hợp" },
      { id: 16, code: "M16", teamAKey: "nam_1", teamBKey: "nam_5", type: "Nam - Nam", group: "Chéo Hạng" },
      { id: 17, code: "M17", teamAKey: "nam_3", teamBKey: "nam_4", type: "Nam - Nam", group: "Chéo Hạng" }
    ];

    let mini1Sub2TeamA = ["Tuấn La", "Phú Mỗ", "Tiến Thọ", "Châu Sĩ", "Long Diễn", "Vân Đình", "Minh Hạnh", "Cẩm Ly"];
    let mini1Sub2TeamB = ["Thành Sóc", "Trường Giang", "Trí Đỏ", "Lợi Trí", "Thanh Đàm", "Gà Tre", "Minh Vượng", "Hải Hà"];
    let mini1Sub2KeoMode = "default";
    let mini1Sub2Payment = {};
    let miniGame1Sub2Matches = [];
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB2-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB2-FUNCS] ▼▼▼ BẮT ĐẦU */
    window.getCurrentRoster = function() {
      let malesA = mini1Sub2TeamA.filter(name => {
        let p = players.find(x => x.name === name);
        return p ? p.gender === 'Nam' : true;
      });
      let femalesA = mini1Sub2TeamA.filter(name => !malesA.includes(name));

      let malesB = mini1Sub2TeamB.filter(name => {
        let p = players.find(x => x.name === name);
        return p ? p.gender === 'Nam' : true;
      });
      let femalesB = mini1Sub2TeamB.filter(name => !malesB.includes(name));

      while (malesA.length < 5) malesA.push("");
      while (femalesA.length < 3) femalesA.push("");
      while (malesB.length < 5) malesB.push("");
      while (femalesB.length < 3) femalesB.push("");

      return {
        "nam_1": malesA[0], "nam_2": malesA[1], "nam_3": malesA[2], "nam_4": malesA[3], "nam_5": malesA[4],
        "nu_1": femalesA[0], "nu_2": femalesA[1], "nu_1_doi": femalesB[0] || femalesA[0], "nu_2_doi": femalesB[1] || femalesA[1]
      };
    };

    function generateDynamicSub2Matches() {
      const currentRoster = window.getCurrentRoster ? window.getCurrentRoster() : {};

      if (!miniGame1Sub2Matches || miniGame1Sub2Matches.length < 17) {
        miniGame1Sub2Matches = minigame2010Matches.map((match) => ({
          id: match.id,
          code: match.code,
          category: match.type,
          group: match.group,
          a1: currentRoster[match.teamAKey] || "",
          a2: "",
          scoreA: "",
          scoreB: "",
          b1: currentRoster[match.teamBKey] || "",
          b2: "",
          customWin: 5,
          customLose: -15
        }));
      } else {
        miniGame1Sub2Matches.forEach((m, idx) => {
          if (minigame2010Matches[idx]) {
            const matchInfo = minigame2010Matches[idx];
            if (!m.a1) m.a1 = currentRoster[matchInfo.teamAKey] || "";
            if (!m.b1) m.b1 = currentRoster[matchInfo.teamBKey] || "";
            if (!m.category) m.category = matchInfo.type;
          }
        });
      }
    }

    function toggleSub2Payment(payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
        return;
      }
      mini1Sub2Payment[payKey] = !mini1Sub2Payment[payKey];
      saveDataToFirestore();
      renderCurrentTab();
    }

    function changeSub2KeoMode(mode) {
      mini1Sub2KeoMode = mode;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function updateSub2MatchKeo(idx, field, val) {
      if (miniGame1Sub2Matches[idx]) {
        miniGame1Sub2Matches[idx][field] = val;
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function addSub2Match() {
      const newId = miniGame1Sub2Matches.length + 1;
      miniGame1Sub2Matches.push({
        id: newId, category: "Đôi Nam Nữ", a1: "", a2: "", scoreA: "", scoreB: "", b1: "", b2: "", customWin: 5, customLose: -15
      });
      saveDataToFirestore();
      renderCurrentTab();
    }

    function deleteSub2Match(idx) {
      if (confirm(`Bạn có chắc muốn xóa Trận ${idx + 1}?`)) {
        miniGame1Sub2Matches.splice(idx, 1);
        miniGame1Sub2Matches.forEach((m, i) => m.id = i + 1);
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function addSub2Vdv(team) {
      const vdvName = prompt(`Nhập tên VĐV thêm vào Team ${team}:`);
      if (vdvName && vdvName.trim() !== "") {
        const name = vdvName.trim();
        if (team === 'A') {
          if (mini1Sub2TeamB.includes(name)) return alert("⚠️ VĐV này đã có trong Team B!");
          if (!mini1Sub2TeamA.includes(name)) mini1Sub2TeamA.push(name);
        } else {
          if (mini1Sub2TeamA.includes(name)) return alert("⚠️ VĐV này đã có trong Team A!");
          if (!mini1Sub2TeamB.includes(name)) mini1Sub2TeamB.push(name);
        }
        if (!vdvs.includes(name)) {
          players.push({ id: players.length + 1, name: name, gender: "Nam" });
          syncVdvsFromPlayers();
        }
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function editSub2Vdv(team, oldName) {
      const newName = prompt(`Sửa tên VĐV "${oldName}":`, oldName);
      if (newName && newName.trim() !== "" && newName.trim() !== oldName) {
        const trimmed = newName.trim();
        if (team === 'A') {
          let idx = mini1Sub2TeamA.indexOf(oldName);
          if (idx !== -1) mini1Sub2TeamA[idx] = trimmed;
        } else {
          let idx = mini1Sub2TeamB.indexOf(oldName);
          if (idx !== -1) mini1Sub2TeamB[idx] = trimmed;
        }
        let pObj = players.find(p => p.name === oldName);
        if (pObj) pObj.name = trimmed;
        syncVdvsFromPlayers();
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function removeSub2Vdv(team, name) {
      if (confirm(`Xóa VĐV ${name} khỏi Team ${team}?`)) {
        if (team === 'A') mini1Sub2TeamA = mini1Sub2TeamA.filter(v => v !== name);
        else mini1Sub2TeamB = mini1Sub2TeamB.filter(v => v !== name);
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function moveSub2Vdv(team, index, direction) {
      let list = team === 'A' ? mini1Sub2TeamA : mini1Sub2TeamB;
      let targetIdx = index + direction;
      if (targetIdx < 0 || targetIdx >= list.length) return;
      let temp = list[index];
      list[index] = list[targetIdx];
      list[targetIdx] = temp;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function updateSub2Field(idx, field, val) {
      miniGame1Sub2Matches[idx][field] = val;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function updateSub2VdvField(idx, field, val) {
      miniGame1Sub2Matches[idx][field] = val;
      saveDataToFirestore();
      renderCurrentTab();
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB2-FUNCS] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME1-SUB2-TAB] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame1Sub2Tab(container) {
      generateDynamicSub2Matches();

      let winA2 = 0, winB2 = 0, scoreAAll2 = 0, scoreBAll2 = 0, playedCount2 = 0;

      miniGame1Sub2Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        if (!isNaN(sA) && !isNaN(sB)) {
          playedCount2++;
          scoreAAll2 += sA;
          scoreBAll2 += sB;
          if (sA > sB) winA2++;
          else if (sB > sA) winB2++;
        }
      });

      const totalM2 = miniGame1Sub2Matches.length;
      const isCompletedAll2 = (playedCount2 === totalM2 && totalM2 > 0);
      let statusA2 = "", statusB2 = "";

      if (winA2 > winB2) {
        statusA2 = isCompletedAll2 ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusB2 = isCompletedAll2 ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else if (winB2 > winA2) {
        statusB2 = isCompletedAll2 ? "🏆 THẮNG CHUNG CUỘC" : "🟢 TẠM DẪN TRƯỚC";
        statusA2 = isCompletedAll2 ? "❌ THUA CHUNG CUỘC" : "🔴 TẠM BỊ DẪN";
      } else {
        statusA2 = isCompletedAll2 ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
        statusB2 = isCompletedAll2 ? "🤝 HÒA CHUNG CUỘC" : "🤝 TẠM HÒA";
      }

      let allSub2Vdvs = Array.from(new Set([...mini1Sub2TeamA, ...mini1Sub2TeamB]));
      let sub2Stats = {};
      allSub2Vdvs.forEach(v => { sub2Stats[v] = { played: 0, winK: 0, loseK: 0, total: 0 }; });

      miniGame1Sub2Matches.forEach(m => {
        let sA = parseInt(m.scoreA);
        let sB = parseInt(m.scoreB);
        let { winAmt, loseAmt } = getMiniKeoValues(mini1Sub2KeoMode, m);

        if (!isNaN(sA) && !isNaN(sB)) {
          let teamAPair = [m.a1, m.a2].filter(Boolean);
          let teamBPair = [m.b1, m.b2].filter(Boolean);
          let isHam = (sA === 0 || sB === 0);
          let effWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
          let effLose = isHam ? loseAmt * 2 : loseAmt;

          if (sA > sB) {
            teamAPair.forEach(v => { if (sub2Stats[v]) { sub2Stats[v].played++; sub2Stats[v].winK += effWin; sub2Stats[v].total += effWin; } });
            teamBPair.forEach(v => { if (sub2Stats[v]) { sub2Stats[v].played++; sub2Stats[v].loseK += effLose; sub2Stats[v].total += effLose; } });
          } else if (sB > sA) {
            teamBPair.forEach(v => { if (sub2Stats[v]) { sub2Stats[v].played++; sub2Stats[v].winK += effWin; sub2Stats[v].total += effWin; } });
            teamAPair.forEach(v => { if (sub2Stats[v]) { sub2Stats[v].played++; sub2Stats[v].loseK += effLose; sub2Stats[v].total += effLose; } });
          }
        }
      });

      let sumBringBack2 = 0, sumThucThu2 = 0, sumAmThucTe2 = 0;
      let summaryRowsHtml2 = "";

      allSub2Vdvs.forEach(v => {
        const st = sub2Stats[v];
        if (st && st.played > 0) {
          const payKey = `sub2_${v}`;
          const isPaid = mini1Sub2Payment[payKey] || false;
          const vIndex = vdvs.indexOf(v);
          const vColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack2 += bringBack; }
          if (st.total < 0) { sumAmThucTe2 += st.total; if (isPaid) sumThucThu2 += Math.abs(st.total); }

          let noteText = "";
          if (st.total < 0) {
            noteText = isPaid ? "Đã nộp" : "Chưa nộp";
          } else if (st.total > 0) {
            noteText = isPaid ? "Đã nhận" : "Chưa nhận quỹ";
          }

          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";

          summaryRowsHtml2 += renderComponent('minigame1.sub2-tab-tr-1', {
            vColor, v, st_played: st.played,
            if_st_winK_0: (st.winK > 0 ? `+${st.winK}` : ''),
            if_st_loseK_0: (st.loseK < 0 ? st.loseK : ''),
            if_bringBack_0: (bringBack > 0 ? `+${bringBack}` : ''),
            if_st_total_0_class: (st.total < 0 ? 'number-neg' : (st.total > 0 ? 'number-pos' : 'number-zero')),
            st_total: (st.total > 0 ? `+${st.total}` : st.total),
            checkboxClass, if_isPaid: (isPaid ? 'checked' : ''), payKey,
            if_isAdminVerified: (isAdminVerified ? '' : 'Cần đăng nhập Admin'), noteText
          });
        }
      });

      let btcThuVeCalculated2 = sumAmThucTe2 + sumBringBack2;
      let quyCon2 = sumThucThu2 - Math.abs(btcThuVeCalculated2);

      let html = renderComponent('minigame1.sub2-tab', {
        titlesConfig_subSub2: titlesConfig.subSub2,
        playedCount2, totalM2, winA2, scoreAAll2,
        diffClass_scoreAAll2: ((scoreAAll2 - scoreBAll2) > 0 ? 'number-pos' : ((scoreAAll2 - scoreBAll2) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreAAll2: ((scoreAAll2 - scoreBAll2) > 0 ? `+${scoreAAll2 - scoreBAll2}` : (scoreAAll2 - scoreBAll2)),
        statusA2, winB2, scoreBAll2,
        diffClass_scoreBAll2: ((scoreBAll2 - scoreAAll2) > 0 ? 'number-pos' : ((scoreBAll2 - scoreAAll2) < 0 ? 'number-neg' : 'number-zero')),
        diffText_scoreBAll2: ((scoreBAll2 - scoreAAll2) > 0 ? `+${scoreBAll2 - scoreAAll2}` : (scoreBAll2 - scoreAAll2)),
        statusB2,
        mini1Sub2TeamA_length: mini1Sub2TeamA.length,
        mini1Sub2TeamA_rows: (mini1Sub2TeamA.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#15803d';
          return renderComponent('minigame1.sub2-tab-div-1', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        mini1Sub2TeamB_length: mini1Sub2TeamB.length,
        mini1Sub2TeamB_rows: (mini1Sub2TeamB.map((v, index) => {
          const idx = vdvs.indexOf(v);
          const color = idx !== -1 ? VDV_COLORS[idx % VDV_COLORS.length] : '#0369a1';
          return renderComponent('minigame1.sub2-tab-div-2', { color, index_plus1: (index + 1), v, index });
        }).join('')),
        renderKeoSelectDropdown: (renderKeoSelectDropdown(mini1Sub2KeoMode, 'changeSub2KeoMode')),
        freeKeoHeader: (mini1Sub2KeoMode === 'free' ? '<th style="width:100px;" class="th-money">MỆNH GIÁ</th>' : ''),
        miniGame1Sub2Matches_rows: (mini1Sub2TeamA.length > 0 && mini1Sub2TeamB.length > 0 ? miniGame1Sub2Matches.map((m, idx) => {
          let sA = parseInt(m.scoreA);
          let sB = parseInt(m.scoreB);
          let resText = "-";
          let matchStatusHtml = renderComponent('minigame1.sub2-tab-span-5');

          if (!isNaN(sA) && !isNaN(sB)) {
            matchStatusHtml = renderComponent('minigame1.sub2-tab-span-6');
            if (sA > sB) resText = "<span class='number-pos'>Đội A</span>";
            else if (sB > sA) resText = "<span style='color:#0284c7; font-weight:bold;'>Đội B</span>";
            else resText = "Hòa";
          }

          const colorA1 = m.a1 ? VDV_COLORS[vdvs.indexOf(m.a1) % VDV_COLORS.length] : "#334155";
          const colorA2 = m.a2 ? VDV_COLORS[vdvs.indexOf(m.a2) % VDV_COLORS.length] : "#334155";
          const colorB1 = m.b1 ? VDV_COLORS[vdvs.indexOf(m.b1) % VDV_COLORS.length] : "#334155";
          const colorB2 = m.b2 ? VDV_COLORS[vdvs.indexOf(m.b2) % VDV_COLORS.length] : "#334155";

          let customKeoCell = "";
          if (mini1Sub2KeoMode === 'free') {
            customKeoCell = renderComponent('minigame1.sub2-tab-td-1', {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }

          return renderComponent('minigame1.sub2-tab-tr-2', {
            idx, m_id: m.id, m_category: m.category, colorA1,
            generateVdvOptionsHtml_m_a1_mini1Sub2TeamA: (generateVdvOptionsHtml(m.a1, mini1Sub2TeamA)),
            colorA2, generateVdvOptionsHtml_m_a2_mini1Sub2TeamA: (generateVdvOptionsHtml(m.a2, mini1Sub2TeamA)),
            m_scoreA: (m.scoreA ?? ''), m_scoreB: (m.scoreB ?? ''), colorB1,
            generateVdvOptionsHtml_m_b1_mini1Sub2TeamB: (generateVdvOptionsHtml(m.b1, mini1Sub2TeamB)),
            colorB2, generateVdvOptionsHtml_m_b2_mini1Sub2TeamB: (generateVdvOptionsHtml(m.b2, mini1Sub2TeamB)),
            customKeoCell, matchStatusHtml, resText
          });
        }).join('') : ''),
        summaryRowsHtml2,
        sumBringBack2: (sumBringBack2 > 0 ? `+${sumBringBack2}` : sumBringBack2),
        btcThuVeCalculated2: (btcThuVeCalculated2 > 0 ? `+${btcThuVeCalculated2}` : btcThuVeCalculated2),
        sumThucThu2,
        quyCon2: (quyCon2 > 0 ? `+${quyCon2}` : quyCon2)
      });

      container.innerHTML = colorizeHamText(html);
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME1-SUB2-TAB] ▲▲▲ */

/* ████████████████ MODULE MINIGAME2 · MINIGAME 2 ████████████████ */
/* ▼▼▼ KHỐI [MINIGAME2-DATA] ▼▼▼ BẮT ĐẦU */
    function createDefaultKnockout() {
      return {
        bkc1: { p1: "Nhất A", p2: "Nhì B", s1: "", s2: "" },
        bkc2: { p1: "Nhất B", p2: "Nhì A", s1: "", s2: "" },
        rank34: { p1: "Thua BK1", p2: "Thua BK2", s1: "", s2: "" },
        final: { p1: "Thắng BK1", p2: "Thắng BK2", s1: "", s2: "" },
        champion: "", runnerUp: "", thirdPlace: ""
      };
    }

    function mergeKnockoutData(baseObj, incomingObj) {
      const def = createDefaultKnockout();
      const base = baseObj && typeof baseObj === 'object' ? baseObj : def;
      const inc = incomingObj && typeof incomingObj === 'object' ? incomingObj : {};
      return {
        bkc1: Object.assign({}, def.bkc1, base.bkc1 || {}, inc.bkc1 || {}),
        bkc2: Object.assign({}, def.bkc2, base.bkc2 || {}, inc.bkc2 || {}),
        rank34: Object.assign({}, def.rank34, base.rank34 || {}, inc.rank34 || {}),
        final: Object.assign({}, def.final, base.final || {}, inc.final || {}),
        champion: inc.champion !== undefined ? inc.champion : (base.champion ?? ""),
        runnerUp: inc.runnerUp !== undefined ? inc.runnerUp : (base.runnerUp ?? ""),
        thirdPlace: inc.thirdPlace !== undefined ? inc.thirdPlace : (base.thirdPlace ?? "")
      };
    }

    let mini2PairsA = [
      { name: "Trí Đỏ - Tiến Thọ" },
      { name: "Điền Chèm - Lợi Trí" },
      { name: "Cẩm Ly - Hải Hà" },
      { name: "Châu Sĩ - Long Diễn" },
      { name: "Phú Mỗ - Dũng Ngạc" }
    ];
    let mini2PairsB = [
      { name: "Thành Sóc - Thành Sóc" },
      { name: "Tuấn La - Hà Giấy" },
      { name: "Vân Đình - Quỳnh Cool" },
      { name: "Minh Hạnh - Minh Vượng" },
      { name: "Tự Do" }
    ];
    let mini2MatchesA = [];
    let mini2MatchesB = [];
    let mini2Knockout = createDefaultKnockout();
    let mini2Tour1Content = "Nội dung chi tiết và lịch thi đấu của Giải Đấu Bổ Sung 1.";
    let mini2Tour2Content = "Nội dung chi tiết và lịch thi đấu của Giải Đấu Bổ Sung 2.";
    let mini2KeoMode = "default";
    let mini2Payment = {};
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME2-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME2-FUNCS] ▼▼▼ BẮT ĐẦU */
    function toggleMini2Payment(payKey) {
      if (!isAdminVerified) {
        alert("🔒 Tính năng này đang bị khóa. Vui lòng bấm nút 'Đăng Nhập Admin' ở góc trên để mở khóa.");
        return;
      }
      mini2Payment[payKey] = !mini2Payment[payKey];
      saveDataToFirestore();
      renderCurrentTab();
    }

    function generateMini2MatchesForGroup(group) {
      let pairs = group === 'A' ? mini2PairsA : mini2PairsB;
      let matches = [];
      let matchId = 1;
      for (let i = 0; i < pairs.length; i++) {
        for (let j = i + 1; j < pairs.length; j++) {
          matches.push({ id: matchId++, pair1Index: i, pair2Index: j, score1: "", score2: "", customWin: 5, customLose: -15 });
        }
      }
      if (group === 'A') mini2MatchesA = matches;
      else mini2MatchesB = matches;
    }

    function setMini2PairCount(group, count) {
      count = parseInt(count);
      let pairs = group === 'A' ? mini2PairsA : mini2PairsB;
      const defaultNames = group === 'A'
        ? ['Trí Đỏ - Tiến Thọ', 'Điền Chèm - Lợi Trí', 'Cẩm Ly - Hải Hà', 'Châu Sĩ - Long Diễn', 'Phú Mỗ - Dũng Ngạc']
        : ['Thành Sóc - Thành Sóc', 'Tuấn La - Hà Giấy', 'Vân Đình - Quỳnh Cool', 'Minh Hạnh - Minh Vượng', 'Tự Do'];

      if (pairs.length < count) {
        while (pairs.length < count) {
          let nextIdx = pairs.length;
          pairs.push({ name: defaultNames[nextIdx] || (`Cặp ${nextIdx+1}`) });
        }
      } else if (pairs.length > count) {
        pairs.splice(count);
      }

      generateMini2MatchesForGroup(group);
      saveDataToFirestore();
      renderCurrentTab();
    }

    function editMini2PairName(group, index) {
      let pairs = group === 'A' ? mini2PairsA : mini2PairsB;
      if (!pairs[index]) return;
      let oldName = pairs[index].name;
      let newName = prompt(`Nhập tên mới cho Cặp/Đội (${oldName}):`, oldName);
      if (newName !== null && newName.trim() !== "") {
        pairs[index].name = newName.trim();
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function deleteMini2Pair(group, index) {
      let pairs = group === 'A' ? mini2PairsA : mini2PairsB;
      if (pairs.length <= 2) {
        alert("Bảng phải có ít nhất 2 cặp VĐV!");
        return;
      }
      if (confirm(`Bạn có chắc muốn xóa cặp VĐV "${pairs[index].name}"?`)) {
        pairs.splice(index, 1);
        generateMini2MatchesForGroup(group);
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function updateMini2MatchScore(group, matchIdx, field, val) {
      let matches = group === 'A' ? mini2MatchesA : mini2MatchesB;
      if (matches[matchIdx]) {
        matches[matchIdx][field] = val;
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function updateMini2MatchKeo(group, matchIdx, field, val) {
      let matches = group === 'A' ? mini2MatchesA : mini2MatchesB;
      if (matches[matchIdx]) {
        matches[matchIdx][field] = val;
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function changeMini2KeoMode(mode) {
      mini2KeoMode = mode;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function updateMini2Knockout(stage, field, val) {
      mini2Knockout = mergeKnockoutData(mini2Knockout, {});
      if (mini2Knockout[stage] && typeof mini2Knockout[stage] === 'object') {
        mini2Knockout[stage][field] = val;
        saveDataToFirestore();
        renderCurrentTab();
      }
    }

    function updateMini2WinnerField(field, val) {
      mini2Knockout[field] = val;
      saveDataToFirestore();
      renderCurrentTab();
    }

    function computeGroupStandings(pairs, matches) {
      let stats = pairs.map((p, idx) => ({ index: idx, name: p.name, points: 0, scoreFor: 0, scoreAgainst: 0, diff: 0 }));
      let headToHead = {};
      for (let i = 0; i < pairs.length; i++) { headToHead[i] = {}; }

      matches.forEach(m => {
        let s1 = parseInt(m.score1);
        let s2 = parseInt(m.score2);
        if (!isNaN(s1) && !isNaN(s2)) {
          let idx1 = m.pair1Index;
          let idx2 = m.pair2Index;

          if (stats[idx1] && stats[idx2]) {
            stats[idx1].scoreFor += s1; stats[idx1].scoreAgainst += s2;
            stats[idx2].scoreFor += s2; stats[idx2].scoreAgainst += s1;

            if (s1 > s2) {
              stats[idx1].points += 1;
              headToHead[idx1][idx2] = 1; headToHead[idx2][idx1] = -1;
            } else if (s2 > s1) {
              stats[idx2].points += 1;
              headToHead[idx2][idx1] = 1; headToHead[idx1][idx2] = -1;
            }
          }
        }
      });

      stats.forEach(s => { s.diff = s.scoreFor - s.scoreAgainst; });
      stats.sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.diff !== a.diff) return b.diff - a.diff;
        if (headToHead[a.index] && headToHead[a.index][b.index]) {
          return -headToHead[a.index][b.index];
        }
        return 0;
      });

      return stats;
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME2-FUNCS] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME2-TOUR] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame2Tour1Tab(container) {
      container.innerHTML = renderComponent('minigame2.tour1-tab', {
        titlesConfig_subTour1: titlesConfig.subTour1, mini2Tour1Content
      });
    }

    function saveTour1Content() {
      const inputEl = document.getElementById("tour1Input");
      mini2Tour1Content = inputEl ? inputEl.value : "";
      saveDataToFirestore();
      alert("✅ Đã cập nhật thành công Giải Đấu Bổ Sung 1!");
      renderCurrentTab();
    }

    function renderMiniGame2Tour2Tab(container) {
      container.innerHTML = renderComponent('minigame2.tour2-tab', {
        titlesConfig_subTour2: titlesConfig.subTour2, mini2Tour2Content
      });
    }

    function saveTour2Content() {
      const inputEl = document.getElementById("tour2Input");
      mini2Tour2Content = inputEl ? inputEl.value : "";
      saveDataToFirestore();
      alert("✅ Đã cập nhật thành công Giải Đấu Bổ Sung 2!");
      renderCurrentTab();
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME2-TOUR] ▲▲▲ */
/* ▼▼▼ KHỐI [MINIGAME2-TAB] ▼▼▼ BẮT ĐẦU */
    function renderMiniGame2Tab(container) {
      mini2Knockout = mergeKnockoutData(mini2Knockout, {});
      let standingsA = computeGroupStandings(mini2PairsA, mini2MatchesA);
      let standingsB = computeGroupStandings(mini2PairsB, mini2MatchesB);

      let allMini2Individuals = [];
      const addIndividualFromPair = (pairName) => {
        if (!pairName) return;
        let parts = pairName.split('-');
        parts.forEach(p => {
          let trimmed = p.trim();
          if (trimmed && trimmed.toLowerCase() !== 'tự do' && !allMini2Individuals.includes(trimmed)) {
            allMini2Individuals.push(trimmed);
          }
        });
      };

      mini2PairsA.forEach(p => addIndividualFromPair(p.name));
      mini2PairsB.forEach(p => addIndividualFromPair(p.name));

      let mini2Stats = {};
      allMini2Individuals.forEach(indName => { mini2Stats[indName] = { played: 0, winK: 0, loseK: 0, total: 0 }; });

      const processMini2MatchStats = (m, pairsList) => {
        let s1 = parseInt(m.score1);
        let s2 = parseInt(m.score2);
        if (!isNaN(s1) && !isNaN(s2)) {
          let p1Obj = pairsList[m.pair1Index];
          let p2Obj = pairsList[m.pair2Index];
          if (!p1Obj || !p2Obj) return;

          let team1Members = p1Obj.name.split('-').map(x => x.trim()).filter(x => x && x.toLowerCase() !== 'tự do');
          let team2Members = p2Obj.name.split('-').map(x => x.trim()).filter(x => x && x.toLowerCase() !== 'tự do');
          let { winAmt, loseAmt } = getMiniKeoValues(mini2KeoMode, m);

          if (s1 > s2) {
            team1Members.forEach(ind => { if (mini2Stats[ind]) { mini2Stats[ind].played++; mini2Stats[ind].winK += winAmt; mini2Stats[ind].total += winAmt; } });
            team2Members.forEach(ind => { if (mini2Stats[ind]) { mini2Stats[ind].played++; mini2Stats[ind].loseK += loseAmt; mini2Stats[ind].total += loseAmt; } });
          } else if (s2 > s1) {
            team2Members.forEach(ind => { if (mini2Stats[ind]) { mini2Stats[ind].played++; mini2Stats[ind].winK += winAmt; mini2Stats[ind].total += winAmt; } });
            team1Members.forEach(ind => { if (mini2Stats[ind]) { mini2Stats[ind].played++; mini2Stats[ind].loseK += loseAmt; mini2Stats[ind].total += loseAmt; } });
          }
        }
      };

      mini2MatchesA.forEach(m => processMini2MatchStats(m, mini2PairsA));
      mini2MatchesB.forEach(m => processMini2MatchStats(m, mini2PairsB));

      let sumBringBack2 = 0, sumThucThu2 = 0, sumAmThucTe2 = 0;
      let summaryRowsHtml2 = "";

      allMini2Individuals.forEach(indName => {
        const st = mini2Stats[indName];
        if (st && st.played > 0) {
          const payKey = `mini2_ind_${indName}`;
          const isPaid = mini2Payment[payKey] || false;
          const vIndex = vdvs.indexOf(indName);
          const indColor = vIndex !== -1 ? VDV_COLORS[vIndex % VDV_COLORS.length] : '#1e293b';

          let bringBack = 0;
          if (st.played >= 4 && st.total > 0) { bringBack = st.total; sumBringBack2 += bringBack; }
          if (st.total < 0) { sumAmThucTe2 += st.total; if (isPaid) sumThucThu2 += Math.abs(st.total); }

          let noteText = "";
          if (st.total < 0) {
            noteText = isPaid ? renderComponent('minigame2.tab-span-1') : renderComponent('minigame2.tab-span-2');
          } else if (st.total > 0) {
            noteText = isPaid ? renderComponent('minigame2.tab-span-3') : renderComponent('minigame2.tab-span-4');
          }

          const checkboxClass = isAdminVerified ? "checkbox-cell admin-active" : "checkbox-cell";

          summaryRowsHtml2 += renderComponent('minigame2.tab-tr-1', {
            indColor, indName, st_played: st.played,
            if_st_winK_0: (st.winK > 0 ? `+${st.winK}` : ''),
            if_st_loseK_0: (st.loseK < 0 ? st.loseK : ''),
            if_bringBack_0: (bringBack > 0 ? `+${bringBack}` : ''),
            if_st_total_0_class: (st.total < 0 ? 'number-neg' : (st.total > 0 ? 'number-pos' : 'number-zero')),
            st_total: (st.total > 0 ? `+${st.total}` : st.total),
            checkboxClass, if_isPaid: (isPaid ? 'checked' : ''), payKey,
            if_isAdminVerified: (isAdminVerified ? '' : 'Cần đăng nhập Admin'),
            noteText
          });
        }
      });

      let btcThuVeCalculated2 = sumAmThucTe2 + sumBringBack2;
      let quyCon2 = sumThucThu2 - Math.abs(btcThuVeCalculated2);

      let html = renderComponent('minigame2.tab', {
        titlesConfig_subMini2: titlesConfig.subMini2,
        renderKeoSelectDropdown: (renderKeoSelectDropdown(mini2KeoMode, 'changeMini2KeoMode')),
        selected_mini2PairsA_length_4: (mini2PairsA.length === 4 ? 'selected' : ''),
        selected_mini2PairsA_length_5: (mini2PairsA.length === 5 ? 'selected' : ''),
        standingsA_rows: (standingsA.map((st, i) => renderComponent('minigame2.tab-tr-2', {
          i_plus1: (i + 1), st_index_mod5: (st.index % 5), st_name: st.name, st_points: st.points,
          if_st_diff_0_color: (st.diff > 0 ? '#16a34a' : (st.diff < 0 ? '#dc2626' : '#334155')),
          if_st_diff_0: (st.diff > 0 ? `+${st.diff}` : st.diff), st_index: st.index
        })).join('')),
        mini2KeoMode_colspan: (mini2KeoMode === 'free' ? 5 : 4),
        freeKeoHeader: (mini2KeoMode === 'free' ? '<th style="width:110px;" class="th-money">MỆNH GIÁ</th>' : ''),
        mini2MatchesA_rows: (mini2MatchesA.map((m, idx) => {
          let customKeoA = "";
          if (mini2KeoMode === 'free') {
            customKeoA = renderComponent('minigame2.tab-td-1', {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }
          return renderComponent('minigame2.tab-tr-3', {
            m_id: m.id,
            if_mini2PairsA_m_pair1Index: (mini2PairsA[m.pair1Index] ? renderComponent('minigame2.tab-span-5', {
              m_pair1Index_mod5: (m.pair1Index % 5), mini2PairsA_m_pair1Index_name: (mini2PairsA[m.pair1Index].name)
            }) : ''),
            m_score1: (m.score1 ?? ''), idx, m_score2: (m.score2 ?? ''),
            if_mini2PairsA_m_pair2Index: (mini2PairsA[m.pair2Index] ? renderComponent('minigame2.tab-span-6', {
              m_pair2Index_mod5: (m.pair2Index % 5), mini2PairsA_m_pair2Index_name: (mini2PairsA[m.pair2Index].name)
            }) : ''),
            customKeoA
          });
        }).join('')),
        selected_mini2PairsB_length_4: (mini2PairsB.length === 4 ? 'selected' : ''),
        selected_mini2PairsB_length_5: (mini2PairsB.length === 5 ? 'selected' : ''),
        standingsB_rows: (standingsB.map((st, i) => renderComponent('minigame2.tab-tr-4', {
          i_plus1: (i + 1), st_index_mod5: (st.index % 5), st_name: st.name, st_points: st.points,
          if_st_diff_0_color: (st.diff > 0 ? '#16a34a' : (st.diff < 0 ? '#dc2626' : '#334155')),
          if_st_diff_0: (st.diff > 0 ? `+${st.diff}` : st.diff), st_index: st.index
        })).join('')),
        mini2MatchesB_rows: (mini2MatchesB.map((m, idx) => {
          let customKeoB = "";
          if (mini2KeoMode === 'free') {
            customKeoB = renderComponent('minigame2.tab-td-2', {
              m_customWin_or_default: (m.customWin !== undefined ? m.customWin : 5), idx,
              m_customLose_or_default: (m.customLose !== undefined ? m.customLose : -15)
            });
          }
          return renderComponent('minigame2.tab-tr-5', {
            m_id: m.id,
            if_mini2PairsB_m_pair1Index: (mini2PairsB[m.pair1Index] ? renderComponent('minigame2.tab-span-7', {
              m_pair1Index_mod5: (m.pair1Index % 5), mini2PairsB_m_pair1Index_name: (mini2PairsB[m.pair1Index].name)
            }) : ''),
            m_score1: (m.score1 ?? ''), idx, m_score2: (m.score2 ?? ''),
            if_mini2PairsB_m_pair2Index: (mini2PairsB[m.pair2Index] ? renderComponent('minigame2.tab-span-8', {
              m_pair2Index_mod5: (m.pair2Index % 5), mini2PairsB_m_pair2Index_name: (mini2PairsB[m.pair2Index].name)
            }) : ''),
            customKeoB
          });
        }).join('')),
        mini2Knockout_bkc1_p1: (mini2Knockout.bkc1.p1 || 'Nhất A'),
        mini2Knockout_bkc1_s1: (mini2Knockout.bkc1.s1 ?? ''),
        mini2Knockout_bkc1_s2: (mini2Knockout.bkc1.s2 ?? ''),
        mini2Knockout_bkc1_p2: (mini2Knockout.bkc1.p2 || 'Nhì B'),
        mini2Knockout_bkc2_p1: (mini2Knockout.bkc2.p1 || 'Nhất B'),
        mini2Knockout_bkc2_s1: (mini2Knockout.bkc2.s1 ?? ''),
        mini2Knockout_bkc2_s2: (mini2Knockout.bkc2.s2 ?? ''),
        mini2Knockout_bkc2_p2: (mini2Knockout.bkc2.p2 || 'Nhì A'),
        mini2Knockout_rank34_p1: (mini2Knockout.rank34.p1 || 'Thua BK1'),
        mini2Knockout_rank34_s1: (mini2Knockout.rank34.s1 ?? ''),
        mini2Knockout_rank34_s2: (mini2Knockout.rank34.s2 ?? ''),
        mini2Knockout_rank34_p2: (mini2Knockout.rank34.p2 || 'Thua BK2'),
        mini2Knockout_final_p1: (mini2Knockout.final.p1 || 'Thắng BK1'),
        mini2Knockout_final_s1: (mini2Knockout.final.s1 ?? ''),
        mini2Knockout_final_s2: (mini2Knockout.final.s2 ?? ''),
        mini2Knockout_final_p2: (mini2Knockout.final.p2 || 'Thắng BK2'),
        mini2Knockout_champion: (mini2Knockout.champion || ''),
        mini2Knockout_runnerUp: (mini2Knockout.runnerUp || ''),
        mini2Knockout_thirdPlace: (mini2Knockout.thirdPlace || ''),
        summaryRowsHtml2,
        sumBringBack2: (sumBringBack2 > 0 ? `+${sumBringBack2}` : sumBringBack2),
        btcThuVeCalculated2: (btcThuVeCalculated2 > 0 ? `+${btcThuVeCalculated2}` : btcThuVeCalculated2),
        sumThucThu2,
        quyCon2: (quyCon2 > 0 ? `+${quyCon2}` : quyCon2)
      });

      container.innerHTML = colorizeHamText(html);
    }
/* ▲▲▲ KẾT THÚC KHỐI [MINIGAME2-TAB] ▲▲▲ */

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
