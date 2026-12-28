/* TechMonastic: mobile menu, hero film, brand panels, reveals, office status, footer year. */
(function () {
  "use strict";
  var root = document.documentElement;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canWatch = "IntersectionObserver" in window;
  if (canWatch) root.classList.add("js");

  /* ---------- mobile menu ---------- */
  var burger = document.querySelector(".burger");
  var nav = document.getElementById("nav");
  function setMenu(open) {
    root.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  if (burger && nav) {
    burger.addEventListener("click", function () { setMenu(!root.classList.contains("menu-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && root.classList.contains("menu-open")) { setMenu(false); burger.focus(); }
    });
  }

  /* ---------- hero: plays the building of a website in a loop ----------
     data-in: second a piece appears, data-fx: how; data-wire: outline from,to; data-on: step card active from,to;
     data-path: cursor stops as second,x,y; data-tap: second of the click. Without this script the finished site shows. */
  var build = document.querySelector(".build"), LOOP = 14;
  if (build && !still && build.animate) {
    var FROM = { pop: "scale(.3)", rise: "translateY(18px)", drag: "scale(.02)", wide: "scaleX(0)", tall: "scaleY(0)" };
    var EASE = { pop: "cubic-bezier(.3, 1.6, .5, 1)", drag: "cubic-bezier(.5, 0, .3, 1)" }, film = [];
    var at = function (s) { return Math.min(+s / LOOP, 1); };
    var play = function (el, frames) { film.push(el.animate(frames, { duration: LOOP * 1000, iterations: Infinity })); };
    var each = function (name, fn) { build.querySelectorAll("[data-" + name + "]").forEach(function (el) { fn(el, el.getAttribute("data-" + name)); }); };

    each("in", function (el, s) {
      var fx = el.getAttribute("data-fx") || "pop", from = FROM[fx], len = +(el.getAttribute("data-dur") || .45);
      play(el, [
        { offset: 0, opacity: 0, transform: from },
        { offset: at(s), opacity: 0, transform: from },
        { offset: at(s), opacity: fx === "rise" ? 0 : 1, transform: from, easing: EASE[fx] || "cubic-bezier(.2, .8, .2, 1)" },
        { offset: at(+s + len), opacity: 1, transform: "none" },
        { offset: at(13.3), opacity: 1, transform: "none" },
        { offset: at(13.7), opacity: 0, transform: "none" },
        { offset: 1, opacity: 0, transform: "none" }
      ]);
    });
    each("wire", function (el, v) {
      v = v.split(",");
      play(el, [{ offset: 0, opacity: 0 }, { offset: at(v[0]), opacity: 0 }, { offset: at(+v[0] + .25), opacity: 1 }, { offset: at(v[1]), opacity: 1 }, { offset: at(+v[1] + .2), opacity: 0 }, { offset: 1, opacity: 0 }]);
    });
    each("on", function (el, v) {
      v = v.split(",");
      var on = "0 0 0 4px " + getComputedStyle(el).getPropertyValue("--c").trim(), off = "0 0 0 0 rgba(9, 28, 37, 0)";
      play(el, [{ offset: 0, boxShadow: off }, { offset: at(v[0]), boxShadow: off }, { offset: at(+v[0] + .3), boxShadow: on }, { offset: at(v[1]), boxShadow: on }, { offset: at(+v[1] + .3), boxShadow: off }, { offset: 1, boxShadow: off }]);
    });
    each("path", function (el, v) {
      var stops = v.split(";").map(function (s) { return s.split(",").map(Number); }), last = stops.length - 1;
      var frames = stops.map(function (s, i) { return { offset: at(s[0]), opacity: i && i < last ? 1 : 0, transform: "translate(" + s[1] + "px, " + s[2] + "px)", easing: "cubic-bezier(.5, 0, .3, 1)" }; });
      frames.unshift({ offset: 0, opacity: 0, transform: frames[0].transform });
      frames.push({ offset: 1, opacity: 0, transform: frames[last + 1].transform });
      play(el, frames);
    });
    each("tap", function (el, s) {
      play(el, [{ offset: 0, opacity: 0, transform: "scale(.3)" }, { offset: at(s), opacity: 0, transform: "scale(.3)" }, { offset: at(+s + .08), opacity: 1, transform: "scale(.5)" }, { offset: at(+s + .55), opacity: 0, transform: "scale(1.5)" }, { offset: 1, opacity: 0, transform: "scale(1.5)" }]);
    });
    if (canWatch) new IntersectionObserver(function (es) {
      var seen = es[es.length - 1].isIntersecting;
      film.forEach(function (a) { if (seen) a.play(); else a.pause(); });
    }).observe(build);
  }

  /* ---------- brands: point at, press or link to a panel to open it ---------- */
  var panels = [].slice.call(document.querySelectorAll(".bx-p")), stackedBrands = window.matchMedia("(max-width: 1080px)");
  function openBrand(panel) {
    panels.forEach(function (p) {
      p.classList.toggle("is-on", p === panel);
      p.querySelector(".bx-tab").setAttribute("aria-expanded", String(p === panel || stackedBrands.matches));
    });
  }
  if (panels.length) {
    var wait, current = function () { return panels.filter(function (p) { return p.classList.contains("is-on"); })[0]; };
    panels.forEach(function (p) {
      p.querySelector(".bx-tab").addEventListener("click", function () { openBrand(p); });
      p.addEventListener("pointerenter", function (e) { clearTimeout(wait); if (e.pointerType === "mouse") wait = setTimeout(function () { openBrand(p); }, 110); });
      p.addEventListener("pointerleave", function () { clearTimeout(wait); });
    });
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      var target = panels.filter(function (p) { return "#" + p.id === a.getAttribute("href"); })[0];
      if (target) a.addEventListener("click", function () { openBrand(target); });
    });
    stackedBrands.addEventListener("change", function () { openBrand(current()); });
    openBrand(panels.filter(function (p) { return "#" + p.id === location.hash; })[0] || current());
  }

  /* ---------- reveals, and pausing graphics that are off screen ---------- */
  if (canWatch) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });
    var off = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("is-off", !e.isIntersecting); });
    });
    document.querySelectorAll(".bx-art, .tile-art, .ftr-name").forEach(function (el) { off.observe(el); });
  }

  /* ---------- office status in Kolkata time (UTC+5:30, no daylight saving) ---------- */
  var office = document.querySelector("[data-office]");
  if (office) {
    var tick = function () {
      var t = new Date(Date.now() + 330 * 60000), h = t.getUTCHours(), m = t.getUTCMinutes(), now = h * 60 + m;
      var open = t.getUTCDay() !== 0 && now >= 570 && now < 1110;
      office.classList.toggle("is-open", open);
      office.textContent = (open ? "Open now" : "Closed now") + ", Monday to Saturday";
    };
    tick();
    setInterval(tick, 30000);
  }

  /* ---------- footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
