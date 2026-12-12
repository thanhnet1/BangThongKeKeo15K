// ==========================================================================
// MODULE 07: MINIGAME COMMON (Dữ liệu & Hàm dùng chung cho các Mini Game)
// ==========================================================================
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
