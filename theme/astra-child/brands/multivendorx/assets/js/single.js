/* js/single.js */
/* Single blog post: table of contents highlight and reading progress (from blog-predictive-analytics.html). */
(function(){
  var sections = Array.prototype.slice.call(document.querySelectorAll('.bp-prose [id]'));
  var links = Array.prototype.slice.call(document.querySelectorAll('.bp-toc a'));
  var bar = document.getElementById('bpProgress');
  var article = document.querySelector('.bp-prose');
  function onScroll(){
    if (article && bar) {
      var rect = article.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var passed = -rect.top;
      var pct = total > 0 ? Math.min(100, Math.max(0, (passed / total) * 100)) : 0;
      bar.style.width = pct + '%';
    }
    var current = null;
    sections.forEach(function(s){ if (s.getBoundingClientRect().top < 140) current = s.id; });
    links.forEach(function(a){ a.classList.toggle('on', current && a.getAttribute('href') === '#' + current); });
  }
  document.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

;