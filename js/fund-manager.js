// ==========================================
// QUẢN LÝ QUỸ, THU CHI & XUẤT EXCEL QUỸ
// BTC ngày đấu (giá trị dương) chuyển từng ngày "Thu tiền kèo ngày.." khi CÓ + Ghi chú chỉnh sửa được
// ==========================================
window.fundYearFilter = window.fundYearFilter || '2027';
window.__fundYearLockedByUser = window.__fundYearLockedByUser || false;
window.fundIncomeNoteOverrides = window.fundIncomeNoteOverrides || {};

function parseFundDateParts(dateStr) {
    if (!dateStr) return null;
    const m = String(dateStr).trim().match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (!m) return null;
    const day = parseInt(m[1], 10);
    const month = parseInt(m[2], 10);
    let year = parseInt(m[3], 10);
    if (year < 100) year += 2000;
    if (!month || !year) return null;
    return { day, month, year };
}

function getDateKeyVariants(dateStr) {
    const raw = String(dateStr || '').trim();
    const set = new Set(raw ? [raw] : []);
    const p = parseFundDateParts(raw);
    if (p) {
        const yy = String(p.year).slice(-2);
        const mm = String(p.month).padStart(2, '0');
        const dd = String(p.day).padStart(2, '0');
        set.add(`${p.day}/${p.month}/${p.year}`);
        set.add(`${dd}/${mm}/${p.year}`);
        set.add(`${p.day}/${p.month}/${yy}`);
        set.add(`${dd}/${mm}/${yy}`);
        set.add(`${dd}/${p.month}/${p.year}`);
        set.add(`${p.day}/${mm}/${p.year}`);
    }
    return Array.from(set);
}

function getPaymentStatusObjByDate(dateStr) {
    const ps = window.paymentStatus || {};
    for (const k of getDateKeyVariants(dateStr)) {
        if (ps[k] && typeof ps[k] === 'object') return ps[k];
    }
    return null;
}

function getMatchesListByDate(dateStr) {
    const md = window.matchesData || {};
    for (const k of getDateKeyVariants(dateStr)) {
        if (Array.isArray(md[k]) && md[k].length > 0) return md[k];
    }
    for (const k of getDateKeyVariants(dateStr)) {
        if (Array.isArray(md[k])) return md[k];
    }
    return [];
}

function getDateKeoModeByDate(dateStr) {
    const dm = window.dateKeoMode || {};
    for (const k of getDateKeyVariants(dateStr)) {
        if (dm[k]) return dm[k];
    }
    return 'default';
}

function extractFundYear(dateStr) {
    const p = parseFundDateParts(dateStr);
    return p ? String(p.year) : '2027';
}

function isFromJan2027Onward(dateStr) {
    const p = parseFundDateParts(dateStr);
    if (!p) return false;
    return p.year > 2027 || (p.year === 2027 && p.month >= 1);
}

function isQuarterColInYear(col, targetYear) {
    if (!col) return false;
    const text = `${col.id || ''} ${col.title || ''}`;
    const m2 = text.match(/\b20(\d{2})\b/);
    if (m2) return `20${m2[1]}` === String(targetYear);
    const mSlash = text.match(/\/(\d{2})\b/);
    if (mSlash) return `20${mSlash[1]}` === String(targetYear);
    return String(targetYear) === '2027';
}

function isDayBtcTransferYes(dateStr) {
    const ps = window.paymentStatus || {};
    const variants = getDateKeyVariants(dateStr);

    for (const k of variants) {
        const yesNoKey = `btc_yesno_${k}_day_main`;
        if (Object.prototype.hasOwnProperty.call(ps, yesNoKey)) {
            return ps[yesNoKey] === 'YES';
        }
    }

    const o = getPaymentStatusObjByDate(dateStr);
    if (o && typeof o === 'object') {
        if (o.btcYesNoByTable && typeof o.btcYesNoByTable.day_main === 'string') {
            return o.btcYesNoByTable.day_main === 'YES';
        }
        if (typeof o.btcNoteAdminOption === 'string') {
            return o.btcNoteAdminOption === 'YES';
        }
    }
    return false;
}

function getBtcThuVeForDate(dateStr) {
    const ps = window.paymentStatus || {};
    const o = getPaymentStatusObjByDate(dateStr);

    if (o && typeof o === 'object') {
        if (o.btcThuVeBreakdown && typeof o.btcThuVeBreakdown.day_main === 'number' && o.btcThuVeBreakdown.day_main !== 0) {
            return o.btcThuVeBreakdown.day_main;
        }
        if (typeof o.btcThuVeTong === 'number' && o.btcThuVeTong !== 0 && isDayBtcTransferYes(dateStr)) {
            return o.btcThuVeTong;
        }
    }

    for (const k of getDateKeyVariants(dateStr)) {
        const tongKey = `btc_tonghop_${k}`;
        if (typeof ps[tongKey] === 'number' && ps[tongKey] !== 0 && isDayBtcTransferYes(dateStr)) {
            return ps[tongKey];
        }
    }

    const matches = getMatchesListByDate(dateStr);
    const fineMapBtc = typeof getAbsentFineMap === 'function' ? getAbsentFineMap(dateStr) : {};
    if ((!matches || matches.length === 0) && Object.keys(fineMapBtc).length === 0) return 0;

    let statsDay = {};
    const roster = (Array.isArray(window.players) && window.players.length > 0)
        ? window.players.map(p => p && p.name).filter(Boolean)
        : (typeof vdvs !== 'undefined' && Array.isArray(vdvs) ? vdvs : []);

    roster.forEach(name => {
        statsDay[String(name).trim()] = { played: 0, total: 0 };
    });

    const fallbackMode = getDateKeoModeByDate(dateStr);
    matches.forEach(m => {
        if (!m) return;
        const s1 = parseInt(m.score1);
        const s2 = parseInt(m.score2);
        const mMode = m.keoMode || (m.keoType === 'free' ? 'free' : fallbackMode) || 'default';

        let winAmt = 5, loseAmt = -15;
        if (mMode === "k0" || mMode === "no_keo") { winAmt = 0; loseAmt = 0; }
        else if (mMode === "k25") { winAmt = 0; loseAmt = -25; }
        else if (mMode === "free") {
            winAmt = parseFloat(m.customWin);
            loseAmt = parseFloat(m.customLose);
            if (isNaN(winAmt)) winAmt = 5;
            if (isNaN(loseAmt)) loseAmt = -15;
            if (loseAmt > 0) loseAmt = -loseAmt;
        }

        if (!isNaN(s1) && !isNaN(s2)) {
            const pair1 = [m.c1_p1, m.c1_p2].filter(Boolean).map(x => String(x).trim());
            const pair2 = [m.c2_p1, m.c2_p2].filter(Boolean).map(x => String(x).trim());
            let isHam = (s1 === 0 || s2 === 0);
            let effWin = isHam ? (winAmt > 0 ? winAmt * 2 : 0) : winAmt;
            let effLose = isHam ? loseAmt * 2 : loseAmt;

            if (s1 > s2) {
                pair1.forEach(v => { if (!statsDay[v]) statsDay[v] = { played: 0, total: 0 }; statsDay[v].played++; statsDay[v].total += effWin; });
                pair2.forEach(v => { if (!statsDay[v]) statsDay[v] = { played: 0, total: 0 }; statsDay[v].played++; statsDay[v].total += effLose; });
            } else if (s2 > s1) {
                pair2.forEach(v => { if (!statsDay[v]) statsDay[v] = { played: 0, total: 0 }; statsDay[v].played++; statsDay[v].total += effWin; });
                pair1.forEach(v => { if (!statsDay[v]) statsDay[v] = { played: 0, total: 0 }; statsDay[v].played++; statsDay[v].total += effLose; });
            }
        }
    });

    Object.keys(fineMapBtc).forEach(pName => {
        const key = String(pName).trim();
        if (!statsDay[key]) statsDay[key] = { played: 0, total: 0 };
        statsDay[key].total += fineMapBtc[pName];
        statsDay[key].absent = true;
    });

    let sumAmDay = 0, sumBringBackDay = 0;
    Object.keys(statsDay).forEach(pName => {
        let st = statsDay[pName];
        if (st.played > 0 || st.absent) {
            if (st.total < 0) sumAmDay += st.total;
            else if (st.played >= 4 && st.total > 0) sumBringBackDay += st.total;
        }
    });

    return (sumAmDay + sumBringBackDay);
}

function compareFundDatesDesc(a, b) {
    const pa = parseFundDateParts(a) || { year: 0, month: 0, day: 0 };
    const pb = parseFundDateParts(b) || { year: 0, month: 0, day: 0 };
    if (pb.year !== pa.year) return pb.year - pa.year;
    if (pb.month !== pa.month) return pb.month - pa.month;
    return pb.day - pa.day;
}

function getAllCandidateDates() {
    const set = new Set();
    (window.dates || []).forEach(d => { if (d) set.add(String(d).trim()); });
    if (window.matchesData && typeof window.matchesData === 'object') {
        Object.keys(window.matchesData).forEach(k => {
            if (parseFundDateParts(k)) set.add(String(k).trim());
        });
    }
    if (window.paymentStatus && typeof window.paymentStatus === 'object') {
        Object.keys(window.paymentStatus).forEach(k => {
            if (parseFundDateParts(k)) set.add(String(k).trim());
            const mYesNo = String(k).match(/^btc_yesno_(.+)_day_main$/);
            if (mYesNo && parseFundDateParts(mYesNo[1])) set.add(mYesNo[1].trim());
        });
    }
    return Array.from(set);
}

// Tạo từng dòng "Thu tiền kèo ngày.." cho các ngày có trạng thái BTC thu về = CÓ
function getDailyBtcIncomes(yearFilter = window.fundYearFilter) {
    const targetYear = String(yearFilter || '2027');
    const overrides = window.fundIncomeNoteOverrides || {};
    const rows = [];
    const seenCanonical = new Set();

    const sortedDates = getAllCandidateDates().sort(compareFundDatesDesc);
    sortedDates.forEach(d => {
        const p = parseFundDateParts(d);
        if (!p) return;

        const canonical = `${p.day}/${p.month}/${p.year}`;
        if (seenCanonical.has(canonical)) return;

        if (targetYear === '2027') {
            if (!isFromJan2027Onward(canonical)) return;
        } else if (targetYear !== 'ALL') {
            if (String(p.year) !== targetYear) return;
        }

        if (!isDayBtcTransferYes(d)) return;

        const dayNetK = getBtcThuVeForDate(d);
        const positiveAmt = Math.abs(Number(dayNetK || 0) * 1000);
        if (positiveAmt <= 0) return;

        seenCanonical.add(canonical);

        const defaultNote = 'Chuyển từ bảng kèo ngày (CÓ)';
        const customNote = Object.prototype.hasOwnProperty.call(overrides, canonical)
            ? overrides[canonical]
            : (Object.prototype.hasOwnProperty.call(overrides, d) ? overrides[d] : defaultNote);

        rows.push({
            id: `auto-btc-day-${canonical}`,
            dateKey: canonical,
            isAutoBtc: true,
            date: canonical,
            desc: `Thu tiền kèo ngày ${canonical}`,
            amount: positiveAmt,
            source: 'BTC Kèo ngày (+)',
            note: customNote,
            sortParts: p
        });
    });

    return rows;
}

function getQuarterCollectedTotals(yearFilter = window.fundYearFilter) {
    let totals = {};
    (window.activeQuarterColumns || []).forEach(col => {
        if (yearFilter && yearFilter !== 'ALL' && !isQuarterColInYear(col, yearFilter)) return;
        let colSum = 0;
        (window.players || []).forEach(p => {
            const qKey = col.id;
            const currentStatus = window.fundFeeStatus[`${p.id}_${qKey}_status`] || (window.fundFeeStatus[`${p.id}_${qKey}`] ? "paid" : "unpaid");
            const currentAmt = window.fundFeeStatus[`${p.id}_${qKey}_amt`] !== undefined ? Number(window.fundFeeStatus[`${p.id}_${qKey}_amt`]) : Number(col.defaultAmt || 0);
            if (currentStatus === "paid") {
                colSum += currentAmt;
            }
        });
        totals[col.id] = colSum;
    });
    return totals;
}

function computeFundBreakdownByYear(yearFilter = window.fundYearFilter) {
    ensureFundStateInitialized();
    const targetYear = String(yearFilter || '2027');

    const manualFiltered = (window.fundIncomes || []).filter(item => {
        if (targetYear === 'ALL') return true;
        if (targetYear === '2027') return isFromJan2027Onward(item && item.date);
        return extractFundYear(item && item.date) === targetYear;
    });

    const dailyBtcRows = getDailyBtcIncomes(targetYear);
    const filteredIncomes = [...dailyBtcRows, ...manualFiltered];

    const filteredExpenses = (window.fundExpenses || []).filter(item => {
        if (targetYear === 'ALL') return true;
        if (targetYear === '2027') return isFromJan2027Onward(item && item.date);
        return extractFundYear(item && item.date) === targetYear;
    });

    const manualIncome = manualFiltered.reduce((sum, item) => sum + Math.abs(Number(item.amount) || 0), 0);
    const quarterTotals = getQuarterCollectedTotals(targetYear);
    const quartersIncome = Object.values(quarterTotals).reduce((a, b) => a + Math.abs(Number(b) || 0), 0);
    const dailyBtcIncome = dailyBtcRows.reduce((sum, item) => sum + Math.abs(Number(item.amount) || 0), 0);

    const totalExpense = filteredExpenses.reduce((sum, item) => sum + Math.abs(Number(item.amount) || 0), 0);
    const grandTotalIncome = manualIncome + quartersIncome + dailyBtcIncome;

    const openingFund = targetYear === '2026' ? 0 : (Number(window.initialFund) || 0);
    const currentBalance = openingFund + grandTotalIncome - totalExpense;

    const incomes2026Manual = (window.fundIncomes || []).filter(i => extractFundYear(i && i.date) === '2026');
    const expenses2026 = (window.fundExpenses || []).filter(i => extractFundYear(i && i.date) === '2026');
    const q2026 = getQuarterCollectedTotals('2026');
    const q2026Sum = Object.values(q2026).reduce((a, b) => a + (Number(b) || 0), 0);
    const btc2026Rows = getDailyBtcIncomes('2026');
    const btc2026 = btc2026Rows.reduce((s, x) => s + Math.abs(Number(x.amount) || 0), 0);
    const manual2026Sum = incomes2026Manual.reduce((s, x) => s + (Number(x.amount) || 0), 0);
    const income2026Total = manual2026Sum + q2026Sum + btc2026;
    const expense2026Total = expenses2026.reduce((s, x) => s + (Number(x.amount) || 0), 0);

    return {
        targetYear,
        openingFund,
        quartersIncome,
        dailyBtcIncome,
        manualIncome,
        grandTotalIncome,
        totalExpense,
        currentBalance,
        filteredIncomes,
        filteredExpenses,
        year2026: {
            quarters: q2026Sum,
            dailyBtc: btc2026,
            manual: manual2026Sum,
            income: income2026Total,
            expense: expense2026Total,
            balance: income2026Total - expense2026Total
        }
    };
}

function ensureHeaderFundBalanceBadge() {
    if (document.getElementById('headerFundBalanceBadge')) return;
    const nav = document.querySelector('.top-nav');
    if (!nav) return;

    const btn = document.createElement('button');
    btn.id = 'headerFundBalanceBadge';
    btn.type = 'button';
    btn.title = 'Mở Quản lý Quỹ Pick';
    btn.style.cssText = 'display:inline-flex;align-items:center;gap:6px;padding:6px 11px;border-radius:8px;font-size:12px;font-weight:800;border:1px solid rgba(52,211,153,0.55);background:rgba(6,78,59,0.92);color:#a7f3d0;cursor:pointer;white-space:nowrap;';
    btn.innerHTML = '<i class="fa-solid fa-wallet text-amber-300"></i><span id="headerFundBalanceLabel">Quỹ 2027:</span><span id="headerFundBalanceValue">0đ</span>';
    btn.onclick = function () {
        if (typeof window.openPickFundView === 'function') window.openPickFundView();
    };
    nav.appendChild(btn);
}

function syncHeaderFundBalance(balance, yearLabel = window.fundYearFilter) {
    ensureHeaderFundBalanceBadge();
    const lbl = document.getElementById('headerFundBalanceLabel');
    const el = document.getElementById('headerFundBalanceValue');
    if (lbl) lbl.innerText = yearLabel === 'ALL' ? 'Quỹ (Tất cả):' : `Quỹ ${yearLabel}:`;
    if (el) el.innerText = formatVND(balance);
}

function updateFundDashboard() {
    ensureFundStateInitialized();
    const inputInit = document.getElementById('input-initial-fund');
    if (inputInit && document.activeElement !== inputInit) {
        inputInit.value = window.initialFund;
    }
    const yearSel = document.getElementById('fund-year-filter');
    if (yearSel && yearSel.value !== window.fundYearFilter) {
        yearSel.value = window.fundYearFilter;
    }
    renderFundMembers();
    renderFundIncomes();
    renderFundExpenses();
    calculateFundSummary();
}

function calculateFundSummary() {
    const b = computeFundBreakdownByYear(window.fundYearFilter);

    if (document.getElementById('stat-income')) document.getElementById('stat-income').innerText = formatVND(b.grandTotalIncome);
    if (document.getElementById('stat-expense')) document.getElementById('stat-expense').innerText = formatVND(b.totalExpense);
    if (document.getElementById('stat-balance')) document.getElementById('stat-balance').innerText = formatVND(b.currentBalance);

    const breakdownEl = document.getElementById('fund-source-breakdown');
    if (breakdownEl) {
        breakdownEl.innerHTML = `
            <span>Quỹ quý: <b>${formatVND(b.quartersIncome)}</b></span> ·
            <span>BTC kèo ngày (+ CÓ): <b>${formatVND(b.dailyBtcIncome)}</b></span> ·
            <span>Thu thủ công: <b>${formatVND(b.manualIncome)}</b></span> ·
            <span class="text-amber-800">Tách riêng 2026: Thu <b>${formatVND(b.year2026.income)}</b> / Chi <b>${formatVND(b.year2026.expense)}</b> (Dư <b>${formatVND(b.year2026.balance)}</b>)</span>
        `;
    }

    syncHeaderFundBalance(b.currentBalance, b.targetYear);
}

window.setFundYearFilter = function (yearVal) {
    const nextYear = String(yearVal || '2027');
    window.fundYearFilter = (nextYear === '2026' || nextYear === 'ALL') ? nextYear : '2027';
    window.__fundYearLockedByUser = true;
    localStorage.setItem('pb_fund_year_filter', window.fundYearFilter);
    if (typeof paymentStatus === 'object' && paymentStatus) {
        paymentStatus.__fundManagerState = Object.assign(
            {},
            paymentStatus.__fundManagerState || {},
            { fundYearFilter: window.fundYearFilter }
        );
    }
    updateFundDashboard();
};

function renderFundMembers() {
    const searchEl = document.getElementById('member-search');
    const tbody = document.getElementById('member-list');
    const theadTr = document.getElementById('member-list-thead-tr');
    const tfoot = document.getElementById('member-list-foot');
    if (!tbody || !theadTr) return;

    const visibleCols = (window.activeQuarterColumns || []).filter(col =>
        window.fundYearFilter === 'ALL' || isQuarterColInYear(col, window.fundYearFilter)
    );
    const colsToRender = visibleCols.length > 0 ? visibleCols : (window.activeQuarterColumns || []);

    let headerHtml = `<th class="py-3 px-3 w-10 text-center">STT</th><th class="py-3 px-3 min-w-[140px]">Tên Pick Thủ</th>`;
    colsToRender.forEach(col => {
        const c = col.bgColor || "teal";
        const canDeleteCol = (window.activeQuarterColumns || []).length > 1;
        headerHtml += `
            <th class="py-2 px-2 text-center bg-${c}-50/80 border-x border-${c}-100 min-w-[145px]">
                <div class="flex items-center gap-1">
                    <input type="text" value="${escapeFundAttr(col.title)}" onchange="updateDynamicQuarterTitle('${col.id}', 'title', this.value)" class="w-full text-center bg-transparent border-b border-${c}-300 font-bold text-${c}-900 text-xs focus:bg-white outline-none p-0.5 rounded">
                    ${canDeleteCol ? `<button type="button" onclick="deleteQuarterColumn('${col.id}')" title="Xóa quý này" class="text-rose-600 hover:bg-rose-100 rounded px-1 text-[11px] font-black">×</button>` : ''}
                </div>
            </th>
            <th class="py-2 px-2 text-center bg-${c}-50/50 min-w-[110px]">
                <input type="text" value="${escapeFundAttr(col.statusTitle)}" onchange="updateDynamicQuarterTitle('${col.id}', 'statusTitle', this.value)" class="w-full text-center bg-transparent border-b border-${c}-300 font-bold text-${c}-800 text-xs focus:bg-white outline-none p-0.5 rounded">
            </th>
        `;
    });
    headerHtml += `<th class="py-3 px-3 text-center min-w-[90px]">Thao Tác</th>`;
    theadTr.innerHTML = headerHtml;

    const search = searchEl ? searchEl.value.toLowerCase() : '';
    tbody.innerHTML = '';
    const filtered = (window.players || []).filter(p => p && String(p.name || '').toLowerCase().includes(search));

    let collectedTotalsAll = getQuarterCollectedTotals('ALL');
    filtered.forEach((p, idx) => {
        let rowHtml = `<td class="py-3 px-3 text-center font-medium text-slate-500">${idx + 1}</td><td class="py-3 px-3"><span class="player-tag">${escapeFundAttr(p.name)}</span></td>`;
        colsToRender.forEach(col => {
            const qKey = col.id;
            const c = col.bgColor || "teal";
            const currentStatus = window.fundFeeStatus[`${p.id}_${qKey}_status`] || "unpaid";
            const currentAmt = window.fundFeeStatus[`${p.id}_${qKey}_amt`] !== undefined ? window.fundFeeStatus[`${p.id}_${qKey}_amt`] : col.defaultAmt;

            rowHtml += `
                <td class="py-2 px-2 text-center bg-${c}-50/20">
                    <input type="number" step="10000" value="${currentAmt}" onchange="updateQuarterAmountDirect(${p.id}, '${qKey}', this.value)" class="w-24 text-center font-bold text-${c}-900 border rounded px-1 py-0.5 bg-white outline-none text-xs">
                </td>
                <td class="py-2 px-2 text-center bg-${c}-50/20">
                    <select onchange="updateQuarterStatusDirect(${p.id}, '${qKey}', this.value)" class="text-xs font-bold p-1 rounded-full border outline-none cursor-pointer bg-slate-100">
                        <option value="unpaid" ${currentStatus === 'unpaid' ? 'selected' : ''}>Chưa đóng</option>
                        <option value="paid" ${currentStatus === 'paid' ? 'selected' : ''}>Đã đóng</option>
                        <option value="pause" ${currentStatus === 'pause' ? 'selected' : ''}>Tạm nghỉ</option>
                    </select>
                </td>
            `;
        });
        rowHtml += `<td class="py-3 px-3 text-center"><button onclick="deleteFundPlayerRow(${p.id})" class="text-red-600 text-xs bg-red-50 border border-red-200 px-2 py-1 rounded-lg">Xóa</button></td>`;
        const tr = document.createElement('tr');
        tr.innerHTML = rowHtml;
        tbody.appendChild(tr);
    });

    if (tfoot) {
        let sumAllQuarters = 0;
        const footCells = colsToRender.map(col => {
            const sum = Number(collectedTotalsAll[col.id] || 0);
            sumAllQuarters += sum;
            return `<td colspan="2" class="py-2.5 px-2 text-center font-extrabold text-emerald-700">${formatVND(sum)}</td>`;
        }).join('');
        tfoot.innerHTML = `
            <tr class="bg-slate-100 border-t border-slate-200">
                <td colspan="2" class="py-2.5 px-3 text-left font-black text-slate-800">TỔNG ĐÃ THU</td>
                ${footCells}
                <td class="py-2.5 px-2 text-center font-black text-emerald-800">${formatVND(sumAllQuarters)}</td>
            </tr>
        `;
    }
}

function escapeFundAttr(str) {
    return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function escapeFundJs(str) {
    return String(str == null ? '' : str)
        .replace(/\\/g, '\\\\')
        .replace(/'/g, "\\'");
}

window.updateFundIncomeNote = function (idOrDate, isAutoBtc, newNote) {
    requireAdminAuth(() => {
        ensureFundStateInitialized();
        const val = String(newNote == null ? '' : newNote);
        if (isAutoBtc) {
            window.fundIncomeNoteOverrides[idOrDate] = val;
        } else {
            const target = (window.fundIncomes || []).find(item => String(item.id) === String(idOrDate));
            if (target) target.note = val;
        }
        saveFundData();
    });
};

function renderFundIncomes() {
    const tbody = document.getElementById('income-list');
    if (!tbody) return;
    const b = computeFundBreakdownByYear(window.fundYearFilter);
    tbody.innerHTML = '';
    b.filteredIncomes.forEach(item => {
        const amt = Math.abs(Number(item.amount) || 0);
        const actionHtml = item.isAutoBtc
            ? `<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">AUTO</span>`
            : `<button onclick="deleteFundTx(${item.id}, 'income')" class="text-rose-500"><i class="fa-solid fa-trash-can"></i></button>`;
        const noteArg = item.isAutoBtc ? `'${escapeFundJs(item.dateKey || item.date)}'` : `${item.id}`;
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="py-2.5 px-3 text-xs text-slate-500 whitespace-nowrap">${formatDate(item.date)}</td>
            <td class="py-2.5 px-3 font-medium text-slate-800">${escapeFundAttr(item.desc)}</td>
            <td class="py-2.5 px-3 text-right font-semibold text-emerald-600 whitespace-nowrap">+${formatVND(amt)}</td>
            <td class="py-2.5 px-3 text-xs whitespace-nowrap"><span class="player-tag">${escapeFundAttr(item.source)}</span></td>
            <td class="py-2.5 px-2 text-xs text-slate-600">
                <input type="text"
                    value="${escapeFundAttr(item.note || '')}"
                    placeholder="Nhập ghi chú..."
                    onchange="updateFundIncomeNote(${noteArg}, ${item.isAutoBtc ? 'true' : 'false'}, this.value)"
                    class="w-full min-w-[150px] px-2 py-1 text-xs text-slate-700 bg-slate-50 hover:bg-white focus:bg-white border border-slate-200 focus:border-emerald-500 rounded-md outline-none transition" />
            </td>
            <td class="py-2.5 px-3 text-center">${actionHtml}</td>
        `;
        tbody.appendChild(tr);
    });
}

function renderFundExpenses() {
    const tbody = document.getElementById('expense-list');
    if (!tbody) return;
    const b = computeFundBreakdownByYear(window.fundYearFilter);
    tbody.innerHTML = '';
    b.filteredExpenses.forEach(item => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="py-2.5 px-3 text-xs text-slate-500">${formatDate(item.date)}</td>
            <td class="py-2.5 px-3 font-medium text-slate-800">${escapeFundAttr(item.desc)}</td>
            <td class="py-2.5 px-3 text-right font-semibold text-rose-600">-${formatVND(Math.abs(Number(item.amount) || 0))}</td>
            <td class="py-2.5 px-3 text-xs"><span class="player-tag">${escapeFundAttr(item.source)}</span></td>
            <td class="py-2.5 px-3 text-xs text-slate-600">${escapeFundAttr(item.note || '---')}</td>
            <td class="py-2.5 px-3 text-center"><button onclick="deleteFundTx(${item.id}, 'expense')" class="text-rose-500"><i class="fa-solid fa-trash-can"></i></button></td>
        `;
        tbody.appendChild(tr);
    });
}

function saveFundData() {
    ensureFundStateInitialized();
    localStorage.setItem('pb_fee_status', JSON.stringify(window.fundFeeStatus));
    localStorage.setItem('pb_incomes', JSON.stringify(window.fundIncomes));
    localStorage.setItem('pb_expenses', JSON.stringify(window.fundExpenses));
    localStorage.setItem('pb_income_note_overrides', JSON.stringify(window.fundIncomeNoteOverrides || {}));
    localStorage.setItem('pb_initial_fund', String(Number(window.initialFund) || 0));
    localStorage.setItem('pb_quarter_cols', JSON.stringify(window.activeQuarterColumns));
    localStorage.setItem('pb_fund_year_filter', window.fundYearFilter || '2027');
    localStorage.setItem('pb_players_list', JSON.stringify(window.players || []));

    if (typeof syncFundSnapshotToPaymentStatus === 'function') {
        syncFundSnapshotToPaymentStatus();
    } else if (typeof paymentStatus === 'object' && paymentStatus) {
        paymentStatus.__fundManagerState = {
            initialFund: Number(window.initialFund) || 0,
            fundYearFilter: window.fundYearFilter || '2027',
            activeQuarterColumns: window.activeQuarterColumns.slice(),
            fundFeeStatus: Object.assign({}, window.fundFeeStatus),
            fundIncomes: window.fundIncomes.slice(),
            fundExpenses: window.fundExpenses.slice(),
            fundIncomeNoteOverrides: Object.assign({}, window.fundIncomeNoteOverrides || {}),
            players: (window.players || []).slice()
        };
    }

    updateFundDashboard();
    if (typeof autoBackupData === 'function') autoBackupData();
    if (typeof saveDataToFirestore === 'function') saveDataToFirestore();
    if (window.syncToFirebase) window.syncToFirebase();
}

function deleteFundTx(id, type) {
    requireAdminAuth(() => {
        if (confirm("Bạn có muốn xóa giao dịch này?")) {
            if (type === 'income') window.fundIncomes = window.fundIncomes.filter(i => i.id !== id);
            else window.fundExpenses = window.fundExpenses.filter(i => i.id !== id);
            saveFundData();
        }
    });
}

function updateQuarterAmountDirect(playerId, qKey, val) {
    requireAdminAuth(() => {
        window.fundFeeStatus[`${playerId}_${qKey}_amt`] = Number(val) || 0;
        saveFundData();
    });
}

function updateQuarterStatusDirect(playerId, qKey, val) {
    requireAdminAuth(() => {
        window.fundFeeStatus[`${playerId}_${qKey}_status`] = val;
        saveFundData();
    });
}

function deleteFundPlayerRow(playerId) {
    requireAdminAuth(() => {
        const target = (window.players || []).find(item => String(item.id) === String(playerId));
        const label = target ? target.name : playerId;
        if (!confirm(`Bạn có chắc chắn muốn XÓA Pick thủ "${label}" khỏi Quỹ?`)) return;

        window.players = (window.players || []).filter(item => String(item.id) !== String(playerId));
        if (typeof players !== 'undefined' && Array.isArray(players)) {
            players.length = 0;
            window.players.forEach(p => players.push(p));
        }
        if (typeof vdvs !== 'undefined' && Array.isArray(vdvs)) {
            vdvs.length = 0;
            window.players.forEach(p => { if (p && p.name) vdvs.push(p.name); });
        }

        Object.keys(window.fundFeeStatus || {}).forEach(k => {
            if (k.startsWith(`${playerId}_`)) delete window.fundFeeStatus[k];
        });

        saveFundData();
        refreshAllViews();
    });
}

// ==========================================
// BRIDGE & GIAO DIỆN ĐỒNG BỘ VỚI WEB APP CMTD
// ==========================================
function ensureFundStateInitialized() {
    if (typeof window.players === 'undefined' || !Array.isArray(window.players)) {
        window.players = (typeof players !== 'undefined' && Array.isArray(players))
            ? players
            : ((typeof vdvs !== 'undefined' && Array.isArray(vdvs))
                ? vdvs.map((name, i) => ({ id: i + 1, name }))
                : []);
    }
    if (typeof dates !== 'undefined') window.dates = dates;
    if (typeof matchesData !== 'undefined') window.matchesData = matchesData;
    if (typeof dateKeoMode !== 'undefined') window.dateKeoMode = dateKeoMode;
    if (typeof paymentStatus !== 'undefined') window.paymentStatus = paymentStatus;

    const synced = (window.paymentStatus && window.paymentStatus.__fundManagerState) || null;
    if (!window.__fundYearLockedByUser) {
        const localYr = localStorage.getItem('pb_fund_year_filter');
        const candidateYr = (synced && typeof synced.fundYearFilter === 'string')
            ? synced.fundYearFilter
            : (localYr || window.fundYearFilter || '2027');
        window.fundYearFilter = (candidateYr === '2026' || candidateYr === 'ALL') ? candidateYr : '2027';
    }

    if (typeof window.initialFund !== 'number') {
        const fromLocal = Number(localStorage.getItem('pb_initial_fund'));
        window.initialFund = synced && typeof synced.initialFund === 'number'
            ? synced.initialFund
            : (Number.isFinite(fromLocal) ? fromLocal : 0);
    }

    if (!Array.isArray(window.activeQuarterColumns)) {
        try {
            const rawCols = localStorage.getItem('pb_quarter_cols');
            window.activeQuarterColumns = (synced && Array.isArray(synced.activeQuarterColumns))
                ? synced.activeQuarterColumns
                : (rawCols ? JSON.parse(rawCols) : [
                    { id: 'q1_27', title: 'Quỹ Q1/27', statusTitle: 'Trạng thái', defaultAmt: 200000, bgColor: 'teal' }
                ]);
        } catch (e) {
            window.activeQuarterColumns = [
                { id: 'q1_27', title: 'Quỹ Q1/27', statusTitle: 'Trạng thái', defaultAmt: 200000, bgColor: 'teal' }
            ];
        }
    }

    if (!window.fundFeeStatus || typeof window.fundFeeStatus !== 'object') {
        try {
            const raw = localStorage.getItem('pb_fee_status');
            window.fundFeeStatus = (synced && synced.fundFeeStatus) ? synced.fundFeeStatus : (raw ? JSON.parse(raw) : {});
        } catch (e) {
            window.fundFeeStatus = {};
        }
    }

    if (!Array.isArray(window.fundIncomes)) {
        try {
            const raw = localStorage.getItem('pb_incomes');
            window.fundIncomes = (synced && Array.isArray(synced.fundIncomes)) ? synced.fundIncomes : (raw ? JSON.parse(raw) : []);
        } catch (e) {
            window.fundIncomes = [];
        }
    }

    if (!Array.isArray(window.fundExpenses)) {
        try {
            const raw = localStorage.getItem('pb_expenses');
            window.fundExpenses = (synced && Array.isArray(synced.fundExpenses)) ? synced.fundExpenses : (raw ? JSON.parse(raw) : []);
        } catch (e) {
            window.fundExpenses = [];
        }
    }

    if (!window.fundIncomeNoteOverrides || typeof window.fundIncomeNoteOverrides !== 'object') {
        try {
            const rawNotes = localStorage.getItem('pb_income_note_overrides');
            window.fundIncomeNoteOverrides = (synced && synced.fundIncomeNoteOverrides && typeof synced.fundIncomeNoteOverrides === 'object')
                ? synced.fundIncomeNoteOverrides
                : (rawNotes ? JSON.parse(rawNotes) : {});
        } catch (e) {
            window.fundIncomeNoteOverrides = {};
        }
    }
}

if (typeof window.formatVND !== 'function') {
    window.formatVND = function (num) {
        const n = Number(num) || 0;
        return n.toLocaleString('vi-VN') + 'đ';
    };
}

if (typeof window.formatDate !== 'function') {
    window.formatDate = function (d) {
        return d || '---';
    };
}

if (typeof window.requireAdminAuth !== 'function') {
    window.requireAdminAuth = function (cb) {
        if (typeof isAdminVerified !== 'undefined' && !isAdminVerified) {
            alert("🔒 Tính năng này đang bị khóa. Vui lòng đăng nhập Admin ở góc trên.");
            return;
        }
        if (typeof cb === 'function') cb();
    };
}

if (typeof window.refreshAllViews !== 'function') {
    window.refreshAllViews = function () {
        if (typeof renderCurrentTab === 'function') renderCurrentTab();
        else if (typeof saveDataToFirestore === 'function') saveDataToFirestore();
        updateFundDashboard();
    };
}

function updateInitialFundInput(val) {
    requireAdminAuth(() => {
        window.initialFund = Number(val) || 0;
        saveFundData();
    });
}

function addQuarterColumn() {
    requireAdminAuth(() => {
        const idx = (window.activeQuarterColumns || []).length + 1;
        const yrSuffix = String(window.fundYearFilter || '2027').slice(-2);
        const titleInput = prompt('Tên cột quỹ mới:', `Quỹ Đợt ${idx}/${yrSuffix}`);
        if (titleInput === null) return;
        const amtInput = prompt('Mức quỹ mặc định (VNĐ):', '200000');
        if (amtInput === null) return;
        const defaultAmt = Number(String(amtInput).replace(/[^\d.-]/g, '')) || 0;
        window.activeQuarterColumns.push({
            id: `q_${yrSuffix}_` + Date.now(),
            title: (titleInput.trim() || `Quỹ Đợt ${idx}/${yrSuffix}`),
            statusTitle: 'Trạng thái',
            defaultAmt,
            bgColor: 'teal'
        });
        saveFundData();
    });
}

function deleteQuarterColumn(colId) {
    requireAdminAuth(() => {
        const cols = window.activeQuarterColumns || [];
        if (cols.length <= 1) {
            alert('Cần giữ lại ít nhất 1 cột quỹ.');
            return;
        }
        const target = cols.find(c => c.id === colId);
        if (!confirm(`Xóa cột quỹ "${target ? target.title : colId}"?`)) return;
        window.activeQuarterColumns = cols.filter(c => c.id !== colId);
        Object.keys(window.fundFeeStatus || {}).forEach(k => {
            if (k.endsWith(`_${colId}_status`) || k.endsWith(`_${colId}_amt`) || k.endsWith(`_${colId}`)) {
                delete window.fundFeeStatus[k];
            }
        });
        saveFundData();
    });
}

function updateDynamicQuarterTitle(colId, field, value) {
    requireAdminAuth(() => {
        const col = (window.activeQuarterColumns || []).find(c => c.id === colId);
        if (col) {
            col[field] = value;
            saveFundData();
        }
    });
}

function addFundTxPrompt(type) {
    requireAdminAuth(() => {
        const desc = prompt(type === 'income' ? 'Nhập nội dung khoản thu:' : 'Nhập nội dung khoản chi:');
        if (!desc || !desc.trim()) return;
        const amtRaw = prompt('Nhập số tiền (VNĐ, vd: 500000):');
        const amount = Math.abs(Number(String(amtRaw || '').replace(/[^\d.-]/g, '')));
        if (!amount || amount <= 0) return;
        const source = prompt('Nguồn (VD: BTC, Quỹ, Sân):', type === 'income' ? 'BTC' : 'Sân & Bóng') || 'Quỹ';
        const note = prompt('Ghi chú (tùy chọn):', '') || '';
        const now = new Date();
        const yr = window.fundYearFilter === '2026' ? '26' : '27';
        const date = `${now.getDate()}/${now.getMonth() + 1}/${yr}`;
        const entry = { id: Date.now(), date, desc: desc.trim(), amount, source: source.trim(), note: note.trim() };
        if (type === 'income') window.fundIncomes.unshift(entry);
        else window.fundExpenses.unshift(entry);
        saveFundData();
    });
}

function exportFundCsv() {
    ensureFundStateInitialized();
    const b = computeFundBreakdownByYear(window.fundYearFilter);
    const rows = [
        ['Năm', 'Loại', 'Ngày', 'Nội dung', 'Số tiền', 'Nguồn', 'Ghi chú'],
        ...b.filteredIncomes.map(i => [b.targetYear, 'THU', i.date, i.desc, Math.abs(Number(i.amount) || 0), i.source, i.note || '']),
        ...b.filteredExpenses.map(i => [b.targetYear, 'CHI', i.date, i.desc, -Math.abs(Number(i.amount) || 0), i.source, i.note || ''])
    ];
    const csv = '\uFEFF' + rows.map(r => r.map(v => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `quy-pick-cmtd-${b.targetYear}-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
}

function renderFundManagerFullView(container) {
    if (!container) return;
    ensureFundStateInitialized();
    container.innerHTML = `
        <div class="space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2 bg-emerald-950 text-white px-3 py-2.5 rounded-xl shadow-sm">
                <div class="flex items-center gap-2">
                    <i class="fa-solid fa-wallet text-amber-300"></i>
                    <span class="font-extrabold text-sm">QUẢN LÝ QUỸ PICK · THU CHI &amp; QUỸ QUÝ</span>
                </div>
                <div class="flex flex-wrap items-center gap-1.5">
                    <select id="fund-year-filter" onchange="setFundYearFilter(this.value)" class="bg-white text-slate-900 text-[11px] font-extrabold px-2 py-1 rounded-lg outline-none cursor-pointer">
                        <option value="2027">Chuẩn 2027 (từ 01/2027)</option>
                        <option value="2026">Tách riêng 2026</option>
                        <option value="ALL">Tất cả năm</option>
                    </select>
                    <button type="button" onclick="addFundTxPrompt('income')" class="bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">+ Thu</button>
                    <button type="button" onclick="addFundTxPrompt('expense')" class="bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">+ Chi</button>
                    <button type="button" onclick="addQuarterColumn()" class="bg-teal-600 hover:bg-teal-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">+ Quý mới</button>
                    <button type="button" onclick="exportFundCsv()" class="bg-amber-400 hover:bg-amber-300 text-slate-900 text-[11px] font-extrabold px-2.5 py-1 rounded-lg">Xuất Excel/CSV</button>
                    <button type="button" onclick="if(typeof goHome==='function')goHome();" class="bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">Quay lại</button>
                </div>
            </div>

            <div id="fund-source-breakdown" class="bg-amber-50 border border-amber-200 text-slate-800 text-[11px] px-3 py-2 rounded-xl flex flex-wrap gap-2"></div>

            <div class="grid grid-cols-1 sm:grid-cols-4 gap-2">
                <div class="bg-white border border-slate-200 rounded-xl p-2.5">
                    <div class="text-[10px] font-bold text-slate-500 uppercase">Quỹ đầu kỳ</div>
                    <input id="input-initial-fund" type="number" step="10000" value="${Number(window.initialFund) || 0}" onchange="updateInitialFundInput(this.value)" class="mt-1 w-full font-black text-sm text-slate-900 border border-slate-300 rounded-lg px-2 py-1" />
                </div>
                <div class="bg-white border border-slate-200 rounded-xl p-2.5">
                    <div class="text-[10px] font-bold text-slate-500 uppercase">Tổng thu</div>
                    <div id="stat-income" class="text-base font-black text-emerald-700 mt-1">0đ</div>
                </div>
                <div class="bg-white border border-slate-200 rounded-xl p-2.5">
                    <div class="text-[10px] font-bold text-slate-500 uppercase">Tổng chi</div>
                    <div id="stat-expense" class="text-base font-black text-rose-600 mt-1">0đ</div>
                </div>
                <div class="bg-emerald-50 border border-emerald-300 rounded-xl p-2.5">
                    <div class="text-[10px] font-bold text-emerald-800 uppercase">Tồn quỹ hiện tại</div>
                    <div id="stat-balance" class="text-base font-black text-emerald-800 mt-1">0đ</div>
                </div>
            </div>

            <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                <div class="px-3 py-2 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-extrabold text-slate-800">Bảng tiền sân các quý</span>
                    <div class="flex items-center gap-2">
                        <button type="button" onclick="addQuarterColumn()" class="bg-teal-700 hover:bg-teal-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">+ Thêm quý mới</button>
                        <input id="member-search" type="text" oninput="renderFundMembers()" placeholder="Tìm Pick thủ..." class="border border-slate-300 rounded-lg px-2.5 py-1 text-xs bg-white" />
                    </div>
                </div>
                <div class="overflow-x-auto">
                    <table class="w-full border-collapse text-xs">
                        <thead><tr id="member-list-thead-tr" class="bg-slate-50 text-slate-700 border-b"></tr></thead>
                        <tbody id="member-list" class="divide-y divide-slate-100"></tbody>
                        <tfoot id="member-list-foot"></tfoot>
                    </table>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-3">
                <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <div class="px-3 py-2 bg-emerald-50 border-b border-emerald-200 text-xs font-extrabold text-emerald-900">Sổ thu quỹ (tự động thêm "Thu tiền kèo ngày.." khi CÓ)</div>
                    <div class="overflow-x-auto">
                        <table class="w-full border-collapse text-xs">
                            <thead><tr class="bg-slate-50 text-slate-600"><th class="py-2 px-2 text-left">Ngày</th><th class="py-2 px-2 text-left">Nội dung</th><th class="py-2 px-2 text-right">Tiền</th><th class="py-2 px-2 text-left">Nguồn</th><th class="py-2 px-2 text-left">Ghi chú</th><th class="py-2 px-2 text-center">Xóa</th></tr></thead>
                            <tbody id="income-list" class="divide-y divide-slate-100"></tbody>
                        </table>
                    </div>
                </div>
                <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                    <div class="px-3 py-2 bg-rose-50 border-b border-rose-200 text-xs font-extrabold text-rose-900">Sổ chi quỹ</div>
                    <div class="overflow-x-auto">
                        <table class="w-full border-collapse text-xs">
                            <thead><tr class="bg-slate-50 text-slate-600"><th class="py-2 px-2 text-left">Ngày</th><th class="py-2 px-2 text-left">Nội dung</th><th class="py-2 px-2 text-right">Tiền</th><th class="py-2 px-2 text-left">Nguồn</th><th class="py-2 px-2 text-left">Ghi chú</th><th class="py-2 px-2 text-center">Xóa</th></tr></thead>
                            <tbody id="expense-list" class="divide-y divide-slate-100"></tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;
    const yearSel = document.getElementById('fund-year-filter');
    if (yearSel) yearSel.value = window.fundYearFilter;
    updateFundDashboard();
}

window.renderPickFundView = function (container) {
    renderFundManagerFullView(container || document.getElementById('tabContent'));
};

window.openPickFundView = function () {
    currentTab = 'quy_pick';
    if (typeof closeAllDropdowns === 'function') closeAllDropdowns();
    if (typeof updateFreeKeoHeaderButton === 'function') updateFreeKeoHeaderButton('');
    renderFundManagerFullView(document.getElementById('tabContent'));
};

window.refreshFundFromExternalSync = function () {
    ensureFundStateInitialized();
    if (document.getElementById('income-list') || document.getElementById('stat-income')) {
        updateFundDashboard();
    } else {
        calculateFundSummary();
    }
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        ensureFundStateInitialized();
        calculateFundSummary();
    });
} else {
    ensureFundStateInitialized();
    calculateFundSummary();
}
