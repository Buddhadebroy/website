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

/*
 * Phone menu: the HTML menu has an icon in front of each link and group name. They are the icons of the same links and
 * of the tabs in the mega panels (which are in the page, in the desktop header), so they are copied from there.
 */
(function () {
  var panels = document.querySelectorAll("#ast-desktop-header .kit-mega-panel");
  var menu = document.querySelector("#ast-mobile-header .main-header-menu");
  if (!panels.length || !menu) return;
  var icons = {};
  panels.forEach(function (panel) {
    panel.querySelectorAll("a[href] svg").forEach(function (svg) {
      var path = svg.closest("a").pathname;
      if (!icons[path]) icons[path] = svg;
    });
  });
  function copy(svg, cls) {
    var c = svg.cloneNode(true);
    c.removeAttribute("width");
    c.removeAttribute("height");
    c.setAttribute("class", cls);
    c.setAttribute("aria-hidden", "true");
    return c;
  }
  // Group names: the tab of that name, or for "Features" the sparkles icon.
  var tabs = [].slice.call(document.querySelectorAll("#ast-desktop-header .vp-rail-btn"));
  function groupIcon(name) {
    for (var i = 0; i < tabs.length; i++) {
      if (tabs[i].textContent.trim().indexOf(name) === 0 && tabs[i].querySelector("svg")) return tabs[i].querySelector("svg");
    }
    return document.querySelector("#ast-desktop-header .kit-mega-panel svg.lucide-sparkles");
  }
  menu.querySelectorAll(".sub-menu > .menu-item").forEach(function (item) {
    var link = item.querySelector(":scope > .menu-link");
    if (!link) return;
    var svg = icons[link.pathname];
    if (svg && !link.querySelector(".vp-mi")) link.insertBefore(copy(svg, "vp-mi"), link.firstChild);
    var name = getComputedStyle(item, "::before").content;
    if (!name || name === "none" || name === "normal" || item.querySelector(":scope > .vp-mgi")) return;
    var group = groupIcon(name.replace(/^"|"$/g, "").replace(/\\(.)/g, "$1"));
    if (group) item.insertBefore(copy(group, "vp-mgi"), item.firstChild);
  });
})();

/* Phone menu: like the HTML one, opening a group keeps the other open groups open (Astra closes them). */
(function () {
  var menu = document.querySelector("#ast-mobile-header .main-header-menu");
  if (!menu) return;
  menu.addEventListener(
    "click",
    function (e) {
      var toggle = e.target.closest(".ast-menu-toggle");
      var item = toggle && toggle.parentElement;
      if (!item || item.parentElement !== menu) return;
      var open = [].filter.call(menu.children, function (li) {
        return li !== item && li.classList.contains("ast-submenu-expanded");
      });
      setTimeout(function () {
        open.forEach(function (li) {
          var sub = li.querySelector(":scope > .sub-menu");
          li.classList.add("ast-submenu-expanded");
          if (sub) sub.style.display = "block";
          li.querySelector(":scope > .ast-menu-toggle").setAttribute("aria-expanded", "true");
        });
      });
    },
    true
  );
})();

/*
 * Docs, "On this page": a heading that is hidden in the editor (Kadence/block visibility) is still in BetterDocs' contents list,
 * its link goes nowhere, and BetterDocs marks it as the section being read all the time. Such headings leave the list.
 * BetterDocs copies the list into the left column when it starts, so this also runs once everything is loaded.
 */
(function () {
  if (!document.body.classList.contains("single-docs")) return;
  function clean() {
    document.querySelectorAll(".betterdocs-content .betterdocs-content-heading[id]").forEach(function (h) {
      if (h.getClientRects().length) return;
      document.querySelectorAll('.betterdocs-toc .toc-list a[href="#' + h.id + '"]').forEach(function (a) {
        var li = a.closest("li");
        if (li && !li.querySelector("ul, ol")) li.remove();
      });
      h.classList.remove("betterdocs-content-heading");
    });
  }
  // The copy in the left column is made later: keep the hidden headings until then.
  if (document.readyState === "complete") clean();
  else window.addEventListener("load", clean);
})();
