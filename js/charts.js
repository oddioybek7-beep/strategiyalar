/* Oddiy SVG sham grafigi chizuvchi.
   Sham formati: [open, high, low, close] */

const COLORS = {
  bull: '#22c55e',
  bear: '#ef4444',
  hl: '#f5b301',
  grid: '#1c2536',
  text: '#c3cad6',
};

function drawChart(candles, opts = {}) {
  const W = opts.w || 340;
  const H = opts.h || 200;
  const padX = 14, padTop = opts.padTop || 18, padBot = 14;
  const right = opts.rightPad || 0;
  const zones = opts.zones || [];
  const lines = opts.lines || [];
  const marks = opts.marks || [];
  const highlight = new Set(opts.highlight || []);
  const n = candles.length;

  let hi = Math.max(...candles.map(c => c[1]));
  let lo = Math.min(...candles.map(c => c[2]));
  zones.forEach(z => { hi = Math.max(hi, z.top); lo = Math.min(lo, z.bot); });
  lines.forEach(l => { hi = Math.max(hi, l.level); lo = Math.min(lo, l.level); });
  const extra = (hi - lo) * 0.06 || 1;
  hi += extra; lo -= extra;
  const range = hi - lo;

  const y = v => padTop + (hi - v) / range * (H - padTop - padBot);
  const step = (W - 2 * padX - right) / n;
  const bw = Math.max(4, Math.min(22, step * 0.6));
  const x = i => padX + step * i + step / 2;

  let s = `<svg class="chart" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`;

  // grid
  for (let g = 1; g < 4; g++) {
    const gy = padTop + (H - padTop - padBot) * g / 4;
    s += `<line x1="0" x2="${W}" y1="${gy}" y2="${gy}" stroke="${COLORS.grid}" stroke-width="1"/>`;
  }

  // zones
  zones.forEach(z => {
    const x1 = x(z.from) - step / 2;
    const x2 = (z.to === undefined ? W - padX : x(z.to) + step / 2);
    const y1 = y(z.top), y2 = y(z.bot);
    s += `<rect x="${x1}" y="${y1}" width="${x2 - x1}" height="${Math.max(1, y2 - y1)}" fill="${z.color}" fill-opacity="0.18" stroke="${z.color}" stroke-opacity="0.6" stroke-width="1" rx="2"/>`;
    if (z.label) {
      const ly = z.labelPos === 'bottom' ? y2 - 4 : y1 + 11;
      const start = z.labelAnchor === 'start';
      s += `<text x="${start ? x1 + 4 : x2 - 4}" y="${ly}" fill="${z.color}" font-size="10" font-weight="700" text-anchor="${start ? 'start' : 'end'}">${z.label}</text>`;
    }
  });

  // vertical separators (sessiyalar)
  (opts.vlines || []).forEach(v => {
    const vx = x(v.i) - step / 2;
    s += `<line x1="${vx}" x2="${vx}" y1="4" y2="${H - 4}" stroke="${v.color || '#4b5a73'}" stroke-width="1" stroke-dasharray="2 3"/>`;
    if (v.label) s += `<text x="${vx + 4}" y="12" fill="${v.color || '#8b97ab'}" font-size="10" font-weight="700">${v.label}</text>`;
  });

  // lines
  lines.forEach(l => {
    const x1 = l.from === undefined ? padX : x(l.from);
    const x2 = l.to === undefined ? W - padX : x(l.to);
    const ly = y(l.level);
    const dash = l.dash === false ? '' : `stroke-dasharray="${l.dash || '4 3'}"`;
    s += `<line x1="${x1}" x2="${x2}" y1="${ly}" y2="${ly}" stroke="${l.color || '#e5e9f0'}" stroke-width="1.3" ${dash}/>`;
    if (l.label) {
      const anchor = l.anchor || 'end';
      const lx = anchor === 'start' ? x1 + 2 : x2;
      const off = l.below ? 12 : -4;
      s += `<text x="${lx}" y="${ly + off}" fill="${l.color || '#e5e9f0'}" font-size="10" font-weight="700" text-anchor="${anchor}">${l.label}</text>`;
    }
  });

  // candles
  candles.forEach((c, i) => {
    const [o, h, l, cl] = c;
    const bull = cl >= o;
    const col = bull ? COLORS.bull : COLORS.bear;
    const cx = x(i);
    const top = y(Math.max(o, cl)), bot = y(Math.min(o, cl));
    const dim = highlight.size && !highlight.has(i) && opts.dimOthers !== false;
    const op = dim ? 0.45 : 1;
    if (highlight.has(i)) {
      s += `<rect x="${cx - bw / 2 - 4}" y="${y(h) - 4}" width="${bw + 8}" height="${y(l) - y(h) + 8}" fill="${COLORS.hl}" fill-opacity="0.12" stroke="${COLORS.hl}" stroke-width="1" stroke-dasharray="3 2" rx="4"/>`;
    }
    s += `<line x1="${cx}" x2="${cx}" y1="${y(h)}" y2="${y(l)}" stroke="${col}" stroke-width="1.5" opacity="${op}"/>`;
    s += `<rect x="${cx - bw / 2}" y="${top}" width="${bw}" height="${Math.max(1.5, bot - top)}" fill="${col}" opacity="${op}" rx="1"/>`;
  });

  // marks (text above / below a candle)
  marks.forEach(m => {
    const c = candles[m.i];
    const cx = x(m.i);
    const above = m.pos !== 'below';
    const yy = above ? y(c[1]) - 8 : y(c[2]) + 16;
    s += `<text x="${cx}" y="${yy}" fill="${m.color || COLORS.hl}" font-size="${m.size || 10}" font-weight="700" text-anchor="middle">${m.text}</text>`;
  });

  s += '</svg>';
  return s;
}

/* Grafikni gorizontal o'q bo'yicha aks ettirish (bullish -> bearish) */
function mirrorCandles(candles, K = 120) {
  return candles.map(([o, h, l, c]) => [K - o, K - l, K - h, K - c]);
}
function mirrorOpts(opts, K = 120) {
  const o = JSON.parse(JSON.stringify(opts));
  (o.zones || []).forEach(z => { const t = z.top; z.top = K - z.bot; z.bot = K - t; });
  (o.lines || []).forEach(l => { l.level = K - l.level; l.below = !l.below; });
  (o.marks || []).forEach(m => { m.pos = m.pos === 'below' ? 'above' : 'below'; });
  return o;
}

/* Sham anatomiyasi rasmi */
function drawAnatomy() {
  const t = COLORS.text;
  const label = (x, y, txt, anchor = 'start') =>
    `<text x="${x}" y="${y}" fill="${t}" font-size="12" text-anchor="${anchor}">${txt}</text>`;
  const pointer = (x1, y1, x2, y2) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#4b5a73" stroke-width="1" stroke-dasharray="3 2"/>`;

  return `<svg class="chart" viewBox="0 0 320 280" xmlns="http://www.w3.org/2000/svg">
    <!-- bullish -->
    <line x1="90" x2="90" y1="30" y2="250" stroke="${COLORS.bull}" stroke-width="2"/>
    <rect x="70" y="75" width="40" height="120" fill="${COLORS.bull}" rx="2"/>
    <text x="90" y="270" fill="${COLORS.bull}" font-size="12" font-weight="700" text-anchor="middle">Bullish</text>
    ${pointer(58, 30, 88, 30)}${label(54, 34, 'High', 'end')}
    ${pointer(58, 75, 68, 75)}${label(54, 79, 'Close', 'end')}
    ${pointer(58, 195, 68, 195)}${label(54, 199, 'Open', 'end')}
    ${pointer(58, 250, 88, 250)}${label(54, 254, 'Low', 'end')}

    <!-- bearish -->
    <line x1="230" x2="230" y1="30" y2="250" stroke="${COLORS.bear}" stroke-width="2"/>
    <rect x="210" y="75" width="40" height="120" fill="${COLORS.bear}" rx="2"/>
    <text x="230" y="270" fill="${COLORS.bear}" font-size="12" font-weight="700" text-anchor="middle">Bearish</text>
    ${pointer(252, 75, 280, 75)}${label(284, 79, 'Open')}
    ${pointer(252, 195, 280, 195)}${label(284, 199, 'Close')}

    <!-- izohlar -->
    ${pointer(112, 52, 208, 52)}<text x="160" y="47" fill="${COLORS.hl}" font-size="11" text-anchor="middle">Yuqori soya</text>
    ${pointer(112, 135, 208, 135)}<text x="160" y="130" fill="${COLORS.hl}" font-size="11" text-anchor="middle">Tana (body)</text>
    ${pointer(112, 222, 208, 222)}<text x="160" y="217" fill="${COLORS.hl}" font-size="11" text-anchor="middle">Pastki soya</text>
  </svg>`.replace(/<!--[\s\S]*?-->/g, '');
}
