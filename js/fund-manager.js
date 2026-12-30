// ==========================================================================
// MODULE: fund-minigame1.js — NHẬT KÝ KHOẢN CHI & QUỸ PICK THỦ (BÁM ẢNH MẪU)
// ==========================================================================
(function () {
  const STORAGE_KEYS = {
    expenses: 'pb_expenses',
    incomes: 'pb_incomes',
    feeStatus: 'pb_fee_status',
    initialFund: 'pb_initial_fund',
    quarterCols: 'pb_quarter_cols',
    players: 'pb_players_list',
    sortOrder: 'cmtd_mg1_expense_sort',
    filterMode: 'cmtd_mg1_expense_filter'
  };

  function safeParseJson(raw, fallback) {
    if (!raw) return fallback;
    try {
      const parsed = JSON.parse(raw);
      return parsed ?? fallback;
    } catch (e) {
      return fallback;
    }
  }

  function ensureFundMiniGame1State() {
    if (!Array.isArray(window.players) || window.players.length === 0) {
      if (typeof players !== 'undefined' && Array.isArray(players) && players.length > 0) {
        window.players = players;
      } else if (typeof vdvs !== 'undefined' && Array.isArray(vdvs) && vdvs.length > 0) {
        window.players = vdvs.map((name, idx) => ({ id: idx + 1, name }));
      } else {
        const savedPlayers = safeParseJson(localStorage.getItem(STORAGE_KEYS.players), []);
        window.players = Array.isArray(savedPlayers) ? savedPlayers : [];
      }
    }

    const synced = (typeof paymentStatus !== 'undefined' && paymentStatus && paymentStatus.__fundManagerState)
      ? paymentStatus.__fundManagerState
      : null;

    if (typeof window.initialFund !== 'number') {
      const rawInit = synced && typeof synced.initialFund === 'number'
        ? synced.initialFund
        : Number(localStorage.getItem(STORAGE_KEYS.initialFund) || 0);
      window.initialFund = Number.isFinite(rawInit) ? rawInit : 0;
    }

    if (!Array.isArray(window.activeQuarterColumns) || window.activeQuarterColumns.length === 0) {
      const savedCols = safeParseJson(localStorage.getItem(STORAGE_KEYS.quarterCols), null);
      window.activeQuarterColumns = (synced && Array.isArray(synced.activeQuarterColumns) && synced.activeQuarterColumns.length)
        ? synced.activeQuarterColumns
        : (Array.isArray(savedCols) && savedCols.length ? savedCols : [
            {
              id: 'q4_san',
              title: 'Tiền Sân Quý 4',
              statusTitle: 'Trạng Thái Q4',
              defaultAmt: 800000,
              bgColor: 'teal'
            }
          ]);
    }

    if (!window.fundFeeStatus || typeof window.fundFeeStatus !== 'object') {
      const savedFees = safeParseJson(localStorage.getItem(STORAGE_KEYS.feeStatus), {});
      window.fundFeeStatus = (synced && synced.fundFeeStatus && typeof synced.fundFeeStatus === 'object')
        ? Object.assign({}, savedFees, synced.fundFeeStatus)
        : savedFees;
    }

    if (!Array.isArray(window.fundIncomes)) {
      const savedIncomes = safeParseJson(localStorage.getItem(STORAGE_KEYS.incomes), []);
      window.fundIncomes = (synced && Array.isArray(synced.fundIncomes)) ? synced.fundIncomes : savedIncomes;
    }

    if (!Array.isArray(window.fundExpenses)) {
      const savedExpenses = safeParseJson(localStorage.getItem(STORAGE_KEYS.expenses), []);
      window.fundExpenses = (synced && Array.isArray(synced.fundExpenses)) ? synced.fundExpenses : savedExpenses;
    }

    if (!window.mg1ExpenseSort) {
      window.mg1ExpenseSort = localStorage.getItem(STORAGE_KEYS.sortOrder) || 'desc';
    }
    if (!window.mg1ExpenseFilter) {
      window.mg1ExpenseFilter = localStorage.getItem(STORAGE_KEYS.filterMode) || 'all';
    }
  }

  function formatVndSimple(val) {
    const n = Number(val) || 0;
    return n.toLocaleString('vi-VN') + ' đ';
  }

  function parseDateComparable(dateStr) {
    if (!dateStr) return 0;
    const str = String(dateStr).trim();
    const parts = str.split('/');
    if (parts.length === 3) {
      const d = parseInt(parts[0], 10) || 1;
      const m = (parseInt(parts[1], 10) || 1) - 1;
      let y = parseInt(parts[2], 10) || 2026;
      if (y < 100) y += 2000;
      return new Date(y, m, d).getTime();
    }
    const ts = Date.parse(str);
    return Number.isFinite(ts) ? ts : 0;
  }

  function formatDisplayDate(dateStr) {
    if (!dateStr) return '---';
    const str = String(dateStr).trim();
    const parts = str.split('/');
    if (parts.length === 3) {
      const dd = String(parseInt(parts[0], 10) || 1).padStart(2, '0');
      const mm = String(parseInt(parts[1], 10) || 1).padStart(2, '0');
      let yyyy = parts[2];
      if (yyyy.length === 2) yyyy = '20' + yyyy;
      return `${dd}/${mm}/${yyyy}`;
    }
    return str;
  }

  function escapeHtml(text) {
    return String(text ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function persistFundMiniGame1() {
    ensureFundMiniGame1State();
    try {
      localStorage.setItem(STORAGE_KEYS.expenses, JSON.stringify(window.fundExpenses));
      localStorage.setItem(STORAGE_KEYS.incomes, JSON.stringify(window.fundIncomes));
      localStorage.setItem(STORAGE_KEYS.feeStatus, JSON.stringify(window.fundFeeStatus));
      localStorage.setItem(STORAGE_KEYS.initialFund, String(Number(window.initialFund) || 0));
      localStorage.setItem(STORAGE_KEYS.quarterCols, JSON.stringify(window.activeQuarterColumns));
      localStorage.setItem(STORAGE_KEYS.players, JSON.stringify(window.players));
      localStorage.setItem(STORAGE_KEYS.sortOrder, window.mg1ExpenseSort || 'desc');
      localStorage.setItem(STORAGE_KEYS.filterMode, window.mg1ExpenseFilter || 'all');
    } catch (e) {}

    if (typeof paymentStatus !== 'undefined' && paymentStatus) {
      paymentStatus.__fundManagerState = {
        initialFund: Number(window.initialFund) || 0,
        activeQuarterColumns: window.activeQuarterColumns.slice(),
        fundFeeStatus: Object.assign({}, window.fundFeeStatus),
        fundIncomes: window.fundIncomes.slice(),
        fundExpenses: window.fundExpenses.slice()
      };
    }

    if (typeof saveDataToFirestore === 'function') {
      saveDataToFirestore();
    } else if (typeof saveFundData === 'function') {
      saveFundData();
    }
  }

  function guardAdmin(action) {
    if (typeof requireAdminAuth === 'function') {
      requireAdminAuth(action);
      return;
    }
    if (typeof isAdminVerified !== 'undefined' && !isAdminVerified) {
      alert('🔒 Tính năng này đang bị khóa. Vui lòng đăng nhập Admin ở góc trên.');
      return;
    }
    action();
  }

  function getQuarterCollectedSum() {
    ensureFundMiniGame1State();
    let total = 0;
    (window.activeQuarterColumns || []).forEach(col => {
      (window.players || []).forEach(p => {
        const statusKey = `${p.id}_${col.id}_status`;
        const amtKey = `${p.id}_${col.id}_amt`;
        const st = window.fundFeeStatus[statusKey] || 'unpaid';
        const amt = window.fundFeeStatus[amtKey] !== undefined ? Number(window.fundFeeStatus[amtKey]) : Number(col.defaultAmt || 0);
        if (st === 'paid') total += amt;
      });
    });
    return total;
  }

  function getExpenseTotal() {
    ensureFundMiniGame1State();
    return (window.fundExpenses || []).reduce((sum, item) => sum + Math.abs(Number(item.amount) || 0), 0);
  }

  function getStatusSelectStyle(statusVal) {
    switch (statusVal) {
      case 'paid':
        return 'background:#dcfce7;color:#166534;border-color:#4ade80;';
      case 'pause':
        return 'background:#fef3c7;color:#92400e;border-color:#fbbf24;';
      case 'not_arrived':
        return 'background:#e2e8f0;color:#334155;border-color:#94a3b8;';
      default:
        return 'background:#fee2e2;color:#991b1b;border-color:#f87171;';
    }
  }

  function injectMiniGame1FundStyles() {
    if (document.getElementById('cmtdFundMiniGame1Styles')) return;
    const style = document.createElement('style');
    style.id = 'cmtdFundMiniGame1Styles';
    style.textContent = `
      .mg1-fund-wrap { display: flex; flex-direction: column; gap: 16px; }
      .mg1-card {
        background: #ffffff;
        border: 1px solid #e2e8f0;
        border-radius: 14px;
        box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05);
        overflow: hidden;
      }
      .mg1-card-head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 14px 18px;
        border-bottom: 1px solid #e2e8f0;
        background: #ffffff;
      }
      .mg1-title-group { display: flex; align-items: flex-start; gap: 10px; }
      .mg1-icon-badge {
        width: 24px; height: 24px; border-radius: 999px;
        display: inline-flex; align-items: center; justify-content: center;
        font-size: 12px; font-weight: 800; flex-shrink: 0; margin-top: 2px;
      }
      .mg1-icon-expense { background: #fee2e2; color: #dc2626; }
      .mg1-icon-members { background: #dcfce7; color: #16a34a; }
      .mg1-title { margin: 0; font-size: 15px; font-weight: 800; color: #0f172a; }
      .mg1-sub { margin: 2px 0 0; font-size: 11.5px; color: #64748b; }
      .mg1-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
      .mg1-pill-muted {
        background: #f1f5f9; color: #334155; border: 1px solid #cbd5e1;
        border-radius: 8px; padding: 6px 10px; font-size: 11.5px; font-weight: 700;
      }
      .mg1-btn-red {
        background: #e11d48; color: #fff; border: none; border-radius: 8px;
        padding: 7px 12px; font-size: 12px; font-weight: 800; cursor: pointer;
      }
      .mg1-btn-red:hover { background: #be123c; }
      .mg1-btn-green {
        background: #059669; color: #fff; border: none; border-radius: 8px;
        padding: 7px 12px; font-size: 12px; font-weight: 800; cursor: pointer;
      }
      .mg1-btn-blue {
        background: #2563eb; color: #fff; border: none; border-radius: 8px;
        padding: 7px 12px; font-size: 12px; font-weight: 800; cursor: pointer;
      }
      .mg1-notice-red {
        margin: 12px 18px 0;
        padding: 9px 12px;
        border-radius: 8px;
        background: #fef2f2;
        border: 1px solid #fecdd3;
        color: #be123c;
        font-size: 11.5px;
        font-weight: 600;
      }
      .mg1-filter-bar {
        display: flex; flex-wrap: wrap; align-items: center; gap: 10px;
        padding: 10px 18px; font-size: 12px; color: #334155;
      }
      .mg1-select, .mg1-search {
        border: 1px solid #cbd5e1; border-radius: 8px; padding: 5px 9px;
        font-size: 12px; color: #0f172a; background: #fff;
      }
      .mg1-table-wrap { width: 100%; overflow-x: auto; }
      .mg1-table { width: 100%; border-collapse: collapse; font-size: 12px; }
      .mg1-table th {
        background: #f8fafc; color: #334155; font-weight: 700;
        padding: 10px 12px; border-bottom: 1px solid #e2e8f0; white-space: nowrap;
      }
      .mg1-table td {
        padding: 9px 12px; border-bottom: 1px solid #f1f5f9;
        color: #1e293b; vertical-align: middle; white-space: nowrap;
      }
      .mg1-table tr:hover td { background: #f8fafc; }
      .mg1-source-link { color: #2563eb; font-weight: 700; }
      .mg1-amt-neg { color: #dc2626; font-weight: 800; text-align: right; }
      .mg1-icon-btn {
        background: transparent; border: none; cursor: pointer;
        padding: 4px 6px; border-radius: 6px; font-size: 13px;
      }
      .mg1-icon-btn.edit { color: #2563eb; }
      .mg1-icon-btn.del { color: #64748b; }
      .mg1-icon-btn.del:hover { color: #dc2626; }
      .mg1-amt-input {
        width: 96px; text-align: center; font-weight: 700; font-size: 12px;
        border: 1px solid #cbd5e1; border-radius: 6px; padding: 4px 6px; color: #0f172a;
      }
      .mg1-status-select {
        border-radius: 999px; border: 1px solid #cbd5e1;
        padding: 3px 10px; font-size: 11px; font-weight: 800; cursor: pointer;
      }
      .mg1-del-pill {
        background: #fff1f2; color: #e11d48; border: 1px solid #fecdd3;
        border-radius: 6px; padding: 3px 9px; font-size: 11px; font-weight: 700; cursor: pointer;
      }
      .mg1-summary-row-1 td { background: #f0fdf4; color: #0f766e; font-weight: 800; border-top: 2px solid #99f6e4; }
      .mg1-summary-row-2 td { background: #fef2f2; color: #be123c; font-weight: 800; }
      .mg1-summary-row-3 td { background: #fff1f2; color: #be123c; font-weight: 900; font-size: 13px; }
    `;
    document.head.appendChild(style);
  }

  function renderExpenseJournalSection() {
    ensureFundMiniGame1State();
    const sortOrder = window.mg1ExpenseSort || 'desc';
    const filterMode = window.mg1ExpenseFilter || 'all';

    let rows = (window.fundExpenses || []).slice();
    if (filterMode === 'noted') {
      rows = rows.filter(r => r && r.note && String(r.note).trim() !== '' && String(r.note).trim() !== '---');
    } else if (filterMode === 'cash') {
      rows = rows.filter(r => /tiền mặt/i.test(String(r.note || '') + ' ' + String(r.source || '')));
    } else if (filterMode === 'ck') {
      rows = rows.filter(r => /\bck\b|chuyển khoản/i.test(String(r.note || '') + ' ' + String(r.source || '')));
    }

    rows.sort((a, b) => {
      const diff = parseDateComparable(a.date) - parseDateComparable(b.date);
      return sortOrder === 'asc' ? diff : -diff;
    });

    const totalExpense = getExpenseTotal();
    const bodyHtml = rows.length
      ? rows.map(item => {
          const amt = Math.abs(Number(item.amount) || 0);
          return `
            <tr>
              <td>${escapeHtml(formatDisplayDate(item.date))}</td>
              <td style="font-weight:600;color:#0f172a;">${escapeHtml(item.desc || '')}</td>
              <td class="mg1-amt-neg">-${formatVndSimple(amt)}</td>
              <td><span class="mg1-source-link">${escapeHtml(item.source || '---')}</span></td>
              <td style="color:#64748b;">${escapeHtml(item.note || '---')}</td>
              <td style="text-align:center;">
                <button type="button" class="mg1-icon-btn edit" title="Sửa" onclick="mg1EditExpense(${item.id})"><i class="fa-solid fa-pen"></i></button>
                <button type="button" class="mg1-icon-btn del" title="Xóa" onclick="mg1DeleteExpense(${item.id})"><i class="fa-regular fa-trash-can"></i></button>
              </td>
            </tr>
          `;
        }).join('')
      : `<tr><td colspan="6" style="text-align:center;color:#94a3b8;padding:18px;">Chưa có khoản chi nào.</td></tr>`;

    return `
      <section class="mg1-card">
        <div class="mg1-card-head">
          <div class="mg1-title-group">
            <span class="mg1-icon-badge mg1-icon-expense"><i class="fa-solid fa-arrow-up"></i></span>
            <div>
              <h3 class="mg1-title">Nhật Ký Khoản Chi</h3>
              <p class="mg1-sub">Tiền thuê sân, bóng, giải thưởng &amp; giao lưu</p>
            </div>
          </div>
          <div class="mg1-actions">
            <span class="mg1-pill-muted">
              <i class="fa-solid fa-up-down"></i>
              ${sortOrder === 'asc' ? 'Đã sắp xếp theo thời gian cũ nhất' : 'Đã sắp xếp theo thời gian mới nhất'}
            </span>
            <button type="button" class="mg1-btn-red" onclick="mg1AddExpensePrompt()">+ Thêm Chi</button>
          </div>
        </div>

        <div class="mg1-notice-red">
          <i class="fa-solid fa-circle-info"></i>
          Bảng ghi nhận toàn bộ các khoản chi tiêu thực tế của câu lạc bộ (tiền sân, nước uống, thiết bị sân bãi, liên hoan).
        </div>

        <div class="mg1-filter-bar">
          <label style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
            <i class="fa-solid fa-arrow-down-short-wide"></i> Sắp xếp theo ngày:
            <select class="mg1-select" onchange="mg1SetExpenseSort(this.value)">
              <option value="desc" ${sortOrder === 'desc' ? 'selected' : ''}>Mới nhất → Cũ nhất</option>
              <option value="asc" ${sortOrder === 'asc' ? 'selected' : ''}>Cũ nhất → Mới nhất</option>
            </select>
          </label>
          <label style="display:inline-flex;align-items:center;gap:6px;font-weight:700;">
            <i class="fa-solid fa-list"></i> Hiển thị:
            <select class="mg1-select" onchange="mg1SetExpenseFilter(this.value)">
              <option value="all" ${filterMode === 'all' ? 'selected' : ''}>Tất cả</option>
              <option value="noted" ${filterMode === 'noted' ? 'selected' : ''}>Có ghi chú</option>
              <option value="cash" ${filterMode === 'cash' ? 'selected' : ''}>Tiền mặt</option>
              <option value="ck" ${filterMode === 'ck' ? 'selected' : ''}>CK</option>
            </select>
          </label>
        </div>

        <div class="mg1-table-wrap">
          <table class="mg1-table">
            <thead>
              <tr>
                <th style="text-align:left;">Ngày</th>
                <th style="text-align:left;">Nội dung</th>
                <th style="text-align:right;">Số tiền</th>
                <th style="text-align:left;">Hạng mục / Pick thủ</th>
                <th style="text-align:left;">Ghi chú</th>
                <th style="text-align:center;">Thao tác</th>
              </tr>
            </thead>
            <tbody>${bodyHtml}</tbody>
            <tfoot>
              <tr style="background:#f8fafc;font-weight:800;">
                <td colspan="2" style="color:#0f172a;">Tổng Khoản Chi:</td>
                <td colspan="4" style="text-align:right;color:#e11d48;">${formatVndSimple(totalExpense)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    `;
  }

  function renderMembersFundSection() {
    ensureFundMiniGame1State();
    const cols = window.activeQuarterColumns || [];
    const searchVal = (window.mg1MemberSearch || '').trim().toLowerCase();
    const playersList = (window.players || []).filter(p => p && String(p.name || '').toLowerCase().includes(searchVal));

    const colHeaders = cols.map(col => `
      <th style="text-align:center;color:#0f766e;background:#f0fdf4;">
        <input type="text" value="${escapeHtml(col.title || 'Quỹ')}" onchange="mg1RenameCol('${escapeHtml(col.id)}','title',this.value)"
          style="border:none;background:transparent;text-align:center;font-weight:800;color:#0f766e;width:120px;cursor:pointer;" />
      </th>
      <th style="text-align:center;color:#0f766e;background:#f0fdf4;">
        <input type="text" value="${escapeHtml(col.statusTitle || 'Trạng Thái')}" onchange="mg1RenameCol('${escapeHtml(col.id)}','statusTitle',this.value)"
          style="border:none;background:transparent;text-align:center;font-weight:800;color:#0f766e;width:110px;cursor:pointer;" />
      </th>
    `).join('');

    const rowsHtml = playersList.map((p, idx) => {
      const cells = cols.map(col => {
        const amtKey = `${p.id}_${col.id}_amt`;
        const statusKey = `${p.id}_${col.id}_status`;
        const amt = window.fundFeeStatus[amtKey] !== undefined ? Number(window.fundFeeStatus[amtKey]) : Number(col.defaultAmt || 0);
        const st = window.fundFeeStatus[statusKey] || 'unpaid';
        return `
          <td style="text-align:center;">
            <input type="number" step="10000" class="mg1-amt-input" value="${amt}"
              onchange="mg1UpdateMemberFee(${p.id},'${escapeHtml(col.id)}','amt',this.value)" />
          </td>
          <td style="text-align:center;">
            <select class="mg1-status-select" style="${getStatusSelectStyle(st)}"
              onchange="mg1UpdateMemberFee(${p.id},'${escapeHtml(col.id)}','status',this.value)">
              <option value="paid" ${st === 'paid' ? 'selected' : ''}>Đã đóng</option>
              <option value="pause" ${st === 'pause' ? 'selected' : ''}>Tạm nghỉ</option>
              <option value="not_arrived" ${st === 'not_arrived' ? 'selected' : ''}>NO (Chưa đến)</option>
              <option value="unpaid" ${st === 'unpaid' ? 'selected' : ''}>Chưa đóng</option>
            </select>
          </td>
        `;
      }).join('');

      return `
        <tr>
          <td style="text-align:center;color:#64748b;">${idx + 1}</td>
          <td style="font-weight:700;color:#2563eb;">${escapeHtml(p.name)}</td>
          ${cells}
          <td style="text-align:center;">
            <button type="button" class="mg1-del-pill" onclick="mg1DeleteMember(${p.id})">Xóa</button>
          </td>
        </tr>
      `;
    }).join('');

    const totalThu = getQuarterCollectedSum();
    const totalChi = getExpenseTotal();
    const conLai = totalThu - totalChi;
    const firstColTitle = (cols[0] && cols[0].title) || 'Tiền Sân Quý 4';
    const colSpanAll = 3 + cols.length * 2;

    return `
      <section class="mg1-card">
        <div class="mg1-card-head">
          <div class="mg1-title-group">
            <span class="mg1-icon-badge mg1-icon-members"><i class="fa-solid fa-users"></i></span>
            <div>
              <h3 class="mg1-title">Danh Sách Pick Thủ CLB &amp; Tiền Sân Các Quý</h3>
              <p class="mg1-sub">Click tên cột để sửa. Tiền thu từ từng Quý sẽ tự động bổ vào Nhật Ký Khoản Thu ở trên.</p>
            </div>
          </div>
          <div class="mg1-actions">
            <button type="button" class="mg1-btn-green" onclick="mg1AddQuarterColPrompt()">+ Thêm Cột Quỹ Mới</button>
            <button type="button" class="mg1-btn-blue" onclick="mg1AddMemberPrompt()"><i class="fa-solid fa-user-plus"></i> Thêm Pick Thủ</button>
            <input type="text" class="mg1-search" placeholder="Tìm Pick thủ..." value="${escapeHtml(window.mg1MemberSearch || '')}"
              oninput="window.mg1MemberSearch=this.value;renderFundMiniGame1View();" />
          </div>
        </div>

        <div class="mg1-table-wrap">
          <table class="mg1-table">
            <thead>
              <tr>
                <th style="text-align:center;width:48px;">STT</th>
                <th style="text-align:left;">Tên Pick Thủ</th>
                ${colHeaders}
                <th style="text-align:center;width:80px;">Thao Tác</th>
              </tr>
            </thead>
            <tbody>${rowsHtml || `<tr><td colspan="${colSpanAll}" style="text-align:center;color:#94a3b8;padding:16px;">Không tìm thấy Pick thủ.</td></tr>`}</tbody>
            <tfoot>
              <tr class="mg1-summary-row-1">
                <td colspan="2">TỔNG THU CÁC QUỸ:</td>
                <td colspan="${Math.max(1, cols.length * 2 - 1)}" style="text-align:center;">${escapeHtml(firstColTitle)}: ${formatVndSimple(totalThu)}</td>
                <td style="text-align:right;">${formatVndSimple(totalThu)}</td>
              </tr>
              <tr class="mg1-summary-row-2">
                <td colspan="2">DÒNG CHI QUỸ:</td>
                <td colspan="${cols.length * 2}" style="text-align:center;">Tổng Các Khoản Chi Tiền Sân &amp; Sinh Hoạt:</td>
                <td style="text-align:right;">-${formatVndSimple(totalChi)}</td>
              </tr>
              <tr class="mg1-summary-row-3">
                <td colspan="${colSpanAll}" style="text-align:center;">
                  THU - CHI CÒN LẠI: &nbsp;&nbsp;&nbsp; <span style="color:${conLai >= 0 ? '#0f766e' : '#be123c'};">${formatVndSimple(conLai)}</span>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    `;
  }

  function renderFundMiniGame1View(container) {
    const target = container || document.getElementById('tabContent') || document.getElementById('minigame1FundRoot');
    if (!target) return;
    injectMiniGame1FundStyles();
    ensureFundMiniGame1State();
    target.innerHTML = `
      <div class="mg1-fund-wrap">
        ${renderExpenseJournalSection()}
        ${renderMembersFundSection()}
      </div>
    `;
  }

  window.renderFundMiniGame1View = renderFundMiniGame1View;
  window.renderMiniGame1FundTab = renderFundMiniGame1View;

  if (typeof window.registerMiniGame1Tab === 'function') {
    window.registerMiniGame1Tab('fund', renderFundMiniGame1View);
  }

  window.mg1SetExpenseSort = function (val) {
    window.mg1ExpenseSort = val === 'asc' ? 'asc' : 'desc';
    persistFundMiniGame1();
    renderFundMiniGame1View();
  };

  window.mg1SetExpenseFilter = function (val) {
    window.mg1ExpenseFilter = val || 'all';
    persistFundMiniGame1();
    renderFundMiniGame1View();
  };

  window.mg1AddExpensePrompt = function () {
    guardAdmin(() => {
      const desc = prompt('Nhập nội dung khoản chi:');
      if (!desc || !desc.trim()) return;
      const amtRaw = prompt('Nhập số tiền chi (VNĐ, vd: 450000):');
      const amount = Math.abs(Number(String(amtRaw || '').replace(/[^\d.-]/g, '')));
      if (!amount) return;
      const source = prompt('Hạng mục / Pick thủ (vd: Tiến Thọ, Vân Đình):', '') || '---';
      const note = prompt('Ghi chú (vd: ck, Tiền mặt):', '---') || '---';
      const now = new Date();
      const dateStr = prompt('Ngày chi (dd/mm/yyyy):', `${String(now.getDate()).padStart(2, '0')}/${String(now.getMonth() + 1).padStart(2, '0')}/${now.getFullYear()}`) || '';
      window.fundExpenses.unshift({
        id: Date.now(),
        date: dateStr.trim(),
        desc: desc.trim(),
        amount,
        source: source.trim(),
        note: note.trim()
      });
      persistFundMiniGame1();
      renderFundMiniGame1View();
    });
  };

  window.mg1EditExpense = function (id) {
    guardAdmin(() => {
      const item = (window.fundExpenses || []).find(x => x && x.id === id);
      if (!item) return;
      const desc = prompt('Nội dung khoản chi:', item.desc || '');
      if (desc === null) return;
      const amtRaw = prompt('Số tiền (VNĐ):', Math.abs(Number(item.amount) || 0));
      if (amtRaw === null) return;
      const source = prompt('Hạng mục / Pick thủ:', item.source || '');
      if (source === null) return;
      const note = prompt('Ghi chú:', item.note || '');
      if (note === null) return;
      const dateStr = prompt('Ngày (dd/mm/yyyy):', item.date || '');
      if (dateStr === null) return;

      item.desc = desc.trim() || item.desc;
      item.amount = Math.abs(Number(String(amtRaw).replace(/[^\d.-]/g, ''))) || item.amount;
      item.source = source.trim();
      item.note = note.trim();
      item.date = dateStr.trim();
      persistFundMiniGame1();
      renderFundMiniGame1View();
    });
  };

  window.mg1DeleteExpense = function (id) {
    guardAdmin(() => {
      if (!confirm('Xóa khoản chi này?')) return;
      window.fundExpenses = (window.fundExpenses || []).filter(x => x && x.id !== id);
      persistFundMiniGame1();
      renderFundMiniGame1View();
    });
  };

  window.mg1AddQuarterColPrompt = function () {
    guardAdmin(() => {
      const title = prompt('Tên cột quỹ mới (vd: Tiền Sân Quý 1/2027):', `Tiền Sân Quý ${window.activeQuarterColumns.length + 1}`);
      if (!title || !title.trim()) return;
      const amtRaw = prompt('Mức quỹ mặc định (VNĐ):', '800000');
      const defaultAmt = Number(String(amtRaw || '800000').replace(/[^\d.-]/g, '')) || 0;
      window.activeQuarterColumns.push({
        id: 'q_' + Date.now(),
        title: title.trim(),
        statusTitle: 'Trạng Thái',
        defaultAmt,
        bgColor: 'teal'
      });
      persistFundMiniGame1();
      renderFundMiniGame1View();
    });
  };

  window.mg1RenameCol = function (colId, field, value) {
    guardAdmin(() => {
      const col = (window.activeQuarterColumns || []).find(c => c.id === colId);
      if (!col) return;
      col[field] = value;
      persistFundMiniGame1();
      renderFundMiniGame1View();
    });
  };

  window.mg1AddMemberPrompt = function () {
    guardAdmin(() => {
      const name = prompt('Nhập tên Pick thủ mới:');
      if (!name || !name.trim()) return;
      const maxId = (window.players || []).reduce((m, p) => Math.max(m, Number(p.id) || 0), 0);
      window.players.push({ id: maxId + 1, name: name.trim(), gender: 'Nam' });
      if (typeof vdvs !== 'undefined' && Array.isArray(vdvs) && !vdvs.includes(name.trim())) {
        vdvs.push(name.trim());
      }
      persistFundMiniGame1();
      renderFundMiniGame1View();
    });
  };

  window.mg1UpdateMemberFee = function (playerId, colId, field, value) {
    guardAdmin(() => {
      if (field === 'amt') {
        window.fundFeeStatus[`${playerId}_${colId}_amt`] = Number(value) || 0;
      } else {
        window.fundFeeStatus[`${playerId}_${colId}_status`] = value;
      }
      persistFundMiniGame1();
      renderFundMiniGame1View();
    });
  };

  window.mg1DeleteMember = function (playerId) {
    guardAdmin(() => {
      if (!confirm('Xóa Pick thủ này khỏi danh sách quỹ?')) return;
      window.players = (window.players || []).filter(p => p.id !== playerId);
      persistFundMiniGame1();
      renderFundMiniGame1View();
    });
  };
})();
