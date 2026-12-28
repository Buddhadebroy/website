/* TechMonastic: mobile menu, light ribbons, hero cards, reveals, office status, footer year. */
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

  /* ---------- hero cards: each time light arrives, the next step is done ---------- */
  function stepper(node) {
    var ui = node.querySelector(".ui"), groups = [".ui-row", ".seg i", ".chips i"], n = 0, timer;
    function paint() {
      ui.setAttribute("data-step", n);
      groups.forEach(function (sel) {
        ui.querySelectorAll(sel).forEach(function (el, i) { el.classList.toggle("done", i < n); });
      });
    }
    return function () {
      n = n % 3 + 1;
      paint();
      node.classList.add("is-hit");
      clearTimeout(timer);
      timer = setTimeout(function () { node.classList.remove("is-hit"); }, 900);
    };
  }

  /* ---------- light ribbons in the logo's three colours ---------- */
  var COLOURS = ["62,142,201", "242,134,32", "140,158,58"];
  var LAP = 4.5; /* seconds between two lights on the same ribbon */

  function bezier(p, u) {
    var v = 1 - u, a = v * v * v, b = 3 * v * v * u, c = 3 * v * u * u, d = u * u * u;
    return [a * p[0] + b * p[2] + c * p[4] + d * p[6], a * p[1] + b * p[3] + c * p[5] + d * p[7]];
  }

  function ribbons(canvas) {
    var box = canvas.parentNode, ctx = canvas.getContext("2d"), split = canvas.getAttribute("data-flow") === "split";
    var hub = box.querySelector(".hub"), nodes = split ? [].slice.call(box.querySelectorAll(".node")) : [];
    var hit = still ? [] : nodes.map(stepper), last = [0, 0, 0], W, H, lines, raf, seen = !canWatch, POINTS = 56;

    function layout() {
      var b = box.getBoundingClientRect(), h = hub.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = b.width; H = b.height;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var hx = h.left - b.left + h.width / 2, hy = h.top - b.top + h.height / 2;
      var stacked = nodes.length && nodes[1].getBoundingClientRect().top > nodes[0].getBoundingClientRect().bottom;
      lines = [0, 1, 2].map(function (i) {
        var pts = [], u, k;
        if (!split) {
          /* three ribbons from the left meet at the logo and part again on the right */
          var y = H * [.24, .5, .76][i];
          for (k = 0; k <= POINTS; k++) {
            u = k / POINTS;
            pts.push(u < .5 ? bezier([-20, y, hx * .5, y, hx * .5, hy, hx, hy], u * 2) : bezier([hx, hy, hx * 1.5, hy, hx * 1.5, H - y, W + 20, H - y], u * 2 - 1));
          }
          return pts;
        }
        var r = nodes[i].getBoundingClientRect(), top = r.top - b.top, first = nodes[0].getBoundingClientRect().top - b.top;
        var x = stacked ? hx + (i - 1) * W * .24 : r.left - b.left + r.width / 2;
        for (k = 0; k <= POINTS; k++) {
          u = k / POINTS;
          if (stacked && i && u > .4) pts.push([x, first + (top + 24 - first) * (u - .4) / .6]);
          else pts.push(bezier([hx, hy, hx + (x - hx) * .8, hy, x, hy + (first - hy) * .1, x, first + (stacked && i ? 0 : 24)], stacked && i ? u / .4 : u));
        }
        return pts;
      });
    }

    function normal(p, k) {
      var a = p[Math.max(k - 1, 0)], b = p[Math.min(k + 1, POINTS)], x = b[0] - a[0], y = b[1] - a[1], l = Math.sqrt(x * x + y * y) || 1;
      return [-y / l, x / l];
    }

    function draw(t) {
      var strands = W < 700 ? 14 : 24;
      ctx.clearRect(0, 0, W, H);
      ctx.lineWidth = 1.1;
      lines.forEach(function (p, i) {
        var ns = p.map(function (_, k) { return normal(p, k); }), rgb = COLOURS[i];
        for (var j = 0; j < strands; j++) {
          var f = j / (strands - 1);
          ctx.strokeStyle = "rgba(" + rgb + "," + (.2 + .5 * f) + ")";
          ctx.beginPath();
          for (var k = 0; k <= POINTS; k++) {
            var u = k / POINTS, swell = split ? 5 + 21 * Math.sin(Math.PI * Math.min(u * 1.05, 1)) : 4 + 24 * Math.abs(Math.cos(Math.PI * u));
            var off = swell * Math.sin(u * 5.2 - t * .8 + i * 2.1 + f * 1.9);
            var x = p[k][0] + ns[k][0] * off, y = p[k][1] + ns[k][1] * off;
            if (k) ctx.lineTo(x, y); else ctx.moveTo(x, y);
          }
          ctx.stroke();
        }
        if (still) return;
        /* the light that travels along the ribbon */
        var turn = t / LAP + i / 3, go = turn % 1, at = Math.min(go / .62, 1) * POINTS, lo = Math.floor(at), hi = Math.min(lo + 1, POINTS), m = at - lo;
        if (go < .62) {
          var cx = p[lo][0] + (p[hi][0] - p[lo][0]) * m, cy = p[lo][1] + (p[hi][1] - p[lo][1]) * m;
          var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 22);
          glow.addColorStop(0, "rgba(" + rgb + ",.75)"); glow.addColorStop(1, "rgba(" + rgb + ",0)");
          ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, 7); ctx.fill();
          ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fill();
        } else if (hit[i] && last[i] !== Math.floor(turn) + 1) { last[i] = Math.floor(turn) + 1; hit[i](); }
      });
    }

    function loop(now) { draw(now / 1000); raf = seen ? requestAnimationFrame(loop) : 0; }
    function start() { if (still) draw(1.4); else if (!raf) raf = requestAnimationFrame(loop); }
    layout(); start();
    if ("ResizeObserver" in window) new ResizeObserver(function () { layout(); if (still) draw(1.4); }).observe(box);
    if (canWatch) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; if (seen) start(); }).observe(box);
  }
  document.querySelectorAll("canvas.flow").forEach(ribbons);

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
    document.querySelectorAll(".bx-art, .mini").forEach(function (el) { off.observe(el); });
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
