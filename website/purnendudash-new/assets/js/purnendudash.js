/* Purnendu Dash, home page: phone menu, the hero's three examples, tonight's moon, Kolkata time. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- phone menu ---------- */
  const hdr = $(".hdr");
  const burger = $(".burger");
  const menu = (open) => {
    hdr.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => menu(!hdr.classList.contains("menu-open")));
  $$(".nav a").forEach((a) => a.addEventListener("click", () => menu(false)));
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && hdr.classList.contains("menu-open")) { menu(false); burger.focus(); }
  });

  /* ---------- hero: sell, teach, run websites ---------- */
  const flow = $(".flow");
  const hero = $(".hero");
  const words = $$(".word");
  const pause = $(".pause");
  const MODES = words.map((w) => w.dataset.mode);
  const SCENE = 8000; // the same as the "fill" animation of the yellow line
  let timers = [];
  let auto = !calm;
  let seen = false;

  const show = (mode) => {
    timers.forEach(clearTimeout);
    timers = [];
    words.forEach((w) => {
      const on = w.dataset.mode === mode;
      w.classList.toggle("on", on);
      w.setAttribute("aria-pressed", on);
    });
    flow.dataset.mode = mode;
    if (calm) return;
    flow.classList.add("run");
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    flow.dataset.step = 0;
    at(250, () => (flow.dataset.step = 1));
    at(1700, () => (flow.dataset.step = 2));
    at(3000, () => (flow.dataset.step = 3));
    if (auto) at(SCENE, () => show(MODES[(MODES.indexOf(mode) + 1) % MODES.length]));
  };
  const setAuto = (on) => {
    auto = on;
    hero.classList.toggle("playing", on);
    pause.classList.toggle("off", !on);
    pause.setAttribute("aria-label", on ? "Pause the animation" : "Play the animation");
  };
  words.forEach((w) => w.addEventListener("click", () => { setAuto(false); show(w.dataset.mode); }));
  if (!calm) {
    pause.hidden = false;
    flow.dataset.step = 0; // the first example starts empty, not finished
    pause.addEventListener("click", () => {
      setAuto(!auto);
      if (auto) return show(flow.dataset.mode);
      timers.forEach(clearTimeout);
      flow.dataset.step = 3;
    });
    // Starts when the picture comes into view and rests while it is off screen.
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting === seen) return;
      seen = e.isIntersecting;
      if (!auto) return;
      hero.classList.toggle("playing", seen);
      if (seen) show(flow.dataset.mode);
      else timers.forEach(clearTimeout);
    }, { threshold: 0.25 }).observe(flow);
  }

  /* ---------- tonight's moon ---------- */
  const DAY = 864e5;
  const rad = Math.PI / 180;
  /** Time of new moon k (whole number) or full moon (k + .5) after January 2000: Meeus, Astronomical Algorithms, ch. 49. */
  const moonAt = (k) => {
    const T = k / 1236.85;
    const E = 1 - 0.002516 * T;
    const M = (2.5534 + 29.1053567 * k) * rad;
    const A = (201.5643 + 385.81693528 * k + 0.0107582 * T * T) * rad;
    const F = (160.7108 + 390.67050284 * k - 0.0016118 * T * T) * rad;
    const full = k % 1 !== 0;
    const c = full ? [-0.40614, 0.17302, 0.01614, 0.01043, 0.00734, -0.00515, 0.00209] : [-0.4072, 0.17241, 0.01608, 0.01039, 0.00739, -0.00514, 0.00208];
    const jde = 2451550.09766 + 29.530588861 * k + 0.00015437 * T * T + c[0] * Math.sin(A) + c[1] * E * Math.sin(M) + c[2] * Math.sin(2 * A) + c[3] * Math.sin(2 * F) + c[4] * E * Math.sin(A - M) + c[5] * E * Math.sin(A + M) + c[6] * E * E * Math.sin(2 * M);
    return (jde - 2440587.5) * DAY - 70000; // the clock runs about 70 seconds behind dynamical time
  };
  /** 0 new, .5 full, 1 new again; and the time of the next full moon. */
  const moon = (now) => {
    let k = Math.floor((now - Date.UTC(2000, 0, 6)) / DAY / 29.530588861) + 1;
    while (moonAt(k) > now) k--;
    const [a, b, c] = [moonAt(k), moonAt(k + 0.5), moonAt(k + 1)];
    return { phase: now < b ? ((now - a) / (b - a)) / 2 : 0.5 + (now - b) / (c - b) / 2, full: now < b ? b : moonAt(k + 1.5) };
  };
  /** The lit part of a moon of radius 50, as seen from Kolkata: it grows from the right and leaves from the right. */
  const lit = (p) => {
    const w = Math.max(0.01, Math.abs(Math.cos(2 * Math.PI * p)) * 50).toFixed(2);
    const limb = p < 0.5 ? 1 : 0;
    const edge = p < 0.25 || (p >= 0.5 && p < 0.75) ? 0 : 1;
    return `M0-50A50 50 0 0 ${limb} 0 50A${w} 50 0 0 ${edge} 0-50Z`;
  };
  window.pdMoon = moon; // for checks

  const night = $(".tonight");
  const { phase, full } = moon(Date.now());
  const path = $(".lit", night);
  const inKolkata = (t, o) => new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", ...o }).format(t);
  const day = (t) => inKolkata(t, { day: "numeric", month: "long" });
  const lightNow = Math.round(((1 - Math.cos(2 * Math.PI * phase)) / 2) * 100);
  $(".next", night).textContent = day(full) === day(Date.now()) ? "And tonight there is one." : `This is tonight's moon. The next full one is on ${day(full).replace(" ", "\u00a0")}.`;
  $(".moon", night).setAttribute("aria-label", `The moon tonight, ${lightNow}% lit`);
  path.setAttribute("d", lit(phase));
  if (!calm) {
    // It moves from new to tonight's phase once, when it is first seen.
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const len = 900 + 1300 * phase;
      const step = (t) => {
        const x = Math.min(1, (t - t0) / len);
        path.setAttribute("d", lit(phase * (1 - (1 - x) ** 3)));
        if (x < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(night);
  }

  /* ---------- Kolkata time and the year ---------- */
  const clock = $(".clock");
  const tick = () => ($("time", clock).textContent = inKolkata(Date.now(), { hour: "numeric", minute: "2-digit", hour12: true }));
  tick();
  clock.hidden = false;
  setInterval(tick, 20000);
  $(".yr").textContent = new Date().getFullYear();
})();
