/* Shared by home-2 to home-5: menu, reveals, text that arrives word by word, counters, office status, year. */
(function () {
  "use strict";
  var root = document.documentElement, all = function (s, el) { return [].slice.call((el || document).querySelectorAll(s)); };
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.tm = { still: still, all: all };
  root.classList.add("js");

  var mark = function () { root.classList.toggle("scrolled", scrollY > 8); };
  mark();
  addEventListener("scroll", mark, { passive: true });

  var burger = document.querySelector(".burger"), nav = document.getElementById("nav");
  var menu = function (open) {
    root.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  if (burger && nav) {
    burger.addEventListener("click", function () { menu(!root.classList.contains("menu-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) menu(false); });
    addEventListener("keydown", function (e) { if (e.key === "Escape" && root.classList.contains("menu-open")) { menu(false); burger.focus(); } });
  }

  /* [data-split]: every word becomes a span, so the CSS can bring them in one after another */
  all("[data-split]").forEach(function (el) {
    var n = 0;
    (function walk(node) {
      [].slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 1) { if (c.tagName === "BR" || c.hasAttribute("data-whole")) return; walk(c); return; }
        if (c.nodeType !== 3 || !c.data.trim()) return;
        var out = document.createDocumentFragment();
        c.data.split(/(\s+)/).forEach(function (t) {
          if (!t.trim()) { out.append(t ? " " : ""); return; }
          var w = document.createElement("span");
          w.className = "w"; w.textContent = t; w.style.setProperty("--n", n++);
          out.append(w);
        });
        c.replaceWith(out);
      });
    })(el);
  });

  var count = function (el) {
    var goal = +el.getAttribute("data-count"), t0 = performance.now();
    (function up(t) {
      var k = Math.min(Math.max((t - t0) / 1600, 0), 1);
      el.textContent = Math.round(goal * (1 - Math.pow(1 - k, 3))).toLocaleString("en-US");
      if (k < 1) requestAnimationFrame(up);
    })(t0);
  };
  var seen = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      seen.unobserve(e.target);
      e.target.classList.add("in");
      if (e.target.hasAttribute("data-count") && !still) count(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  all(".rv, [data-split], [data-count]").forEach(function (el) { seen.observe(el); });

  /* moving things rest while they are off screen */
  var live = new IntersectionObserver(function (es) { es.forEach(function (e) { e.target.classList.toggle("is-off", !e.isIntersecting); }); });
  all("[data-live]").forEach(function (el) { live.observe(el); });

  /* office status in Kolkata time (UTC+5:30, no daylight saving) */
  var office = all("[data-office]");
  var tick = function () {
    var t = new Date(Date.now() + 330 * 60000), now = t.getUTCHours() * 60 + t.getUTCMinutes(), open = t.getUTCDay() !== 0 && now >= 570 && now < 1110;
    office.forEach(function (el) { el.classList.toggle("is-open", open); el.textContent = open ? "Open now" : "Closed now"; });
  };
  if (office.length) { tick(); setInterval(tick, 30000); }
  all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
