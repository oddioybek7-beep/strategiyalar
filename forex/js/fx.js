/* Forex bo'limi: umumiy menyu, footer, sahifalararo navigatsiya, sessiyalar va SVG grafiklar */

const FX_PAGES = [
  { href: "index.html", icon: "🏠", title: "Forex bosh sahifa", short: "Bosh sahifa", desc: "" },
  { href: "asoslar.html", icon: "🌍", title: "Forex asoslari", short: "Asoslar", desc: "Forex nima, qanday ishlaydi, narx nega o'zgaradi, ishtirokchilar, bozor hajmi va tarixi." },
  { href: "juftliklar.html", icon: "💱", title: "Valyuta juftliklari", short: "Juftliklar", desc: "Asosiy, kross va ekzotik juftliklar, ularning xarakteri, volatilligi, korrelyatsiyasi va eng yaxshi savdo vaqti." },
  { href: "sessiyalar.html", icon: "🕐", title: "Bozor ochilishi, yopilishi va sessiyalar", short: "Sessiyalar", desc: "Bozor qachon ochiladi va yopiladi, sessiyalar jonli holati, gaplar, rollover, bayramlar — Toshkent vaqtida." },
  { href: "yangiliklar.html", icon: "📰", title: "Yangiliklar bozorga qanday ta'sir qiladi", short: "Yangiliklar", desc: "Qaysi yangiliklar bozorni tebratadi: NFP, CPI, FOMC, foiz stavkalari. Iqtisodiy taqvimni o'qish va yangilik paytida savdo." },
  { href: "saytlar.html", icon: "🔗", title: "Saytlar va kerakli vositalar", short: "Saytlar", desc: "Yangiliklar, iqtisodiy taqvim, grafiklar va ta'lim uchun saytlar ro'yxati. Savdo uchun nimalar kerak." },
  { href: "atamalar.html", icon: "📖", title: "Atamalar va kalkulyatorlar", short: "Atamalar", desc: "Pips, lot, spred, leverej, marja, svop, buyruq turlari — va pips, marja, pozitsiya hajmi kalkulyatorlari." },
  { href: "ustunliklar.html", icon: "✅", title: "Ustunliklar va xavflar", short: "Ustunliklar", desc: "Forexning 12 ta ustunligi, kamchiliklari, xavflari va boshqa bozorlar bilan taqqoslash." },
  { href: "tavsiyalar.html", icon: "🎯", title: "Savdo qilish bo'yicha tavsiyalar", short: "Tavsiyalar", desc: "Risk menejment, savdo rejasi, psixologiya, oltin qoidalar, ko'p uchraydigan xatolar va boshlash yo'li." },
];

const FX_SOURCES = [
  ["BIS Triennial Survey 2025", "https://www.bis.org/press/p250930.htm"],
  ["BIS — OTC FX turnover, April 2025", "https://www.bis.org/statistics/rpfx25_fx.htm"],
  ["BIS Quarterly Review, 2025-yil dekabr", "https://www.bis.org/publ/qtrpdf/r_qt2512b.htm"],
];

(function layout() {
  const here = location.pathname.split("/").pop() || "index.html";
  const header = document.getElementById("header");
  if (header) {
    header.innerHTML = `
      <header class="topbar"><div class="container topbar-inner">
        <a href="index.html" class="logo">💱 <span>Forex</span> qo'llanma</a>
        <button class="menu-btn" aria-label="Menyu" onclick="document.querySelector('.nav').classList.toggle('open')">☰</button>
        <nav class="nav">
          ${FX_PAGES.slice(1).map(p => `<a href="${p.href}" class="${p.href === here ? "active" : ""}">${p.icon} ${p.short}</a>`).join("")}
          <a href="../index.html">↩ Strategiyalar</a>
        </nav>
      </div></header>`;
  }
  const pager = document.getElementById("pager");
  if (pager) {
    const i = FX_PAGES.findIndex(p => p.href === here);
    const prev = FX_PAGES[i - 1], next = FX_PAGES[i + 1];
    pager.innerHTML = `<div class="container pager">
      ${prev ? `<a href="${prev.href}"><span class="dir">← Oldingi</span>${prev.icon} ${prev.title}</a>` : "<span></span>"}
      ${next ? `<a href="${next.href}" class="next"><span class="dir">Keyingi →</span>${next.icon} ${next.title}</a>` : ""}
    </div>`;
  }
  const footer = document.getElementById("footer");
  if (footer) {
    footer.innerHTML = `<footer><div class="container">
      <p>Statistik manbalar: ${FX_SOURCES.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join(" · ")}</p>
      <p>⚠️ Faqat ta'limiy maqsadda. Moliyaviy maslahat emas. Leverej bilan savdo yuqori xavfga ega — kiritilgan barcha mablag'ni yo'qotishingiz mumkin.</p>
      <p><a href="index.html">💱 Forex bosh sahifa</a> · <a href="../index.html">📈 Treyding strategiyalari</a></p>
    </div></footer>`;
  }
})();

/* ---------- Vaqt va sessiyalar ---------- */
const TASH = 5 * 60; // Toshkent UTC+5, yozgi vaqt yo'q

function tzOffsetMin(tz, d) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(d);
  const g = t => +parts.find(p => p.type === t).value;
  return (Date.UTC(g("year"), g("month") - 1, g("day"), g("hour"), g("minute")) - Math.floor(d.getTime() / 60000) * 60000) / 60000;
}
const pad2 = n => String(n).padStart(2, "0");
const norm = m => ((m % 1440) + 1440) % 1440;
const hhmm = m => { m = norm(Math.round(m)); return pad2(Math.floor(m / 60)) + ":" + pad2(m % 60); };

const FX_SESSIONS = [
  { name: "Sidney", flag: "🇦🇺", tz: "Australia/Sydney", color: "#a855f7", note: "Hafta shu yerda ochiladi. Harakat sust, AUD va NZD faol." },
  { name: "Tokio", flag: "🇯🇵", tz: "Asia/Tokyo", color: "#3b82f6", note: "JPY, AUD, NZD faol. Ko'pincha diapazon (flet) shakllanadi." },
  { name: "London", flag: "🇬🇧", tz: "Europe/London", color: "#22c55e", note: "Eng katta markaz. EUR, GBP, CHF faol; kun trendi ko'pincha shu yerda boshlanadi." },
  { name: "Nyu-York", flag: "🇺🇸", tz: "America/New_York", color: "#f5b301", note: "USD yangiliklari. London bilan ustma-ust paytda hajm eng yuqori." },
];

/* Bozor dam olish kunlarida yopiqmi: juma 17:00 NY dan yakshanba 17:00 NY gacha */
function fxWeekendClosed(now = new Date()) {
  const ny = new Date(now.getTime() + tzOffsetMin("America/New_York", now) * 60000);
  const d = ny.getUTCDay(), h = ny.getUTCHours();
  return d === 6 || (d === 5 && h >= 17) || (d === 0 && h < 17);
}

/* Har bir sessiya: mahalliy 08:00–17:00, Toshkent vaqtiga o'tkazilgan */
function fxSessionState(now = new Date()) {
  const utcMin = now.getUTCHours() * 60 + now.getUTCMinutes();
  const closed = fxWeekendClosed(now);
  return FX_SESSIONS.map(s => {
    const off = tzOffsetMin(s.tz, now);
    const su = norm(8 * 60 - off), eu = norm(17 * 60 - off);
    const open = !closed && (su < eu ? utcMin >= su && utcMin < eu : utcMin >= su || utcMin < eu);
    return { ...s, start: norm(su + TASH), end: norm(eu + TASH), open };
  });
}

/* Haftalik ochilish/yopilish (17:00 Nyu-York) Toshkent vaqtida */
function fxWeekOpenClose(now = new Date()) {
  const t = norm(17 * 60 - tzOffsetMin("America/New_York", now) + TASH);
  return { open: "Dushanba " + hhmm(t), close: "Shanba " + hhmm(t), time: hhmm(t) };
}

/* ---------- SVG grafiklar ---------- */
const SVGNS = 'xmlns="http://www.w3.org/2000/svg"';
const C = { grid: "#243044", text: "#8b97ab", bull: "#22c55e", bear: "#ef4444", accent: "#f5b301", blue: "#3b82f6", purple: "#a855f7", white: "#e5e9f0" };

/* Ustunli diagramma: data = [[label, value, color?]] */
function svgBars(el, data, o = {}) {
  const W = o.w || 640, H = o.h || 300, pl = 46, pr = 14, pt = 22, pb = 44;
  const max = o.max || Math.max(...data.map(d => d[1])) * 1.15;
  const bw = (W - pl - pr) / data.length;
  let g = "";
  for (let i = 0; i <= 4; i++) {
    const y = pt + (H - pt - pb) * i / 4, v = max * (1 - i / 4);
    g += `<line x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}" stroke="${C.grid}" stroke-dasharray="3 4"/>
      <text x="${pl - 8}" y="${y + 4}" fill="${C.text}" font-size="11" text-anchor="end">${(o.fmt || (x => x.toFixed(1)))(v)}</text>`;
  }
  data.forEach((d, i) => {
    const h = (H - pt - pb) * d[1] / max, x = pl + i * bw + bw * .18, w = bw * .64, y = H - pb - h;
    g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${d[2] || C.blue}" opacity=".9"/>
      <text x="${x + w / 2}" y="${y - 6}" fill="${C.white}" font-size="11.5" font-weight="700" text-anchor="middle">${(o.label || (x => x))(d[1])}</text>
      <text x="${x + w / 2}" y="${H - pb + 18}" fill="${C.text}" font-size="11.5" text-anchor="middle">${d[0]}</text>`;
  });
  el.innerHTML = `<svg ${SVGNS} viewBox="0 0 ${W} ${H}">${g}</svg>`;
}

/* Gorizontal ustunlar: data = [[label, value, color?]] */
function svgHBars(el, data, o = {}) {
  const W = o.w || 640, rowH = 34, pl = o.pl || 150, pr = 60, H = data.length * rowH + 10;
  const max = o.max || Math.max(...data.map(d => d[1]));
  let g = "";
  data.forEach((d, i) => {
    const y = 6 + i * rowH, w = (W - pl - pr) * d[1] / max;
    g += `<text x="${pl - 10}" y="${y + 19}" fill="${C.white}" font-size="13" text-anchor="end">${d[0]}</text>
      <rect x="${pl}" y="${y + 6}" width="${W - pl - pr}" height="18" rx="5" fill="#0b0f17"/>
      <rect x="${pl}" y="${y + 6}" width="${Math.max(w, 2)}" height="18" rx="5" fill="${d[2] || C.blue}"/>
      <text x="${pl + w + 8}" y="${y + 19}" fill="${C.white}" font-size="12.5" font-weight="700">${(o.label || (x => x))(d[1])}</text>`;
  });
  el.innerHTML = `<svg ${SVGNS} viewBox="0 0 ${W} ${H}">${g}</svg>`;
}

/* Deterministik tasodifiy sonlar */
function rng(seed) { return () => (seed = (seed * 16807) % 2147483647) / 2147483647; }

/* Sham grafigi: candles = [[o,h,l,c]], marks = [{i, text, color}] */
function svgCandles(el, candles, o = {}) {
  const W = o.w || 720, H = o.h || 320, pl = 10, pr = 56, pt = 30, pb = 26;
  const hi = Math.max(...candles.map(c => c[1])), lo = Math.min(...candles.map(c => c[2]));
  const pad = (hi - lo) * .08, top = hi + pad, bot = lo - pad;
  const Y = v => pt + (top - v) / (top - bot) * (H - pt - pb);
  const cw = (W - pl - pr) / candles.length;
  let g = "";
  for (let i = 0; i <= 4; i++) {
    const v = top - (top - bot) * i / 4, y = Y(v);
    g += `<line x1="${pl}" x2="${W - pr}" y1="${y}" y2="${y}" stroke="${C.grid}" stroke-dasharray="3 4"/>
      <text x="${W - pr + 6}" y="${y + 4}" fill="${C.text}" font-size="10.5">${v.toFixed(o.dec ?? 4)}</text>`;
  }
  (o.zones || []).forEach(z => {
    g += `<rect x="${pl + z.from * cw}" y="${pt}" width="${(z.to - z.from) * cw}" height="${H - pt - pb}" fill="${z.color}" opacity=".08"/>
      <text x="${pl + z.from * cw + 6}" y="${H - 8}" fill="${z.color}" font-size="11" font-weight="600">${z.text}</text>`;
  });
  candles.forEach((c, i) => {
    const x = pl + i * cw + cw / 2, up = c[3] >= c[0], col = up ? C.bull : C.bear;
    const yb = Y(Math.max(c[0], c[3])), hb = Math.max(1.2, Math.abs(Y(c[0]) - Y(c[3])));
    g += `<line x1="${x}" x2="${x}" y1="${Y(c[1])}" y2="${Y(c[2])}" stroke="${col}" stroke-width="1.2"/>
      <rect x="${x - cw * .32}" y="${yb}" width="${cw * .64}" height="${hb}" fill="${col}" rx="1"/>`;
  });
  (o.marks || []).forEach(m => {
    const x = pl + m.i * cw + cw / 2;
    g += `<line x1="${x}" x2="${x}" y1="${pt - 6}" y2="${H - pb}" stroke="${m.color || C.accent}" stroke-dasharray="5 4"/>
      <text x="${x + (m.left ? -6 : 6)}" y="${pt + 4 + (m.dy || 0)}" fill="${m.color || C.accent}" font-size="12" font-weight="700" text-anchor="${m.left ? "end" : "start"}">${m.text}</text>`;
  });
  el.innerHTML = `<svg ${SVGNS} viewBox="0 0 ${W} ${H}">${g}</svg>`;
}

/* Sham ketma-ketligini yaratish: segments = [[soni, yo'nalish(drift), volatillik]] */
function makeCandles(start, segments, seed = 7) {
  const r = rng(seed), out = [];
  let p = start;
  segments.forEach(([n, drift, vol]) => {
    for (let i = 0; i < n; i++) {
      const o = p, c = o + drift + (r() - .5) * vol * 2;
      const h = Math.max(o, c) + r() * vol * .8, l = Math.min(o, c) - r() * vol * .8;
      out.push([o, h, l, c]); p = c;
    }
  });
  return out;
}

/* 24 soatlik sessiyalar shkalasi (Toshkent vaqti) */
function svgSessionTimeline(el) {
  const W = 760, pl = 92, pr = 14, rowH = 34, top = 26, n = FX_SESSIONS.length, H = top + n * rowH + 34;
  const X = m => pl + (W - pl - pr) * m / 1440;
  const st = fxSessionState();
  let g = "";
  for (let h = 0; h <= 24; h += 3) {
    g += `<line x1="${X(h * 60)}" x2="${X(h * 60)}" y1="${top - 6}" y2="${top + n * rowH}" stroke="${C.grid}" stroke-dasharray="3 4"/>
      <text x="${X(h * 60)}" y="${top + n * rowH + 18}" fill="${C.text}" font-size="11" text-anchor="middle">${pad2(h % 24)}:00</text>`;
  }
  st.forEach((s, i) => {
    const y = top + i * rowH + 6;
    const segs = s.start < s.end ? [[s.start, s.end]] : [[s.start, 1440], [0, s.end]];
    g += `<text x="${pl - 10}" y="${y + 16}" fill="${C.white}" font-size="13" text-anchor="end">${s.flag} ${s.name}</text>`;
    segs.forEach(([a, b]) => g += `<rect x="${X(a)}" y="${y}" width="${X(b) - X(a)}" height="22" rx="5" fill="${s.color}" opacity="${s.open ? .95 : .45}"/>`);
    g += `<text x="${X(s.start) + 6}" y="${y + 15}" fill="#0b0f17" font-size="11" font-weight="700">${hhmm(s.start)}–${hhmm(s.end)}</text>`;
  });
  const now = new Date(), nm = norm(now.getUTCHours() * 60 + now.getUTCMinutes() + TASH);
  g += `<line x1="${X(nm)}" x2="${X(nm)}" y1="${top - 14}" y2="${top + n * rowH}" stroke="#fff" stroke-width="2"/>
    <text x="${X(nm)}" y="${top - 16}" fill="#fff" font-size="11.5" font-weight="700" text-anchor="middle">Hozir ${hhmm(nm)}</text>`;
  el.innerHTML = `<svg ${SVGNS} viewBox="0 0 ${W} ${H}">${g}</svg>`;
}

/* Sessiyalar jadvali */
function renderSessionTable(tbody, nowEl) {
  const closed = fxWeekendClosed();
  tbody.innerHTML = fxSessionState().map(s => `<tr>
    <td><b>${s.flag} ${s.name}</b></td><td style="white-space:nowrap">${hhmm(s.start)} – ${hhmm(s.end)}</td>
    <td><span class="tag ${s.open ? "open" : "closed"}">${s.open ? "● Ochiq" : "Yopiq"}</span></td><td>${s.note}</td></tr>`).join("");
  if (nowEl) {
    const now = new Date();
    nowEl.textContent = hhmm(now.getUTCHours() * 60 + now.getUTCMinutes() + TASH) + (closed ? " — dam olish kunlari, bozor yopiq" : " — bozor ochiq");
  }
}
