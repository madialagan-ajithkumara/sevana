/* ============================================================
   Sevana demo workspace — front-end only, in-memory data.
   ============================================================ */
(function () {
  const P = window.SevanaPayroll;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const f = P.fmt;

  /* ---------- seeded demo data ---------- */
  let seed = 20261212;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const pick = (a) => a[Math.floor(rnd() * a.length)];

  const COMPANIES = [
    { id: "cle", name: "Ceylon Leaf Exports (Pvt) Ltd", short: "Ceylon Leaf", code: "CLE01", epf: "A/41827", etf: "ETF/41827", tin: "134 567 8901", depts: ["Finance", "Operations", "Sales", "Quality", "HR"], n: 18, stage: 2 },
    { id: "hll", name: "Harbour Line Logistics (Pvt) Ltd", short: "Harbour Line", code: "HLL02", epf: "A/52914", etf: "ETF/52914", tin: "145 223 9087", depts: ["Fleet", "Warehouse", "Customer Care", "Finance"], n: 15, stage: 1 },
    { id: "lbb", name: "Lagoon Bay BPO (Pvt) Ltd", short: "Lagoon Bay BPO", code: "LBB03", epf: "A/60318", etf: "ETF/60318", tin: "152 908 4412", depts: ["Delivery", "Quality", "IT", "People"], n: 12, stage: 0 },
  ];
  const NAMES = ["Nimali Perera", "Kasun Jayawardena", "Tharushi Fernando", "Arjun Selvarajah", "Fathima Rizna", "Dinesh Wickramasinghe", "Priya Navaratnam", "Mohamed Rizwan", "Sanduni Silva", "Ruwan Bandara", "Kavitha Ganeshan", "Chamara Rathnayake", "Ishara de Alwis", "Shehan Gunawardena", "Yasmin Hameed", "Lahiru Karunaratne", "Vithya Sivakumar", "Nuwan Herath", "Anushka Dias", "Rohan Pieris", "Malsha Ekanayake", "Suresh Thambiah", "Hiruni Wijesinghe", "Imran Farook", "Gayan Abeysekara", "Nadeesha Kumari", "Pradeep Rajapaksha", "Thilini Senanayake", "Kajan Mahendran", "Amaya Gunasekara", "Zainab Marikar", "Dulaj Weerasinghe", "Sachini Amarasinghe", "Ranjith Kumar", "Oshadi Liyanage", "Brandon Jansz", "Nethmi Hettiarachchi", "Tharindu Mendis", "Shalini Rajendran", "Asela Dissanayake", "Rashmi Pathirana", "Keshan Fonseka", "Ayesha Lafir", "Pubudu Samarakoon", "Janani Murugesu"];
  const TITLES = { Finance: ["Accountant", "Senior Accountant", "Accounts Executive"], Operations: ["Operations Executive", "Supervisor", "Operations Manager"], Sales: ["Sales Executive", "Key Account Manager"], Quality: ["QA Officer", "QA Lead"], HR: ["HR Executive", "HR Manager"], Fleet: ["Driver", "Fleet Coordinator", "Fleet Manager"], Warehouse: ["Storekeeper", "Warehouse Assistant", "Warehouse Lead"], "Customer Care": ["Customer Care Agent", "Team Lead"], Delivery: ["Process Associate", "Senior Associate", "Team Lead"], IT: ["Support Engineer", "DevOps Engineer"], People: ["Talent Partner", "People Lead"] };
  const BANKS = ["BOC", "People's Bank", "Commercial Bank", "HNB", "Sampath", "NSB", "Seylan"];
  const COLORS = [["#DBEAFE", "#1D4ED8"], ["#DCFCE7", "#166534"], ["#FEF3C7", "#92400E"], ["#FCE7F3", "#9D174D"], ["#EDE9FE", "#5B21B6"]];

  let nameIdx = 0, empNo = 1;
  const EMP = {};
  COMPANIES.forEach((c) => {
    EMP[c.id] = [];
    for (let i = 0; i < c.n; i++) {
      const dept = c.depts[i % c.depts.length];
      const senior = rnd();
      const basic = Math.round((senior > 0.85 ? 260000 + rnd() * 160000 : senior > 0.5 ? 120000 + rnd() * 110000 : 55000 + rnd() * 60000) / 500) * 500;
      const name = NAMES[nameIdx++ % NAMES.length];
      EMP[c.id].push({
        id: "EMP-" + String(empNo++).padStart(4, "0"), name, dept,
        title: pick(TITLES[dept] || ["Executive"]),
        basic, allowance: Math.round((basic * (0.05 + rnd() * 0.12)) / 500) * 500,
        otHours: rnd() > 0.55 ? Math.round(rnd() * 18) : 0,
        loan: rnd() > 0.8 ? pick([5000, 7500, 10000]) : 0,
        bank: pick(BANKS) + " ••• " + Math.floor(1000 + rnd() * 9000),
        joined: `${2016 + Math.floor(rnd() * 10)}-${String(1 + Math.floor(rnd() * 12)).padStart(2, "0")}-${String(1 + Math.floor(rnd() * 27)).padStart(2, "0")}`,
        email: name.toLowerCase().replace(/[^a-z ]/g, "").replace(/ /g, ".") + "@example.lk",
        leave: { annual: 14 - Math.floor(rnd() * 9), casual: 7 - Math.floor(rnd() * 5), medical: 7 - Math.floor(rnd() * 3) },
        col: COLORS[Math.floor(rnd() * COLORS.length)],
      });
    }
  });
  // Make sure the hero employee matches the website mock
  Object.assign(EMP.cle[0], { name: "Nimali Perera", title: "Senior Accountant", dept: "Finance", basic: 185000, allowance: 25000, otHours: 0, loan: 0, email: "nimali.perera@example.lk" });

  const LEAVE_REQ = [];
  COMPANIES.forEach((c) => EMP[c.id].slice(1, 5).forEach((e, i) => LEAVE_REQ.push({
    co: c.id, emp: e.id, name: e.name, type: ["Annual", "Casual", "Medical", "Annual"][i],
    from: `2026-12-${String(15 + i * 3).padStart(2, "0")}`, days: [2, 1, 1, 3][i], reason: ["Family trip", "Personal work", "Fever", "Year-end holiday"][i], status: i === 3 ? "Approved" : "Pending",
  })));

  const MONTHS = ["2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12"];
  const S = { role: null, co: "cle", month: "2026-12", view: "overview", lang: "en", brand: "#0F172A", me: "EMP-0001" };
  const STAGES = [["Attendance", "Lock attendance & OT"], ["Worksheet", "Calculate & review"], ["Approval", "Manager sign-off"], ["Payslips", "Publish & pay"]];
  const co = () => COMPANIES.find((c) => c.id === S.co);
  const emps = () => EMP[S.co];
  const isCur = () => S.month === "2026-12";
  const stage = () => (isCur() ? co().stage : 4);
  const monthName = (m) => new Date(m + "-01T00:00:00").toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const monthShort = (m) => new Date(m + "-01T00:00:00").toLocaleDateString("en-GB", { month: "short" });
  const initials = (n) => n.split(" ").map((x) => x[0]).slice(0, 2).join("");

  function totals(list = emps()) {
    const t = { gross: 0, net: 0, epf8: 0, epf12: 0, etf3: 0, apit: 0, ot: 0, loan: 0, cost: 0, basic: 0, allowance: 0 };
    list.forEach((e) => { const r = P.compute(e); t.gross += r.gross; t.net += r.net; t.epf8 += r.epf8; t.epf12 += r.epf12; t.etf3 += r.etf3; t.apit += r.apit; t.ot += r.ot; t.loan += r.loan; t.cost += r.employerCost; t.basic += r.basic; t.allowance += r.allowance; });
    return t;
  }
  const monthFactor = (m) => [0.9, 0.92, 0.935, 0.95, 0.97, 1][MONTHS.indexOf(m)] ?? 1;
  const mm = (n) => (n >= 1e6 ? (n / 1e6).toFixed(2) + "M" : (n / 1e3).toFixed(0) + "K");

  /* ---------- icons ---------- */
  const I = {
    overview: '<path d="M3 13h8V3H3zM13 21h8V11h-8zM3 21h8v-6H3zM13 3v6h8V3z"/>',
    people: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6M17 11a3 3 0 1 0 0-6M22 21c0-3-2-5-5-5.5"/>',
    payroll: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
    slip: '<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h5"/>',
    att: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/>',
    leave: '<path d="M4 20c4-1 6-4 7-9 1 5 3 8 9 9"/><circle cx="11" cy="6" r="3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  };
  const ico = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

  const NAV = {
    admin: [["h", "Workspace"], ["overview", "Overview", "overview"], ["employees", "Employees", "people"], ["h", "Payroll"], ["payroll", "Payroll run", "payroll"], ["payslips", "Payslips", "slip"], ["h", "Time"], ["attendance", "Attendance", "att"], ["leave", "Leave", "leave", () => LEAVE_REQ.filter((r) => r.co === S.co && r.status === "Pending").length || ""], ["h", "Admin"], ["settings", "Settings", "settings"]],
    employee: [["h", "My workspace"], ["me", "Home", "overview"], ["mypayslips", "My payslips", "slip"], ["myleave", "My leave", "leave"], ["profile", "Profile", "user"]],
  };
  const TITLES_V = { overview: "Overview", employees: "Employees", payroll: "Payroll run", payslips: "Payslips", attendance: "Attendance", leave: "Leave", settings: "Settings", me: "Home", mypayslips: "My payslips", myleave: "My leave", profile: "My profile" };

  /* ---------- shell ---------- */
  function renderNav() {
    $("#nav").innerHTML = NAV[S.role].map((n) => n[0] === "h" ? `<div class="nav-h">${n[1]}</div>` :
      `<button class="nav-i ${S.view === n[0] ? "on" : ""}" data-v="${n[0]}">${ico(n[2])}${n[1]}${n[3] && n[3]() ? `<span class="badge">${n[3]()}</span>` : ""}</button>`).join("");
    $$("#nav .nav-i").forEach((b) => b.onclick = () => go(b.dataset.v));
  }
  function go(v) {
    S.view = v; location.hash = v;
    $("#pageTitle").textContent = TITLES_V[v];
    $("#side").classList.remove("open");
    renderNav();
    VIEWS[v]();
    $("#view").scrollTop = 0; scrollTo(0, 0);
  }
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove("show"), 2600); }
  function modal(title, body, actions = "") {
    $("#modalRoot").innerHTML = `<div class="modal" id="mdl"><div class="modal-box" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="modal-h"><h3>${title}</h3><div style="display:flex;gap:8px;align-items:center">${actions}<button class="btn btn-s" id="mClose" aria-label="Close">✕</button></div></div><div class="modal-b">${body}</div></div></div>`;
    const close = () => ($("#modalRoot").innerHTML = "");
    $("#mClose").onclick = close;
    $("#mdl").onclick = (e) => { if (e.target.id === "mdl") close(); };
    document.addEventListener("keydown", function k(e) { if (e.key === "Escape") { close(); document.removeEventListener("keydown", k); } });
    return close;
  }
  const who = (e, sub) => `<div class="who"><span class="av" style="background:${e.col[0]};color:${e.col[1]}">${esc(initials(e.name))}</span><span>${esc(e.name)}<small>${esc(sub ?? e.id + " · " + e.title)}</small></span></div>`;
  const stepper = () => `<div class="stepper">${STAGES.map((s, i) => `<div class="st ${i < stage() ? "done" : i === stage() ? "now" : ""}"><i></i><b>${i < stage() ? "✓ " : ""}${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>`;

  /* ---------- views: admin ---------- */
  const VIEWS = {};

  VIEWS.overview = () => {
    const t = totals(), k = monthFactor(S.month), list = emps();
    const prevF = monthFactor(MONTHS[Math.max(0, MONTHS.indexOf(S.month) - 1)]);
    const trend = MONTHS.map((m) => ({ m, v: t.gross * monthFactor(m) }));
    const max = Math.max(...trend.map((x) => x.v));
    const byDept = {}; list.forEach((e) => (byDept[e.dept] = (byDept[e.dept] || 0) + P.compute(e).employerCost));
    const dc = ["#2563EB", "#16A34A", "#F59E0B", "#7C3AED", "#0EA5E9"];
    const dsum = Object.values(byDept).reduce((a, b) => a + b, 0);
    let acc = 0;
    const arcs = Object.entries(byDept).map(([d, v], i) => { const a = v / dsum; const s = `<circle r="15.9" cx="20" cy="20" fill="none" stroke="${dc[i % 5]}" stroke-width="6" stroke-dasharray="${a * 100} ${100 - a * 100}" stroke-dashoffset="${25 - acc * 100}"/>`; acc += a; return s; }).join("");
    const pend = LEAVE_REQ.filter((r) => r.co === S.co && r.status === "Pending");
    const noOt = list.filter((e) => e.otHours > 15).length;
    $("#view").innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:12px;margin-bottom:18px">
        <div><div style="color:var(--muted);font-weight:600">${esc(co().name)}</div><h2 style="margin:2px 0 0;font-size:1.5rem">${monthName(S.month)} payroll</h2></div>
        ${isCur() && stage() < 4 ? `<button class="btn btn-a" data-go="payroll">Continue payroll: ${STAGES[stage()][0]} →</button>` : `<span class="pill p-green">✓ Paid &amp; filed</span>`}
      </div>
      ${stepper()}
      <div class="grid g4" style="margin-bottom:16px">
        <div class="box stat"><span>Active employees</span><b>${list.length}</b><small class="up">+${Math.max(1, Math.round(list.length * 0.06))} this quarter</small></div>
        <div class="box stat"><span>Gross payroll</span><b>LKR ${mm(t.gross * k)}</b><small class="up">▲ ${((k / prevF - 1) * 100 || 0).toFixed(1)}% vs last month</small></div>
        <div class="box stat"><span>Net to bank</span><b>LKR ${mm(t.net * k)}</b><small style="color:var(--muted)">${list.length} bank transfers</small></div>
        <div class="box stat"><span>EPF + ETF + APIT to remit</span><b>LKR ${mm((t.epf8 + t.epf12 + t.etf3 + t.apit) * k)}</b><small style="color:var(--muted)">for ${monthName(S.month)}</small></div>
      </div>
      <div class="grid g2" style="margin-bottom:16px">
        <div class="box"><h3>Six-month payroll trend <span class="pill p-gray">Gross, LKR</span></h3>
          <div class="bars">${trend.map((x) => `<div class="bar"><div class="col ${x.m === S.month ? "cur" : ""}" style="height:${(x.v / max) * 82}%"><em>${mm(x.v)}</em></div><small>${monthShort(x.m)}</small></div>`).join("")}</div></div>
        <div class="box"><h3>Cost by department</h3>
          <div class="donut"><svg viewBox="0 0 40 40" width="150" height="150" style="transform:rotate(-90deg)"><circle r="15.9" cx="20" cy="20" fill="none" stroke="#F1F5F9" stroke-width="6"/>${arcs}</svg>
          <div class="legend">${Object.entries(byDept).map(([d, v], i) => `<span><i style="background:${dc[i % 5]}"></i>${esc(d)} <b style="margin-left:auto;padding-left:10px">${Math.round((v / dsum) * 100)}%</b></span>`).join("")}</div></div></div>
      </div>
      <div class="grid g3">
        <div class="box"><h3>Statutory totals <span class="pill p-gray">${monthShort(S.month)}</span></h3>
          <div class="list">
            <div class="li"><div class="t"><b>EPF: employee 8%</b><span>Deducted from salaries</span></div><b>${f(t.epf8 * k)}</b></div>
            <div class="li"><div class="t"><b>EPF: employer 12%</b><span>Company contribution</span></div><b>${f(t.epf12 * k)}</b></div>
            <div class="li"><div class="t"><b>ETF: employer 3%</b><span>Company contribution</span></div><b>${f(t.etf3 * k)}</b></div>
            <div class="li"><div class="t"><b>APIT</b><span>IRD Table 01</span></div><b>${f(t.apit * k)}</b></div>
          </div></div>
        <div class="box"><h3>Leave awaiting approval <button class="btn btn-s" data-go="leave">View all</button></h3>
          <div class="list">${pend.length ? pend.map((r) => `<div class="li"><div class="t"><b>${esc(r.name)}</b><span>${r.type} · ${r.days} day${r.days > 1 ? "s" : ""} from ${r.from}</span></div><button class="btn btn-s btn-p" data-approve="${r.emp}">Approve</button></div>`).join("") : `<div class="empty">All caught up 🎉</div>`}</div></div>
        <div class="box"><h3>Needs attention</h3>
          <div class="list">
            ${noOt ? `<div class="li"><span class="pill p-amber">OT</span><div class="t"><b>${noOt} employee${noOt > 1 ? "s" : ""} above 15 OT hours</b><span>Review before approval</span></div></div>` : ""}
            <div class="li"><span class="pill p-blue">Tax</span><div class="t"><b>Budget 2027 APIT proposal</b><span>New tables expected from 1 April 2027</span></div></div>
            <div class="li"><span class="pill p-green">EPF</span><div class="t"><b>Remit EPF &amp; ETF for ${monthShort(S.month)}</b><span>Use the statutory summary in Payroll run</span></div></div>
          </div></div>
      </div>`;
    $$("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
    $$("[data-approve]").forEach((b) => (b.onclick = () => { LEAVE_REQ.find((r) => r.emp === b.dataset.approve && r.status === "Pending").status = "Approved"; toast("Leave approved and the employee has been notified"); renderNav(); VIEWS.overview(); }));
  };

  VIEWS.employees = () => {
    const depts = [...new Set(emps().map((e) => e.dept))];
    $("#view").innerHTML = `
      <div class="toolbar"><input class="search" id="q" placeholder="Search name, ID or title…" aria-label="Search employees">
        <select class="f" id="dep" aria-label="Department"><option value="">All departments</option>${depts.map((d) => `<option>${esc(d)}</option>`).join("")}</select>
        <span class="sp"></span><button class="btn" id="exp">Export CSV</button><button class="btn btn-p" id="add">+ Add employee</button></div>
      <div class="tbl-wrap"><table><thead><tr><th>Employee</th><th>Department</th><th>Joined</th><th class="n">Basic (LKR)</th><th>Bank</th><th>Status</th></tr></thead><tbody id="rows"></tbody></table></div>`;
    const draw = () => {
      const q = $("#q").value.toLowerCase(), d = $("#dep").value;
      const list = emps().filter((e) => (!d || e.dept === d) && (e.name + e.id + e.title).toLowerCase().includes(q));
      $("#rows").innerHTML = list.map((e) => `<tr data-id="${e.id}" style="cursor:pointer"><td>${who(e)}</td><td>${esc(e.dept)}</td><td>${e.joined}</td><td class="n">${f(e.basic)}</td><td>${esc(e.bank)}</td><td><span class="pill p-green">Active</span></td></tr>`).join("") || `<tr><td colspan="6" class="empty">No employees match.</td></tr>`;
      $$("#rows tr[data-id]").forEach((tr) => (tr.onclick = () => profile(emps().find((e) => e.id === tr.dataset.id))));
    };
    $("#q").oninput = draw; $("#dep").onchange = draw; draw();
    $("#exp").onclick = () => csv(`employees-${co().code}.csv`, [["ID", "Name", "Title", "Department", "Joined", "Basic", "Allowance", "Email"], ...emps().map((e) => [e.id, e.name, e.title, e.dept, e.joined, e.basic, e.allowance, e.email])]);
    $("#add").onclick = addEmployee;
  };

  function profile(e) {
    const r = P.compute(e);
    modal(esc(e.name), `
      <div style="display:flex;gap:14px;align-items:center;margin-bottom:16px">${who(e)}</div>
      <div class="grid g2" style="grid-template-columns:1fr 1fr">
        <div class="box"><h3>Employment</h3><div class="list">
          <div class="li"><div class="t"><span>Department</span><b>${esc(e.dept)}</b></div></div>
          <div class="li"><div class="t"><span>Joined</span><b>${e.joined}</b></div></div>
          <div class="li"><div class="t"><span>Email</span><b>${esc(e.email)}</b></div></div>
          <div class="li"><div class="t"><span>Bank account</span><b>${esc(e.bank)}</b></div></div></div></div>
        <div class="box"><h3>Monthly pay</h3><div class="list">
          <div class="li"><div class="t"><span>Basic</span></div><b>${f(r.basic)}</b></div>
          <div class="li"><div class="t"><span>Allowances</span></div><b>${f(r.allowance)}</b></div>
          <div class="li"><div class="t"><span>EPF 8% + APIT</span></div><b style="color:var(--danger)">−${f(r.epf8 + r.apit)}</b></div>
          <div class="li"><div class="t"><b>Net pay</b></div><b>${f(r.net)}</b></div></div></div>
      </div>
      <div class="box" style="margin-top:16px"><h3>Leave balance</h3><div style="display:flex;gap:10px;flex-wrap:wrap">
        <span class="pill p-green">Annual ${e.leave.annual}/14</span><span class="pill p-amber">Casual ${e.leave.casual}/7</span><span class="pill p-blue">Medical ${e.leave.medical}/7</span></div></div>`,
      `<button class="btn btn-s" id="pv">View payslip</button>`);
    $("#pv").onclick = () => payslip(e);
  }

  function addEmployee() {
    const close = modal("Add employee", `<form class="form" id="ef">
      <label class="full">Full name<input name="name" required></label>
      <label>Job title<input name="title" required></label>
      <label>Department<select name="dept">${co().depts.map((d) => `<option>${esc(d)}</option>`).join("")}</select></label>
      <label>Basic salary (LKR)<input name="basic" type="number" min="0" step="500" value="95000" required></label>
      <label>Allowances (LKR)<input name="allowance" type="number" min="0" step="500" value="10000"></label>
      <label>Bank<select name="bank">${BANKS.map((b) => `<option>${b}</option>`).join("")}</select></label>
      <label>Joining date<input name="joined" type="date" value="2026-12-01"></label>
      <div class="full" style="display:flex;justify-content:flex-end;gap:8px"><button type="submit" class="btn btn-p">Save employee</button></div></form>`);
    $("#ef").onsubmit = (ev) => {
      ev.preventDefault();
      const d = Object.fromEntries(new FormData(ev.target));
      if (!d.name.trim() || !d.title.trim()) return toast("Please fill in name and job title");
      emps().unshift({ id: "EMP-" + String(empNo++).padStart(4, "0"), name: d.name.trim(), title: d.title.trim(), dept: d.dept, basic: +d.basic, allowance: +d.allowance || 0, otHours: 0, loan: 0, bank: d.bank + " ••• " + Math.floor(1000 + Math.random() * 9000), joined: d.joined, email: d.name.trim().toLowerCase().replace(/[^a-z ]/g, "").replace(/ /g, ".") + "@example.lk", leave: { annual: 14, casual: 7, medical: 7 }, col: COLORS[0] });
      close(); toast(`${d.name} added. They'll be included in this month's payroll`); VIEWS.employees();
    };
  }

  VIEWS.payroll = () => {
    const st = stage(), editable = st <= 1 && isCur();
    const act = !isCur() ? "" : st === 0 ? `<button class="btn btn-a" data-adv>Lock attendance &amp; calculate →</button>` : st === 1 ? `<button class="btn btn-a" data-adv>Submit for approval →</button>` : st === 2 ? `<button class="btn" data-back>Reopen worksheet</button><button class="btn btn-a" data-adv>Approve payroll ✓</button>` : st === 3 ? `<button class="btn btn-a" data-adv>Publish payslips &amp; bank file →</button>` : "";
    $("#view").innerHTML = `${stepper()}
      <div class="toolbar"><div><b style="font-size:1.05rem">Salary worksheet · ${monthName(S.month)}</b><div style="color:var(--muted);font-size:.85rem">${editable ? "Edit allowances, OT hours and loans. Everything else recalculates instantly." : st >= 4 ? "This payroll is paid and locked." : "Locked for review. Reopen to make changes."}</div></div>
        <span class="sp"></span><button class="btn" id="csvW">Export worksheet</button><button class="btn" id="bank">Bank transfer file</button>${act}</div>
      <div class="tbl-wrap ${editable ? "" : "locked"}"><table><thead><tr>
        <th>Employee</th><th class="n">Basic</th><th class="n">Allowances</th><th class="n">OT hrs</th><th class="n">OT pay</th><th class="n">Gross</th><th class="n">EPF 8%</th><th class="n">APIT</th><th class="n">Loan</th><th class="n">Net pay</th><th class="n">EPF 12%</th><th class="n">ETF 3%</th></tr></thead>
        <tbody id="wrows"></tbody><tfoot id="wfoot"></tfoot></table></div>
      <p style="color:var(--muted);font-size:.8rem;margin-top:10px">OT = basic ÷ ${P.RULES.otDivisor} × ${P.RULES.otMultiplier} per hour · EPF/ETF on basic salary · APIT per IRD Table 01 (effective ${P.RULES.effectiveFrom}).</p>`;
    const draw = () => {
      $("#wrows").innerHTML = emps().map((e) => { const r = P.compute(e); return `<tr>
        <td>${who(e, e.id + " · " + e.dept)}</td><td class="n">${f(r.basic)}</td>
        <td class="n"><input class="cell" data-k="allowance" data-id="${e.id}" type="number" min="0" step="500" value="${e.allowance}" aria-label="Allowances for ${esc(e.name)}"></td>
        <td class="n"><input class="cell" style="width:60px" data-k="otHours" data-id="${e.id}" type="number" min="0" value="${e.otHours}" aria-label="OT hours for ${esc(e.name)}"></td>
        <td class="n">${f(r.ot)}</td><td class="n"><b>${f(r.gross)}</b></td><td class="n">${f(r.epf8)}</td><td class="n">${f(r.apit)}</td>
        <td class="n"><input class="cell" data-k="loan" data-id="${e.id}" type="number" min="0" step="500" value="${e.loan}" aria-label="Loan for ${esc(e.name)}"></td>
        <td class="n"><b style="color:var(--green-ink)">${f(r.net)}</b></td><td class="n">${f(r.epf12)}</td><td class="n">${f(r.etf3)}</td></tr>`; }).join("");
      const t = totals();
      $("#wfoot").innerHTML = `<tr><td>Total · ${emps().length} employees</td><td class="n">${f(t.basic)}</td><td class="n">${f(t.allowance)}</td><td></td><td class="n">${f(t.ot)}</td><td class="n">${f(t.gross)}</td><td class="n">${f(t.epf8)}</td><td class="n">${f(t.apit)}</td><td class="n">${f(t.loan)}</td><td class="n">${f(t.net)}</td><td class="n">${f(t.epf12)}</td><td class="n">${f(t.etf3)}</td></tr>`;
      $$("input.cell").forEach((inp) => (inp.onchange = () => { emps().find((e) => e.id === inp.dataset.id)[inp.dataset.k] = Math.max(0, +inp.value || 0); draw(); }));
    };
    draw();
    const adv = $("[data-adv]"), back = $("[data-back]");
    const msgs = ["Attendance locked. Worksheet calculated", "Sent to the finance manager for approval", "Payroll approved", `Payslips emailed to ${emps().length} employees and the bank file is ready`];
    if (adv) adv.onclick = () => { toast(msgs[co().stage]); co().stage++; VIEWS.payroll(); };
    if (back) back.onclick = () => { co().stage = 1; toast("Worksheet reopened for edits"); VIEWS.payroll(); };
    $("#csvW").onclick = () => csv(`worksheet-${co().code}-${S.month}.csv`, [["ID", "Name", "Basic", "Allowances", "OT hrs", "OT pay", "Gross", "EPF 8%", "APIT", "Loan", "Net", "EPF 12%", "ETF 3%"], ...emps().map((e) => { const r = P.compute(e); return [e.id, e.name, r.basic, r.allowance, r.otHours, r.ot, r.gross, r.epf8, r.apit, r.loan, r.net, r.epf12, r.etf3]; })]);
    $("#bank").onclick = () => csv(`bank-transfer-${co().code}-${S.month}.csv`, [["Employee ID", "Name", "Bank", "Amount (LKR)", "Reference"], ...emps().map((e) => [e.id, e.name, e.bank, P.compute(e).net, `SAL ${S.month}`])]);
  };

  VIEWS.payslips = () => {
    const sent = stage() >= 4;
    $("#view").innerHTML = `
      <div class="toolbar"><div><b style="font-size:1.05rem">Payslips · ${monthName(S.month)}</b><div style="color:var(--muted);font-size:.85rem">${sent ? "Published and emailed to employees." : "Drafts. Payslips are published after payroll approval."}</div></div><span class="sp"></span>
        <div class="seg" id="lang">${[["en", "English"], ["si", "සිංහල"], ["ta", "தமிழ்"]].map(([k, v]) => `<button data-l="${k}" class="${S.lang === k ? "on" : ""}">${v}</button>`).join("")}</div>
        <button class="btn btn-p" id="emailAll" ${sent ? "" : "disabled"}>Re-send all</button></div>
      <div class="tbl-wrap"><table><thead><tr><th>Employee</th><th>Department</th><th class="n">Gross</th><th class="n">Deductions</th><th class="n">Net pay</th><th>Status</th><th></th></tr></thead><tbody>
      ${emps().map((e) => { const r = P.compute(e); return `<tr><td>${who(e)}</td><td>${esc(e.dept)}</td><td class="n">${f(r.gross)}</td><td class="n">${f(r.deductions)}</td><td class="n"><b>${f(r.net)}</b></td><td>${sent ? '<span class="pill p-green">Emailed</span>' : '<span class="pill p-gray">Draft</span>'}</td><td><button class="btn btn-s" data-slip="${e.id}">View</button></td></tr>`; }).join("")}</tbody></table></div>`;
    $$("#lang button").forEach((b) => (b.onclick = () => { S.lang = b.dataset.l; VIEWS.payslips(); }));
    $$("[data-slip]").forEach((b) => (b.onclick = () => payslip(emps().find((e) => e.id === b.dataset.slip))));
    $("#emailAll").onclick = () => toast(`${emps().length} payslips queued for email`);
  };

  const L = {
    en: { payslip: "Payslip", employee: "Employee", id: "Employee no.", dept: "Department", period: "Pay period", bank: "Bank", earnings: "Earnings", deductions: "Deductions", basic: "Basic salary", allowance: "Allowances", ot: "Overtime", gross: "Gross pay", epf: "EPF (8%)", apit: "APIT", loan: "Loan recovery", total: "Total deductions", net: "Net pay", er: "Employer contributions", epf12: "EPF (12%)", etf: "ETF (3%)", note: "This is a computer-generated payslip and needs no signature." },
    si: { payslip: "වැටුප් පත්‍රිකාව", employee: "සේවකයා", id: "සේවක අංකය", dept: "අංශය", period: "වැටුප් කාලය", bank: "බැංකුව", earnings: "ඉපැයීම්", deductions: "අඩු කිරීම්", basic: "මූලික වැටුප", allowance: "දීමනා", ot: "අතිකාල", gross: "දළ වැටුප", epf: "සේ.අ.අ. (8%)", apit: "APIT බද්ද", loan: "ණය අය කිරීම", total: "මුළු අඩු කිරීම්", net: "ශුද්ධ වැටුප", er: "සේවා යෝජක දායකත්වය", epf12: "සේ.අ.අ. (12%)", etf: "සේ.භා.අ. (3%)", note: "මෙය පරිගණකයෙන් නිකුත් කළ වැටුප් පත්‍රිකාවකි." },
    ta: { payslip: "சம்பளச் சீட்டு", employee: "ஊழியர்", id: "ஊழியர் இலக்கம்", dept: "பிரிவு", period: "சம்பளக் காலம்", bank: "வங்கி", earnings: "வருமானங்கள்", deductions: "கழிவுகள்", basic: "அடிப்படைச் சம்பளம்", allowance: "கொடுப்பனவுகள்", ot: "மேலதிக நேரம்", gross: "மொத்தச் சம்பளம்", epf: "ஊ.சே.நி. (8%)", apit: "APIT வரி", loan: "கடன் அறவீடு", total: "மொத்தக் கழிவுகள்", net: "நிகரச் சம்பளம்", er: "தொழில் வழங்குநர் பங்களிப்பு", epf12: "ஊ.சே.நி. (12%)", etf: "ஊ.ந.நி. (3%)", note: "இது கணினியால் உருவாக்கப்பட்ட சம்பளச் சீட்டு." },
  };
  function slipHTML(e, lang, month = S.month) {
    const r = P.compute(e), t = L[lang], c = COMPANIES.find((x) => EMP[x.id].includes(e)) || co();
    return `<div class="slip" lang="${lang}">
      <div class="slip-top" style="background:${S.brand}"><div><h4>${esc(c.name)}</h4><small>EPF ${c.epf} · ${c.code}</small></div><div class="ttl"><b>${t.payslip}</b><small>${monthName(month)}</small></div></div>
      <div class="slip-meta"><div><span>${t.employee}</span><b>${esc(e.name)}</b></div><div><span>${t.id}</span><b>${e.id}</b></div><div><span>${t.dept}</span><b>${esc(e.dept)}</b></div><div><span>${t.bank}</span><b>${esc(e.bank)}</b></div></div>
      <div class="slip-cols">
        <div class="slip-col"><h5>${t.earnings}</h5><div class="sr"><span>${t.basic}</span><b>${f(r.basic)}</b></div><div class="sr"><span>${t.allowance}</span><b>${f(r.allowance)}</b></div><div class="sr"><span>${t.ot} (${r.otHours}h)</span><b>${f(r.ot)}</b></div><div class="sr t"><span>${t.gross}</span><b>${f(r.gross)}</b></div></div>
        <div class="slip-col"><h5>${t.deductions}</h5><div class="sr"><span>${t.epf}</span><b>${f(r.epf8)}</b></div><div class="sr"><span>${t.apit}</span><b>${f(r.apit)}</b></div><div class="sr"><span>${t.loan}</span><b>${f(r.loan)}</b></div><div class="sr t"><span>${t.total}</span><b>${f(r.deductions)}</b></div></div>
      </div>
      <div class="slip-net"><b style="font-size:1rem;color:var(--ink)">${t.net}</b><b>LKR ${f(r.net)}</b></div>
      <div class="slip-er"><b>${t.er}:</b><span>${t.epf12} ${f(r.epf12)}</span><span>${t.etf} ${f(r.etf3)}</span><span style="margin-left:auto">${t.note}</span></div></div>`;
  }
  function payslip(e, month = S.month) {
    const render = () => {
      modal(`Payslip · ${esc(e.name)}`, `<div id="printArea">${slipHTML(e, S.lang, month)}</div>`,
        `<div class="seg" id="mlang">${[["en", "EN"], ["si", "සිං"], ["ta", "தமி"]].map(([k, v]) => `<button data-l="${k}" class="${S.lang === k ? "on" : ""}">${v}</button>`).join("")}</div><button class="btn btn-s" id="prt">Print / PDF</button>`);
      $$("#mlang button").forEach((b) => (b.onclick = () => { S.lang = b.dataset.l; render(); }));
      $("#prt").onclick = () => print();
    };
    render();
  }

  VIEWS.attendance = () => {
    const [y, m] = S.month.split("-").map(Number), days = new Date(y, m, 0).getDate();
    let s2 = y * 100 + m;
    const r2 = () => ((s2 = (s2 * 1103515245 + 12345) % 2147483648) / 2147483648);
    const hol = S.month === "2026-12" ? [25] : [];
    const head = Array.from({ length: days }, (_, i) => { const d = new Date(y, m - 1, i + 1); return `<th>${i + 1}<br><span style="font-weight:500">${"SMTWTFS"[d.getDay()]}</span></th>`; }).join("");
    const rows = emps().map((e) => {
      let P_ = 0, Lv = 0, A = 0;
      const cells = Array.from({ length: days }, (_, i) => {
        const dow = new Date(y, m - 1, i + 1).getDay(); let c;
        if (hol.includes(i + 1)) c = "H"; else if (dow === 0 || dow === 6) c = "W";
        else { const x = r2(); c = x < 0.06 ? "L" : x < 0.08 ? "A" : x < 0.2 && e.otHours ? "O" : "P"; }
        if (c === "P" || c === "O") P_++; if (c === "L") Lv++; if (c === "A") A++;
        return `<td><span class="d ${c}" title="${e.name}, ${i + 1} ${monthShort(S.month)}: ${{ P: "Present", L: "Leave", A: "Absent", W: "Weekend", H: "Holiday", O: "Present + OT" }[c]}"></span></td>`;
      }).join("");
      return `<tr><td class="nm">${esc(e.name)}</td>${cells}<td class="n" style="padding-left:10px"><b>${P_}</b></td><td class="n">${Lv}</td><td class="n" style="color:${A ? "var(--danger)" : "inherit"}">${A}</td><td class="n">${e.otHours}</td></tr>`;
    }).join("");
    $("#view").innerHTML = `<div class="toolbar"><div><b style="font-size:1.05rem">Attendance &amp; rosters · ${monthName(S.month)}</b><div style="color:var(--muted);font-size:.85rem">Synced from fingerprint/face devices or uploaded from Excel. OT hours feed the salary worksheet.</div></div><span class="sp"></span><button class="btn" id="imp">Import from device</button></div>
      <div class="box" style="overflow:auto"><table class="att"><thead><tr><th></th>${head}<th>Present</th><th>Leave</th><th>Absent</th><th>OT h</th></tr></thead><tbody>${rows}</tbody></table>
      <div class="att-legend">${[["P", "Present"], ["O", "Present + OT"], ["L", "Leave"], ["A", "Absent"], ["W", "Weekend"], ["H", "Public holiday"]].map(([k, v]) => `<span><i class="d ${k}"></i>${v}</span>`).join("")}</div></div>`;
    $("#imp").onclick = () => toast("Last sync: today 08:42 · 2 devices online");
  };

  VIEWS.leave = () => {
    const reqs = LEAVE_REQ.filter((r) => r.co === S.co);
    $("#view").innerHTML = `<div class="grid" style="grid-template-columns:1.4fr 1fr">
      <div><div class="toolbar"><b style="font-size:1.05rem">Leave requests</b></div>
        <div class="tbl-wrap"><table><thead><tr><th>Employee</th><th>Type</th><th>From</th><th class="n">Days</th><th>Reason</th><th>Status</th><th></th></tr></thead><tbody>
        ${reqs.map((r, i) => `<tr><td><b>${esc(r.name)}</b></td><td>${r.type}</td><td>${r.from}</td><td class="n">${r.days}</td><td>${esc(r.reason)}</td><td><span class="pill ${r.status === "Approved" ? "p-green" : r.status === "Rejected" ? "p-red" : "p-amber"}">${r.status}</span></td>
          <td>${r.status === "Pending" ? `<button class="btn btn-s btn-p" data-a="${i}">Approve</button> <button class="btn btn-s" data-r="${i}">Reject</button>` : ""}</td></tr>`).join("") || `<tr><td colspan="7" class="empty">No requests</td></tr>`}</tbody></table></div></div>
      <div><div class="toolbar"><b style="font-size:1.05rem">Balances</b></div><div class="tbl-wrap"><table><thead><tr><th>Employee</th><th class="n">Annual</th><th class="n">Casual</th><th class="n">Medical</th></tr></thead><tbody>
        ${emps().map((e) => `<tr><td>${esc(e.name)}</td><td class="n">${e.leave.annual}</td><td class="n">${e.leave.casual}</td><td class="n">${e.leave.medical}</td></tr>`).join("")}</tbody></table></div></div></div>`;
    const upd = (i, s) => { reqs[i].status = s; const e = emps().find((x) => x.id === reqs[i].emp); if (s === "Approved" && e) { const k = reqs[i].type.toLowerCase(); e.leave[k] = Math.max(0, e.leave[k] - reqs[i].days); } toast(`Leave ${s.toLowerCase()} and ${reqs[i].name} has been notified`); renderNav(); VIEWS.leave(); };
    $$("[data-a]").forEach((b) => (b.onclick = () => upd(+b.dataset.a, "Approved")));
    $$("[data-r]").forEach((b) => (b.onclick = () => upd(+b.dataset.r, "Rejected")));
  };

  VIEWS.settings = () => {
    const c = co(), R = P.RULES, b = R.apitBands;
    let prev = 0;
    const bands = b.map(([lim, rate]) => { const row = `<tr><td>${f(prev + (prev ? 1 : 0))} – ${lim === Infinity ? "and above" : f(lim)}</td><td class="n">${(rate * 100).toFixed(0)}%</td></tr>`; prev = lim; return row; }).join("");
    $("#view").innerHTML = `<div class="grid g3" style="grid-template-columns:1fr 1fr 1fr">
      <div class="box"><h3>Company profile</h3><form class="form" style="grid-template-columns:1fr" onsubmit="return false">
        <label>Registered name<input value="${esc(c.name)}"></label><label>EPF registration no.<input value="${c.epf}"></label><label>ETF registration no.<input value="${c.etf}"></label><label>TIN<input value="${c.tin}"></label>
        <button class="btn btn-p" id="saveCo">Save changes</button></form></div>
      <div class="box"><h3>Statutory rates <span class="pill p-green">Auto-updated</span></h3>
        <table class="rate-tbl"><tbody><tr><td>EPF employee</td><td class="n"><b>${R.epfEmployee * 100}%</b></td></tr><tr><td>EPF employer</td><td class="n"><b>${R.epfEmployer * 100}%</b></td></tr><tr><td>ETF employer</td><td class="n"><b>${R.etf * 100}%</b></td></tr><tr><td>Overtime rate</td><td class="n"><b>${R.otMultiplier}× (basic ÷ ${R.otDivisor})</b></td></tr></tbody></table>
        <h3 style="margin-top:18px">APIT Table 01 · monthly <span class="pill p-gray">from ${R.effectiveFrom}</span></h3>
        <table class="rate-tbl"><thead><tr><th>Monthly income (LKR)</th><th class="n">Rate</th></tr></thead><tbody>${bands}</tbody></table></div>
      <div class="box"><h3>Payslip branding</h3>
        <label style="display:grid;gap:6px;font-weight:700;font-size:.8rem">Header colour<input type="color" id="brandC" value="${S.brand}" style="width:100%;height:44px;border:1px solid var(--line);border-radius:10px;background:#fff"></label>
        <div style="margin-top:14px;transform:scale(.92);transform-origin:top left;width:108%" id="brandPrev">${slipHTML(emps()[0], S.lang)}</div>
        <h3 style="margin-top:6px">Roles &amp; access</h3><div class="list">
          <div class="li"><div class="t"><b>Dilani Fonseka</b><span>HR &amp; Payroll Admin</span></div><span class="pill p-green">Full access</span></div>
          <div class="li"><div class="t"><b>Finance Manager</b><span>Approver</span></div><span class="pill p-blue">Approve only</span></div>
          <div class="li"><div class="t"><b>Employees</b><span>Self-service</span></div><span class="pill p-gray">Own data</span></div></div></div></div>`;
    $("#saveCo").onclick = () => toast("Company details saved");
    $("#brandC").oninput = (e) => { S.brand = e.target.value; $("#brandPrev").innerHTML = slipHTML(emps()[0], S.lang); };
  };

  /* ---------- views: employee self-service ---------- */
  const meE = () => EMP.cle.find((e) => e.id === S.me);
  VIEWS.me = () => {
    const e = meE(), r = P.compute(e);
    const mine = LEAVE_REQ.filter((x) => x.emp === e.id);
    $("#view").innerHTML = `<h2 style="margin:0 0 4px;font-size:1.5rem">Hi ${esc(e.name.split(" ")[0])} 👋</h2><p style="color:var(--muted);margin:0 0 18px">${esc(e.title)} · Ceylon Leaf Exports</p>
      <div class="grid g3" style="margin-bottom:16px">
        <div class="box stat" style="background:linear-gradient(160deg,#0F172A,#1E3A8A);color:#fff;border:0"><span style="color:#BFDBFE">Net pay · ${monthName(S.month)}</span><b>LKR ${f(r.net)}</b><button class="btn btn-a btn-s" id="vs" style="margin-top:8px">View payslip</button></div>
        <div class="box stat"><span>Annual leave left</span><b>${e.leave.annual} days</b><small style="color:var(--muted)">Casual ${e.leave.casual} · Medical ${e.leave.medical}</small></div>
        <div class="box stat"><span>EPF contributed this year</span><b>LKR ${f((r.epf8 + r.epf12) * 12)}</b><small style="color:var(--muted)">Employee 8% + employer 12%</small></div></div>
      <div class="grid g2"><div class="box"><h3>Request time off</h3><form class="form" id="lf">
        <label>Type<select name="type"><option>Annual</option><option>Casual</option><option>Medical</option></select></label>
        <label>Start date<input type="date" name="from" value="2026-12-29" required></label>
        <label>Days<input type="number" name="days" min="1" max="14" value="1" required></label>
        <label>Reason<input name="reason" placeholder="Optional"></label>
        <div class="full"><button class="btn btn-p" type="submit">Send request</button></div></form></div>
      <div class="box"><h3>My requests</h3><div class="list" id="myReq">${mine.length ? mine.map((x) => `<div class="li"><div class="t"><b>${x.type} · ${x.days} day(s)</b><span>From ${x.from}</span></div><span class="pill ${x.status === "Approved" ? "p-green" : x.status === "Rejected" ? "p-red" : "p-amber"}">${x.status}</span></div>`).join("") : `<div class="empty">No requests yet</div>`}</div></div></div>`;
    $("#vs").onclick = () => payslip(e);
    $("#lf").onsubmit = (ev) => { ev.preventDefault(); const d = Object.fromEntries(new FormData(ev.target)); LEAVE_REQ.push({ co: "cle", emp: e.id, name: e.name, type: d.type, from: d.from, days: +d.days, reason: d.reason || "-", status: "Pending" }); toast("Request sent to HR for approval"); VIEWS.me(); };
  };
  VIEWS.mypayslips = () => {
    const e = meE(), r = P.compute(e);
    $("#view").innerHTML = `<div class="tbl-wrap"><table><thead><tr><th>Month</th><th class="n">Gross</th><th class="n">Deductions</th><th class="n">Net pay</th><th></th></tr></thead><tbody>
      ${[...MONTHS].reverse().map((m) => `<tr><td><b>${monthName(m)}</b></td><td class="n">${f(r.gross)}</td><td class="n">${f(r.deductions)}</td><td class="n"><b>${f(r.net)}</b></td><td><button class="btn btn-s" data-m="${m}">View</button></td></tr>`).join("")}</tbody></table></div>`;
    $$("[data-m]").forEach((b) => (b.onclick = () => payslip(e, b.dataset.m)));
  };
  VIEWS.myleave = () => { VIEWS.me(); };
  VIEWS.profile = () => {
    const e = meE();
    $("#view").innerHTML = `<div class="box" style="max-width:640px"><div style="margin-bottom:16px">${who(e)}</div><div class="list">
      ${[["Department", e.dept], ["Joined", e.joined], ["Email", e.email], ["Bank account", e.bank], ["Employer", "Ceylon Leaf Exports (Pvt) Ltd"]].map(([k, v]) => `<div class="li"><div class="t"><span>${k}</span><b>${esc(v)}</b></div></div>`).join("")}</div>
      <button class="btn" style="margin-top:14px" id="chg">Request a change</button></div>`;
    $("#chg").onclick = () => toast("Change request sent to HR");
  };

  /* ---------- utils ---------- */
  function csv(name, rows) {
    const s = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["﻿" + s], { type: "text/csv" }));
    a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(`Downloaded ${name}`);
  }

  /* ---------- boot ---------- */
  function start(role) {
    S.role = role;
    $("#login").classList.add("hidden"); $("#shell").classList.remove("hidden");
    $("#coSwitchWrap").classList.toggle("hidden", role !== "admin");
    if (role === "employee") { S.co = "cle"; $("#meAv").textContent = "NP"; $("#meName").textContent = "Nimali Perera"; }
    else { $("#meAv").textContent = "DF"; $("#meName").textContent = "Dilani Fonseka"; }
    const want = location.hash.slice(1);
    go(NAV[role].some((n) => n[0] === want) ? want : role === "admin" ? "overview" : "me");
  }
  $("#coSwitch").innerHTML = COMPANIES.map((c) => `<option value="${c.id}">${esc(c.short)}</option>`).join("");
  $("#coSwitch").onchange = (e) => { S.co = e.target.value; go(S.view); toast(`Switched to ${co().name}`); };
  $("#month").innerHTML = MONTHS.map((m) => `<option value="${m}" ${m === S.month ? "selected" : ""}>${monthName(m)}</option>`).join("");
  $("#month").onchange = (e) => { S.month = e.target.value; go(S.view); };
  $$(".role").forEach((b) => (b.onclick = () => start(b.dataset.role)));
  $("#logout").onclick = (e) => { e.preventDefault(); location.hash = ""; $("#shell").classList.add("hidden"); $("#login").classList.remove("hidden"); };
  $("#burger").onclick = () => $("#side").classList.toggle("open");
  const q = new URLSearchParams(location.search).get("role");
  if (q === "admin" || q === "employee") start(q);
})();
