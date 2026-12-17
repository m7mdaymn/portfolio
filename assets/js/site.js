/* Mohamed Ayman — language switch + contact questions (WhatsApp) */
(function () {
  "use strict";

  var WHATSAPP = "201029907297";
  var AR = {
"nav.home": "الرئيسية",
"nav.about": "عني",
"nav.work": "اشتغل معايا",
"nav.how": "إزاي بنشتغل",
"nav.exp": "الخبرات",
"nav.skills": "المهارات",
"nav.contact": "تواصل",
"n1.g0": "إجابة صريحة: إيه اللي يستاهل يتعمل وإيه لأ",
"n1.g1": "سيستم مبني على طريقة شغلك الحقيقية",
"n1.g2": "تسليم واضح، ودعم بعد ما السيستم يشتغل",
"n1.label": "لأصحاب البزنس",
"n1.pain": "شغلك ماشي على شيتات إكسل ورسايل واتساب… وده بيكلّفك من غير ما تاخد بالك.",
"n1.getsTitle": "هتاخد إيه",
"n1.out": "شغل يدوي أقل، وأرقام تقدر تثق فيها.",
"n1.cta": "احكيلي عن البزنس بتاعك",
"n2.tm": "أو زور TechMaster Academy ←",
"n2.g0": "مسارات منظمة في C++ وOOP وDSA والـ Problem Solving",
"n2.g1": "توجيه حقيقي في الـ CV والتقديم والإنترفيوهات",
"n2.g2": "العادات اللي فرق الشغل الحقيقية مستنياها منك",
"n2.label": "للطلاب والجونيورز",
"n2.pain": "اتعلمت كتير… بس محدش وراك إزاي تتقبل فعلاً.",
"n2.getsTitle": "هتاخد إيه",
"n2.out": "تدخل أول إنترنشيب وانت جاهز.",
"n2.cta": "عايز أتعلم",
"n3.g0": "محاضرات وورش للتقنيين وغير التقنيين",
"n3.g1": "تعاون في المحتوى بالمصري",
"n3.g2": "موضوع متفصّل على الجمهور اللي قدامك",
"n3.label": "لصناع المحتوى ومنظمي الإيفنتات",
"n3.pain": "محتاج حد يشرح التك لأي جمهور… ويخليه مفهوم.",
"n3.getsTitle": "هتاخد إيه",
"n3.out": "جمهور يخرج فاهم التك بجد.",
"n3.cta": "يلا نتعاون",
"x1.b0": "سلّمت موديولات Backend لمشروع سوفتوير حكومي باستخدام C# وASP.NET Core وEF Core وSQL Server.",
"x1.b1": "نفّذت الـ business rules والـ validation والـ data access والـ APIs بمبادئ Clean Architecture وSOLID.",
"x2.b0": "طوّرت وحسّنت فيتشرز في أنظمة Enterprise: منطق الـ backend والـ APIs والتعامل مع البيانات.",
"x2.b1": "اشتغلت جوه فريق هندسي محترف، من الـ requirements لحد تسليم الفيتشر.",
"x3.b0": "بقود التدريب والـ mentoring لأكتر من 100 متعلم في 3 مسارات تقنية.",
"x3.b1": "بصمم مسارات تعلم قايمة على المشاريع، وتقييمات، وcode reviews.",
"x4.b0": "سلّمت مشاريع لعملاء: أبلكيشنز ويب، ولوحات تحكم، وأنظمة بزنس.",
"x4.b1": "بمسك المشروع من أوله لآخره: الـ requirements وتصميم البيانات والتنفيذ والتسليم.",
"t1": "Python وMachine Learning وDeep Learning وAzure ML وMLflow وMLOps.",
"t2": "أساسيات الكلاود والشبكات والـ architecture والـ deployment.",
"t3": "C# وASP.NET Core وEF Core وWeb APIs وSQL Server وAngular والـ Problem Solving والتعامل مع العملاء.",
"e1": "أسست كوميونيتي في الجامعة بيقدّم سيشنز ببلاش في الـ Problem Solving وتطوير السوفتوير.",
"e2": "من أفضل 70 فريق من 190.",
"sk.g1": "الـ Backend",
"sk.g2": "الـ Architecture",
"sk.g3": "الأمان",
"sk.g4": "الـ Frontend",
"sk.g5": "DevOps والكلاود",
"sk.g6": "الجودة",
"s1.t": "قولّي محتاج إيه",
"s1.d": "4 أسئلة سريعة. من غير ما تحجز مكالمة الأول.",
"s2.t": "برد عليك على واتساب",
"s2.d": "بخطوة واضحة جاية، مكتوبة مني أنا، مش سكريبت مبيعات.",
"s3.t": "نبدأ الشغل",
"s3.d": "سيستم، أو خطة تعلم، أو تعاون… متفصّل عليك.",
"top.cta": "اشتغل معايا",
"wa.tip": "كلّمني",
"hero.eyebrow": "Software Engineer ومُدرّس",
"hero.name": "محمد <span class=\"ayman\">أيمن</span>",
"hero.head": "ببني سوفتوير. وبعلّم السوفتوير.",
"hero.tag": "بسلّم سوفتوير حقيقي، وبشارك <span class=\"grad\">الوش الحقيقي</span> للتك.",
"hero.cta1": "ابدأ مشروعك",
"hero.cta2": "محتاج إيه؟",
"about.city": "القاهرة، مصر",
"about.eyebrow": "عني",
"about.h1": "بشتغل في المكان",
"about.lead": "الـ APIs والبيانات والـ business rules والسيستمات اللي بتشغّل أي منتج. ببنيها لشركات وعملاء، وبعدين بعلّم اللي اتعلمته، عشان المهندس اللي بعدي يوصل أسرع.",
"about.cta1": "اشتغل معايا",
"about.cta2": "إزاي بنشتغل",
"st1": "متعلم دربتهم",
"st2": "مشاريع سلّمتها لعملاء",
"st3": "فرق Enterprise وحكومية",
"st4": "في ECPC 2024",
"sv.h": "محتاج إيه؟",
"sv.p": "اختار اللي شبهك. كل واحدة بتوصلك للكلام الصح على طول.",
"how.h": "إزاي بنشتغل",
"how.p": "من أول رسالة لأول خطوة.",
"how.cta": "ابدأ… دقيقتين بس",
"rs.h": "الخبرات",
"rs.p": "Enterprise وحكومة وفريلانس وتدريس. فرق حقيقية، ومستخدمين حقيقيين، ومواعيد تسليم حقيقية.",
"rs.work": "الشغل",
"rs.train": "التدريب",
"rs.edu": "التعليم",
"sk.h": "المهارات",
"sk.p": "الأدوات اللي بسلّم بيها.",
"ct.h": "قولّي انت عايز تبني إيه، أو تتعلم إيه، أو تشغّل إيه.",
"ct.p": "بقرا كل رسالة بنفسي.",
"ct.cta": "ابدأ… دقيقتين بس",
"ft.p": "Software Engineer ومُدرّس · القاهرة، مصر",
"cm.step": "سؤال",
"cm.q1": "محتاج إيه؟",
"cm.o1": "سيستم للبزنس بتاعي",
"cm.o2": "أتعلم وأدخل مجال التك",
"cm.o3": "محاضرة أو ورشة أو تعاون",
"cm.o4": "حاجة تانية",
"cm.q2": "اسمك إيه؟",
"cm.q3": "احكيلي أكتر شوية",
"cm.q4": "عايز تبدأ إمتى؟",
"cm.w1": "في أقرب وقت",
"cm.w2": "خلال شهر",
"cm.w3": "لسه بستكشف",
"cm.back": "رجوع",
"cm.next": "التالي",
"cm.send": "ابعت على واتساب",
"about.h2": "اللي فيه التعقيد الحقيقي.",
"cm.ph2": "اسمك",
"cm.ph2b": "الشركة أو الجامعة (اختياري)",
"cm.ph3": "عايز تبني أو تتعلم أو تشغّل إيه؟"
};
  var JS = { ar: {"err.need": "اختار واحدة الأول", "err.name": "اكتب اسمك", "err.details": "اكتب سطر أو اتنين", "err.when": "اختار ميعاد"}, en: {"err.need": "Pick one first", "err.name": "Please write your name", "err.details": "A line or two, please", "err.when": "Pick a timing"} };
  var lang = "en";

  function store(key, value) {
    try { if (value === undefined) { return localStorage.getItem(key); } localStorage.setItem(key, value); } catch (e) { return null; }
  }

  /* ---------- Language ---------- */
  function setLang(next) {
    lang = next;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (el.dataset.en === undefined) { el.dataset.en = el.innerHTML; }
      el.innerHTML = next === "ar" && AR[key] ? AR[key] : el.dataset.en;
    });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-ph");
      if (el.dataset.enPh === undefined) { el.dataset.enPh = el.getAttribute("placeholder") || ""; }
      el.setAttribute("placeholder", next === "ar" && AR[key] ? AR[key] : el.dataset.enPh);
    });
    var rtl = next === "ar";
    document.documentElement.lang = next;
    document.body.classList.toggle("is-ar", rtl);
    document.documentElement.setAttribute("dir", rtl ? "rtl" : "ltr");
    var t = document.getElementById("lang-toggle");
    if (t) { t.textContent = rtl ? "EN" : "عربي"; }
    store("lang", next);
  }

  /* ---------- Contact questions ---------- */
  var cm, step = 1, answers = {};
  var TOTAL = 4;

  var LABELS = {
    en: { need: { business: "A system for my business", learn: "Learn and get into tech", collab: "A talk, workshop or collab", other: "Something else" },
          when: { asap: "As soon as possible", month: "Within a month", exploring: "Just exploring for now" },
          hello: "Hi Mohamed! I came from your website.", needL: "I need", nameL: "Name", orgL: "From", detailsL: "Details", whenL: "Start" },
    ar: { need: { business: "سيستم للبزنس بتاعي", learn: "أتعلم وأدخل مجال التك", collab: "محاضرة أو ورشة أو تعاون", other: "حاجة تانية" },
          when: { asap: "في أقرب وقت", month: "خلال شهر", exploring: "لسه بستكشف" },
          hello: "أهلاً يا محمد! جاي من الموقع بتاعك.", needL: "محتاج", nameL: "الاسم", orgL: "من", detailsL: "التفاصيل", whenL: "البداية" }
  };

  function $(id) { return document.getElementById(id); }

  function showStep(n) {
    step = n;
    cm.querySelectorAll(".cm-pane").forEach(function (p) { p.hidden = Number(p.dataset.pane) !== n; });
    $("cm-num").textContent = n + "/" + TOTAL;
    $("cm-bar").style.width = (n / TOTAL * 100) + "%";
    $("cm-back").style.visibility = n === 1 ? "hidden" : "visible";
    $("cm-next").hidden = n === TOTAL;
    $("cm-send").hidden = n !== TOTAL;
    $("cm-error").hidden = true;
    var focusable = cm.querySelector('.cm-pane[data-pane="' + n + '"] input, .cm-pane[data-pane="' + n + '"] textarea');
    if (focusable) { setTimeout(function () { focusable.focus(); }, 50); }
  }

  function selectOption(field, value) {
    answers[field] = value;
    cm.querySelectorAll('[data-field="' + field + '"] .cm-opt').forEach(function (b) {
      b.classList.toggle("is-picked", b.dataset.value === value);
    });
  }

  function error(key) {
    var e = $("cm-error");
    e.textContent = JS[lang][key];
    e.hidden = false;
  }

  function valid(n) {
    if (n === 1 && !answers.need) { error("err.need"); return false; }
    if (n === 2 && !$("cm-name").value.trim()) { error("err.name"); return false; }
    if (n === 3 && $("cm-details").value.trim().length < 3) { error("err.details"); return false; }
    if (n === 4 && !answers.when) { error("err.when"); return false; }
    return true;
  }

  function openModal(need) {
    answers = {};
    cm.querySelectorAll(".cm-opt").forEach(function (b) { b.classList.remove("is-picked"); });
    if (need) { selectOption("need", need); }
    cm.hidden = false;
    document.body.classList.add("cm-open");
    showStep(need ? 2 : 1);
  }

  function closeModal() {
    cm.hidden = true;
    document.body.classList.remove("cm-open");
  }

  function send() {
    if (!valid(4)) { return; }
    var L = LABELS[lang];
    var org = $("cm-org").value.trim();
    var lines = [
      L.hello,
      "",
      L.needL + ": " + L.need[answers.need],
      L.nameL + ": " + $("cm-name").value.trim()
    ];
    if (org) { lines.push(L.orgL + ": " + org); }
    lines.push(L.detailsL + ": " + $("cm-details").value.trim());
    lines.push(L.whenL + ": " + L.when[answers.when]);
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
    closeModal();
  }

  document.addEventListener("DOMContentLoaded", function () {
    cm = $("cm");

    var saved = store("lang");
    if (saved === "ar") { setLang("ar"); }
    $("lang-toggle").addEventListener("click", function () { setLang(lang === "ar" ? "en" : "ar"); });

    document.querySelectorAll("[data-open-contact]").forEach(function (b) {
      b.addEventListener("click", function () { openModal(b.dataset.need); });
    });
    cm.querySelectorAll(".cm-opt").forEach(function (b) {
      b.addEventListener("click", function () {
        var field = b.parentElement.dataset.field;
        selectOption(field, b.dataset.value);
        if (field === "need") { setTimeout(function () { showStep(2); }, 180); }
        if (field === "when") { setTimeout(function () { $("cm-send").focus(); }, 50); }
      });
    });
    $("cm-next").addEventListener("click", function () { if (valid(step)) { showStep(step + 1); } });
    $("cm-back").addEventListener("click", function () { if (step > 1) { showStep(step - 1); } });
    $("cm-send").addEventListener("click", send);
    $("cm-close").addEventListener("click", closeModal);
    cm.addEventListener("click", function (e) { if (e.target === cm) { closeModal(); } });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !cm.hidden) { closeModal(); } });
    cm.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" || e.target.tagName === "TEXTAREA" || e.target.tagName === "BUTTON") { return; }
      e.preventDefault();
      if (step === TOTAL) { send(); } else if (valid(step)) { showStep(step + 1); }
    });
  });
})();
