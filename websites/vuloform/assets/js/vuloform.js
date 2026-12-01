(function () {
  document.documentElement.classList.add("js");

  // mobile drawer
  var burger = document.querySelector(".burger");
  var drawer = document.querySelector(".drawer");
  if (burger && drawer) {
    burger.addEventListener("click", function () {
      drawer.classList.toggle("open");
    });
  }

  // reveal on scroll
  var items = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }

  // FAQ accordion (one open at a time)
  document.querySelectorAll(".acc-q").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".acc-item");
      var open = item.classList.contains("is-open");
      item.parentElement.querySelectorAll(".acc-item").forEach(function (i) {
        i.classList.remove("is-open");
      });
      if (!open) item.classList.add("is-open");
    });
  });

  // generic tabs (.tab-list button[data-tab] + .tab-pane[data-pane])
  document.querySelectorAll(".tab-list").forEach(function (list) {
    var buttons = list.querySelectorAll("button[data-tab]");
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        buttons.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        var target = btn.getAttribute("data-tab");
        var panes = list.parentElement.querySelectorAll(".tab-pane[data-pane]");
        panes.forEach(function (p) {
          p.classList.toggle("is-active", p.getAttribute("data-pane") === target);
        });
      });
    });
  });

  // blog category filter
  var filterBar = document.querySelector(".blog-filter");
  if (filterBar) {
    var cards = document.querySelectorAll(".post-card");
    filterBar.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBar.querySelectorAll("button").forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");
        var f = btn.getAttribute("data-f");
        cards.forEach(function (c) {
          c.style.display = f === "all" || c.getAttribute("data-cat") === f ? "" : "none";
        });
      });
    });
  }
})();
