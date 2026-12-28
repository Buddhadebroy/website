/* Home 3: words that fill with colour while scrolling, the service sentence, and the rolling year. */
(function () {
  "use strict";
  var all = tm.all;
  all("h1 .t").forEach(function (t, n) { t.style.setProperty("--n", n); });

  /* .fill: words turn from grey to black as they pass through the screen */
  var fills = all(".fill").map(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    words.forEach(function (w, n) { var s = document.createElement("span"); s.className = "w"; s.textContent = w; el.append(n ? " " : "", s); });
    return { el: el, w: all(".w", el) };
  });
  var time = document.querySelector(".time"), yr = document.querySelector(".yr"), ev = document.querySelector(".ev"), evs = all(".ev li"), at = 0, busy = false;
  /* each figure has its own strip and only rolls when it changes: 2014, 2016, 2018, 2020, Now */
  var steps = [[0, 0, 0, 0, 1], [0, 0, 0, 0, 1], [0, 0, 0, 1, 2], [0, 1, 2, 3, 4]], strips = all("span", yr);
  var year = function (n) { strips.forEach(function (s, c) { s.style.setProperty("--at", steps[c][n]); }); yr.classList.toggle("now", n === 4); };
  var frame = function () {
    busy = false;
    var H = innerHeight;
    fills.forEach(function (f) {
      var r = f.el.getBoundingClientRect();
      if (r.bottom < -50 || r.top > H + 50) return;
      var p = tm.still ? 1 : (H * .86 - r.top) / (r.height + H * .34);
      f.w.forEach(function (w, n) { w.classList.toggle("lit", n / f.w.length < p); });
    });
    var t = time.getBoundingClientRect(), p = Math.min(Math.max(-t.top / (t.height - H), 0), 1), n = Math.min(4, Math.floor(p * 5));
    ev.style.setProperty("--p", p.toFixed(4));
    if (n !== at) { at = n; year(n); evs.forEach(function (li, k) { li.classList.toggle("on", k === n); }); }
  };
  var ask = function () { if (!busy) { busy = true; requestAnimationFrame(frame); } };
  addEventListener("scroll", ask, { passive: true });
  addEventListener("resize", ask);
  frame();

  /* pictures and the careers line open when they come into view */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { threshold: .25 });
  all(".idx li, .huge").forEach(function (el) { io.observe(el); });

  /* services: a word shows its text; it moves on by itself until someone picks a word */
  var words = all(".say button"), pans = all(".pan"), now = 0, picked = false, near = false, timer;
  var show = function (n) { now = n; words.forEach(function (b, k) { b.setAttribute("aria-pressed", String(k === n)); pans[k].hidden = k !== n; }); };
  var play = function () { clearTimeout(timer); if (near && !picked && !tm.still) timer = setTimeout(function () { show((now + 1) % words.length); play(); }, 3200); };
  words.forEach(function (b, n) {
    b.addEventListener("click", function () { picked = true; clearTimeout(timer); show(n); });
    b.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") { picked = true; clearTimeout(timer); if (n !== now) show(n); } });
  });
  new IntersectionObserver(function (es) { near = es[0].isIntersecting; play(); }).observe(document.querySelector(".pans"));
})();
