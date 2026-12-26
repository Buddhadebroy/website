/*
 * Mega menus in Astra's desktop menu (inc/header.php): open on hover or keyboard focus, and on click for items that
 * link to "#"; close on Escape, outside clicks, or when the pointer leaves. Adds "scrolled" to the header once the
 * page scrolls (the site CSS may style it).
 */
(function () {
  var items = Array.prototype.slice.call(document.querySelectorAll("#ast-desktop-header .kit-has-mega"));

  function linkOf(li) {
    return li.querySelector(":scope > a");
  }
  function setOpen(li, open) {
    li.classList.toggle("open", open);
    var a = linkOf(li);
    if (a) a.setAttribute("aria-expanded", open ? "true" : "false");
  }
  function closeAll(except) {
    items.forEach(function (li) {
      if (li !== except) setOpen(li, false);
    });
  }

  items.forEach(function (li) {
    var timer;
    var a = linkOf(li);
    if (a) a.setAttribute("aria-haspopup", "true");
    setOpen(li, false);
    function open() {
      clearTimeout(timer);
      closeAll(li);
      setOpen(li, true);
    }
    li.addEventListener("mouseenter", open);
    li.addEventListener("mouseleave", function () {
      timer = setTimeout(function () {
        setOpen(li, false);
      }, 180);
    });
    li.addEventListener("focusin", open);
    li.addEventListener("focusout", function (e) {
      if (!li.contains(e.relatedTarget)) setOpen(li, false);
    });
    if (a) {
      a.addEventListener("click", function (e) {
        var href = a.getAttribute("href");
        if (!href || href === "#") {
          e.preventDefault();
          if (li.classList.contains("open")) setOpen(li, false);
          else open();
        }
      });
    }
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest || !e.target.closest(".kit-has-mega")) closeAll();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeAll();
  });

  var header = document.getElementById("masthead");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("scrolled", window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    underHeader(header);
  }

  /*
   * A sticky header with a see-through background sits on its own white strip at the top of the page, so the first
   * section's background (a hero glow, a gradient) stops in a hard line under the header. The first full-width
   * section is moved up under the header instead: its top padding grows by the header's height, so its content
   * stays where it was, and its background now runs behind the header. Not on blog posts (single-post.css).
   */
  function underHeader(header) {
    var body = document.body;
    if (body.classList.contains("kit-single") || body.classList.contains("single-post")) return;
    var cs = getComputedStyle(header);
    if (!/sticky|fixed/.test(cs.position) || alphaOf(cs.backgroundColor) >= 1) return;
    var content = document.querySelector(".site-content .entry-content");
    var first = content && content.firstElementChild;
    if (!first || !first.matches(".kb-row-layout-wrap, .alignfull, .wp-block-cover")) return;
    if (cs.zIndex === "auto") header.style.zIndex = "99";
    var pad = parseFloat(getComputedStyle(first).paddingTop) || 0;
    function place() {
      var h = header.offsetHeight;
      // !important: the kit sets the row's own padding to 0 !important (Kadence pads its inner wrap).
      first.style.setProperty("margin-top", -h + "px", "important");
      first.style.setProperty("padding-top", pad + h + "px", "important");
    }
    place();
    body.classList.add("kit-under-header");
    if (window.ResizeObserver) new ResizeObserver(place).observe(header);
    else window.addEventListener("resize", place);
  }
  function alphaOf(color) {
    if (!color || color === "transparent") return 0;
    var slash = color.split("/")[1];
    if (slash) return parseFloat(slash);
    var n = color.match(/[\d.]+/g);
    return n && n.length > 3 ? parseFloat(n[3]) : 1;
  }
})();
