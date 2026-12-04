/* Barcha sahifalar uchun umumiy menyu, mundarija va pastki navigatsiya */
const PAGES = [
  { href: 'index.html', title: 'Bosh sahifa', icon: '🏠', nav: false },
  { href: 'shamlar.html', title: 'Yapon shamlari', icon: '🕯️',
    desc: "Sham tuzilishi, psixologiyasi va 29 ta burilish va davom etish patterni — har biri uchun savdo qoidalari bilan." },
  { href: 'orderblock.html', title: 'Order Block', icon: '🧱',
    desc: "Bozor strukturasi (BOS, CHoCH), Order Block turlari, Breaker, Premium/Discount va kirish modellari." },
  { href: 'fvg.html', title: 'FVG', icon: '⚡',
    desc: "Fair Value Gap, Consequent Encroachment, Inverse FVG, BPR, Volume Imbalance va Opening Gap." },
  { href: 'manipulyatsiya.html', title: 'Bank manipulyatsiyasi', icon: '🏦',
    desc: "Banklar likvidlikni qanday yig'adi: Stop hunt, Judas swing, AMD (Power of 3), Wyckoff va sessiyalar." },
  { href: 'strategiya.html', title: 'Kombinatsiya', icon: '🎯',
    desc: "Barcha tushunchalarni birlashtirgan 3 ta tayyor savdo modeli, top-down tahlil va tekshiruv ro'yxati." },
  { href: 'risk.html', title: 'Risk menejment', icon: '🛡️',
    desc: "Pozitsiya hajmi kalkulyatori, kutilgan natija (expectancy), drawdown, psixologiya va savdo jurnali." },
  { href: 'mashq.html', title: 'Mashq', icon: '🧠',
    desc: "Grafikdagi patternni topish va nazariy bilim testi — o'zingizni sinab ko'ring." },
];

(function () {
  const file = location.pathname.split('/').pop() || 'index.html';
  const idx = Math.max(0, PAGES.findIndex(p => p.href === file));

  // Header
  const header = document.getElementById('header');
  if (header) {
    header.outerHTML = `
    <header class="topbar">
      <div class="container topbar-inner">
        <a href="index.html" class="logo">📈 Strategiyalar</a>
        <button class="menu-btn" aria-label="Menyu" onclick="document.body.classList.toggle('nav-open')">☰</button>
        <nav class="nav">
          ${PAGES.filter(p => p.nav !== false).map(p =>
            `<a href="${p.href}" class="${p.href === file ? 'active' : ''}">${p.icon} ${p.title}</a>`).join('')}
        </nav>
      </div>
    </header>`;
  }

  // Mundarija (sahifadagi h2 sarlavhalardan)
  const toc = document.getElementById('toc');
  if (toc) {
    const heads = [...document.querySelectorAll('.content h2[id]')];
    toc.innerHTML = `<div class="toc-title">Mundarija</div>` +
      heads.map(h => `<a href="#${h.id}">${h.textContent}</a>`).join('');
    const links = [...toc.querySelectorAll('a')];
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    heads.forEach(h => obs.observe(h));
  }

  // Oldingi / keyingi sahifa + footer
  const footer = document.getElementById('footer');
  if (footer) {
    const prev = idx > 0 ? PAGES[idx - 1] : null;
    const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;
    const pager = idx === 0 ? '' : `
      <div class="container pager">
        ${prev ? `<a href="${prev.href}" class="pager-link"><span>← Oldingi</span><b>${prev.icon} ${prev.title}</b></a>` : '<span></span>'}
        ${next ? `<a href="${next.href}" class="pager-link next"><span>Keyingi →</span><b>${next.icon} ${next.title}</b></a>` : '<span></span>'}
      </div>`;
    footer.outerHTML = pager + `
    <footer class="footer">
      <div class="container">
        <p>⚠️ <b>Ogohlantirish:</b> ushbu sayt faqat ta'limiy maqsadda. Bu moliyaviy maslahat emas. Treyding yuqori xavfga ega — yo'qotishga tayyor bo'lmagan mablag' bilan savdo qilmang.</p>
        <p class="muted">© 2026 Strategiyalar · <a href="index.html">Bosh sahifa</a></p>
      </div>
    </footer>`;
  }

  document.addEventListener('click', e => {
    if (e.target.closest('.nav a')) document.body.classList.remove('nav-open');
  });
})();

/* Grafiklarni data-chart atributi orqali chizish:
   <div class="chart-box" data-chart="OB_BULL"></div>  ->  CHARTS.OB_BULL = [candles, opts] */
function renderCharts() {
  document.querySelectorAll('[data-chart]').forEach(el => {
    const def = (typeof CHARTS !== 'undefined' ? CHARTS : {})[el.dataset.chart];
    if (def) el.innerHTML = drawChart(def[0], def[1] || {});
  });
}
