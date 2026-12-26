// ==========================================================================
// MODULE 02: ADMIN (Xác thực quyền Quản trị viên & Trạng thái khóa/mở)
// ==========================================================================
/* ████████████████ MODULE ADMIN · ADMIN ████████████████ */
/* ▼▼▼ KHỐI [ADMIN-DATA] · Dữ liệu Admin: mật mã + trạng thái đăng nhập ▼▼▼ BẮT ĐẦU */
    const ADMIN_PASSCODE = "123456";
    const ADMIN_SESSION_STORAGE_KEY = "cmtd_admin_session_v1";
    const ADMIN_SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 ngày

    function readAdminSession() {
      try {
        const raw = localStorage.getItem(ADMIN_SESSION_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || parsed.verified !== true) return null;
        const expiresAt = Number(parsed.expiresAt || 0);
        if (expiresAt > 0 && Date.now() > expiresAt) {
          localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
          return null;
        }
        return parsed;
      } catch (err) {
        return null;
      }
    }

    function persistAdminSession(verified) {
      try {
        if (verified) {
          localStorage.setItem(ADMIN_SESSION_STORAGE_KEY, JSON.stringify({
            verified: true,
            savedAt: Date.now(),
            expiresAt: Date.now() + ADMIN_SESSION_TTL_MS
          }));
        } else {
          localStorage.removeItem(ADMIN_SESSION_STORAGE_KEY);
        }
      } catch (err) {}
    }

    function setAdminVerifiedState(verified) {
      isAdminVerified = !!verified;
      persistAdminSession(isAdminVerified);
    }

    function clearAdminSession() {
      setAdminVerifiedState(false);
    }

    let isAdminVerified = Boolean(readAdminSession());
    window.isAdminVerified = isAdminVerified;

    window.addEventListener("storage", (e) => {
      if (e.key === ADMIN_SESSION_STORAGE_KEY) {
        const nextVerified = Boolean(readAdminSession());
        if (nextVerified !== isAdminVerified) {
          isAdminVerified = nextVerified;
          window.isAdminVerified = isAdminVerified;
          updateAdminUIState();
          if (typeof renderCurrentTab === "function") renderCurrentTab();
        }
      }
    });
/* ▲▲▲ KẾT THÚC KHỐI [ADMIN-DATA] ▲▲▲ */
/* ▼▼▼ KHỐI [ADMIN-FUNCS] · Đăng nhập Admin, cập nhật giao diện khóa/mở, xác nhận BTC chuyển tổng ngày ▼▼▼ BẮT ĐẦU */
    function toggleAdminPermission() {
      if (!isAdminVerified) {
        const pass = prompt("🔑 Nhập mật khẩu Quản trị viên:");
        if (pass === ADMIN_PASSCODE) {
          setAdminVerifiedState(true);
          window.isAdminVerified = true;
          alert("✅ Đã cấp quyền Quản trị viên thành công!");
        } else if (pass !== null) {
          alert("❌ Mật khẩu không đúng!");
        }
      } else {
        if (confirm("🔒 Bạn có muốn khóa lại quyền Quản trị viên không?")) {
          setAdminVerifiedState(false);
          window.isAdminVerified = false;
          alert("🔒 Đã khóa quyền Quản trị viên.");
        }
      }
      updateAdminUIState();
      renderCurrentTab();
    }

    function updateAdminUIState() {
      isAdminVerified = Boolean(readAdminSession()) || isAdminVerified;
      window.isAdminVerified = isAdminVerified;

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

// --- Xác thực Admin qua ô Input trực tiếp trên bảng ---
/* ▼▼▼ XÁC THỰC ADMIN QUA Ô INPUT TRỰC TIẾP TRÊN BẢNG ▼▼▼ BẮT ĐẦU */
    function verifyAdminByInput() {
      const inputEl = document.getElementById("adminPassInput");
      if (!inputEl) return;
      const pass = inputEl.value.trim();
      if (pass === ADMIN_PASSCODE) {
        setAdminVerifiedState(true);
        window.isAdminVerified = true;
        alert("✅ Đã mở khóa quyền Quản trị viên thành công!");
        updateAdminUIState();
        renderCurrentTab();
      } else {
        alert("❌ Mật khẩu không đúng!");
      }
      inputEl.value = "";
    }
/* ▲▲▲ KẾT THÚC XÁC THỰC ADMIN ▲▲▲ */
