/* Mohamed Ayman — language, theme, experience tabs and the contact flow (WhatsApp) */
(function () {
  "use strict";

  var WHATSAPP = "201029907297";
  var EMAIL = "m7amd.ayman.adel@gmail.com";

  var AR = {
"nav.home": "الرئيسية",
"nav.about": "عني",
"nav.work": "اشتغل معايا",
"nav.how": "إزاي بنشتغل",
"nav.exp": "الخبرات",
"nav.trust": "الثقة",
"nav.skills": "المهارات",
"nav.contact": "تواصل",
"top.cta": "اشتغل معايا",
"wa.tip": "كلّمني",

"hero.name": "محمد <span class=\"ayman\">أيمن</span>",
"role.1": "Software Engineer",
"role.2": "شريك مؤسس، TechMaster Academy",
"role.3": "مُدرّس وmentor",
"hero.head2": "بحوّل مشاكل البزنس لسوفتوير شغّال.",
"hero.tag": "بسلّم سوفتوير حقيقي، وبشارك <span class=\"grad\">الوش الحقيقي</span> للتك.",
"hero.cta1": "ابدأ مشروعك",
"hero.cta2": "محتاج إيه؟",

"impact.t": "أرقام، مش كلام.",
"st1": "متعلم دربتهم",
"st1c": "في TechMaster Academy وسيشنز الجامعة المجانية",
"st2": "مشروع سلّمته لعملاء",
"st2c": "أبلكيشنز ويب، ولوحات تحكم، وأنظمة بزنس",
"st3": "فرق Enterprise وحكومية",
"st3c": "مستخدمين حقيقيين ومواعيد تسليم حقيقية",
"st4": "في ECPC 2024",
"st4c": "من بين 190 فريق",

"about.city": "القاهرة، مصر",
"about.eyebrow": "عني",
"about.h1": "بشتغل في المكان",
"about.h2": "اللي فيه التعقيد الحقيقي.",
"about.lead": "الـ APIs والبيانات والـ business rules والسيستمات اللي بتشغّل أي منتج. ببنيها لشركات وعملاء، وبعدين بعلّم اللي اتعلمته، عشان المهندس اللي بعدي يوصل أسرع.",
"about.cta1": "اشتغل معايا",
"now.1": "بأسس TechMaster Academy مع شركائي",
"now.2": "بسلّم سيستمات لعملاء كفريلانسر",
"now.3": "بكالوريوس هندسة كمبيوتر، جامعة مايو",
"cv": "حمّل الـ CV",

"sv.h": "محتاج إيه؟",
"sv.p": "اختار اللي شبهك. كل واحدة بتوصلك للكلام الصح على طول.",
"n1.label": "لأصحاب البزنس",
"n1.pain": "شغلك ماشي على شيتات إكسل ورسايل واتساب… وده بيكلّفك من غير ما تاخد بالك.",
"n1.getsTitle": "هتاخد إيه",
"n1.g0": "إجابة صريحة: إيه اللي يستاهل يتعمل وإيه لأ",
"n1.g1": "سيستم مبني على طريقة شغلك الحقيقية",
"n1.g2": "تسليم واضح، ودعم بعد ما السيستم يشتغل",
"n1.out": "شغل يدوي أقل، وأرقام تقدر تثق فيها.",
"n1.cta": "احكيلي عن البزنس بتاعك",
"n2.label": "للطلاب والجونيورز",
"n2.pain": "اتعلمت كتير… بس محدش وراك إزاي تتقبل فعلاً.",
"n2.getsTitle": "هتاخد إيه",
"n2.g0": "مسارات منظمة في C++ وOOP وDSA والـ Problem Solving",
"n2.g1": "توجيه حقيقي في الـ CV والتقديم والإنترفيوهات",
"n2.g2": "العادات اللي فرق الشغل الحقيقية مستنياها منك",
"n2.out": "تدخل أول إنترنشيب وانت جاهز.",
"n2.cta": "عايز أتعلم",
"n2.tm": "أو زور TechMaster Academy ←",
"n3.label": "لصناع المحتوى ومنظمي الإيفنتات",
"n3.pain": "محتاج حد يشرح التك لأي جمهور… ويخليه مفهوم.",
"n3.getsTitle": "هتاخد إيه",
"n3.g0": "محاضرات وورش للتقنيين وغير التقنيين",
"n3.g1": "تعاون في المحتوى بالمصري",
"n3.g2": "موضوع متفصّل على الجمهور اللي قدامك",
"n3.out": "جمهور يخرج فاهم التك بجد.",
"n3.cta": "يلا نتعاون",

"how.h": "إزاي بنشتغل",
"how.p": "من أول رسالة لأول خطوة.",
"how.cta": "ابدأ… دقيقتين بس",
"s1.t": "قولّي محتاج إيه",
"s1.d2": "كام سؤال سريع. من غير ما تحجز مكالمة الأول.",
"s2.t": "برد عليك على واتساب",
"s2.d": "بخطوة واضحة جاية، مكتوبة مني أنا، مش سكريبت مبيعات.",
"s3.t": "نبدأ الشغل",
"s3.d": "سيستم، أو خطة تعلم، أو تعاون… متفصّل عليك.",

"rs.h": "الخبرات",
"rs.p": "Enterprise وحكومة وفريلانس وتدريس. فرق حقيقية، ومستخدمين حقيقيين، ومواعيد تسليم حقيقية.",
"rs.work": "الشغل",
"rs.train": "التدريب",
"rs.edu": "التعليم",
"b.nowl": "دلوقتي",
"b.now": "حالياً",
"b.gov": "حكومي",
"b.ent": "Enterprise",
"b.founder": "مؤسس",
"b.free": "فريلانس",
"xp.now1": "شريك مؤسس ورئيس تطوير السوفتوير",
"xp.now2": "Software Engineer فريلانس",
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

"tr.tag": "الثقة والاحترافية",
"tr.h1": "ليه الناس بتأمّني",
"tr.h2": "على شغلها.",
"tr.p": "الفرق اللي سلّمت معاها، والمعايير اللي ماسك نفسي بيها، والدليل عليها.",
"tr.with": "اشتغلت واتدربت مع",
"p1.t": "صراحة من الأول",
"p1.d": "هقولك إيه اللي مش مستاهل يتعمل قبل ما تدفع فيه.",
"p2.t": "نطاق ومراحل واضحة",
"p2.d": "هنبني إيه، وإمتى، وبكام… متفق عليه كتابةً قبل أي كود.",
"p3.t": "الكود كودك، والمنتج منتجك",
"p3.d": "السورس كود والتوثيق والصلاحيات كلها بتتسلّم ليك.",
"p4.t": "سرية",
"p4.d": "بياناتك وأفكارك بتفضل عندك.",
"p5.t": "معايير هندسية",
"p5.d": "Clean Architecture وSOLID وcode reviews: نفس مستوى فرق الـ Enterprise.",
"p6.t": "دعم بعد التسليم",
"p6.d": "مش بختفي بعد التسليم. أي مشكلة أو سؤال ليه رد.",
"tr.pledge": "لو مش هقدر أعملها كويس، هقولك… وهوصلك بحد يقدر.",
"tr.cred": "// الشهادات والإنجازات",

"sk.h": "المهارات",
"sk.p": "الأدوات اللي بسلّم بيها.",
"sk.g1": "الـ Backend",
"sk.g2": "الـ Architecture",
"sk.g3": "الأمان",
"sk.g4": "الـ Frontend",
"sk.g5": "DevOps والكلاود",
"sk.g6": "الجودة",

"ct.h": "قولّي انت عايز تبني إيه، أو تتعلم إيه، أو تشغّل إيه.",
"ct.p": "بقرا كل رسالة بنفسي.",

"ft.kicker": "الخطوة الجاية؟",
"ft.cta": "عندك فكرة، أو فريق محتاج تدريب، أو مسرح محتاج متحدث؟",
"ft.cta2": "يلا نتكلم",
"ft.mail": "ابعتلي إيميل",
"ft.p2": "Software Engineer وشريك مؤسس ومُدرّس · القاهرة، مصر",
"ft.status": "متاح لمشاريع وتعاونات جديدة",
"ft.explore": "استكشف",
"ft.connect": "تواصل",
"ft.time": "القاهرة",

"cm.step": "خطوة",
"cm.reply": "برد بنفسي على واتساب.",
"cm.q1": "محتاج إيه؟",
"cm.o1": "سيستم للبزنس بتاعي",
"cm.o2": "أتعلم وأدخل مجال التك",
"cm.o3": "محاضرة أو ورشة أو تعاون",
"cm.o4": "حاجة تانية",
"cm.q2b": "سيستم من أنهي نوع؟",
"cm.b1": "سيستم إدارة للبزنس",
"cm.b2": "موقع أو ويب أبلكيشن",
"cm.b3": "داشبورد وتقارير",
"cm.b4": "لسه مش متأكد",
"cm.q2l": "انت فين دلوقتي؟",
"cm.l1": "طالب",
"cm.l2": "خريج جديد / جونيور",
"cm.l3": "بحوّل لمجال التك",
"cm.l4": "فريق محتاج تدريب",
"cm.q2c": "تعاون من أنهي نوع؟",
"cm.c1": "محاضرة أو بانل",
"cm.c2": "ورشة عملي",
"cm.c3": "تعاون في المحتوى",
"cm.c4": "حاجة تانية",
"cm.q2": "اسمك إيه؟",
"cm.ph2": "اسمك",
"cm.ph2b": "الشركة أو الجامعة (اختياري)",
"cm.q3": "احكيلي أكتر شوية",
"cm.help": "سطرين كفاية. دوس على أي نقطة تبدأ بيها:",
"cm.ph3": "عايز تبني أو تتعلم أو تشغّل إيه؟",
"cm.q4": "عايز تبدأ إمتى؟",
"cm.w1": "في أقرب وقت",
"cm.w2": "خلال شهر",
"cm.w3": "لسه بستكشف",
"cm.budget": "الميزانية <small>(اختياري)</small>",
"cm.u1": "أقل من 15 ألف جنيه",
"cm.u2": "15 – 40 ألف جنيه",
"cm.u3": "40 – 100 ألف جنيه",
"cm.u4": "أكتر من 100 ألف جنيه",
"cm.u5": "لسه مش متأكد",
"cm.q5": "راجع وابعت",
"cm.preview": "// شكل الرسالة",
"cm.done": "رسالتك جاهزة على واتساب.",
"cm.done2": "دوس إرسال هناك بس. بقرا كل رسالة بنفسي.",
"cm.reopen": "واتساب ما فتحش؟",
"cm.email": "ابعتها إيميل بدل كده",
"cm.press": "دوس",
"cm.back": "رجوع",
"cm.next": "التالي",
"cm.send": "ابعت على واتساب"
  };

  /* Text built by the script */
  var T = {
    en: {
      err: { need: "Pick one first", detail: "Pick the closest one", name: "Please write your name", details: "A line or two, please", when: "Pick a timing" },
      need: { business: "A system for my business", learn: "Learn and get into tech", collab: "A talk, workshop or collab", other: "Something else" },
      detail: { b1: "Business / management system", b2: "Website or web app", b3: "Dashboard & reports", b4: "Not sure yet",
                l1: "Student", l2: "Fresh grad / junior", l3: "Switching into tech", l4: "A team to train",
                c1: "Talk or panel", c2: "Workshop", c3: "Content collab", c4: "Something else" },
      when: { asap: "As soon as possible", month: "Within a month", exploring: "Just exploring for now" },
      budget: { u1: "Under EGP 15K", u2: "EGP 15K – 40K", u3: "EGP 40K – 100K", u4: "Over EGP 100K", u5: "Not sure yet" },
      prompts: {
        business: ["What the business does", "What's slow or manual today", "Who will use the system"],
        learn: ["What I've learned so far", "My goal (internship, first job…)", "Hours I have per week"],
        collab: ["Event or channel", "Audience and size", "Date and format"],
        other: ["What I have in mind", "Any deadline"]
      },
      hello: "Hi Mohamed! I came from your website.",
      L: { need: "I need", detail: "Type", name: "Name", org: "From", details: "Details", when: "Start", budget: "Budget" },
      edit: "Edit", subject: "From your website"
    },
    ar: {
      err: { need: "اختار واحدة الأول", detail: "اختار الأقرب ليك", name: "اكتب اسمك", details: "اكتب سطر أو اتنين", when: "اختار ميعاد" },
      need: { business: "سيستم للبزنس بتاعي", learn: "أتعلم وأدخل مجال التك", collab: "محاضرة أو ورشة أو تعاون", other: "حاجة تانية" },
      detail: { b1: "سيستم إدارة للبزنس", b2: "موقع أو ويب أبلكيشن", b3: "داشبورد وتقارير", b4: "لسه مش متأكد",
                l1: "طالب", l2: "خريج جديد / جونيور", l3: "بحوّل لمجال التك", l4: "فريق محتاج تدريب",
                c1: "محاضرة أو بانل", c2: "ورشة عملي", c3: "تعاون في المحتوى", c4: "حاجة تانية" },
      when: { asap: "في أقرب وقت", month: "خلال شهر", exploring: "لسه بستكشف" },
      budget: { u1: "أقل من 15 ألف جنيه", u2: "15 – 40 ألف جنيه", u3: "40 – 100 ألف جنيه", u4: "أكتر من 100 ألف جنيه", u5: "لسه مش متأكد" },
      prompts: {
        business: ["البزنس بيعمل إيه", "إيه اللي بطيء أو يدوي دلوقتي", "مين هيستخدم السيستم"],
        learn: ["اتعلمت إيه لحد دلوقتي", "هدفي من التعلم", "عندي كام ساعة في الأسبوع"],
        collab: ["الإيفنت أو القناة", "الجمهور وعدده", "الميعاد والشكل"],
        other: ["اللي في دماغي", "في ميعاد معيّن؟"]
      },
      hello: "أهلاً يا محمد! جاي من الموقع بتاعك.",
      L: { need: "محتاج", detail: "النوع", name: "الاسم", org: "من", details: "التفاصيل", when: "البداية", budget: "الميزانية" },
      edit: "تعديل", subject: "من الموقع بتاعك"
    }
  };

  var lang = "en";
  function $(id) { return document.getElementById(id); }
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
    var t = $("lang-toggle");
    if (t) { t.textContent = rtl ? "EN" : "عربي"; }
    store("lang", next);
    if (cm && !cm.hidden) { renderPrompts(); if (current() === "review") { renderReview(); } }
  }

  /* ---------- Theme ---------- */
  function setTheme(next) {
    var root = document.documentElement;
    root.classList.add("theme-anim");
    root.setAttribute("data-theme", next);
    store("theme", next);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) { meta.setAttribute("content", next === "light" ? "#F6F7F9" : "#111419"); }
    setTimeout(function () { root.classList.remove("theme-anim"); }, 450);
  }

  /* ---------- Experience tabs ---------- */
  function initTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll(".xp-tab"));
    function pick(tab) {
      tabs.forEach(function (t) { var on = t === tab; t.classList.toggle("active", on); t.setAttribute("aria-selected", on ? "true" : "false"); });
      document.querySelectorAll(".xp-panel").forEach(function (p) {
        var on = p.dataset.panel === tab.dataset.tab;
        p.hidden = !on;
        p.classList.toggle("active", on);
      });
      window.dispatchEvent(new Event("scroll"));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { pick(t); });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
        if (!d) { return; }
        e.preventDefault();
        var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); pick(n);
      });
    });
  }

  /* ---------- Footer clock ---------- */
  function initClock() {
    var el = $("cairo-time"), y = $("year");
    if (y) { y.textContent = new Date().getFullYear(); }
    if (!el) { return; }
    function tick() {
      try { el.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Cairo" }).format(new Date()); } catch (e) { el.textContent = ""; }
    }
    tick(); setInterval(tick, 30000);
  }

  /* ---------- Contact flow ---------- */
  var cm, idx = 0, answers = {}, steps = [];

  function buildSteps() {
    steps = ["need"];
    if (answers.need !== "other") { steps.push("detail"); }
    steps.push("name", "details", "when", "review");
  }
  function current() { return steps[idx]; }

  function show(name) {
    buildSteps();
    idx = Math.max(0, steps.indexOf(name));
    cm.querySelectorAll(".cm-pane").forEach(function (p) { p.hidden = p.dataset.pane !== name; });
    cm.querySelectorAll(".cm-group").forEach(function (g) { g.hidden = g.dataset.for !== answers.need; });
    $("cm-budget").hidden = answers.need !== "business";
    var total = steps.length;
    $("cm-num").textContent = (idx + 1) + "/" + total;
    $("cm-bar").style.width = ((idx + 1) / total * 100) + "%";
    $("cm-back").style.visibility = idx === 0 ? "hidden" : "visible";
    $("cm-next").hidden = name === "review";
    $("cm-send").hidden = name !== "review";
    $("cm-nav").hidden = false;
    $("cm-error").hidden = true;
    if (name === "details") { renderPrompts(); updateCount(); }
    if (name === "review") { renderReview(); setTimeout(function () { $("cm-send").focus(); }, 60); }
    var pane = cm.querySelector('.cm-pane[data-pane="' + name + '"]');
    pane.classList.remove("enter"); void pane.offsetWidth; pane.classList.add("enter");
    var field = pane.querySelector("input, textarea");
    if (field && !matchMedia("(pointer: coarse)").matches) { setTimeout(function () { field.focus(); }, 60); }
    else if (!field && name !== "review") { var picked = pane.querySelector(".cm-group:not([hidden]) .is-picked, .is-picked") || pane.querySelector(".cm-group:not([hidden]) .cm-opt, .cm-opt"); if (picked) { setTimeout(function () { picked.focus({ preventScroll: true }); }, 60); } }
  }

  function pick(field, value) {
    answers[field] = value;
    cm.querySelectorAll('[data-field="' + field + '"] .cm-opt').forEach(function (b) {
      b.classList.toggle("is-picked", b.dataset.value === value);
      b.setAttribute("aria-pressed", b.dataset.value === value ? "true" : "false");
    });
    if (field === "need") { delete answers.detail; clearPicked("detail"); if (value !== "business") { delete answers.budget; clearPicked("budget"); } }
  }
  function clearPicked(field) {
    cm.querySelectorAll('[data-field="' + field + '"] .cm-opt').forEach(function (b) { b.classList.remove("is-picked"); b.setAttribute("aria-pressed", "false"); });
  }

  function fail(key) {
    var e = $("cm-error");
    e.textContent = T[lang].err[key];
    e.hidden = false;
    var box = cm.querySelector(".cm");
    box.classList.remove("shake"); void box.offsetWidth; box.classList.add("shake");
    return false;
  }

  function valid(name) {
    if (name === "need" && !answers.need) { return fail("need"); }
    if (name === "detail" && !answers.detail) { return fail("detail"); }
    if (name === "name" && !$("cm-name").value.trim()) { return fail("name"); }
    if (name === "details" && $("cm-details").value.trim().length < 3) { return fail("details"); }
    if (name === "when" && !answers.when) { return fail("when"); }
    return true;
  }

  function next() {
    if (!valid(current())) { return; }
    saveDraft();
    buildSteps();
    if (idx < steps.length - 1) { show(steps[idx + 1]); }
  }
  function back() { buildSteps(); if (idx > 0) { show(steps[idx - 1]); } }

  function renderPrompts() {
    var box = $("cm-prompts");
    box.innerHTML = "";
    (T[lang].prompts[answers.need || "other"] || []).forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "cm-prompt";
      b.innerHTML = '<i class="bi bi-plus"></i> ';
      b.appendChild(document.createTextNode(p));
      b.addEventListener("click", function () {
        var ta = $("cm-details");
        var line = p + ": ";
        ta.value = ta.value.trim() ? ta.value.replace(/\s+$/, "") + "\n" + line : line;
        ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length);
        b.classList.add("used"); updateCount();
      });
      box.appendChild(b);
    });
  }
  function updateCount() { $("cm-count").textContent = $("cm-details").value.length; }

  function messageLines() {
    var t = T[lang], L = t.L, lines = [t.hello, ""];
    var org = $("cm-org").value.trim();
    lines.push(L.need + ": " + t.need[answers.need] + (answers.detail ? " · " + t.detail[answers.detail] : ""));
    lines.push(L.name + ": " + $("cm-name").value.trim() + (org ? " (" + org + ")" : ""));
    lines.push(L.when + ": " + t.when[answers.when]);
    if (answers.budget) { lines.push(L.budget + ": " + t.budget[answers.budget]); }
    lines.push("", L.details + ":", $("cm-details").value.trim());
    return lines;
  }

  function renderReview() {
    var t = T[lang], L = t.L, dl = $("cm-summary");
    var rows = [
      [L.need, t.need[answers.need] + (answers.detail ? " · " + t.detail[answers.detail] : ""), "need"],
      [L.name, $("cm-name").value.trim() + ($("cm-org").value.trim() ? " · " + $("cm-org").value.trim() : ""), "name"],
      [L.when, t.when[answers.when] + (answers.budget ? " · " + t.budget[answers.budget] : ""), "when"]
    ];
    dl.innerHTML = "";
    rows.forEach(function (r) {
      var row = document.createElement("div"); row.className = "cm-row";
      var dt = document.createElement("dt"); dt.textContent = r[0];
      var dd = document.createElement("dd"); dd.textContent = r[1];
      var ed = document.createElement("button"); ed.type = "button"; ed.className = "cm-edit"; ed.innerHTML = '<i class="bi bi-pencil"></i> ';
      ed.appendChild(document.createTextNode(t.edit));
      ed.addEventListener("click", function () { show(r[2]); });
      row.appendChild(dt); row.appendChild(dd); row.appendChild(ed); dl.appendChild(row);
    });
    $("cm-preview").textContent = messageLines().join("\n");
  }

  function send() {
    var text = messageLines().join("\n");
    var wa = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
    window.open(wa, "_blank", "noopener");
    $("cm-reopen").href = wa;
    $("cm-mail").href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(T[lang].subject + " · " + $("cm-name").value.trim()) + "&body=" + encodeURIComponent(text);
    cm.querySelectorAll(".cm-pane").forEach(function (p) { p.hidden = p.dataset.pane !== "done"; });
    $("cm-nav").hidden = true;
    $("cm-num").textContent = "✓";
    $("cm-bar").style.width = "100%";
    $("cm-details").value = "";
    store("cm-draft", JSON.stringify({ name: $("cm-name").value, org: $("cm-org").value }));
  }

  function saveDraft() {
    store("cm-draft", JSON.stringify({ name: $("cm-name").value, org: $("cm-org").value, details: $("cm-details").value }));
  }
  function loadDraft() {
    try {
      var d = JSON.parse(store("cm-draft") || "{}");
      if (d.name && !$("cm-name").value) { $("cm-name").value = d.name; }
      if (d.org && !$("cm-org").value) { $("cm-org").value = d.org; }
      if (d.details && !$("cm-details").value) { $("cm-details").value = d.details; }
    } catch (e) { /* ignore */ }
  }

  var lastFocus = null;
  function openModal(need) {
    lastFocus = document.activeElement;
    answers = {};
    cm.querySelectorAll(".cm-opt").forEach(function (b) { b.classList.remove("is-picked"); b.setAttribute("aria-pressed", "false"); });
    loadDraft();
    if (need) { pick("need", need); }
    cm.hidden = false;
    document.body.classList.add("cm-open");
    show(need ? (need === "other" ? "name" : "detail") : "need");
  }
  function closeModal() {
    saveDraft();
    cm.hidden = true;
    document.body.classList.remove("cm-open");
    if (lastFocus && lastFocus.focus) { lastFocus.focus({ preventScroll: true }); }
  }

  document.addEventListener("DOMContentLoaded", function () {
    cm = $("cm");

    if (store("lang") === "ar") { setLang("ar"); }
    $("lang-toggle").addEventListener("click", function () { setLang(lang === "ar" ? "en" : "ar"); });

    document.querySelectorAll("[data-theme-toggle]").forEach(function (b) {
      b.addEventListener("click", function () { setTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light"); });
    });

    initTabs();
    initClock();

    document.querySelectorAll("[data-open-contact]").forEach(function (b) {
      b.addEventListener("click", function () { openModal(b.dataset.need); });
    });

    cm.querySelectorAll(".cm-opt").forEach(function (b) {
      b.addEventListener("click", function () {
        var field = b.parentElement.dataset.field;
        pick(field, b.dataset.value);
        $("cm-error").hidden = true;
        if (field === "need" || field === "detail") { setTimeout(next, 200); }
        if (field === "when" && answers.need !== "business") { setTimeout(next, 200); }
        if (field === "budget" && answers.when) { setTimeout(next, 200); }
      });
    });

    $("cm-details").addEventListener("input", updateCount);
    $("cm-next").addEventListener("click", next);
    $("cm-back").addEventListener("click", back);
    $("cm-send").addEventListener("click", send);
    $("cm-close").addEventListener("click", closeModal);
    cm.addEventListener("click", function (e) { if (e.target === cm) { closeModal(); } });

    document.addEventListener("keydown", function (e) {
      if (cm.hidden) { return; }
      if (e.key === "Escape") { closeModal(); return; }
      if ($("cm-nav").hidden) { return; }
      var tag = e.target.tagName;
      // number keys pick an option on question steps
      if (/^[1-5]$/.test(e.key) && tag !== "INPUT" && tag !== "TEXTAREA") {
        var pane = cm.querySelector('.cm-pane[data-pane="' + current() + '"]');
        var opts = pane ? pane.querySelectorAll(".cm-group:not([hidden]) .cm-opt, .cm-options:not(.pills) > .cm-opt") : [];
        var visible = Array.prototype.filter.call(opts, function (o) { return o.offsetParent !== null; });
        if (visible[Number(e.key) - 1]) { e.preventDefault(); visible[Number(e.key) - 1].click(); }
        return;
      }
      if (e.key !== "Enter" || e.shiftKey) { return; }
      if (tag === "TEXTAREA" && !(e.ctrlKey || e.metaKey)) { return; }
      if (tag === "BUTTON" && !e.target.classList.contains("cm-opt")) { return; }
      e.preventDefault();
      if (current() === "review") { send(); } else { next(); }
    });

    // keep focus inside the dialog
    cm.addEventListener("keydown", function (e) {
      if (e.key !== "Tab") { return; }
      var f = Array.prototype.filter.call(cm.querySelectorAll("button, input, textarea, a[href]"), function (el) { return el.offsetParent !== null && !el.disabled; });
      if (!f.length) { return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  });
})();
