/*
 * Mega menus: the tabs in the left column (Solutions, For, Use cases …) show their own links, with the white box behind
 * the active tab, and a soft highlight follows the link under the pointer. (The old site's header script did this, but
 * it needs the old header's markup.) Events are handled on the header, so it does not matter when the panels are added.
 */
(function () {
  var header = document.getElementById("ast-desktop-header");
  if (!header) return;
  var timer;

  /** Puts a box (position:absolute, in the same list) behind an element. */
  function moveTo(box, el, wide) {
    if (!box || !box.offsetParent) return;
    var from = box.offsetParent.getBoundingClientRect();
    var to = el.getBoundingClientRect();
    var first = !box.classList.contains("is-on");
    if (first) box.style.transition = "none";
    box.style.transform = "translate(" + (wide ? to.left - from.left : 0) + "px," + (to.top - from.top) + "px)";
    if (wide) box.style.width = to.width + "px";
    box.style.height = to.height + "px";
    if (first) {
      void box.offsetWidth;
      box.style.transition = "";
    }
    box.classList.add("is-on");
  }

  function clearRows(panel) {
    panel.querySelectorAll(".vp-row.is-on, .vp-row-hl.is-on").forEach(function (x) {
      x.classList.remove("is-on");
    });
  }

  function showTab(btn) {
    var panel = btn.closest(".kit-mega-panel");
    if (!panel) return;
    var tabs = Array.prototype.slice.call(panel.querySelectorAll(".vp-rail-btn"));
    var lists = Array.prototype.slice.call(panel.querySelectorAll(".vp-cat"));
    tabs.forEach(function (b) {
      b.classList.toggle("is-on", b === btn);
      b.setAttribute("aria-expanded", b === btn ? "true" : "false");
    });
    var id = btn.getAttribute("data-vp-cat");
    var list = lists.filter(function (l) { return id && l.getAttribute("data-vp-panel") === id; })[0] || lists[tabs.indexOf(btn)];
    lists.forEach(function (l) {
      l.classList.toggle("is-active", l === list);
    });
    moveTo(panel.querySelector(".vp-rail-pill"), btn, false);
    clearRows(panel);
  }

  function highlight(row) {
    var list = row.closest(".vp-rows");
    clearRows(row.closest(".kit-mega-panel"));
    row.classList.add("is-on");
    if (list) moveTo(list.querySelector(".vp-row-hl"), row, true);
  }

  header.addEventListener("mouseover", function (e) {
    var btn = e.target.closest(".vp-rail-btn");
    clearTimeout(timer);
    if (btn) {
      // A short delay, so moving the pointer diagonally to a link does not change the tab.
      if (!btn.classList.contains("is-on")) timer = setTimeout(showTab, 90, btn);
      return;
    }
    var row = e.target.closest(".kit-mega-panel .vp-row");
    if (row && !row.classList.contains("is-on")) highlight(row);
  });
  header.addEventListener("focusin", function (e) {
    var btn = e.target.closest(".vp-rail-btn");
    var row = e.target.closest(".kit-mega-panel .vp-row");
    if (btn && !btn.classList.contains("is-on")) showTab(btn);
    if (row) highlight(row);
  });
  header.addEventListener("click", function (e) {
    var btn = e.target.closest(".vp-rail-btn");
    if (btn) showTab(btn);
  });

  // Opening a menu: the box goes behind the tab that is on.
  header.querySelectorAll(".kit-has-mega").forEach(function (item) {
    ["mouseenter", "focusin"].forEach(function (type) {
      item.addEventListener(type, function () {
        requestAnimationFrame(function () {
          var on = item.querySelector(".vp-rail-btn.is-on");
          if (on) moveTo(item.querySelector(".vp-rail-pill"), on, false);
        });
      });
    });
    item.addEventListener("mouseleave", function () {
      clearTimeout(timer);
      clearRows(item);
    });
  });
})();
