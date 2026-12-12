/* ============ Sevana site — language, calculator, form ============ */
(function () {
  // Put the client's WhatsApp number here (country code, no + or spaces), e.g. "94771234567".
  const WHATSAPP = "";

  const T = {
    en: {
      nav_calc: "Salary calculator", nav_features: "Features", nav_pricing: "Pricing", nav_contact: "Contact", signin: "Sign in", book: "Book a demo",
      hero_tag: "🇱🇰 Made in Sri Lanka, for Sri Lankan businesses", hero_h1: "Payroll, made <span>easy</span>.",
      hero_sub: "EPF, ETF and APIT calculated for you. Payslips in Sinhala, Tamil or English.",
      hero_demo: "Try the free demo", hero_wa: "Chat on WhatsApp", chip1: "EPF · ETF · APIT ready", chip2: "Works on mobile", chip3: "Local support",
      ph_title: "December salary · Nimali", basic: "Basic salary", allow: "Allowances", apit: "APIT tax", ph_ok: "✓ Paid to bank",
      f1: "48 payslips sent<small>in 9 seconds</small>", f2: "EPF &amp; ETF ready<small>for this month</small>",
      b1: "3 languages", b3: "Any device", b4: "Local team",
      calc_h: "How much will your employee take home?", calc_sub: "Type a salary and see the answer straight away.",
      calc_hint: "Based on current IRD tax tables and EPF/ETF rates. For illustration.", home: "Take-home pay", company: "Company pays (EPF 12% + ETF 3%)",
      feat_h: "Everything your office needs",
      t1: "Payroll in one click", t1p: "Salaries, OT and deductions calculated for you.",
      t2: "Payslips in 3 languages", t2p: "Email or print, with your logo.",
      t3: "Attendance & OT", t3p: "Daily attendance flows into payroll.",
      t4: "Leave in one tap", t4p: "Staff request, managers approve.",
      t5: "Loans & advances", t5p: "Recovered from salary automatically.",
      t6: "Many companies, one login", t6p: "Ideal for groups and accountants.",
      steps_h: "Payday in 3 easy steps", s1: "Add your staff", s2: "Check the salary sheet", s3: "Pay & send payslips",
      price_h: "Simple, fair pricing", price_sub: "No setup fee. Cancel anytime.", pm: "/ month", talk: "Talk to us", popular: "Most popular", custom: "Custom",
      p1s: "Up to 25 staff", p2s: "Up to 100 staff", p3s: "Unlimited staff",
      p1a: "Payroll & payslips", p1c: "Leave & attendance", p2a: "Everything in Starter", p2b: "Loans & overtime", p2c: "WhatsApp support",
      p3a: "Many companies", p3b: "Data migration & training", p3c: "Dedicated support", price_note: "Sample prices for the demo.",
      ct_h: "Let's talk", ct_sub: "We'll call you back within one working day.",
      f_name: "Your name", f_phone: "Phone / WhatsApp", f_co: "Company", f_size: "Staff count", f_btn: "Call me back", f_ok: "Thank you! We'll call you soon.",
      foot: "Made with care in Sri Lanka",
    },
    si: {
      nav_calc: "වැටුප් ගණකය", nav_features: "විශේෂාංග", nav_pricing: "මිල ගණන්", nav_contact: "අමතන්න", signin: "පිවිසෙන්න", book: "ආදර්ශනයක් ඉල්ලන්න",
      hero_tag: "🇱🇰 ශ්‍රී ලාංකීය ව්‍යාපාර සඳහා, ශ්‍රී ලංකාවේ නිපදවූ", hero_h1: "වැටුප් ගෙවීම දැන් <span>පහසුයි</span>.",
      hero_sub: "EPF, ETF සහ APIT ස්වයංක්‍රීයව ගණනය වේ. සිංහල, දෙමළ හෝ ඉංග්‍රීසියෙන් වැටුප් පත්‍රිකා.",
      hero_demo: "නොමිලේ ආදර්ශනය බලන්න", hero_wa: "WhatsApp හරහා කතා කරන්න", chip1: "EPF · ETF · APIT සූදානම්", chip2: "ජංගම දුරකථනයෙන්ද", chip3: "දේශීය සහාය",
      ph_title: "දෙසැම්බර් වැටුප · නිමාලි", basic: "මූලික වැටුප", allow: "දීමනා", apit: "APIT බද්ද", ph_ok: "✓ බැංකුවට ගෙවා ඇත",
      f1: "වැටුප් පත්‍රිකා 48ක් යැවිණි<small>තත්පර 9කින්</small>", f2: "EPF සහ ETF සූදානම්<small>මේ මාසය සඳහා</small>",
      b1: "භාෂා 3ක්", b3: "ඕනෑම උපාංගයක", b4: "දේශීය කණ්ඩායම",
      calc_h: "සේවකයාට අතට ලැබෙන්නේ කීයද?", calc_sub: "වැටුපක් ඇතුළත් කර පිළිතුර වහාම බලන්න.",
      calc_hint: "වත්මන් දේශීය ආදායම් බදු වගු සහ EPF/ETF අනුපාත මත. නිදර්ශනය සඳහා පමණි.", home: "අතට ලැබෙන වැටුප", company: "සමාගම ගෙවන (EPF 12% + ETF 3%)",
      feat_h: "ඔබේ කාර්යාලයට අවශ්‍ය සියල්ල",
      t1: "එක් ක්ලික් එකකින් වැටුප්", t1p: "වැටුප්, අතිකාල සහ අඩු කිරීම් ස්වයංක්‍රීයව ගණනය වේ.",
      t2: "භාෂා 3කින් වැටුප් පත්‍රිකා", t2p: "ඔබේ ලාංඡනය සමඟ ඊමේල් හෝ මුද්‍රණය.",
      t3: "පැමිණීම සහ අතිකාල", t3p: "දෛනික පැමිණීම වැටුපට සම්බන්ධ වේ.",
      t4: "එක් තට්ටුවකින් නිවාඩු", t4p: "කාර්ය මණ්ඩලය ඉල්ලයි, කළමනාකරු අනුමත කරයි.",
      t5: "ණය සහ අත්තිකාරම්", t5p: "වැටුපෙන් ස්වයංක්‍රීයව අය වේ.",
      t6: "සමාගම් රැසක්, එක් පිවිසුමක්", t6p: "සමූහ සහ ගණකාධිකාරීන්ට ඉතා සුදුසුයි.",
      steps_h: "පහසු පියවර 3කින් වැටුප් දිනය", s1: "කාර්ය මණ්ඩලය ඇතුළත් කරන්න", s2: "වැටුප් පත්‍රය පරීක්ෂා කරන්න", s3: "ගෙවා වැටුප් පත්‍රිකා යවන්න",
      price_h: "සරල, සාධාරණ මිල", price_sub: "ස්ථාපන ගාස්තුවක් නැත. ඕනෑම වේලාවක නවත්වන්න.", pm: "/ මසකට", talk: "අප හා කතා කරන්න", popular: "වඩාත් ජනප්‍රිය", custom: "ඔබට ගැලපෙන",
      p1s: "සේවකයින් 25 දක්වා", p2s: "සේවකයින් 100 දක්වා", p3s: "අසීමිත සේවකයින්",
      p1a: "වැටුප් සහ පත්‍රිකා", p1c: "නිවාඩු සහ පැමිණීම", p2a: "Starter හි සියල්ල", p2b: "ණය සහ අතිකාල", p2c: "WhatsApp සහාය",
      p3a: "සමාගම් රැසක්", p3b: "දත්ත මාරු කිරීම සහ පුහුණුව", p3c: "කැපවූ සහාය", price_note: "ආදර්ශනය සඳහා නියැදි මිල ගණන්.",
      ct_h: "අපි කතා කරමු", ct_sub: "වැඩ කරන දිනයක් තුළ අපි ඔබට ඇමතුමක් දෙන්නෙමු.",
      f_name: "ඔබේ නම", f_phone: "දුරකථන / WhatsApp", f_co: "සමාගම", f_size: "සේවක සංඛ්‍යාව", f_btn: "මට ඇමතුමක් දෙන්න", f_ok: "ස්තුතියි! අපි ඉක්මනින් ඔබට අමතන්නෙමු.",
      foot: "ශ්‍රී ලංකාවේ ආදරයෙන් නිර්මාණය කළා",
    },
    ta: {
      nav_calc: "சம்பளக் கணிப்பான்", nav_features: "அம்சங்கள்", nav_pricing: "விலைகள்", nav_contact: "தொடர்புக்கு", signin: "உள்நுழைக", book: "டெமோ கோருக",
      hero_tag: "🇱🇰 இலங்கை வணிகங்களுக்காக, இலங்கையில் உருவாக்கப்பட்டது", hero_h1: "சம்பளம் வழங்குவது இப்போது <span>எளிது</span>.",
      hero_sub: "EPF, ETF மற்றும் APIT தானாகக் கணக்கிடப்படும். சிங்களம், தமிழ் அல்லது ஆங்கிலத்தில் சம்பளச் சீட்டுகள்.",
      hero_demo: "இலவச டெமோவைப் பாருங்கள்", hero_wa: "WhatsApp-இல் பேசுங்கள்", chip1: "EPF · ETF · APIT தயார்", chip2: "மொபைலிலும் இயங்கும்", chip3: "உள்ளூர் ஆதரவு",
      ph_title: "டிசம்பர் சம்பளம் · நிமாலி", basic: "அடிப்படைச் சம்பளம்", allow: "கொடுப்பனவுகள்", apit: "APIT வரி", ph_ok: "✓ வங்கிக்குச் செலுத்தப்பட்டது",
      f1: "48 சம்பளச் சீட்டுகள் அனுப்பப்பட்டன<small>9 வினாடிகளில்</small>", f2: "EPF & ETF தயார்<small>இந்த மாதத்துக்கு</small>",
      b1: "3 மொழிகள்", b3: "எந்தச் சாதனத்திலும்", b4: "உள்ளூர் குழு",
      calc_h: "ஊழியர் கையில் எவ்வளவு பெறுவார்?", calc_sub: "சம்பளத்தை உள்ளிட்டு உடனே பதிலைப் பாருங்கள்.",
      calc_hint: "தற்போதைய உள்நாட்டு இறைவரி அட்டவணைகள் மற்றும் EPF/ETF விகிதங்களின் அடிப்படையில். விளக்கத்துக்கு மட்டும்.", home: "கைக்கு வரும் சம்பளம்", company: "நிறுவனம் செலுத்துவது (EPF 12% + ETF 3%)",
      feat_h: "உங்கள் அலுவலகத்துக்குத் தேவையான அனைத்தும்",
      t1: "ஒரே கிளிக்கில் சம்பளம்", t1p: "சம்பளம், மேலதிக நேரம், கழிவுகள் தானாகக் கணக்கிடப்படும்.",
      t2: "3 மொழிகளில் சம்பளச் சீட்டுகள்", t2p: "உங்கள் லோகோவுடன் மின்னஞ்சல் அல்லது அச்சு.",
      t3: "வருகை மற்றும் மேலதிக நேரம்", t3p: "தினசரி வருகை சம்பளத்துடன் இணையும்.",
      t4: "ஒரு தொடுதலில் விடுப்பு", t4p: "ஊழியர் கோருவார், மேலாளர் அனுமதிப்பார்.",
      t5: "கடன்கள் மற்றும் முற்பணம்", t5p: "சம்பளத்திலிருந்து தானாக அறவிடப்படும்.",
      t6: "பல நிறுவனங்கள், ஒரே உள்நுழைவு", t6p: "குழுமங்கள் மற்றும் கணக்காளர்களுக்கு ஏற்றது.",
      steps_h: "3 எளிய படிகளில் சம்பள நாள்", s1: "ஊழியர்களைச் சேர்க்கவும்", s2: "சம்பளப் பட்டியலைச் சரிபார்க்கவும்", s3: "செலுத்தி சம்பளச் சீட்டுகளை அனுப்பவும்",
      price_h: "எளிய, நியாயமான விலை", price_sub: "அமைப்புக் கட்டணம் இல்லை. எப்போது வேண்டுமானாலும் நிறுத்தலாம்.", pm: "/ மாதம்", talk: "எங்களுடன் பேசுங்கள்", popular: "மிகவும் பிரபலம்", custom: "தனிப்பயன்",
      p1s: "25 ஊழியர்கள் வரை", p2s: "100 ஊழியர்கள் வரை", p3s: "வரம்பற்ற ஊழியர்கள்",
      p1a: "சம்பளம் & சீட்டுகள்", p1c: "விடுப்பு & வருகை", p2a: "Starter-இன் அனைத்தும்", p2b: "கடன் & மேலதிக நேரம்", p2c: "WhatsApp ஆதரவு",
      p3a: "பல நிறுவனங்கள்", p3b: "தரவு மாற்றம் & பயிற்சி", p3c: "பிரத்யேக ஆதரவு", price_note: "டெமோவுக்கான மாதிரி விலைகள்.",
      ct_h: "பேசலாம்", ct_sub: "ஒரு வேலை நாளுக்குள் உங்களை அழைப்போம்.",
      f_name: "உங்கள் பெயர்", f_phone: "தொலைபேசி / WhatsApp", f_co: "நிறுவனம்", f_size: "ஊழியர் எண்ணிக்கை", f_btn: "என்னை அழையுங்கள்", f_ok: "நன்றி! விரைவில் அழைப்போம்.",
      foot: "இலங்கையில் அன்புடன் உருவாக்கப்பட்டது",
    },
  };

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  let lang = "en";
  try { lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("sevana-lang") || "en"; } catch (e) {}
  if (!T[lang]) lang = "en";

  function setLang(l) {
    lang = l; document.documentElement.lang = l;
    $$("[data-i]").forEach((el) => {
      const v = T[l][el.dataset.i]; if (v == null) return;
      if (el.hasAttribute("data-html")) el.innerHTML = v; else el.textContent = v;
    });
    $$("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === l));
    $("#demoLink").href = "app.html?lang=" + l;
    try { localStorage.setItem("sevana-lang", l); } catch (e) {}
  }
  $$("[data-lang]").forEach((b) => (b.onclick = () => setLang(b.dataset.lang)));
  setLang(lang);

  // menu
  const menu = $("#menu"), links = $("#links");
  menu.onclick = () => { const o = links.classList.toggle("open"); menu.setAttribute("aria-expanded", o); };
  $$("#links a").forEach((a) => a.addEventListener("click", () => links.classList.remove("open")));

  // WhatsApp
  if (WHATSAPP) $$("[data-wa]").forEach((a) => { a.href = "https://wa.me/" + WHATSAPP; a.target = "_blank"; a.rel = "noopener"; });

  // calculator
  const P = window.SevanaPayroll, basic = $("#cBasic"), range = $("#cRange"), allow = $("#cAllow");
  function calc() {
    const r = P.compute({ basic: basic.value, allowance: allow.value });
    $("#oNet").textContent = P.lkr(r.net);
    $("#oEpf").textContent = "− " + P.fmt(r.epf8);
    $("#oApit").textContent = "− " + P.fmt(r.apit);
    $("#oEr").textContent = P.fmt(r.epf12 + r.etf3);
  }
  basic.oninput = () => { range.value = basic.value; calc(); };
  range.oninput = () => { basic.value = range.value; calc(); };
  allow.oninput = calc; calc();

  // form (front-end only — connect a backend before launch)
  $("#form").onsubmit = (e) => {
    e.preventDefault();
    const bad = [...e.target.querySelectorAll("[required]")].find((i) => !i.value.trim());
    if (bad) { bad.focus(); bad.style.borderColor = "#8E1F2F"; return; }
    $("#done").style.display = "block"; e.target.querySelector("button").disabled = true;
  };

  $("#yr").textContent = new Date().getFullYear();
})();
