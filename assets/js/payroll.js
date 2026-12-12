/* ============================================================
   Sevana payroll engine (demo)
   Sri Lanka statutory rules — edit RULES when the law changes.
   Source: IRD APIT Tax Table No. 01, effective 1 April 2025.
   ============================================================ */
window.SevanaPayroll = (function () {
  const RULES = {
    effectiveFrom: "1 April 2025",
    epfEmployee: 0.08, // EPF – employee share (on EPF-liable earnings)
    epfEmployer: 0.12, // EPF – employer share
    etf: 0.03,         // ETF – employer only
    otMultiplier: 1.5, // Overtime = (basic / 240) x 1.5 per hour
    otDivisor: 240,
    // Monthly APIT bands: [upper limit, marginal rate]
    apitBands: [
      [150000, 0],
      [233333.33, 0.06],
      [275000, 0.18],
      [316666.67, 0.24],
      [358333.33, 0.30],
      [Infinity, 0.36],
    ],
  };

  function apit(monthlyGross) {
    let tax = 0, prev = 0;
    for (const [limit, rate] of RULES.apitBands) {
      if (monthlyGross > prev) tax += (Math.min(monthlyGross, limit) - prev) * rate;
      prev = limit;
    }
    return Math.round(tax);
  }

  function compute(e) {
    const basic = +e.basic || 0;
    const allowance = +e.allowance || 0;
    const otHours = +e.otHours || 0;
    const loan = +e.loan || 0;
    const ot = Math.round((basic / RULES.otDivisor) * RULES.otMultiplier * otHours);
    const gross = basic + allowance + ot;
    const epf8 = Math.round(basic * RULES.epfEmployee);
    const tax = apit(gross);
    const deductions = epf8 + tax + loan;
    const net = gross - deductions;
    const epf12 = Math.round(basic * RULES.epfEmployer);
    const etf3 = Math.round(basic * RULES.etf);
    return { basic, allowance, otHours, ot, gross, epf8, apit: tax, loan, deductions, net, epf12, etf3, employerCost: gross + epf12 + etf3 };
  }

  const nf = new Intl.NumberFormat("en-LK", { maximumFractionDigits: 0 });
  const fmt = (n) => nf.format(Math.round(n));
  const lkr = (n) => "LKR " + fmt(n);

  return { RULES, apit, compute, fmt, lkr };
})();
