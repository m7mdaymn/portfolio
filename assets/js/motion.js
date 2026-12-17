/* Mohamed Ayman — motion: preloader, reveals, count-up, scroll progress, navbar, rail, mobile sheet */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Preloader (the mark draws in, ~1.1s) ---------- */
  function hidePreloader() {
    var pl = document.getElementById("preloader");
    var wait = Math.max(0, (reduce ? 0 : 1150) - performance.now());
    setTimeout(function () {
      document.body.classList.add("is-ready");
      if (!pl) { return; }
      pl.classList.add("is-done");
      setTimeout(function () { pl.remove(); }, 700);
    }, wait);
  }
  if (document.readyState === "complete") { hidePreloader(); } else { window.addEventListener("load", hidePreloader); }

  document.addEventListener("DOMContentLoaded", function () {

    /* ---------- Reveal on scroll ---------- */
    var countDone = new WeakSet();
    function countUp(el) {
      if (countDone.has(el)) { return; }
      countDone.add(el);
      var to = Number(el.dataset.count), from = Number(el.dataset.from || 0), pre = el.dataset.prefix || "", suf = el.dataset.suffix || "";
      if (reduce) { el.textContent = pre + to + suf; return; }
      var start = null, dur = 1400;
      function tick(t) {
        if (start === null) { start = t; }
        var k = Math.min(1, (t - start) / dur);
        var eased = 1 - Math.pow(1 - k, 3);
        el.textContent = pre + Math.round(from + (to - from) * eased) + suf;
        if (k < 1) { requestAnimationFrame(tick); }
      }
      requestAnimationFrame(tick);
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) { return; }
        e.target.classList.add("is-in");
        e.target.querySelectorAll("[data-count]").forEach(countUp);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]").forEach(function (el) { io.observe(el); });

    /* ---------- Navbar, progress, scroll-spy, rail, timelines ---------- */
    var nav = document.getElementById("nav");
    var bar = document.getElementById("nav-progress");
    var rail = document.getElementById("rail");
    var footer = document.getElementById("footer");
    var sections = ["hero", "about", "services", "how", "resume", "trust", "skills", "contact"].map(function (id) { return document.getElementById(id); }).filter(Boolean);
    var spyLinks = document.querySelectorAll("[data-spy]");
    var progressEls = document.querySelectorAll("[data-progress]");
    var lastY = window.scrollY, ticking = false;

    function onScroll() {
      ticking = false;
      var y = window.scrollY, vh = window.innerHeight;
      var max = document.documentElement.scrollHeight - vh;

      nav.classList.toggle("scrolled", y > 20);
      var sheetOpen = document.body.classList.contains("sheet-open");
      nav.classList.toggle("hidden", !sheetOpen && y > 420 && y > lastY + 2);
      if (y < lastY - 2) { nav.classList.remove("hidden"); }
      lastY = y;
      if (bar) { bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")"; }

      // Scroll-spy
      var current = sections[0].id;
      sections.forEach(function (s) { if (s.getBoundingClientRect().top < vh * 0.4) { current = s.id; } });
      var reachedIdx = sections.findIndex(function (s) { return s.id === current; });
      spyLinks.forEach(function (a) {
        var id = a.dataset.spy;
        a.classList.toggle("active", id === current);
        var idx = sections.findIndex(function (s) { return s.id === id; });
        a.classList.toggle("done", idx < reachedIdx);
      });

      if (rail && footer) { rail.classList.toggle("off", footer.getBoundingClientRect().top < vh * 0.85); }

      // Timelines that fill as you scroll (--p from 0 to 1)
      progressEls.forEach(function (el) {
        var r = el.getBoundingClientRect();
        var p = (vh * 0.7 - r.top) / Math.max(r.height, 1);
        p = Math.max(0, Math.min(1, p));
        el.style.setProperty("--p", p.toFixed(3));
        el.querySelectorAll("[data-step]").forEach(function (step, i, all) {
          step.classList.toggle("reached", p >= (all.length === 1 ? 0 : i / (all.length - 1)) - 0.02 && p > 0);
        });
      });
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();

    /* ---------- Mobile sheet ---------- */
    var burger = document.getElementById("burger");
    var sheet = document.getElementById("sheet");
    function setSheet(open) {
      sheet.classList.toggle("open", open);
      sheet.setAttribute("aria-hidden", String(!open));
      burger.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("sheet-open", open);
      nav.classList.remove("hidden");
    }
    burger.addEventListener("click", function () { setSheet(!sheet.classList.contains("open")); });
    sheet.querySelectorAll("a, [data-open-contact]").forEach(function (a) { a.addEventListener("click", function () { setSheet(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && sheet.classList.contains("open")) { setSheet(false); } });

    /* ---------- Hero parallax + card spotlight (fine pointers only) ---------- */
    if (!reduce && window.matchMedia("(pointer: fine)").matches) {
      var hv = document.getElementById("hero-visual");
      var hero = document.getElementById("hero");
      if (hv && hero) {
        hero.addEventListener("mousemove", function (e) {
          var r = hero.getBoundingClientRect();
          hv.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
          hv.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
        });
        hero.addEventListener("mouseleave", function () { hv.style.setProperty("--mx", 0); hv.style.setProperty("--my", 0); });
      }
      document.querySelectorAll(".need-card, .principle, .impact-item, .path").forEach(function (card) {
        card.addEventListener("mousemove", function (e) {
          var r = card.getBoundingClientRect();
          card.style.setProperty("--x", (e.clientX - r.left) + "px");
          card.style.setProperty("--y", (e.clientY - r.top) + "px");
        });
      });
    }
  });
})();
