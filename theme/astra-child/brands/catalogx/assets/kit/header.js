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
  }
})();
