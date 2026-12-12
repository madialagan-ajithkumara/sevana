(function () {
  const P = window.SevanaPayroll;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // header + menu
  const header = $(".site-header");
  addEventListener("scroll", () => header.classList.toggle("scrolled", scrollY > 8), { passive: true });
  const menuBtn = $("#menuBtn"), links = $("#navLinks");
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

  // calculator
  const basic = $("#cBasic"), range = $("#cBasicRange"), allow = $("#cAllow"), ot = $("#cOt");
  $("#effDate").textContent = P.RULES.effectiveFrom;
  function calc() {
    const r = P.compute({ basic: basic.value, allowance: allow.value, otHours: ot.value });
    $("#oGross").textContent = P.lkr(r.gross);
    $("#oEpf").textContent = "− " + P.lkr(r.epf8);
    $("#oApit").textContent = "− " + P.lkr(r.apit);
    $("#oNet").textContent = P.lkr(r.net);
    $("#oEr").textContent = P.lkr(r.epf12 + r.etf3);
    $("#oCost").textContent = P.lkr(r.employerCost);
  }
  basic.addEventListener("input", () => { range.value = basic.value; calc(); });
  range.addEventListener("input", () => { basic.value = range.value; calc(); });
  [allow, ot].forEach((el) => el.addEventListener("input", calc));
  calc();

  // pricing toggles
  let cur = "LKR", bill = "m";
  const nf = new Intl.NumberFormat("en-US");
  function price() {
    $$(".price[data-lkr]").forEach((el) => {
      const base = cur === "LKR" ? +el.dataset.lkr : +el.dataset.usd;
      const v = bill === "y" ? base * 10 : base;
      el.textContent = (cur === "LKR" ? "LKR " : "$") + nf.format(v);
    });
    $$(".per-t").forEach((el) => (el.textContent = bill === "y" ? "year" : "month"));
  }
  $$("[data-cur]").forEach((b) => b.addEventListener("click", () => {
    cur = b.dataset.cur; $$("[data-cur]").forEach((x) => x.classList.toggle("on", x === b)); price();
  }));
  $$("[data-bill]").forEach((b) => b.addEventListener("click", () => {
    bill = b.dataset.bill; $$("[data-bill]").forEach((x) => x.classList.toggle("on", x === b)); price();
  }));
  price();

  // demo form (front-end only — connect to a backend before launch, see README)
  const form = $("#demoForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = $$("[required]", form).find((i) => !i.value.trim() || (i.type === "email" && !/^\S+@\S+\.\S+$/.test(i.value)));
    if (bad) { bad.focus(); bad.style.borderColor = "#B42318"; return; }
    $("#formOk").style.display = "block";
    form.querySelector("button[type=submit]").disabled = true;
  });

  // reveal on scroll
  const io = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
  $$(".reveal").forEach((el) => io.observe(el));

  $("#yr").textContent = new Date().getFullYear();
})();
