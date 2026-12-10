(function () {
  var d = document.documentElement;
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !('IntersectionObserver' in window)) return;
  d.classList.add('fx');

  // About 소개 문장: 단어별로 나눠 차례로 진하게
  document.querySelectorAll('.ab-lede').forEach(function (p) {
    var words = p.textContent.trim().split(/\s+/);
    p.innerHTML = words.map(function (w, i) { return '<span class="w" style="--i:' + i + '">' + w + '</span>'; }).join(' ');
    p.classList.add('words');
  });

  // 스크롤하면 아래에서 떠오르는 요소
  var sel = '.sec-head, .filters, .card, .ab-hero, .ab-row, .career, .skills li, .ab-block header, .kit li, .awd li, .foot-wrap h2, .contact, .p-sec, .key';
  var items = document.querySelectorAll(sel);
  items.forEach(function (el) {
    el.classList.add('rv');
    if (el.classList.contains('card')) {
      var i = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--d', (i % 3) * 0.12 + 's');
    }
  });
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  items.forEach(function (el) { io.observe(el); });
  document.querySelectorAll('.ab-lede.words').forEach(function (p) { io.observe(p); });
})();
