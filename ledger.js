"use strict";

const icons = {
  brand: '<path d="M4 6.5h15a1 1 0 0 1 1 1v11H5.5A1.5 1.5 0 0 1 4 17z"/><path d="M4 8V6a2 2 0 0 1 1.6-2L17 2.5v4M20 10.5h-4a2 2 0 0 0 0 4h4"/><path d="M16.2 12.5h.1"/>',
  overview: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.2"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.2"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.2"/>',
  list: '<path d="M8 5h12M8 12h12M8 19h12M4 5h.01M4 12h.01M4 19h.01"/>',
  chart: '<path d="M4 4v16h16M9 15v-3m5 3V8m5 7V5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><path d="M12 12h.01"/>',
  wallet: '<path d="M19 7V5a1.5 1.5 0 0 0-1.5-1.5H6a2 2 0 0 0-2 2v13a1.5 1.5 0 0 0 1.5 1.5h14a1.5 1.5 0 0 0 1.5-1.5v-10A1.5 1.5 0 0 0 19.5 7H6a2 2 0 0 1-2-2"/><path d="M21 11h-4a2 2 0 0 0 0 4h4"/>',
  settings: '<path d="M12 3.5v3m0 11v3M5.99 5.99l2.12 2.12m7.78 7.78 2.12 2.12M3.5 12h3m11 0h3M5.99 18.01l2.12-2.12m7.78-7.78 2.12-2.12"/><circle cx="12" cy="12" r="5.5"/><circle cx="12" cy="12" r="1.8"/>',
  plus: '<path d="M12 5v14m-7-7h14"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M7.5 3v4m9-4v4m-13 3h17"/>',
  prev: '<path d="m14.5 6-6 6 6 6"/>',
  next: '<path d="m9.5 6 6 6-6 6"/>',
  income: '<path d="M7 5v13h13M8 17l9-9m-5 0h5v5"/>',
  expense: '<path d="M7 5v13h13M9 8l8 8m-5 0h5v-5"/>',
  transfer: '<path d="M4 7.5h15l-3-3M20 16.5H5l3 3"/>',
  food: '<path d="M5 3v6a3 3 0 0 0 6 0V3M8 3v18m10 0V3c-3 1-4 4-4 8v2h4"/>',
  car: '<path d="m5 10 1.6-4.5h10.8L19 10m-14 0h14l1 2v5H4v-5zm1 7v2m12-2v2m-11-5h.01m10 0h.01"/>',
  bag: '<path d="M5 8h14l1 12H4zM9 10V7a3 3 0 0 1 6 0v3"/>',
  home: '<path d="m3.5 11 8.5-7 8.5 7M6 10v10h12V10m-8 10v-6h4v6"/>',
  spark: '<path d="M12 3.5 14.5 9l5.5 3-5.5 2.5L12 20l-2.5-5.5L4 12l5.5-3z"/>',
  heart: '<path d="M12 20.1 4.7 13a4.5 4.5 0 1 1 7.3-5.1 4.5 4.5 0 1 1 7.3 5.1z"/>',
  book: '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zm0 0v14"/>',
  gift: '<rect x="4" y="9" width="16" height="4" rx="1"/><path d="M6 13v7h12v-7m-6-4v11m0-11c-5 .4-6.5-3.3-4-4.5 2.3-1.1 4 1.1 4 4.5zm0 0c5 .4 6.5-3.3 4-4.5-2.3-1.1-4 1.1-4 4.5z"/>',
  case: '<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M8 7V4h8v3m-12 6h16m-8-1v2"/>',
  trend: '<path d="m4 17 6-6 4 4 6-8m-5 0h5v5"/>',
  tag: '<path d="M4 4h7l9 9-7 7-9-9zm4 4h.01"/>',
  bank: '<path d="m3 9 9-5 9 5zM4 20h16M6 12v5m6-5v5m6-5v5"/>',
  cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01m12 0h.01"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-14 5h4"/>',
  demo: '<path d="M8 4h8m-6 0v5l-5 9a1.4 1.4 0 0 0 1.3 2h11.4a1.4 1.4 0 0 0 1.3-2l-5-9V4m-7 11h10"/>',
  download: '<path d="M12 4v11m-4-4 4 4 4-4m-11 5v4h14v-4"/>',
  edit: '<path d="m13.5 6.5 4 4m-12 3L15.8 3.2l4 4L9.5 17.5 4 19z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  receipt: '<path d="M5 4l3 1.5L12 4l4 1.5L19 4v16l-3-1.5L12 20l-4-1.5L5 20zM8.5 9h7m-7 4h7"/>'
};

const pages = [
  ["overview", "总览", "overview", "账本总览"],
  ["transactions", "流水", "list", "收支流水"],
  ["reports", "报表", "chart", "收支报表"],
  ["budgets", "预算", "target", "月度预算"],
  ["accounts", "账户", "wallet", "我的账户"],
  ["settings", "设置", "settings", "账本设置"]
];
const descriptions = {
  overview: "查看这个月的钱从哪里来、花到哪里去。",
  transactions: "查找、修改和导出指定月份的账单。",
  reports: "查看每月的收支趋势和分类明细。",
  budgets: "为每个月设定总额和分类限额。",
  accounts: "管理账户余额，记录账户间的转账。",
  settings: "管理收支分类、账本和备份。"
};
const app = document.querySelector("#app");
const modal = document.querySelector("#modal");
const toast = document.querySelector("#toast");
const state = Ledger.load();
const accountIcons = { cash: "cash", bank: "bank", digital: "wallet", credit: "card", other: "case" };
const combinedCategory = ":other";
const blankFilters = () => ({ query: "", type: "", category: "", account: "" });
let filters = blankFilters();
let month = Ledger.currentMonth();
let page = "overview";
let reportType = "expense";
let chartObserver;
let toastTimer;

const book = () => state[state.mode];
const monthlyRecords = () => Ledger.inMonth(book(), month);
const esc = value => String(value ?? "").replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
const icon = name => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.tag}</svg>`;
const accountName = id => book().accounts.find(item => item.id === id)?.name || "未设置";
const categoryFor = id => book().categories.find(item => item.id === id);
const categoryName = id => categoryFor(id)?.name || "未分类";
const yuan = Ledger.money;
const percent = value => new Intl.NumberFormat("zh-CN", { style: "percent", maximumFractionDigits: 1 }).format(value);
const amountInput = cents => cents === undefined ? "" : (cents / 100).toFixed(2);
const shortDate = date => `${Number(date.slice(5, 7))}月${Number(date.slice(8))}日`;

function btn(label, action, glyph = "", variant = "secondary", value) {
  return `<button class="btn ${variant}" type="button" data-action="${action}"${value === undefined ? "" : ` data-value="${esc(value)}"`}>${glyph ? icon(glyph) : ""}${esc(label)}</button>`;
}

function textButton(label, action, value, danger = false) {
  return `<button class="text-button${danger ? " danger-text" : ""}" type="button" data-action="${action}"${value === undefined ? "" : ` data-value="${esc(value)}"`}>${esc(label)}</button>`;
}

function iconButton(label, action, glyph, value) {
  return `<button class="icon-button" type="button" aria-label="${esc(label)}" title="${esc(label)}" data-action="${action}"${value === undefined ? "" : ` data-value="${esc(value)}"`}>${icon(glyph)}</button>`;
}

function optionList(items, value) {
  return items.map(([key, name]) => `<option value="${esc(key)}"${key === value ? " selected" : ""}>${esc(name)}</option>`).join("");
}

function options(items, value) {
  return optionList(items.map(item => [item.id, item.name]), value);
}

function monthPicker() {
  return `<div class="month-picker">
    <button type="button" data-action="month-step" data-value="-1" aria-label="上个月" ${Ledger.moveMonth(month, -1) === month ? "disabled" : ""}>${icon("prev")}</button>
    <label class="month-value">${icon("calendar")}<span>${Ledger.monthLabel(month)}</span><input aria-label="选择月份" type="month" id="month-input" min="1000-01" max="9999-12" value="${month}"></label>
    <button type="button" data-action="month-step" data-value="1" aria-label="下个月" ${Ledger.moveMonth(month, 1) === month ? "disabled" : ""}>${icon("next")}</button>
  </div>`;
}

function header(actions, dated = true) {
  const title = pages.find(item => item[0] === page)[3];
  return `<header class="page-head"><div><h1>${title}</h1><p>${descriptions[page]}</p></div>
    <div class="head-actions">${dated ? monthPicker() : ""}${actions}</div></header>`;
}

function panel(title, detail, inner, action = "", css = "") {
  return `<section class="panel ${css}"><div class="panel-head"><div><h2>${esc(title)}</h2>${detail ? `<p>${esc(detail)}</p>` : ""}</div>${action}</div>${inner}</section>`;
}

function emptyMessage(title, detail, action = "", glyph = "receipt") {
  return `<div class="empty">${icon(glyph)}<strong>${esc(title)}</strong><span>${esc(detail)}</span>${action}</div>`;
}

function styledIcon(style) {
  const [glyph, tone] = Ledger.categoryStyles[style] || Ledger.categoryStyles.tag;
  return `<span class="item-icon tone-${tone}">${icon(glyph)}</span>`;
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 3200);
}

function persist(message) {
  const saved = Ledger.save(state);
  if (message || !saved) showToast(saved ? message : "浏览器暂时无法保存，请先导出备份。");
}

function countsText(count) {
  return `${count} 笔`;
}

function delta(now, previous, type) {
  if (!previous) return '<span>上月暂无记录</span>';
  const change = (now - previous) / previous;
  const style = change > 0 && type === "expense" ? "higher-expense" : change < 0 && type === "income" ? "lower-income" : "";
  return `<span class="metric-delta ${style}">${change > 0 ? "+" : ""}${percent(change)}</span><span>较上月</span>`;
}

function metrics(records) {
  const figures = Ledger.totals(records);
  const previous = Ledger.totals(Ledger.inMonth(book(), Ledger.moveMonth(month, -1)));
  const rate = figures.income ? `结余率 ${percent(figures.balance / figures.income)}` : "收入减去支出";
  const card = (kind, label, value, glyph, foot) => `<section class="metric ${kind}" aria-label="${label}">${kind === "balance" ? `<div class="balance-art" aria-hidden="true">${"<i></i>".repeat(8)}</div>` : ""}
    <h2 class="metric-label"><span class="metric-icon">${icon(glyph)}</span>${label}</h2>
    <strong class="metric-number">${yuan(value)}</strong><div class="metric-foot">${foot}</div></section>`;
  return `<div class="metrics">
    ${card("balance", "本月结余", figures.balance, "wallet", esc(rate))}
    ${card("earn", "本月收入", figures.income, "income", delta(figures.income, previous.income, "income"))}
    ${card("spend", "本月支出", figures.expense, "expense", delta(figures.expense, previous.expense, "expense"))}
  </div>`;
}

function recordTable(records, full = false) {
  const rows = records.map(record => {
    const category = categoryFor(record.category);
    const transfer = record.type === "transfer";
    const label = transfer ? "账户转账" : category?.name;
    const account = transfer ? `${accountName(record.account)} → ${accountName(record.to)}` : accountName(record.account);
    const badge = transfer ? `<span class="item-icon tone-cool">${icon("transfer")}</span>` : styledIcon(category?.style);
    const amount = `${record.type === "income" ? "+" : record.type === "expense" ? "−" : ""}${yuan(record.amount)}`;
    return `<tr>
      <td><button type="button" class="table-edit" data-action="edit-transaction" data-value="${esc(record.id)}" aria-label="${esc(`编辑${record.note || label}`)}"><span class="item-label">${badge}<span class="item-detail"><strong>${esc(record.note || label)}</strong><small>${esc(record.note && category ? label : account)}</small></span></span></button></td>
      ${full ? `<td class="optional-cell">${esc(Ledger.types[record.type])}</td><td class="optional-cell">${esc(account)}</td>` : ""}
      <td class="table-date"><time datetime="${record.date}">${shortDate(record.date)}</time></td>
      <td class="amount ${record.type}">${amount}</td>
    </tr>`;
  }).join("");
  return `<div class="table-wrap"><table class="ledger-table"><thead><tr><th scope="col">项目</th>${full ? '<th class="optional-cell" scope="col">类型</th><th class="optional-cell" scope="col">账户</th>' : ""}<th scope="col">日期</th><th scope="col">金额</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function sorted(records) {
  return [...records].sort((first, second) => second.date.localeCompare(first.date));
}

function breakdown(records, type, detailed = false) {
  const entries = Ledger.groups(book(), records, type);
  if (!entries.length) return emptyMessage(`本月暂无${Ledger.types[type]}`, "记账后即可查看各分类的占比。", "", "chart");
  const grandTotal = entries.reduce((sum, item) => sum + item.amount, 0);
  const top = entries.slice(0, 5);
  if (entries.length > top.length) {
    top.push({ id: combinedCategory, name: "其他分类", amount: entries.slice(5).reduce((sum, item) => sum + item.amount, 0), color: "#dce4d0" });
  }
  let start = 0;
  const stops = top.map(item => {
    const end = start + item.amount / grandTotal * 100;
    const segment = `${item.color} ${start}% ${Math.min(end, 100)}%`;
    start = end;
    return segment;
  });
  const list = top.map(item => `<li><button type="button" data-action="filter-category" data-value="${esc(item.id)}" data-type="${type}" aria-label="${esc(`查看${item.name}流水，${yuan(item.amount)}`)}"><i class="breakdown-color" style="background:${item.color}"></i><span>${esc(item.name)}</span><strong>${percent(item.amount / grandTotal)}</strong></button></li>`).join("");
  const details = detailed ? `<div class="table-wrap"><table class="ledger-table"><thead><tr><th scope="col">分类</th><th scope="col">占比</th><th scope="col">金额</th></tr></thead><tbody>${entries.map(item => `<tr><td>${esc(item.name)}</td><td>${percent(item.amount / grandTotal)}</td><td class="amount">${yuan(item.amount)}</td></tr>`).join("")}</tbody></table></div>` : "";
  return `<div class="breakdown-body"><div class="donut" style="background:conic-gradient(${stops.join(",")})" aria-label="${`${Ledger.types[type]}合计 ${yuan(grandTotal)}`}" role="img"><div class="donut-label"><small>${Ledger.types[type]}合计</small><strong class="chart-amount">${yuan(grandTotal)}</strong></div></div><ul class="breakdown-list">${list}</ul></div>${details}`;
}

function budgetStatus(records) {
  const spendByCategory = new Map(Ledger.groups(book(), records, "expense").map(item => [item.id, item.amount]));
  return book().budgets.filter(item => item.month === month).map(item => ({
    ...item, name: item.category ? categoryName(item.category) : "总预算",
    spent: item.category ? spendByCategory.get(item.category) || 0 : Ledger.totals(records).expense
  })).sort((first, second) => Number(!!first.category) - Number(!!second.category));
}

function budgetRow(item, canEdit = false) {
  const ratio = item.spent / item.amount;
  const style = ratio > 1 ? "over" : ratio >= .8 ? "near" : "";
  return `<div class="budget-row"><div class="budget-line"><strong>${esc(item.name)}</strong><span>${yuan(item.spent)} / ${yuan(item.amount)}</span></div>
    <div class="progress ${style}" role="meter" aria-label="${esc(item.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(Math.min(ratio, 1) * 100)}" aria-valuetext="已用 ${percent(ratio)}"><i style="width:${Math.min(ratio, 1) * 100}%"></i></div>
    ${canEdit ? `<div class="budget-summary"><span class="${ratio > 1 ? "over-text" : ""}">${ratio > 1 ? "已超出" : "剩余"} ${yuan(Math.abs(item.amount - item.spent))}，已用 ${percent(ratio)}</span>${textButton("修改", "edit-budget", item.category)}</div>` : ""}</div>`;
}

function overview() {
  const records = monthlyRecords();
  const budgets = budgetStatus(records);
  const totalBudget = budgets.find(item => item.category === "");
  const shownBudgets = budgets.slice(0, 4);
  const budgetContent = budgets.length ? `<div class="budget-list">${shownBudgets.map(item => budgetRow(item)).join("")}</div>
    ${totalBudget ? `<div class="budget-summary">${totalBudget.spent > totalBudget.amount ? `<strong>总预算已超出 ${yuan(totalBudget.spent - totalBudget.amount)}</strong>` : `<span>总预算剩余 ${yuan(totalBudget.amount - totalBudget.spent)}</span>`}<span>已用 ${percent(totalBudget.spent / totalBudget.amount)}</span></div>` : ""}`
    : emptyMessage("还没有月度预算", "为这个月设置一笔支出上限。", btn("设预算", "new-budget", "plus"), "target");
  return `${header(btn("记一笔", "new-transaction", "plus", "primary"))}
    ${metrics(records)}
    <div class="dashboard-grid dashboard-charts">
      ${trendPanel("收支趋势", "本月按周统计")}
      ${panel("支出构成", "按分类查看支出占比", breakdown(records, "expense"), "", "breakdown-panel")}
    </div>
    <div class="dashboard-grid">
      ${panel("最近流水", "", records.length ? recordTable(sorted(records).slice(0, 5)) : emptyMessage("这个月还没有流水", "可以从今天的第一笔收支开始。", btn("记一笔", "new-transaction", "plus")), textButton("全部流水", "open-transactions"))}
      ${panel("预算进度", "", budgetContent, textButton("管理预算", "open-budgets"))}
    </div>`;
}

function matchingRecords() {
  const query = filters.query.trim().toLocaleLowerCase();
  const records = monthlyRecords();
  const combinedIds = filters.category === combinedCategory
    ? new Set(Ledger.groups(book(), records, filters.type).slice(5).map(item => item.id))
    : null;
  return sorted(records.filter(record => {
    const category = categoryName(record.category);
    const account = accountName(record.account);
    const to = record.to ? accountName(record.to) : "";
    return (!filters.type || record.type === filters.type)
      && (!filters.category || (combinedIds ? combinedIds.has(record.category) : record.category === filters.category))
      && (!filters.account || record.account === filters.account || record.to === filters.account)
      && (!query || [record.note, category, account, to, record.date, amountInput(record.amount), Ledger.types[record.type]]
        .some(value => value.toLocaleLowerCase().includes(query)));
  }));
}

function categoryFilterOptions() {
  const choices = [["", "全部分类"], ...book().categories.filter(item => !filters.type || item.type === filters.type).map(item => [item.id, item.name])];
  if (filters.category === combinedCategory || Ledger.groups(book(), monthlyRecords(), filters.type).length > 5) choices.push([combinedCategory, "其他分类（合计）"]);
  return optionList(choices, filters.category);
}

function transactionResults() {
  const records = matchingRecords();
  const figures = Ledger.totals(records);
  return `${records.length ? recordTable(records, true) : emptyMessage("没有找到流水", "可以调整筛选条件，或记一笔新账。", btn("记一笔", "new-transaction", "plus"))}
    <p class="result-meta"><strong>${countsText(records.length)}</strong> · 收入 ${yuan(figures.income)} · 支出 ${yuan(figures.expense)} · 转账 ${yuan(figures.transfer)}</p>`;
}

function transactionsPage() {
  return `${header(btn("导出 CSV", "export-csv", "download") + btn("记一笔", "new-transaction", "plus", "primary"))}
    <section class="panel"><div class="filters">
      <label class="search"><span>搜索流水</span><input class="form-control" type="search" data-filter="query" value="${esc(filters.query)}" placeholder="备注、分类、账户或金额"></label>
      <label class="filter-group"><span>类型</span><select class="form-control" data-filter="type">${optionList([["", "全部类型"], ...Object.entries(Ledger.types)], filters.type)}</select></label>
      <label class="filter-group"><span>分类</span><select class="form-control" data-filter="category">${categoryFilterOptions()}</select></label>
      <label class="filter-group"><span>账户</span><select class="form-control" data-filter="account">${optionList([["", "全部账户"], ...book().accounts.map(item => [item.id, item.name])], filters.account)}</select></label>
      ${btn("重置", "clear-filters")}
    </div><div id="transaction-results">${transactionResults()}</div></section>`;
}

function trendSeries() {
  if (page === "reports") {
    const periods = [...new Set(Array.from({ length: 6 }, (_, index) => Ledger.moveMonth(month, index - 5)))];
    return periods.map(period => ({
      label: `${Number(period.slice(5))}月`, detail: Ledger.monthLabel(period),
      ...Ledger.totals(Ledger.inMonth(book(), period))
    }));
  }
  const records = monthlyRecords();
  const days = Ledger.daysInMonth(month);
  return Array.from({ length: Math.ceil(days / 7) }, (_, index) => {
    const first = index * 7 + 1;
    const last = Math.min(first + 6, days);
    return {
      label: `${first}–${last}日`, detail: `${Ledger.monthLabel(month)}${first}–${last}日`,
      ...Ledger.totals(records.filter(record => {
        const day = Number(record.date.slice(8));
        return day >= first && day <= last;
      }))
    };
  });
}

function trendPanel(title, detail) {
  const series = trendSeries();
  const alt = series.map(item => `${item.detail}，收入 ${yuan(item.income)}，支出 ${yuan(item.expense)}`).join("；");
  const chart = `<canvas class="chart" id="trend" role="img" aria-label="${esc(alt)}"></canvas><output class="chart-caption" id="chart-caption">${page === "reports" ? "近六个月收入与支出" : "每 7 日为一组"}</output>`;
  const legend = '<div class="legend"><span><i class="dot-income"></i>收入</span><span><i class="dot-expense"></i>支出</span></div>';
  return panel(title, detail, chart, legend, "chart-panel");
}

function attachChart() {
  const canvas = document.querySelector("#trend");
  if (!canvas) return;
  const data = trendSeries();
  const context = canvas.getContext("2d");
  if (!context) return;
  const caption = document.querySelector("#chart-caption");
  const defaultCaption = caption.textContent;
  let selected = -1;
  let plot = { left: 0, group: 0 };
  const maximum = Math.max(...data.flatMap(item => [item.income, item.expense])) / 100;
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1, maximum / 4)));
  const step = Math.max(10, Math.ceil(maximum / 4 / magnitude) * magnitude);
  const topValue = step * 4;
  const tick = value => {
    if (value >= 10000) return `${Number((value / 10000).toFixed(2))}万`;
    return value.toLocaleString("zh-CN");
  };
  function draw() {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const left = width < 370 ? 38 : 44;
    const right = width - 6;
    const top = 13;
    const bottom = height - 31;
    const area = bottom - top;
    const group = (right - left) / data.length;
    plot = { left, group };
    context.font = '12px "Segoe UI", "Microsoft YaHei UI", sans-serif';
    context.textBaseline = "middle";
    for (let index = 0; index <= 4; index++) {
      const y = bottom - index * area / 4;
      context.beginPath();
      context.strokeStyle = index === 0 ? "#dfe5d7" : "#e9ede4";
      context.moveTo(left, y + .5);
      context.lineTo(right, y + .5);
      context.stroke();
      context.fillStyle = "#5d695b";
      context.textAlign = "right";
      context.fillText(tick(index * step), left - 8, y);
    }
    const barWidth = Math.min(21, group * .29);
    data.forEach((item, index) => {
      const x = left + group * (index + .5);
      if (index === selected) {
        context.fillStyle = "#edf3e588";
        context.fillRect(x - group / 2 + 2, top, group - 4, area);
      }
      [[item.income, x - barWidth - 2, "#557958"], [item.expense, x + 2, "#c3d39b"]].forEach(([amount, start, color]) => {
        if (!amount) return;
        const size = Math.max(1.5, amount / 100 / topValue * area);
        const radius = Math.min(4, size / 2);
        context.fillStyle = color;
        context.beginPath();
        context.roundRect(start, bottom - size, barWidth, size, [radius, radius, 0, 0]);
        context.fill();
      });
      context.textAlign = "center";
      context.fillStyle = "#5d695b";
      context.fillText(item.label, x, height - 14);
    });
  }
  function select(index) {
    if (index === selected) return;
    selected = index;
    const item = data[index];
    caption.textContent = item ? `${item.detail}　收入 ${yuan(item.income)}　支出 ${yuan(item.expense)}` : defaultCaption;
    draw();
  }
  canvas.addEventListener("pointermove", event => {
    const index = Math.floor((event.offsetX - plot.left) / plot.group);
    select(index >= 0 && index < data.length ? index : -1);
  });
  canvas.addEventListener("pointerleave", () => select(-1));
  chartObserver = new ResizeObserver(draw);
  chartObserver.observe(canvas);
  draw();
}

function reportsPage() {
  const records = monthlyRecords();
  const stats = Ledger.totals(records);
  const series = trendSeries();
  const selector = '<div class="tab-switch" aria-label="报表类型">' + ["expense", "income"].map(type => `<button type="button" data-action="report-type" data-value="${type}" aria-pressed="${reportType === type}">${Ledger.types[type]}</button>`).join("") + "</div>";
  const summary = `<section class="panel"><details><summary>查看各月数据</summary><div class="table-wrap"><table class="ledger-table"><thead><tr><th scope="col">月份</th><th scope="col">收入</th><th scope="col">支出</th><th scope="col">结余</th></tr></thead><tbody>
    ${series.map(item => `<tr><td>${item.detail}</td><td class="amount income">${yuan(item.income)}</td><td class="amount">${yuan(item.expense)}</td><td class="amount">${yuan(item.balance)}</td></tr>`).join("")}
    </tbody></table></div></details></section>`;
  return `${header(btn("记一笔", "new-transaction", "plus", "primary"))}
    ${metrics(records)}
    <div class="dashboard-grid"><div class="stack">${trendPanel("六个月趋势", "以所选月份为最后一个月")}${summary}</div>
    ${panel(reportType === "expense" ? "支出明细" : "收入明细", `${countsText(records.filter(record => record.type === reportType).length)}流水`, breakdown(records, reportType, true), selector, "breakdown-panel")}</div>
    <p class="result-meta">本月共 ${countsText(records.length)}流水，含 ${countsText(records.filter(item => item.type === "transfer").length)}转账，转账合计 ${yuan(stats.transfer)}。</p>`;
}

function budgetsPage() {
  const records = monthlyRecords();
  const budgets = budgetStatus(records);
  const personal = budgets.filter(item => item.category);
  const total = budgets.find(item => !item.category);
  const goalButton = (label, category) => btn(label, "new-budget", "plus", "secondary", category);
  return `${header(btn("设预算", "new-budget", "plus", "primary"))}
    <div class="detail-grid">
    ${panel("总预算", "统计所选月份的全部支出", total ? budgetRow(total, true) : emptyMessage("还没有总预算", "设定本月允许支出的总额。", goalButton("设置总预算", ""), "target"))}
    ${panel("分类预算", "按支出分类单独控制额度", personal.length ? `<div class="budget-list">${personal.map(item => budgetRow(item, true)).join("")}</div>` : emptyMessage("还没有分类预算", "可为餐饮、交通等分类分别设置限额。", goalButton("添加分类预算", "category"), "target"))}
    </div>`;
}

function accountsPage() {
  const balances = Ledger.balances(book());
  const total = Array.from(balances.values()).reduce((sum, value) => sum + value, 0);
  return `${header(btn("转账", "new-transfer", "transfer") + btn("添加账户", "new-account", "plus", "primary"), false)}
    <div class="stack">
    ${panel("账户总余额", "截至今日，含各账户的期初余额", `<strong class="account-value">${yuan(total)}</strong><p class="account-subline">共 ${book().accounts.length} 个账户</p>`)}
    <div class="account-grid">${book().accounts.map(item => `<section class="panel account-card">
      <div class="panel-head"><div class="item-label"><span class="item-icon ${item.type === "credit" ? "tone-purple" : "tone-green"}">${icon(accountIcons[item.type])}</span><span class="item-detail"><strong>${esc(item.name)}</strong><small>${Ledger.accountTypes[item.type]}</small></span></div>
      ${iconButton(`编辑${item.name}`, "edit-account", "edit", item.id)}</div>
      <strong class="account-value">${yuan(balances.get(item.id))}</strong><p class="account-subline">期初余额 ${yuan(item.opening)}</p>
    </section>`).join("")}</div>
    </div>`;
}

function settingsPage() {
  const isDemo = state.mode === "demo";
  const categories = (type, name) => panel(name, "点击分类可修改名称", `<div class="category-tags">${book().categories.filter(item => item.type === type).map(item => `<button type="button" class="category-tag" data-action="edit-category" data-value="${esc(item.id)}">${icon(Ledger.categoryStyles[item.style][0])}${esc(item.name)}</button>`).join("") || '<p class="empty-inline">还没有分类。</p>'}</div>`, btn("添加", "new-category", "plus", "secondary", type));
  const row = (title, detail, button) => `<div class="setting-row"><div><strong>${title}</strong><p>${detail}</p></div>${button}</div>`;
  return `${header("", false)}
    <div class="detail-grid">
      ${categories("expense", "支出分类")}
      ${categories("income", "收入分类")}
      ${panel("数据与备份", "备份包含当前账本的流水、分类、账户和预算。", `
        ${row("下载 JSON 备份", "换设备或重装浏览器前可先保存一份。", btn("下载备份", "backup", "download"))}
        ${row("恢复账本", "选择青禾账本导出的 JSON 文件。", btn("选择文件", "restore-pick"))}
        <input type="file" id="restore-file" accept=".json,application/json" hidden>`, "", "full-span")}
      ${panel("当前账本", isDemo ? "你正在查看示例账本。" : "你正在使用个人账本。", `
        ${row("切换账本", "两套账本分别保存在此浏览器中。", btn(isDemo ? "使用个人账本" : "查看示例账本", "switch-book"))}
        ${isDemo ? row("重置示例", "恢复初始的演示流水和预算。", btn("重置示例", "reset-demo")) : ""}`, "", "full-span")}
    </div>`;
}

const renderPage = {
  overview, transactions: transactionsPage, reports: reportsPage, budgets: budgetsPage, accounts: accountsPage, settings: settingsPage
};

function render() {
  chartObserver?.disconnect();
  document.querySelector("#navigation").innerHTML = pages.map(([id, title, glyph]) => `<a class="nav-link" href="#${id}"${id === page ? ' aria-current="page"' : ""}>${icon(glyph)}<span>${title}</span></a>`).join("");
  const demo = state.mode === "demo";
  document.querySelector("#book-switch").innerHTML = `<div class="book-box">
    <div class="book-status">${icon(demo ? "demo" : "wallet")}${demo ? "示例账本" : "个人账本"}</div>
    <p>${demo ? "预置数据仅供体验" : "数据保存在此浏览器"}</p>
    ${textButton(demo ? "使用个人账本" : "查看示例账本", "switch-book")}</div>`;
  app.innerHTML = renderPage[page]();
  document.title = `${pages.find(item => item[0] === page)[3]} · 青禾账本`;
  attachChart();
}

function dialog(title, body) {
  modal.innerHTML = `<div class="dialog-body"><div class="dialog-head"><h2 id="modal-title">${esc(title)}</h2>${iconButton("关闭", "close", "close")}</div>${body}</div>`;
  if (!modal.open) modal.showModal();
  modal.querySelector("[data-autofocus]")?.focus();
}

function field(label, control, css = "") {
  return `<label class="field ${css}"><span>${esc(label)}</span>${control}</label>`;
}

function formFooter(deleteAction = "", id) {
  return `<p class="form-error" role="alert"></p><div class="dialog-footer">
    ${deleteAction ? textButton("删除", deleteAction, id, true) : ""}
    ${btn("取消", "close")}<button type="submit" class="btn primary">保存</button></div>`;
}

function confirm(title, message, label, onConfirm) {
  dialog(title, `<p class="confirm-copy">${esc(message)}</p><div class="dialog-footer"><button data-autofocus class="btn secondary" type="button" data-action="close">取消</button><button class="btn danger" type="button" id="confirm-action">${esc(label)}</button></div>`);
  modal.querySelector("#confirm-action").addEventListener("click", onConfirm, { once: true });
}

function finish(message) {
  modal.close();
  persist(message);
  render();
}

function requireSetup(title, message, target, label) {
  dialog(title, `<p class="confirm-copy">${esc(message)}</p><div class="dialog-footer">${btn("关闭", "close")}${btn(label, target, "", "primary")}</div>`);
}

function transactionForm(record, initialType = "expense") {
  if (!book().accounts.length) {
    requireSetup("先添加账户", "每笔流水都需要对应一个账户。", "new-account", "添加账户");
    return;
  }
  const type = record?.type || initialType;
  const date = record?.date || (month === Ledger.currentMonth() ? Ledger.today() : `${month}-01`);
  const tabs = Object.entries(Ledger.types).map(([key, label]) => `<button type="button" data-action="transaction-type" data-value="${key}" aria-pressed="${type === key}">${label}</button>`).join("");
  dialog(record ? "编辑流水" : "记一笔", `<form class="dialog-form" id="transaction-form">
    <div class="tab-switch" aria-label="流水类型">${tabs}</div>
    <input type="hidden" name="type" value="${type}">
    ${field("金额（元）", `<input class="form-control" name="amount" type="text" inputmode="decimal" maxlength="14" value="${amountInput(record?.amount)}" placeholder="0.00" required data-autofocus>`, "amount-field")}
    <div class="field-grid">
      ${field("日期", `<input class="form-control" name="date" type="date" min="1000-01-01" max="9999-12-31" value="${date}" required>`)}
      ${field("账户", `<select class="form-control" name="account" required>${options(book().accounts, record?.account)}</select>`)}
    </div>
    <div id="transaction-detail"></div>
    ${field("备注（选填）", `<textarea class="form-control" name="note" maxlength="120" placeholder="这笔钱花在哪儿？">${esc(record?.note)}</textarea>`)}
    ${formFooter(record ? "delete-transaction" : "", record?.id)}
  </form>`);
  const form = modal.querySelector("#transaction-form");
  const categoryByType = { [type]: record?.category || "" };
  let recipient = record?.to || "";

  function updateDetails() {
    const kind = form.elements.namedItem("type").value;
    const origin = form.elements.namedItem("account").value;
    const detail = form.querySelector("#transaction-detail");
    form.elements.namedItem("account").closest("label").querySelector("span").textContent = kind === "transfer" ? "转出账户" : "账户";
    form.querySelector("textarea").placeholder = kind === "expense" ? "这笔钱花在哪儿？" : kind === "income" ? "这笔钱从哪里来？" : "记录这次转账的用途";
    for (const tab of form.querySelectorAll('[data-action="transaction-type"]')) tab.setAttribute("aria-pressed", String(tab.dataset.value === kind));
    if (kind === "transfer") {
      const recipients = book().accounts.filter(item => item.id !== origin);
      if (!recipients.some(item => item.id === recipient)) recipient = recipients[0]?.id || "";
      detail.innerHTML = recipients.length
        ? field("转入账户", `<select class="form-control" name="to" required>${options(recipients, recipient)}</select>`)
        : '<p class="notice">转账需要两个账户。请在账户页添加另一个账户。</p>';
    } else {
      const categories = book().categories.filter(item => item.type === kind);
      detail.innerHTML = categories.length
        ? field("分类", `<select class="form-control" name="category" required>${options(categories, categoryByType[kind])}</select>`)
        : '<p class="notice">请先在设置页添加这个类型的分类。</p>';
    }
    form.querySelector('[type="submit"]').disabled = !detail.querySelector("select");
  }
  form.addEventListener("click", event => {
    const button = event.target.closest('[data-action="transaction-type"]');
    if (!button) return;
    form.elements.namedItem("type").value = button.dataset.value;
    form.querySelector(".form-error").textContent = "";
    updateDetails();
  });
  form.addEventListener("change", event => {
    if (event.target.name === "account") updateDetails();
    if (event.target.name === "to") recipient = event.target.value;
    if (event.target.name === "category") categoryByType[form.elements.namedItem("type").value] = event.target.value;
  });
  updateDetails();

  handleForm(form, data => {
    const amount = Ledger.toCents(data.amount);
    if (!(amount > 0)) return "请输入大于零的金额，最多保留两位小数。";
    if (!Ledger.validDate(data.date)) return "请选择有效的日期。";
    const values = { id: record?.id || Ledger.id(), amount, date: data.date, type: data.type,
      account: data.account, to: data.to || "", category: data.category || "", note: data.note.trim() };
    const next = record ? book().transactions.map(item => item.id === record.id ? values : item) : [values, ...book().transactions];
    if (values.date.slice(0, 7) !== month) month = values.date.slice(0, 7);
    book().transactions = next;
    finish(record ? "流水已更新" : "流水已保存");
  });
}

function handleForm(form, save) {
  form.addEventListener("submit", event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const error = save(data);
    if (error) form.querySelector(".form-error").textContent = error;
  });
}

function accountForm(item) {
  dialog(item ? "编辑账户" : "添加账户", `<form class="dialog-form" id="account-form">
    ${field("账户名称", `<input class="form-control" name="name" type="text" required maxlength="30" value="${esc(item?.name)}" placeholder="例如，日常储蓄卡" data-autofocus>`)}
    <div class="field-grid">${field("账户类型", `<select class="form-control" name="type">${optionList(Object.entries(Ledger.accountTypes), item?.type || "bank")}</select>`)}
      ${field("期初余额（元）", `<input class="form-control" name="opening" type="text" maxlength="14" inputmode="decimal" value="${amountInput(item?.opening ?? 0)}" required><small>信用卡欠款可填写负数。</small>`)}</div>
    ${formFooter(item ? "delete-account" : "", item?.id)}
    </form>`);
  handleForm(modal.querySelector("#account-form"), data => {
    const name = data.name.trim();
    const opening = Ledger.toCents(data.opening);
    if (!name) return "请输入账户名称。";
    if (!Number.isFinite(opening)) return "请输入有效的期初余额，最多保留两位小数。";
    if (book().accounts.some(account => account.id !== item?.id && account.name === name)) return "此账户名称已存在。";
    const next = { id: item?.id || Ledger.id(), name, type: data.type, opening };
    book().accounts = item ? book().accounts.map(account => account.id === item.id ? next : account) : [...book().accounts, next];
    finish(item ? "账户已更新" : "账户已添加");
  });
}

function categoryForm(item, type) {
  const kind = item?.type || type;
  dialog(item ? "编辑分类" : `添加${Ledger.types[kind]}分类`, `<form class="dialog-form" id="category-form">
    ${field("分类名称", `<input class="form-control" name="name" type="text" required maxlength="30" value="${esc(item?.name)}" data-autofocus>`)}
    ${formFooter(item ? "delete-category" : "", item?.id)}</form>`);
  handleForm(modal.querySelector("#category-form"), data => {
    const name = data.name.trim();
    if (!name) return "请输入分类名称。";
    if (book().categories.some(category => category.id !== item?.id && category.name === name && category.type === kind)) return "同类型下已有这个分类。";
    const next = { id: item?.id || Ledger.id(), name, type: kind, style: item?.style || "tag" };
    book().categories = item ? book().categories.map(category => category.id === item.id ? next : category) : [...book().categories, next];
    finish(item ? "分类已更新" : "分类已添加");
  });
}

function budgetForm(item, requested) {
  const occupied = new Set(budgetStatus([]).map(budget => budget.category));
  let available = [["", "总预算"], ...book().categories.filter(category => category.type === "expense").map(category => [category.id, category.name])];
  available = item ? available.filter(([id]) => id === item.category)
    : available.filter(([id]) => !occupied.has(id) && (requested !== "category" || id !== ""));
  if (!available.length) {
    showToast("本月可用的预算都已设置，或还没有可用的支出分类。");
    return;
  }
  dialog(item ? "修改预算" : "设预算", `<form class="dialog-form" id="budget-form">
    <p class="notice">${Ledger.monthLabel(month)}</p>
    ${field("预算项目", `<select class="form-control" name="category">${optionList(available, item?.category ?? requested)}</select>`)}
    ${field("预算金额（元）", `<input class="form-control" name="amount" type="text" inputmode="decimal" value="${amountInput(item?.amount)}" placeholder="0.00" maxlength="14" required data-autofocus>`, "amount-field")}
    ${formFooter(item ? "delete-budget" : "", item?.category)}</form>`);
  handleForm(modal.querySelector("#budget-form"), data => {
    const amount = Ledger.toCents(data.amount);
    if (!(amount > 0)) return "请输入大于零的预算，最多保留两位小数。";
    const next = { month, category: data.category, amount };
    book().budgets = [...book().budgets.filter(budget => budget.month !== month || budget.category !== data.category), next];
    finish(item ? "预算已更新" : "预算已设置");
  });
}

function formError(message) {
  modal.querySelector(".form-error").textContent = message;
}

function deleteTransaction(id) {
  const item = book().transactions.find(record => record.id === id);
  if (!item) return;
  confirm("删除这笔流水", `${shortDate(item.date)} ${item.note || Ledger.types[item.type]} ${yuan(item.amount)}。删除后，相关余额与报表会重新计算。`, "删除流水", () => {
    book().transactions = book().transactions.filter(record => record.id !== id);
    finish("流水已删除");
  });
}

function deleteAccount(id) {
  const name = accountName(id);
  if (book().transactions.some(record => record.account === id || record.to === id)) {
    formError("这个账户已有流水。请先将相关流水改到其他账户，或删除相关流水。");
    return;
  }
  confirm("删除账户", `删除「${name}」及其期初余额？`, "删除账户", () => {
    book().accounts = book().accounts.filter(item => item.id !== id);
    if (filters.account === id) filters.account = "";
    finish("账户已删除");
  });
}

function deleteCategory(id) {
  if (book().transactions.some(record => record.category === id) || book().budgets.some(item => item.category === id)) {
    formError("这个分类仍在流水或预算中使用，请先移除相应引用。");
    return;
  }
  confirm("删除分类", `删除「${categoryName(id)}」？`, "删除分类", () => {
    book().categories = book().categories.filter(item => item.id !== id);
    if (filters.category === id) filters.category = "";
    finish("分类已删除");
  });
}

function deleteBudget(id) {
  confirm("删除预算", `删除${Ledger.monthLabel(month)}的「${id ? categoryName(id) : "总预算"}」？`, "删除预算", () => {
    book().budgets = book().budgets.filter(item => item.month !== month || item.category !== id);
    finish("预算已删除");
  });
}

function download(contents, mime, filename) {
  const url = URL.createObjectURL(new Blob([contents], { type: mime }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function exportCsv() {
  const records = matchingRecords();
  if (!records.length) {
    showToast("当前筛选条件下没有可导出的流水。");
    return;
  }
  const quoted = value => {
    const text = /^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(value) ? "'" + value : value;
    return '"' + text.replaceAll('"', '""') + '"';
  };
  const lines = [["日期", "类型", "分类", "账户", "转入账户", "金额（元）", "备注"]];
  records.forEach(item => {
    lines.push([item.date, Ledger.types[item.type], item.category ? categoryName(item.category) : "",
      accountName(item.account), item.to ? accountName(item.to) : "", amountInput(item.amount), item.note]);
  });
  download("\uFEFF" + lines.map(line => line.map(quoted).join(",")).join("\r\n"), "text/csv;charset=utf-8", `青禾账本-${month}.csv`);
  showToast(`已导出 ${countsText(records.length)}流水`);
}

function exportBackup() {
  const backup = { version: 1, exportedAt: new Date().toISOString(), book: book() };
  download(JSON.stringify(backup, null, 2), "application/json;charset=utf-8", `青禾账本-${state.mode === "demo" ? "示例" : "个人"}-${Ledger.today()}.json`);
  showToast("备份已下载");
}

async function restoreBackup(input) {
  const file = input.files[0];
  input.value = "";
  if (!file) return;
  const mode = state.mode;
  try {
    if (file.size > 12_000_000) throw new Error("备份文件超过 12 MB。");
    const data = JSON.parse((await file.text()).replace(/^\uFEFF/, ""));
    if (data?.version !== 1) throw new Error("这个备份版本无法识别。");
    const restored = Ledger.validate(data.book);
    const name = mode === "demo" ? "示例账本" : "个人账本";
    confirm("恢复账本", `从「${file.name}」恢复将替换${name}中的全部数据。新账本包含 ${countsText(restored.transactions.length)}流水。`, "确认恢复", () => {
      const next = { ...state, [mode]: restored };
      if (!Ledger.save(next)) {
        modal.close();
        showToast("浏览器暂时无法保存，原账本仍保留。");
        return;
      }
      state[mode] = restored;
      filters = blankFilters();
      modal.close();
      render();
      showToast("账本已恢复");
    });
  } catch (error) {
    showToast(error instanceof SyntaxError ? "读不到有效的 JSON 备份，原账本仍保留。" : error.message);
  }
}

function switchBook() {
  state.mode = state.mode === "demo" ? "personal" : "demo";
  filters = blankFilters();
  month = Ledger.currentMonth();
  persist(state.mode === "demo" ? "已切换到示例账本" : "已切换到个人账本");
  render();
}

function changeMonth(next, preserveAction, value) {
  if (!Ledger.validMonth(next) || next === month) return;
  month = next;
  render();
  if (preserveAction) app.querySelector(`[data-action="month-step"][data-value="${value}"]:not(:disabled)`)?.focus({ preventScroll: true });
  else app.querySelector("#month-input")?.focus({ preventScroll: true });
}

function navigate(next, resetFilters = false) {
  if (resetFilters) filters = blankFilters();
  if (page === next) render();
  location.hash = next;
}

function filterCategory(button) {
  filters = { ...blankFilters(), type: button.dataset.type, category: button.dataset.value };
  navigate("transactions");
}

const actions = {
  "new-transaction": () => transactionForm(),
  "new-transfer": () => transactionForm(undefined, "transfer"),
  "edit-transaction": id => transactionForm(book().transactions.find(item => item.id === id)),
  "delete-transaction": deleteTransaction,
  "new-account": () => accountForm(),
  "edit-account": id => accountForm(book().accounts.find(item => item.id === id)),
  "delete-account": deleteAccount,
  "new-category": type => categoryForm(undefined, type),
  "edit-category": id => categoryForm(categoryFor(id)),
  "delete-category": deleteCategory,
  "new-budget": id => budgetForm(undefined, id),
  "edit-budget": id => budgetForm(book().budgets.find(item => item.month === month && item.category === id)),
  "delete-budget": deleteBudget,
  "month-step": step => changeMonth(Ledger.moveMonth(month, Number(step)), true, step),
  "open-transactions": () => navigate("transactions", true),
  "open-budgets": () => navigate("budgets"),
  "filter-category": (_, button) => filterCategory(button),
  "clear-filters": () => { filters = blankFilters(); render(); app.querySelector('[data-filter="query"]')?.focus(); },
  "report-type": type => {
    reportType = type;
    render();
    app.querySelector('[data-action="report-type"][aria-pressed="true"]')?.focus({ preventScroll: true });
  },
  "export-csv": exportCsv,
  "backup": exportBackup,
  "restore-pick": () => document.querySelector("#restore-file").click(),
  "switch-book": switchBook,
  "reset-demo": () => confirm("重置示例账本", "恢复初始演示数据会覆盖你对示例账本的修改。", "重置示例", () => {
    state.demo = Ledger.demo();
    filters = blankFilters();
    month = Ledger.currentMonth();
    finish("示例账本已重置");
  }),
  "close": () => modal.close()
};

document.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (button) actions[button.dataset.action]?.(button.dataset.value, button);
});

document.addEventListener("input", event => {
  if (event.target.dataset.filter !== "query") return;
  filters.query = event.target.value;
  document.querySelector("#transaction-results").innerHTML = transactionResults();
});

document.addEventListener("change", event => {
  const target = event.target;
  if (target.id === "month-input") changeMonth(target.value);
  if (target.id === "restore-file") restoreBackup(target);
  const filter = target.dataset.filter;
  if (!filter || filter === "query") return;
  filters[filter] = target.value;
  if (filter === "type") {
    filters.category = "";
    document.querySelector('[data-filter="category"]').innerHTML = categoryFilterOptions();
  }
  document.querySelector("#transaction-results").innerHTML = transactionResults();
});

document.addEventListener("keydown", event => {
  if (event.key.toLowerCase() !== "n" || event.ctrlKey || event.metaKey || event.altKey || event.repeat || modal.open
    || event.target.closest("input, select, textarea, button, [contenteditable]")) return;
  transactionForm();
});

function followHash(focus = false) {
  const next = location.hash.slice(1);
  if (next === "main") return;
  page = Object.hasOwn(renderPage, next) ? next : "overview";
  render();
  if (focus) {
    document.querySelector("#main").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

window.addEventListener("hashchange", () => followHash(true));
window.addEventListener("storage", event => {
  if (event.key !== Ledger.key) return;
  if (modal.open) {
    modal.close();
    showToast("另一标签页已更新账本，请重新打开编辑。");
  }
  Object.assign(state, Ledger.load());
  filters = blankFilters();
  render();
});

document.querySelectorAll("[data-icon]").forEach(element => { element.innerHTML = icon(element.dataset.icon); });
followHash();
