"use strict";

const Ledger = (() => {
  const key = "qinghe-ledger-v1";
  const types = { expense: "支出", income: "收入", transfer: "转账" };
  const accountTypes = { cash: "现金", bank: "银行卡", digital: "电子钱包", credit: "信用卡", other: "其他" };
  const categoryStyles = {
    food: ["food", "warm"], travel: ["car", "cool"], shop: ["bag", "pink"],
    home: ["home", "green"], leisure: ["spark", "purple"], health: ["heart", "cool"],
    study: ["book", "warm"], salary: ["wallet", "green"], bonus: ["gift", "warm"],
    freelance: ["case", "cool"], interest: ["trend", "green"], tag: ["tag", "green"]
  };
  const colors = ["#64825e", "#a7ba83", "#dfb879", "#92a7a3", "#9b90b6", "#cc8e8d", "#b3baa5", "#6b8f89"];
  const maxCents = 10000000000;
  const formatter = new Intl.NumberFormat("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const defaultCategories = [
    ["food", "餐饮", "expense"], ["travel", "交通", "expense"], ["shop", "购物", "expense"],
    ["home", "居住", "expense"], ["leisure", "娱乐", "expense"], ["health", "医疗", "expense"],
    ["study", "学习", "expense"], ["other-expense", "其他支出", "expense", "tag"],
    ["salary", "工资", "income"], ["bonus", "奖金", "income"], ["freelance", "兼职", "income"],
    ["interest", "理财收益", "income"], ["other-income", "其他收入", "income", "tag"]
  ];

  const pad = number => String(number).padStart(2, "0");
  const dateKey = date => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const today = () => dateKey(new Date());
  const currentMonth = () => today().slice(0, 7);
  const monthLabel = month => `${month.slice(0, 4)}年${Number(month.slice(5))}月`;
  const money = cents => `${cents < 0 ? "−" : ""}¥${formatter.format(Math.abs(cents) / 100)}`;
  const id = () => globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
  const validMonth = month => typeof month === "string" && /^[1-9]\d{3}-(0[1-9]|1[0-2])$/.test(month);

  function moveMonth(month, delta) {
    const [year, monthNumber] = month.split("-").map(Number);
    const result = dateKey(new Date(year, monthNumber - 1 + delta, 1)).slice(0, 7);
    return validMonth(result) ? result : month;
  }

  function daysInMonth(month) {
    const [year, monthNumber] = month.split("-").map(Number);
    return new Date(year, monthNumber, 0).getDate();
  }

  function validDate(date) {
    if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date) || !validMonth(date.slice(0, 7))) return false;
    const day = Number(date.slice(8));
    return day >= 1 && day <= daysInMonth(date.slice(0, 7));
  }

  function toCents(value) {
    const raw = String(value).trim();
    if (!/^-?(?:\d+\.?\d{0,2}|\.\d{1,2})$/.test(raw)) return NaN;
    const cents = Math.round(Number(raw) * 100);
    return Math.abs(cents) <= maxCents ? cents : NaN;
  }

  function empty() {
    return {
      accounts: [
        { id: "cash", name: "现金", type: "cash", opening: 0 },
        { id: "card", name: "银行卡", type: "bank", opening: 0 },
        { id: "wallet", name: "电子钱包", type: "digital", opening: 0 }
      ],
      categories: defaultCategories.map(([id, name, type, style = id]) => ({ id, name, type, style })),
      transactions: [],
      budgets: []
    };
  }

  function demo() {
    const book = empty();
    book.accounts[1].opening = 1380000;
    book.accounts[2].opening = 210000;
    book.accounts[2].name = "微信钱包";
    const month = currentMonth();
    const previous = moveMonth(month, -1);
    const records = [
      [1, "income", "salary", 9800, "card", "本月工资"],
      [2, "expense", "home", 2450, "card", "房租"],
      [3, "expense", "food", 86, "wallet", "周末午餐"],
      [4, "expense", "travel", 180, "wallet", "公交卡充值"],
      [6, "expense", "shop", 329, "card", "运动鞋"],
      [7, "expense", "food", 165, "wallet", "一周食材"],
      [8, "income", "freelance", 1680, "card", "设计项目"],
      [9, "expense", "leisure", 158, "wallet", "电影及晚餐"],
      [11, "expense", "food", 54.5, "wallet", "工作日午餐"],
      [12, "expense", "health", 116, "card", "常用药品"],
      [13, "expense", "travel", 110, "wallet", "通勤打车"],
      [15, "income", "bonus", 1200, "card", "项目奖金"],
      [16, "expense", "home", 187.25, "wallet", "水电燃气"],
      [17, "expense", "study", 89, "card", "买书"],
      [18, "expense", "food", 226, "wallet", "和朋友聚餐"],
      [19, "expense", "shop", 265, "card", "家居收纳"],
      [21, "expense", "travel", 230, "wallet", "周末高铁"],
      [22, "income", "freelance", 860, "card", "摄影稿费"],
      [23, "transfer", "", 600, "card", "补充日常余额", "wallet"],
      [24, "expense", "food", 118.5, "wallet", "社区超市"],
      [25, "expense", "shop", 168, "card", "日用品"],
      [26, "expense", "food", 68, "wallet", "咖啡和早餐"],
      [27, "income", "interest", 88.36, "card", "余额理财收益"],
      [28, "expense", "leisure", 198, "card", "健身月卡"],
      [29, "expense", "food", 156.2, "wallet", "周末买菜"]
    ];
    function buildRecord(period, record, index, factor = 1) {
      const [day, type, category, amount, account, note, to = ""] = record;
      return {
        id: `sample-${period}-${index}`, type, category, account, to, note,
        date: `${period}-${pad(Math.min(day, daysInMonth(period)))}`, amount: Math.round(amount * factor * 100)
      };
    }
    book.transactions = records.map((record, index) => buildRecord(month, record, index)).reverse();
    [1, 2, 3, 4, 5].forEach(offset => {
      const period = moveMonth(month, -offset);
      const multiplier = offset === 1 ? .89 : .70 + offset * .04;
      book.transactions.push(...records.map((record, index) => {
        const factor = record[1] === "expense" ? 1.28 - offset * .04 : multiplier;
        return buildRecord(period, record, index, factor);
      }));
    });
    [month, previous].forEach(period => {
      [["", 6500], ["food", 1250], ["travel", 600], ["shop", 850], ["leisure", 500]].forEach(([category, amount]) => {
        book.budgets.push({ month: period, category, amount: amount * 100 });
      });
    });
    return book;
  }

  function totals(records) {
    const result = { expense: 0, income: 0, transfer: 0, balance: 0 };
    for (const record of records) result[record.type] += record.amount;
    result.balance = result.income - result.expense;
    return result;
  }

  function balances(book) {
    const result = new Map(book.accounts.map(account => [account.id, account.opening]));
    for (const record of book.transactions) {
      if (record.date > today()) continue;
      result.set(record.account, result.get(record.account) + (record.type === "income" ? record.amount : -record.amount));
      if (record.type === "transfer") result.set(record.to, result.get(record.to) + record.amount);
    }
    return result;
  }

  function inMonth(book, month) {
    return book.transactions.filter(record => record.date.startsWith(month));
  }

  function groups(book, records, type) {
    const amounts = new Map();
    for (const record of records) {
      if (record.type === type) amounts.set(record.category, (amounts.get(record.category) || 0) + record.amount);
    }
    return Array.from(amounts, ([id, amount]) => ({
      id, amount, name: book.categories.find(category => category.id === id).name,
      color: colors[book.categories.findIndex(category => category.id === id) % colors.length]
    })).sort((first, second) => second.amount - first.amount);
  }

  function validate(book) {
    const fail = () => { throw new Error("备份格式无效，原账本仍保留。"); };
    const text = (value, max) => typeof value === "string" && value.length <= max;
    const validName = value => text(value, 30) && value.trim().length > 0;
    const validId = value => typeof value === "string" && /^[a-z0-9_-]{1,80}$/i.test(value);
    const cents = value => Number.isSafeInteger(value) && Math.abs(value) <= maxCents;
    const positive = value => cents(value) && value > 0;
    const unique = value => new Set(value).size === value.length;
    if (!book || !["accounts", "categories", "transactions", "budgets"].every(prop => Array.isArray(book[prop]))) fail();
    const { accounts, categories, transactions, budgets } = book;
    for (const item of accounts) {
      if (!item || !validId(item.id) || !validName(item.name) || !Object.hasOwn(accountTypes, item.type) || !cents(item.opening)) fail();
    }
    for (const item of categories) {
      if (!item || !validId(item.id) || !validName(item.name) || !["expense", "income"].includes(item.type) || !Object.hasOwn(categoryStyles, item.style)) fail();
    }
    if (![accounts, categories, transactions].every(items => unique(items.map(item => item?.id)))) fail();
    const accountIds = new Set(accounts.map(item => item.id));
    const categoryTypes = new Map(categories.map(item => [item.id, item.type]));
    for (const item of transactions) {
      if (!item || !validId(item.id) || !positive(item.amount) || !validDate(item.date) || !text(item.note, 120) || !Object.hasOwn(types, item.type) || !accountIds.has(item.account)) fail();
      if (item.type === "transfer" && (!accountIds.has(item.to) || item.to === item.account || item.category !== "")) fail();
      if (item.type !== "transfer" && (categoryTypes.get(item.category) !== item.type || item.to !== "")) fail();
    }
    for (const item of budgets) {
      if (!item || !validMonth(item.month) || !positive(item.amount) || (item.category !== "" && categoryTypes.get(item.category) !== "expense")) fail();
    }
    if (!unique(budgets.map(item => `${item.month}/${item.category}`))) fail();
    return { accounts, categories, transactions, budgets };
  }

  function load() {
    const fallback = { mode: "personal", demo: demo(), personal: empty() };
    try {
      const stored = localStorage.getItem(key);
      if (!stored) return fallback;
      const data = JSON.parse(stored);
      return {
        mode: data.mode === "personal" ? "personal" : "demo",
        demo: validate(data.demo),
        personal: validate(data.personal)
      };
    } catch {
      return fallback;
    }
  }

  function save(state) {
    try {
      localStorage.setItem(key, JSON.stringify(state));
      return true;
    } catch {
      return false;
    }
  }

  return { key, types, accountTypes, categoryStyles, today, currentMonth, monthLabel, moveMonth, daysInMonth, validMonth, validDate, money, id, toCents, empty, demo, totals, balances, inMonth, groups, validate, load, save };
})();
