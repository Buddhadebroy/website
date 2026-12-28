/* Home 5: a chosen goal rearranges the board; plus the clock, the year slider and the client quotes. */
(function () {
  "use strict";
  var all = tm.all, board = document.querySelector(".board"), chips = all(".chips button");
  all(".tile", board).forEach(function (t, n) { t.style.setProperty("--n", Math.min(n, 9)); });
  /* the opening animation is over: without it the tiles do not start again after a rearrange */
  setTimeout(function () { all(".tile", board).forEach(function (t) { t.style.animation = "none"; }); }, 1700);

  var choose = function (goal) {
    if (board.getAttribute("data-goal") === goal) goal = "all";
    var apply = function () {
      board.setAttribute("data-goal", goal);
      chips.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-goal") === goal)); });
      all(".ans p").forEach(function (p) { p.hidden = p.getAttribute("data-for") !== goal; });
      document.querySelector(".more").hidden = goal === "all";
    };
    if (document.startViewTransition && !tm.still) document.startViewTransition(apply); else apply();
  };
  all("button[data-goal]").forEach(function (b) { b.addEventListener("click", function () { var g = b.getAttribute("data-goal"); choose(g); if (g === "all") chips[0].focus({ preventScroll: true }); }); });

  /* the time in Kolkata (UTC+5:30, no daylight saving) */
  var hands = all(".dial u");
  var tick = function () {
    var t = new Date(Date.now() + 330 * 60000), s = t.getUTCSeconds(), m = t.getUTCMinutes() + s / 60, h = t.getUTCHours() % 12 + m / 60;
    [h * 30, m * 6, s * 6].forEach(function (d, n) { hands[n].style.setProperty("--r", d.toFixed(1) + "deg"); });
  };
  tick(); setInterval(tick, 1000);

  var years = all(".hist li"), range = document.querySelector(".hist input");
  range.addEventListener("input", function () { years.forEach(function (li, n) { li.hidden = n !== +range.value; }); range.setAttribute("aria-valuetext", years[+range.value].firstElementChild.textContent); });

  var quotes = all(".quote figure");
  document.querySelector(".nxt").addEventListener("click", function () { quotes.forEach(function (q) { q.hidden = !q.hidden; }); });
})();
