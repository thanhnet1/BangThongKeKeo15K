// ==========================================================================
// MODULE 03: PICK THỦ (Danh sách VĐV, Màu sắc & Thêm/Sửa/Xóa Pick Thủ)
// ==========================================================================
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
