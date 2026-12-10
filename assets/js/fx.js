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

  // About 제목: 글자가 하나씩 기울어진 채 올라옴
  var lts = document.querySelectorAll('.ab-hero h2, .ab-block h3');
  lts.forEach(function (h) {
    var i = 0;
    h.innerHTML = h.textContent.trim().split(' ').map(function (w) {
      return '<span class="wd">' + w.split('').map(function (c) { return '<span class="lt" style="--i:' + (i++) + '">' + c + '</span>'; }).join('') + '</span>';
    }).join(' ');
    h.classList.add('lt-anim');
  });

  // 메인 문장 드래그: Yewon 커서가 직접 끄는 것처럼
  document.querySelectorAll('.hero .sel').forEach(function (s) {
    var p = document.createElement('span');
    p.className = 'ptr'; p.setAttribute('aria-hidden', 'true');
    p.innerHTML = '<svg viewBox="0 0 16 20" width="18" height="22"><path d="M1 1v15.5l4.2-4 2.9 6.6 2.6-1.1-2.9-6.5H14z" fill="#fff" stroke="#111" stroke-width="1.4" stroke-linejoin="round"/></svg><b>Yewon</b>';
    s.appendChild(p);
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
  lts.forEach(function (h) { io.observe(h); });
})();
