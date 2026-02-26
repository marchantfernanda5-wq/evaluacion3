// Guardar gastos en el navegador (localStorage)
// Nota: esto se guarda solo en este dispositivo/navegador.

(function () {
  const LS_KEY = "hormiguita-expenses";

  // TODO: agregar botón "Borrar todo" si lo piden

  /** @type {{id:string, description:string, amount:number, category:string, date:string}[]} */
  let expenses = [];

  const $ = (sel) => document.querySelector(sel);

  function moneyCLP(n) {
    // Formato simple tipo $ 1.234,00
    const fixed = Number(n || 0).toFixed(2);
    const parts = fixed.split(".");
    const int = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return `$ ${int},${parts[1]}`;
  }

  function load() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      expenses = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(expenses)) expenses = [];
    } catch (e) {
      expenses = [];
    }
  }

  function save() {
    localStorage.setItem(LS_KEY, JSON.stringify(expenses));
  }

  function withinDays(dateIso, days) {
    const d = new Date(dateIso);
    const now = new Date();
    const cutoff = new Date(now);
    cutoff.setDate(now.getDate() - days);
    cutoff.setHours(0, 0, 0, 0);
    return d >= cutoff;
  }

  function calcTotals() {
    const total = expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const week = expenses.filter(e => withinDays(e.date, 7)).reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const month = expenses.filter(e => withinDays(e.date, 30)).reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const quarter = expenses.filter(e => withinDays(e.date, 90)).reduce((s, e) => s + (Number(e.amount) || 0), 0);
    const avg = expenses.length ? total / expenses.length : 0;
    return { total, week, month, quarter, avg, count: expenses.length };
  }

  function formatDate(iso) {
    const d = new Date(iso);
    return d.toLocaleDateString("es-CL", { year: "numeric", month: "2-digit", day: "2-digit" });
  }

  function renderStats() {
    const t = calcTotals();
    const elWeek = $("#statWeek");
    const elMonth = $("#statMonth");
    const elQuarter = $("#statQuarter");
    const elCount = $("#statTotalCount");
    const elTotalAmount = $("#statTotalAmount");
    const elAvg = $("#statAvg");

    if (elWeek) elWeek.textContent = moneyCLP(t.week);
    if (elMonth) elMonth.textContent = moneyCLP(t.month);
    if (elQuarter) elQuarter.textContent = moneyCLP(t.quarter);
    if (elCount) elCount.textContent = String(t.count);
    if (elTotalAmount) elTotalAmount.textContent = moneyCLP(t.total);
    if (elAvg) elAvg.textContent = moneyCLP(t.avg);
  }

  function renderList() {
    const empty = $("#movementsEmpty");
    const list = $("#movementsList");
    const tbody = $("#movementsTbody");

    if (!tbody) return;

    tbody.innerHTML = "";

    if (!expenses.length) {
      if (empty) empty.style.display = "";
      if (list) list.style.display = "none";
      return;
    }

    // Sort by newest
    const sorted = [...expenses].sort((a, b) => new Date(b.date) - new Date(a.date));

    sorted.forEach((e) => {
      const tr = document.createElement("tr");

      const tdDate = document.createElement("td");
      tdDate.textContent = formatDate(e.date);

      const tdDesc = document.createElement("td");
      tdDesc.textContent = e.description;

      const tdCat = document.createElement("td");
      tdCat.textContent = e.category;

      const tdAmt = document.createElement("td");
      tdAmt.className = "text-right";
      tdAmt.textContent = moneyCLP(e.amount);

      const tdAct = document.createElement("td");
      tdAct.className = "text-right";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-outline-secondary btn-sm btn--pill";
      btn.textContent = "Eliminar";
      btn.addEventListener("click", function () {
        removeExpense(e.id);
      });
      tdAct.appendChild(btn);

      tr.appendChild(tdDate);
      tr.appendChild(tdDesc);
      tr.appendChild(tdCat);
      tr.appendChild(tdAmt);
      tr.appendChild(tdAct);

      tbody.appendChild(tr);
    });

    if (empty) empty.style.display = "none";
    if (list) list.style.display = "";
  }

  function addExpense(description, amount, category) {
    const exp = {
      id: String(Date.now()),
      description: String(description || "").trim(),
      amount: Number(amount),
      category: String(category || "Otros"),
      date: new Date().toISOString(),
    };

    if (!exp.description) return;
    if (!Number.isFinite(exp.amount) || exp.amount <= 0) return;

    expenses.unshift(exp);
    save();
    renderStats();
    renderList();
  }

  function removeExpense(id) {
    expenses = expenses.filter((e) => e.id !== id);
    save();
    renderStats();
    renderList();
  }

  function wireForm() {
    const form = $("#addExpenseForm");
    if (!form) return;

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();

      const desc = $("#desc");
      const amt = $("#amount");
      const cat = $("#cat");

      addExpense(
        desc ? desc.value : "",
        amt ? amt.value : 0,
        cat ? cat.value : "Otros"
      );

      // Reset
      if (desc) desc.value = "";
      if (amt) amt.value = "";

      // Cerrar modal si está abierto (usa data-dismiss en botón cerrar)
      // Aquí cerramos simulando click en X si existe
      const modal = $("#addModal");
      if (modal && modal.classList.contains("show")) {
        const closeBtn = modal.querySelector('[data-dismiss="modal"]');
        if (closeBtn) closeBtn.click();
      }
    });
  }

  function init() {
    load();
    renderStats();
    renderList();
    wireForm();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
