/* LOGISTIQ public site: language switch (FR in markup, EN in data-en), menu, reveal */
(function () {
  "use strict";
  var KEY = "logistiq-lang";
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function apply(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-en]").forEach(function (el) {
      if (el.dataset.fr == null) el.dataset.fr = el.innerHTML;
      el.innerHTML = lang === "en" ? el.dataset.en : el.dataset.fr;
    });
    var m = (window.PAGE_META || {})[lang];
    if (m) {
      document.title = m.title;
      var d = document.querySelector('meta[name="description"]');
      if (d) d.setAttribute("content", m.desc);
    }
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false");
    });
    set(KEY, lang);
  }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { apply(b.dataset.lang); });
  });
  var saved = get(KEY) || get("orejeen-lang");
  var start = saved || ((navigator.language || "").toLowerCase().indexOf("fr") === 0 ? "fr" : "en");
  if (start === "en") apply("en");

  var btn = document.getElementById("menuBtn"), nav = document.getElementById("nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); } });
  }

  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } });
    }, { threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else els.forEach(function (el) { el.classList.add("in"); });
})();
/* cost calculator: uses only the visitor's own numbers, nothing is sent anywhere */
(function () {
  var box = document.getElementById("calc"); if (!box) return;
  var val = function (k) { var el = box.querySelector('[data-calc="' + k + '"]'); var n = Number(el && el.value); return isFinite(n) && n > 0 ? n : 0; };
  var fmt = function (n) { return new Intl.NumberFormat("fr-FR").format(Math.round(n)).replace(/ | /g, " ") + " FCFA"; };
  var out = function (k, v) { var el = box.querySelector('[data-out="' + k + '"]'); if (el) el.textContent = v; };
  function run() {
    var lost = val("lost") * 12 * val("value"), time = val("hours") * 52 * val("rate"), dbl = val("dbl") * val("urgent");
    out("lost", fmt(lost)); out("time", fmt(time)); out("dbl", fmt(dbl)); out("total", fmt(lost + time + dbl)); out("plan", fmt(85000 * 12));
  }
  box.addEventListener("input", run); run();
})();
/* home: feature tabs, pricing toggle, carousel */
(function () {
  var tabs = document.querySelectorAll(".ftabs [role=tab]");
  tabs.forEach(function (t) {
    t.addEventListener("click", function () {
      tabs.forEach(function (x) { x.setAttribute("aria-selected", x === t ? "true" : "false"); var p = document.getElementById("pan-" + x.dataset.tab); if (p) p.hidden = x !== t; });
    });
    t.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      var a = Array.prototype.slice.call(tabs), i = a.indexOf(t) + (e.key === "ArrowRight" ? 1 : -1);
      var n = a[(i + a.length) % a.length]; n.focus(); n.click();
    });
  });
  var tg = document.querySelectorAll(".toggle button");
  tg.forEach(function (b) {
    b.addEventListener("click", function () {
      tg.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      var k = b.dataset.period;
      document.querySelectorAll(".pprice [data-m]").forEach(function (el) { el.textContent = el.dataset[k]; });
      document.querySelectorAll(".per-m").forEach(function (el) { el.hidden = k !== "m"; }); document.querySelectorAll(".per-y").forEach(function (el) { el.hidden = k !== "y"; });
    });
  });
  var tr = document.getElementById("carTrack");
  document.querySelectorAll("[data-car]").forEach(function (b) {
    b.addEventListener("click", function () { if (tr) tr.scrollBy({ left: Number(b.dataset.car) * 340, behavior: "smooth" }); });
  });
})();
