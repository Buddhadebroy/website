/* Home 2: the camera over the canvas, and the services list that follows the pictures. */
(function () {
  "use strict";
  var all = tm.all, cam = document.querySelector(".cam"), world = cam.querySelector(".world"), cur = cam.querySelector(".cur"), tabs = all(".tab");
  var stops = ["", "mvx", "dc", "tgp"], at = 0, timer, visible = false, picked = false, view = { x: 0, y: 0, k: 1 };
  var paint = function () { world.style.transform = "translate(" + view.x + "px," + view.y + "px) scale(" + view.k + ")"; };
  /* "" shows the whole canvas, a name flies to that website */
  var fly = function (name) {
    var W = cam.clientWidth, H = cam.clientHeight, bd = name && cam.querySelector('[data-bd="' + name + '"]');
    if (bd) {
      view.k = Math.min(W * .84 / bd.offsetWidth, (H - 40) / bd.offsetHeight);
      if (W < 640) view.k = W * .92 / bd.offsetWidth;
      view.x = W / 2 - (bd.offsetLeft + bd.offsetWidth / 2) * view.k;
      view.y = (W < 640 ? 34 : Math.max(28, H * .07)) - bd.offsetTop * view.k;
      cur.style.transform = "translate(" + (W * .9) + "px," + (H * .62) + "px)";
    } else {
      view.k = Math.min(W * .93 / 3780, H * .8 / 1390);
      if (W < 640) view.k = H * .74 / 1390;
      view.x = W < 640 ? 16 : (W - 3780 * view.k) / 2;
      view.y = (H - 1390 * view.k) / 2 + 246 * view.k;
      cur.style.transform = "translate(" + (W * .345) + "px," + (H * .8) + "px)";
    }
    paint();
    cam.classList.toggle("zoom", !!bd);
    all(".bd-main").forEach(function (b) { b.classList.toggle("on", b === bd); });
    tabs.forEach(function (t) { t.classList.toggle("on", t.getAttribute("data-tab") === name); });
  };
  var play = function () {
    clearTimeout(timer);
    if (visible && !picked && !tm.still) timer = setTimeout(function () { at = (at + 1) % stops.length; fly(stops[at]); play(); }, at ? 4600 : 3000);
  };
  tabs.forEach(function (t) { t.querySelector("button").addEventListener("click", function () { picked = true; clearTimeout(timer); fly(t.getAttribute("data-tab")); }); });
  cam.querySelector(".all").addEventListener("click", function () { picked = true; clearTimeout(timer); fly(""); });
  /* drag to look around */
  var from = null;
  cam.addEventListener("pointerdown", function (e) { if (e.button || e.target.closest("button")) return; from = { x: e.clientX - view.x, y: e.clientY - view.y, sx: e.clientX }; });
  addEventListener("pointermove", function (e) {
    if (!from) return;
    if (!cam.classList.contains("drag") && Math.abs(e.clientX - from.sx) < 4) return;
    picked = true; clearTimeout(timer); cam.classList.add("drag", "zoom");
    view.x = e.clientX - from.x; if (e.pointerType === "mouse") view.y = e.clientY - from.y;
    paint();
  });
  ["pointerup", "pointercancel"].forEach(function (n) { addEventListener(n, function () { from = null; cam.classList.remove("drag"); }); });
  addEventListener("resize", function () { if (!picked) fly(stops[at]); });
  new IntersectionObserver(function (es) { visible = es[0].isIntersecting; play(); }, { threshold: .3 }).observe(cam);
  world.style.transition = "none"; fly(""); world.offsetWidth; world.style.transition = "";

  /* services: the list follows the picture in the middle of the screen */
  var items = all(".sync li"), figs = all(".figs figure");
  var pick = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) items.forEach(function (li, n) { li.classList.toggle("on", n === figs.indexOf(e.target)); }); });
  }, { rootMargin: "-48% 0px -48% 0px" });
  figs.forEach(function (f) { pick.observe(f); });
  items.forEach(function (li, n) { li.querySelector("button").addEventListener("click", function () { figs[n].scrollIntoView({ block: "center", behavior: tm.still ? "auto" : "smooth" }); }); });
})();
