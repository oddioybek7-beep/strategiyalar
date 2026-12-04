const $ = id => document.getElementById(id);
const TYPE_LABEL = { bullish: 'Bullish', bearish: 'Bearish', neutral: 'Neytral' };
const TYPE_CLASS = { bullish: 'bull', bearish: 'bear', neutral: 'neutral' };

/* ---------- Statik grafiklar ---------- */
$('heroChart').innerHTML = drawChart(HERO_CANDLES, HERO_OPTS);
$('anatomyChart').innerHTML = drawAnatomy();
$('obBull').innerHTML = drawChart(OB_CANDLES, OB_OPTS);
$('obBear').innerHTML = drawChart(mirrorCandles(OB_CANDLES), mirrorOpts(OB_OPTS));
$('fvgBull').innerHTML = drawChart(FVG_CANDLES, FVG_OPTS);
$('fvgBear').innerHTML = drawChart(mirrorCandles(FVG_CANDLES), mirrorOpts(FVG_OPTS));
$('comboChart').innerHTML = drawChart(COMBO_CANDLES, COMBO_OPTS);

/* ---------- Sham patternlari ---------- */
function renderPatterns(filter = 'all') {
  $('patternGrid').innerHTML = PATTERNS
    .filter(p => filter === 'all' || p.type === filter)
    .map(p => `
      <article class="panel pcard">
        <div class="pcard-head">
          <div><h4>${p.name}</h4><span class="en">${p.en}</span></div>
          <span class="tag ${TYPE_CLASS[p.type]}">${TYPE_LABEL[p.type]}</span>
        </div>
        <div class="chart-box">${drawChart(p.candles, { h: 170, highlight: p.hl })}</div>
        <p>${p.desc}</p>
        <div class="signal">Signal: <b>${p.signal}</b></div>
      </article>`)
    .join('');
}
renderPatterns();

$('patternFilters').addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  document.querySelectorAll('#patternFilters .chip').forEach(c => c.classList.toggle('active', c === btn));
  renderPatterns(btn.dataset.f);
});

/* ---------- Tekshiruv ro'yxati ---------- */
const CHECK_KEY = 'strategiyalar-checklist';
let checked = JSON.parse(localStorage.getItem(CHECK_KEY) || '[]');

function renderChecklist() {
  $('checklist').innerHTML = CHECKLIST.map((t, i) =>
    `<label><input type="checkbox" data-i="${i}" ${checked.includes(i) ? 'checked' : ''}> ${t}</label>`).join('');
  updateCheck();
}
function updateCheck() {
  const pct = Math.round(checked.length / CHECKLIST.length * 100);
  $('checkBar').style.width = pct + '%';
  const st = $('checkStatus');
  if (checked.length === CHECKLIST.length) {
    st.textContent = '✅ Barcha shartlar bajarildi — setap tayyor!';
    st.style.color = 'var(--bull)';
  } else {
    st.textContent = `${checked.length} / ${CHECKLIST.length} shart bajarildi — hali kirmang.`;
    st.style.color = checked.length >= CHECKLIST.length - 2 ? 'var(--accent)' : 'var(--muted)';
  }
  localStorage.setItem(CHECK_KEY, JSON.stringify(checked));
}
$('checklist').addEventListener('change', e => {
  const i = +e.target.dataset.i;
  checked = e.target.checked ? [...checked, i] : checked.filter(x => x !== i);
  updateCheck();
});
$('checkReset').addEventListener('click', () => { checked = []; renderChecklist(); });
renderChecklist();

/* ---------- Pozitsiya kalkulyatori ---------- */
function fmt(n, d = 2) {
  return Number.isFinite(n) ? n.toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: 0 }) : '—';
}
function calc() {
  const bal = +$('cBal').value, risk = +$('cRisk').value;
  const entry = +$('cEntry').value, sl = +$('cSL').value, rr = +$('cRR').value;
  const type = $('cType').value;
  const dist = Math.abs(entry - sl);
  const riskMoney = bal * risk / 100;
  const out = $('calcOut');

  if (!bal || !entry || !sl || !dist) {
    out.innerHTML = '<div class="warn">Iltimos, balans, kirish va stop loss narxlarini to\'g\'ri kiriting.</div>';
    return;
  }

  const isBuy = entry > sl;
  const tp = isBuy ? entry + dist * rr : entry - dist * rr;
  const units = riskMoney / dist;
  const decimals = entry < 10 ? 5 : 2;

  let sizeLabel, sizeVal;
  if (type === 'forex') { sizeLabel = 'Lot hajmi'; sizeVal = fmt(units / 100000, 2) + ' lot'; }
  else if (type === 'gold') { sizeLabel = 'Lot hajmi'; sizeVal = fmt(units / 100, 2) + ' lot'; }
  else { sizeLabel = 'Pozitsiya hajmi'; sizeVal = fmt(units, 4) + ' dona'; }

  const pipInfo = type === 'forex'
    ? `<div class="stat"><span>SL masofasi</span><b>${fmt(dist * (entry > 20 ? 100 : 10000), 1)} pip</b></div>`
    : `<div class="stat"><span>SL masofasi</span><b>${fmt(dist, decimals)}</b></div>`;

  out.innerHTML = `
    <div class="stat big"><span>${sizeLabel}</span><b>${sizeVal}</b></div>
    <div class="stat"><span>Yo'nalish</span><b style="color:${isBuy ? 'var(--bull)' : 'var(--bear)'}">${isBuy ? 'BUY ▲' : 'SELL ▼'}</b></div>
    <div class="stat"><span>Risk summasi</span><b>$${fmt(riskMoney)}</b></div>
    ${pipInfo}
    <div class="stat"><span>Take Profit narxi</span><b>${fmt(tp, decimals)}</b></div>
    <div class="stat"><span>Kutilayotgan foyda</span><b style="color:var(--bull)">$${fmt(riskMoney * rr)}</b></div>
    <div class="stat"><span>Pozitsiya qiymati</span><b>$${fmt(units * entry)}</b></div>
    ${risk > 2 ? '<div class="warn">⚠️ Risk 2% dan yuqori — bu xavfli!</div>' : ''}`;
}
document.querySelectorAll('#calc input, #calc select').forEach(el => el.addEventListener('input', calc));
calc();

/* ---------- Mashq (viktorina) ---------- */
let score = 0, total = 0, current = null;

function shuffle(a) { return a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]); }

function nextQuestion() {
  let p;
  do { p = PATTERNS[Math.floor(Math.random() * PATTERNS.length)]; } while (p === current && PATTERNS.length > 1);
  current = p;
  const wrong = shuffle(PATTERNS.filter(x => x !== p)).slice(0, 3);
  const opts = shuffle([p, ...wrong]);
  $('qChart').innerHTML = drawChart(p.candles, { h: 190, highlight: p.hl });
  $('qMsg').textContent = '';
  $('qOpts').innerHTML = opts.map(o => `<button data-n="${o.en}">${o.name}</button>`).join('');
}

$('qOpts').addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn || btn.disabled) return;
  total++;
  const ok = btn.dataset.n === current.en;
  if (ok) score++;
  document.querySelectorAll('#qOpts button').forEach(b => {
    b.disabled = true;
    if (b.dataset.n === current.en) b.classList.add('ok');
  });
  if (!ok) btn.classList.add('no');
  $('qMsg').innerHTML = ok
    ? `<span style="color:var(--bull)">✅ To'g'ri! ${current.name} — ${current.signal}</span>`
    : `<span style="color:var(--bear)">❌ Noto'g'ri. To'g'ri javob: ${current.name} (${current.en})</span>`;
  $('qScore').textContent = score;
  $('qTotal').textContent = total;
});
$('qNext').addEventListener('click', nextQuestion);
nextQuestion();

/* Mobil menyu: havola bosilganda yopish */
document.querySelectorAll('.nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('nav-open')));
