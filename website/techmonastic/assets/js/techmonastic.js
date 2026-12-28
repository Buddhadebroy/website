/* TechMonastic: mobile menu, hero scenes, services row, reveals, office status, footer year. */
(function () {
  "use strict";
  var root = document.documentElement;
  var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canWatch = "IntersectionObserver" in window;
  if (canWatch) root.classList.add("js");

  /* ---------- header line and mobile menu ---------- */
  var mark = function () { root.classList.toggle("scrolled", window.scrollY > 8); };
  mark();
  window.addEventListener("scroll", mark, { passive: true });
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

  /* ---------- hero: Launch, Sell, Teach, Grow ----------
     Plays by itself until someone picks a step; waits while the pointer is on it or it is off screen. */
  var stage = document.querySelector(".stage");
  if (stage) {
    var steps = [].slice.call(stage.querySelectorAll("[data-to]")), HOLD = 5500, timer, left = HOLD, since, auto = !still, seen = !canWatch, over = false;
    var count = stage.querySelector("[data-count]");
    var show = function (n) {
      stage.setAttribute("data-scene", n);
      steps.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-to") === String(n))); });
      if (n === 4 && count && !still) {
        var goal = +count.getAttribute("data-count"), t0 = performance.now() + 1100;
        (function up(t) {
          var k = Math.min(Math.max((t - t0) / 1900, 0), 1);
          count.textContent = Math.round(goal * (1 - Math.pow(1 - k, 3))).toLocaleString("en-US");
          if (k < 1) requestAnimationFrame(up);
        })(t0);
      }
    };
    var run = function () {
      clearTimeout(timer);
      var go = auto && seen && !over;
      stage.classList.toggle("playing", auto);
      stage.classList.toggle("is-off", auto && !go);
      if (go) { since = Date.now(); timer = setTimeout(next, left); }
    };
    var hold = function () { if (since) { left = Math.max(400, left - (Date.now() - since)); since = 0; } };
    var next = function () { left = HOLD; since = 0; show(+stage.getAttribute("data-scene") % 4 + 1); run(); };
    steps.forEach(function (b) { b.addEventListener("click", function () { auto = false; run(); show(+b.getAttribute("data-to")); }); });
    var scene = stage.querySelector(".scene");
    scene.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { over = true; hold(); run(); } });
    scene.addEventListener("pointerleave", function () { if (over) { over = false; run(); } });
    /* the things on the table shift a little with the pointer */
    if (!still && window.matchMedia("(hover: hover) and (min-width: 1081px)").matches) stage.addEventListener("pointermove", function (e) {
      scene.style.setProperty("--px", (e.clientX / window.innerWidth * 2 - 1).toFixed(2));
    }, { passive: true });
    if (canWatch) new IntersectionObserver(function (es) {
      var now = es[es.length - 1].isIntersecting;
      if (now !== seen) { if (!now) hold(); seen = now; run(); }
    }, { threshold: .25 }).observe(scene);
    show(1);
    run();
  }

  /* ---------- services: arrow buttons for the row of cards ---------- */
  var rail = document.querySelector(".rail"), arrows = document.querySelectorAll("[data-rail]");
  if (rail && arrows.length) {
    var ends = function () {
      arrows[0].disabled = rail.scrollLeft < 8;
      arrows[1].disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8;
    };
    arrows.forEach(function (b) {
      b.addEventListener("click", function () {
        var card = rail.querySelector(".sv").offsetWidth + 20, by = Math.max(1, Math.floor((rail.clientWidth - 40) / card) - 1);
        rail.scrollBy({ left: +b.getAttribute("data-rail") * card * by, behavior: still ? "auto" : "smooth" });
      });
    });
    rail.addEventListener("scroll", ends, { passive: true });
    window.addEventListener("resize", ends);
    ends();
  }

  /* ---------- reveals, and pausing graphics that are off screen ---------- */
  if (canWatch) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });
    var off = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle("is-off", !e.isIntersecting); });
    });
    document.querySelectorAll(".shot, .sv-art").forEach(function (el) { off.observe(el); });
  }

  /* ---------- office status in Kolkata time (UTC+5:30, no daylight saving) ---------- */
  var office = document.querySelector("[data-office]");
  if (office) {
    var tick = function () {
      var t = new Date(Date.now() + 330 * 60000), now = t.getUTCHours() * 60 + t.getUTCMinutes();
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
