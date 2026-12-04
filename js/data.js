/* ================= YAPON SHAM PATTERNLARI ================= */
const DOWN = [[60, 61, 55, 56], [56, 57, 51, 52], [52, 53, 47, 48]];
const UP = [[40, 45, 39, 44], [44, 49, 43, 48], [48, 53, 47, 52]];
const RISING3 = [[40, 43, 39, 42.5], [42.5, 44, 42, 43.5], [43.5, 50, 43, 49.5], [49.5, 49.8, 48, 48.3],
  [48.3, 48.6, 47, 47.3], [47.3, 47.6, 46, 46.5], [46.5, 53, 46.2, 52.5]];

/* group: reversal (burilish) | continuation (davom etish) | indecision (noaniqlik)
   rel: ishonchlilik 1-3 */
const PATTERNS = [
  // ---- 1 shamli ----
  { name: "Bolg'a", en: 'Hammer', type: 'bullish', group: 'reversal', count: 1, rel: 2,
    candles: [...DOWN, [46, 47.3, 39, 47], [47, 51, 46.5, 50.5]], hl: [3],
    desc: "Tushish trendi oxirida paydo bo'ladi. Kichik tana yuqorida, pastki soya tanadan kamida 2 baravar uzun, yuqori soya deyarli yo'q. Sotuvchilar narxni tushirdi, lekin xaridorlar uni qaytarib oldi.",
    signal: "Yuqoriga burilish. Keyingi yashil sham tasdiqlaydi." },
  { name: "Teskari bolg'a", en: 'Inverted Hammer', type: 'bullish', group: 'reversal', count: 1, rel: 1,
    candles: [...DOWN, [46, 53, 45.7, 47], [47.5, 51, 47, 50.5]], hl: [3],
    desc: "Tushish trendi oxirida: kichik tana pastda, uzun yuqori soya. Xaridorlar birinchi marta kuch ko'rsatmoqda, lekin hali nazoratni olmagan.",
    signal: "Yuqoriga burilish ehtimoli, albatta tasdiq kerak." },
  { name: 'Osilgan odam', en: 'Hanging Man', type: 'bearish', group: 'reversal', count: 1, rel: 1,
    candles: [...UP, [53, 53.3, 45, 52.5], [52, 52.5, 47, 47.5]], hl: [3],
    desc: "Shakli bolg'aga o'xshaydi, lekin o'sish trendi tepasida paydo bo'ladi. Sessiya davomida kuchli sotuv bo'lgan — sotuvchilar uyg'onmoqda.",
    signal: "Pastga burilish. Keyingi qizil sham tasdiqlaydi." },
  { name: 'Otayotgan yulduz', en: 'Shooting Star', type: 'bearish', group: 'reversal', count: 1, rel: 2,
    candles: [...UP, [53, 61, 52, 52.3], [52, 52.5, 47, 47.5]], hl: [3],
    desc: "O'sish trendi tepasida: kichik tana pastda, uzun yuqori soya. Narx yuqoriga urinib, qattiq rad etilgan. Ko'pincha likvidlik olinishini (stop hunt) ko'rsatadi.",
    signal: "Kuchli pastga burilish signali." },
  { name: 'Doji', en: 'Doji', type: 'neutral', group: 'indecision', count: 1, rel: 1,
    candles: [...DOWN, [47, 50.5, 43.5, 47.05], [47, 50, 46.5, 49.5]], hl: [3],
    desc: "Ochilish va yopilish deyarli teng. Bozorda ikkilanish — xaridor va sotuvchi kuchlari teng. Kuchli trenddan keyin paydo bo'lsa, trend charchaganini bildiradi.",
    signal: "Trend zaiflashmoqda. Yo'nalishni keyingi sham belgilaydi." },
  { name: 'Ninachi doji', en: 'Dragonfly Doji', type: 'bullish', group: 'reversal', count: 1, rel: 2,
    candles: [...DOWN, [47, 47.1, 40, 47], [47, 51, 46.5, 50.5]], hl: [3],
    desc: "Open, Close va High bir xil darajada, uzun pastki soya. Sotuvchilar narxni pastga itardi, ammo xaridorlar uni butunlay qaytardi.",
    signal: "Support darajasida kuchli yuqoriga burilish." },
  { name: 'Qabr toshi doji', en: 'Gravestone Doji', type: 'bearish', group: 'reversal', count: 1, rel: 2,
    candles: [...UP, [53, 60, 52.9, 53], [52.8, 53, 48, 48.5]], hl: [3],
    desc: "Open, Close va Low bir xil, uzun yuqori soya. Xaridorlarning hujumi butunlay rad etildi.",
    signal: "Qarshilik darajasida kuchli pastga burilish." },
  { name: 'Uzun oyoqli doji', en: 'Long-legged Doji', type: 'neutral', group: 'indecision', count: 1, rel: 1,
    candles: [...UP, [52.5, 57, 48, 52.55], [52.5, 54, 51, 53]], hl: [3],
    desc: "Juda uzun yuqori va pastki soyalar, deyarli tanasiz. Bozorda katta volatillik va kuchli ikkilanish.",
    signal: "Muhim qaror nuqtasi — chiqish yo'nalishini kuting." },
  { name: 'Aylanuvchi tepa', en: 'Spinning Top', type: 'neutral', group: 'indecision', count: 1, rel: 1,
    candles: [...UP, [52, 55, 49, 52.6], [52.5, 54, 50, 51]], hl: [3],
    desc: "Kichik tana, yuqori va pastki soyalar deyarli teng. Bozor qaror qabul qila olmayapti.",
    signal: "Noaniqlik — trend sekinlashishi mumkin." },
  { name: 'Marubozu (Bullish)', en: 'Bullish Marubozu', type: 'bullish', group: 'continuation', count: 1, rel: 2,
    candles: [[50, 51, 48, 49], [49, 50.5, 47.5, 50], [50, 50.5, 48.5, 49.5], [49.5, 57, 49.5, 57], [57, 59, 56, 58.5]], hl: [3],
    desc: "Soyasiz katta yashil sham — sham ochilgandan yopilguncha xaridorlar to'liq nazoratda bo'lgan. Ko'pincha displacement va FVG hosil qiladi.",
    signal: "Kuchli momentum, o'sish davom etishi." },
  { name: 'Marubozu (Bearish)', en: 'Bearish Marubozu', type: 'bearish', group: 'continuation', count: 1, rel: 2,
    candles: [[50, 52, 49, 51.5], [51.5, 52, 50, 50.5], [50.5, 51.5, 50, 51], [51, 51, 43, 43], [43, 44, 41, 41.5]], hl: [3],
    desc: "Soyasiz katta qizil sham — sotuvchilar to'liq nazoratda. Kuchli tushish impulsi.",
    signal: "Kuchli momentum, tushish davom etishi." },

  // ---- 2 shamli ----
  { name: 'Yutuvchi (Bullish)', en: 'Bullish Engulfing', type: 'bullish', group: 'reversal', count: 2, rel: 3,
    candles: [...DOWN, [48, 48.5, 45, 45.5], [45, 52, 44.5, 51.5]], hl: [3, 4],
    desc: "Kichik qizil shamdan keyin uning tanasini to'liq \"yutib yuboradigan\" katta yashil sham. Xaridorlar nazoratni egalladi.",
    signal: "Eng kuchli yuqoriga burilish patternlaridan biri." },
  { name: 'Yutuvchi (Bearish)', en: 'Bearish Engulfing', type: 'bearish', group: 'reversal', count: 2, rel: 3,
    candles: [...UP, [52, 55, 51.5, 54.5], [55, 55.5, 48, 48.5]], hl: [3, 4],
    desc: "Kichik yashil shamdan keyin uni to'liq yutadigan katta qizil sham. Sotuvchilar nazoratni oldi.",
    signal: "Kuchli pastga burilish." },
  { name: 'Teshib o\'tuvchi chiziq', en: 'Piercing Line', type: 'bullish', group: 'reversal', count: 2, rel: 2,
    candles: [...DOWN, [48, 48.5, 42, 42.5], [41, 46.5, 40.5, 46], [46, 50, 45.5, 49.5]], hl: [3, 4],
    desc: "Katta qizil shamdan keyin pastroq ochilib, uning tanasining 50% dan yuqori yopiladigan yashil sham.",
    signal: "Yuqoriga burilish." },
  { name: 'Qora bulut', en: 'Dark Cloud Cover', type: 'bearish', group: 'reversal', count: 2, rel: 2,
    candles: [...UP, [52, 58, 51.5, 57.5], [59, 59.5, 53.5, 54], [54, 54.5, 50, 50.5]], hl: [3, 4],
    desc: "Katta yashil shamdan keyin yuqoriroq ochilib, uning tanasining 50% dan past yopiladigan qizil sham.",
    signal: "Pastga burilish." },
  { name: 'Harami (Bullish)', en: 'Bullish Harami', type: 'bullish', group: 'reversal', count: 2, rel: 1,
    candles: [...DOWN, [50, 50.5, 42, 42.5], [44, 46, 43.5, 45.5], [45.5, 49, 45, 48.5]], hl: [3, 4],
    desc: "Katta qizil shamning tanasi ichida joylashgan kichik yashil sham (\"homilador\" ayol). Tushish kuchi so'nmoqda.",
    signal: "Burilish ehtimoli, tasdiq kerak." },
  { name: 'Harami (Bearish)', en: 'Bearish Harami', type: 'bearish', group: 'reversal', count: 2, rel: 1,
    candles: [...UP, [52, 58.5, 51.5, 58], [56.5, 57, 54, 54.5], [54.5, 55, 51, 51.5]], hl: [3, 4],
    desc: "Katta yashil shamning tanasi ichidagi kichik qizil sham. O'sish kuchi tugamoqda.",
    signal: "Pastga burilish ehtimoli." },
  { name: 'Pinset tubi', en: 'Tweezer Bottom', type: 'bullish', group: 'reversal', count: 2, rel: 2,
    candles: [...DOWN, [48, 48.5, 44, 44.5], [44.5, 48, 44, 47.5], [47.5, 51, 47, 50.5]], hl: [3, 4],
    desc: "Ikki sham bir xil past nuqtaga ega. Narx bu darajadan pastga o'ta olmadi — kuchli support.",
    signal: "Yuqoriga burilish." },
  { name: 'Pinset cho\'qqisi', en: 'Tweezer Top', type: 'bearish', group: 'reversal', count: 2, rel: 2,
    candles: [...UP, [52, 56, 51.5, 55.5], [55.5, 56, 52, 52.5], [52.5, 53, 49, 49.5]], hl: [3, 4],
    desc: "Ikki sham bir xil yuqori nuqtaga ega. Narx bu darajadan o'ta olmadi — kuchli qarshilik.",
    signal: "Pastga burilish." },
  { name: 'Tepki (Bullish)', en: 'Bullish Kicker', type: 'bullish', group: 'reversal', count: 2, rel: 3,
    candles: [...DOWN, [48, 48.5, 45, 45.5], [49, 54, 48.8, 53.5]], hl: [3, 4],
    desc: "Qizil shamdan keyin oldingi ochilishdan yuqorida gap bilan ochilgan kuchli yashil sham. Kayfiyat keskin o'zgargan (ko'pincha yangilikdan keyin).",
    signal: "Juda kuchli yuqoriga burilish." },
  { name: 'Tepki (Bearish)', en: 'Bearish Kicker', type: 'bearish', group: 'reversal', count: 2, rel: 3,
    candles: [...UP, [52, 55, 51.5, 54.5], [51, 51.2, 46, 46.5]], hl: [3, 4],
    desc: "Yashil shamdan keyin oldingi ochilishdan pastda gap bilan ochilgan kuchli qizil sham.",
    signal: "Juda kuchli pastga burilish." },

  // ---- 3 va undan ko'p shamli ----
  { name: 'Tong yulduzi', en: 'Morning Star', type: 'bullish', group: 'reversal', count: 3, rel: 3,
    candles: [...DOWN, [48, 48.5, 42, 42.5], [41.5, 42.5, 40, 41], [42, 49, 41.5, 48.5]], hl: [3, 4, 5],
    desc: "3 shamli pattern: katta qizil → kichik tanali \"yulduz\" → birinchi shamning yarmidan yuqori yopiladigan katta yashil.",
    signal: "Ishonchli yuqoriga burilish." },
  { name: 'Kechki yulduz', en: 'Evening Star', type: 'bearish', group: 'reversal', count: 3, rel: 3,
    candles: [...UP, [52, 58, 51.5, 57.5], [58.5, 60, 57.5, 59], [58, 58.5, 51, 51.5]], hl: [3, 4, 5],
    desc: "3 shamli pattern: katta yashil → kichik tanali yulduz → birinchi shamning yarmidan past yopiladigan katta qizil.",
    signal: "Ishonchli pastga burilish." },
  { name: 'Uch oq askar', en: 'Three White Soldiers', type: 'bullish', group: 'reversal', count: 3, rel: 3,
    candles: [...DOWN, [47, 51, 46.5, 50.5], [50, 54.5, 49.5, 54], [53.5, 58, 53, 57.5]], hl: [3, 4, 5],
    desc: "Ketma-ket 3 ta katta yashil sham, har biri oldingisining tanasi ichida ochilib, undan yuqori yopiladi. Soyalar kichik.",
    signal: "Kuchli o'sish boshlanishi." },
  { name: 'Uch qora qarg\'a', en: 'Three Black Crows', type: 'bearish', group: 'reversal', count: 3, rel: 3,
    candles: [...UP, [53, 53.5, 49, 49.5], [50, 50.5, 45.5, 46], [46.5, 47, 42, 42.5]], hl: [3, 4, 5],
    desc: "Ketma-ket 3 ta katta qizil sham, har biri oldingisidan past yopiladi.",
    signal: "Kuchli tushish boshlanishi." },
  { name: 'Ichkaridan yuqoriga', en: 'Three Inside Up', type: 'bullish', group: 'reversal', count: 3, rel: 2,
    candles: [...DOWN, [50, 50.5, 42, 42.5], [44, 46.5, 43.5, 46], [46, 51.5, 45.5, 51]], hl: [3, 4, 5],
    desc: "Bullish Harami + tasdiq: uchinchi yashil sham birinchi qizil shamning ochilishidan yuqori yopiladi.",
    signal: "Tasdiqlangan yuqoriga burilish." },
  { name: 'Ichkaridan pastga', en: 'Three Inside Down', type: 'bearish', group: 'reversal', count: 3, rel: 2,
    candles: [...UP, [52, 58.5, 51.5, 58], [56.5, 57, 54, 54.5], [54.5, 55, 49, 49.5]], hl: [3, 4, 5],
    desc: "Bearish Harami + tasdiq: uchinchi qizil sham birinchi yashil shamning ochilishidan past yopiladi.",
    signal: "Tasdiqlangan pastga burilish." },
  { name: 'Ko\'tariluvchi uch usul', en: 'Rising Three Methods', type: 'bullish', group: 'continuation', count: 5, rel: 2,
    candles: RISING3, hl: [2, 3, 4, 5, 6],
    desc: "Katta yashil sham → uning diapazoni ichida 3 ta kichik qizil (dam olish) → oldingi high dan yuqori yopiladigan katta yashil.",
    signal: "O'sish trendi davom etadi." },
  { name: 'Tushuvchi uch usul', en: 'Falling Three Methods', type: 'bearish', group: 'continuation', count: 5, rel: 2,
    candles: mirrorCandles(RISING3, 100), hl: [2, 3, 4, 5, 6],
    desc: "Katta qizil sham → uning ichida 3 ta kichik yashil (korreksiya) → oldingi low dan past yopiladigan katta qizil.",
    signal: "Tushish trendi davom etadi." },
];

const TRADE_RULES = {
  bullish: { entry: "Tasdiq shami yopilgandan keyin yoki pattern High dan yuqorida (buy stop).", sl: "Pattern Low dan biroz pastda.", tp: "Keyingi qarshilik / likvidlik yoki kamida 1:2 RR." },
  bearish: { entry: "Tasdiq shami yopilgandan keyin yoki pattern Low dan pastda (sell stop).", sl: "Pattern High dan biroz yuqorida.", tp: "Keyingi support / likvidlik yoki kamida 1:2 RR." },
  neutral: { entry: "Savdoga kirmang — patterndan chiqish (breakout) yo'nalishini kuting.", sl: "Breakout yo'nalishiga qarama-qarshi tomonda.", tp: "Breakout yo'nalishidagi keyingi daraja." },
};

/* ================= GRAFIKLAR ================= */
const OB_CANDLES = [
  [60, 61, 57, 58], [58, 59, 55, 56], [56, 58, 55, 57.5], [57.5, 58, 53, 54],
  [54, 55, 51, 52],
  [52, 59, 51.5, 58.5], [58.5, 64, 58, 63.5],
  [63.5, 65, 61.5, 62], [62, 62.5, 57, 57.5], [57.5, 58, 53.5, 54.5],
  [54.5, 60, 54, 59.5], [59.5, 66, 59, 65.5],
];
const OB_OPTS = {
  zones: [{ from: 4, to: 11, top: 54, bot: 51, color: '#3b82f6', label: 'ORDER BLOCK', labelPos: 'bottom' }],
  lines: [{ level: 61, from: 0, to: 6, color: '#e5e9f0', label: 'BOS', anchor: 'start' }],
  marks: [{ i: 9, text: 'Kirish', pos: 'below', color: '#22c55e' }, { i: 4, text: 'OB', pos: 'below', color: '#3b82f6' }],
};

const FVG_CANDLES = [
  [50, 51, 48, 49], [49, 50, 47, 48], [48, 49.5, 46.5, 49],
  [49, 52, 48.5, 51.5], [51.5, 60, 51, 59.5], [59.5, 62, 56, 61],
  [61, 63, 59, 59.5], [59.5, 60, 54.2, 56], [56, 61, 55.5, 60.5], [60.5, 66, 60, 65.5],
];
const FVG_OPTS = {
  zones: [{ from: 3, to: 9, top: 56, bot: 52, color: '#a855f7', label: 'FVG' }],
  lines: [{ level: 54, from: 3, to: 9, color: '#a855f7', label: 'CE 50%', dash: '2 3', below: true }],
  marks: [{ i: 3, text: '1', pos: 'above' }, { i: 4, text: '2', pos: 'above' }, { i: 5, text: '3', pos: 'above' },
          { i: 7, text: 'Kirish', pos: 'below', color: '#22c55e' }],
  highlight: [3, 4, 5], dimOthers: false,
};

const CHARTS = {
  HERO: [[
    [52, 54, 50, 51], [51, 52, 47, 48], [48, 50, 46.5, 49.5], [49.5, 50, 45, 46], [46, 47, 43, 44.5],
    [44.5, 52, 44, 51.5], [51.5, 57, 51, 56.5], [56.5, 58, 54, 54.5], [54.5, 55, 51.5, 52.5],
    [52.5, 57, 52, 56.5], [56.5, 61, 56, 60.5], [60.5, 62, 58.5, 59], [59, 64, 58.5, 63.5], [63.5, 67, 63, 66.5],
  ], {
    w: 480, h: 260,
    zones: [
      { from: 4, to: 13, top: 46, bot: 43, color: '#3b82f6', label: 'OB' },
      { from: 5, to: 13, top: 51, bot: 47, color: '#a855f7', label: 'FVG' },
    ],
    lines: [{ level: 54, from: 0, to: 6, color: '#e5e9f0', label: 'BOS', anchor: 'start' }],
  }],

  OB_BULL: [OB_CANDLES, OB_OPTS],
  OB_BEAR: [mirrorCandles(OB_CANDLES), mirrorOpts(OB_OPTS)],
  FVG_BULL: [FVG_CANDLES, FVG_OPTS],
  FVG_BEAR: [mirrorCandles(FVG_CANDLES), mirrorOpts(FVG_OPTS)],

  STRUCTURE: [[
    [40, 42, 39, 41.5], [41.5, 46, 41, 45.5], [45.5, 48, 45, 47.5], [47.5, 48, 44, 44.5], [44.5, 45, 43, 43.5],
    [43.5, 49, 43, 48.5], [48.5, 53, 48, 52.5], [52.5, 53, 49, 49.5], [49.5, 50, 47.5, 48], [48, 52, 47.8, 51.5],
    [51.5, 55, 51, 54.5], [54.5, 55, 50, 50.5], [50.5, 51, 46, 46.5], [46.5, 48, 45, 47.5],
  ], {
    w: 640, h: 280,
    lines: [
      { level: 48, from: 2, to: 5, color: '#22c55e', label: 'BOS' },
      { level: 53, from: 6, to: 10, color: '#22c55e', label: 'BOS' },
      { level: 47.5, from: 8, to: 12, color: '#ef4444', label: 'CHoCH', below: true },
    ],
    marks: [
      { i: 2, text: 'HH', pos: 'above', color: '#22c55e' }, { i: 6, text: 'HH', pos: 'above', color: '#22c55e' },
      { i: 10, text: 'HH', pos: 'above', color: '#22c55e' }, { i: 4, text: 'HL', pos: 'below', color: '#22c55e' },
      { i: 8, text: 'HL', pos: 'below', color: '#22c55e' }, { i: 12, text: 'LL', pos: 'below', color: '#ef4444' },
    ],
  }],

  PREMIUM: [[
    [44, 45, 40, 41], [41, 46, 40.5, 45.5], [45.5, 50, 45, 49.5], [49.5, 55, 49, 54.5], [54.5, 60, 54, 59],
    [59, 59.5, 55, 55.5], [55.5, 56, 51, 51.5], [51.5, 52, 46, 47], [47, 52, 46.5, 51.5], [51.5, 57, 51, 56.5],
  ], {
    w: 560, h: 260,
    zones: [
      { from: 0, top: 60, bot: 50, color: '#ef4444', label: 'PREMIUM — sotish zonasi', labelAnchor: 'start' },
      { from: 0, top: 50, bot: 40, color: '#22c55e', label: 'DISCOUNT — sotib olish zonasi', labelPos: 'bottom', labelAnchor: 'start' },
    ],
    lines: [{ level: 50, color: '#f5b301', label: 'Equilibrium 50%' }],
    marks: [{ i: 7, text: 'BUY', pos: 'below', color: '#22c55e' }],
  }],

  BREAKER: [[
    [52, 53, 50, 51], [51, 51.5, 48, 48.5], [48.5, 55, 48, 54.5], [54.5, 57, 54, 56.5], [56.5, 57, 52, 52.5],
    [52.5, 53, 49, 49.5], [49.5, 50, 44, 44.5], [44.5, 47, 44, 46.5], [46.5, 50.5, 46, 50], [50, 50.5, 45, 45.5],
    [45.5, 46, 41, 41.5],
  ], {
    zones: [{ from: 1, to: 10, top: 51, bot: 48, color: '#f59e0b', label: 'BREAKER' }],
    marks: [{ i: 1, text: 'OB', pos: 'below', color: '#3b82f6' }, { i: 6, text: 'Buzildi', pos: 'below', color: '#ef4444' },
            { i: 9, text: 'SELL', pos: 'above', color: '#ef4444' }],
  }],

  IFVG: [[
    [60, 61, 58, 58.5], [58.5, 59, 57, 57.5], [57.5, 58, 50, 50.5], [50.5, 53, 49, 52], [52, 54, 51, 53.5],
    [53.5, 59, 53, 58.5], [58.5, 60, 57.5, 59.5], [59.5, 60, 55, 55.5], [55.5, 61, 55, 60.5], [60.5, 64, 60, 63.5],
  ], {
    zones: [{ from: 1, to: 9, top: 57, bot: 53, color: '#a855f7', label: 'IFVG', labelPos: 'bottom' }],
    marks: [{ i: 2, text: 'Bearish FVG', pos: 'above', color: '#ef4444' }, { i: 5, text: 'Inversiya', pos: 'above', color: '#f5b301' },
            { i: 7, text: 'Kirish', pos: 'below', color: '#22c55e' }],
  }],

  COMBO: [[
    [56, 57, 53, 54], [54, 55, 50, 51], [51, 54, 50.5, 53.5], [53.5, 54.5, 50.1, 51],
    [51, 51.5, 47, 48.5], [48.5, 56, 48, 55.5], [55.5, 60, 54.5, 59.5],
    [59.5, 61, 57, 57.5], [57.5, 58, 53, 54],
    [54, 59, 53.5, 58.5], [58.5, 64, 58, 63.5], [63.5, 66.5, 63, 66],
  ], {
    w: 760, h: 330, rightPad: 40,
    zones: [
      { from: 4, to: 11, top: 51.5, bot: 47, color: '#3b82f6', label: 'ORDER BLOCK', labelPos: 'bottom' },
      { from: 4, to: 11, top: 54.5, bot: 51.5, color: '#a855f7', label: 'FVG' },
    ],
    lines: [
      { level: 50, from: 1, to: 4, color: '#f59e0b', label: 'Equal lows (likvidlik)', anchor: 'start', below: true },
      { level: 57, from: 0, to: 6, color: '#e5e9f0', label: 'BOS', anchor: 'start' },
      { level: 53, from: 8, color: '#22c55e', label: 'KIRISH (CE)', dash: false },
      { level: 46.5, from: 8, color: '#ef4444', label: 'STOP LOSS', below: true },
      { level: 66, from: 8, color: '#22c55e', label: 'TAKE PROFIT (1:2)' },
    ],
    marks: [
      { i: 4, text: 'Sweep', pos: 'below', color: '#f59e0b' },
      { i: 5, text: 'Displacement', pos: 'above', color: '#e5e9f0' },
      { i: 8, text: '▲', pos: 'below', color: '#22c55e', size: 14 },
    ],
  }],

  CONTINUATION: [[
    [40, 44, 39.5, 43.5], [43.5, 48, 43, 47.5], [47.5, 48, 45.5, 46], [46, 46.5, 44.5, 45], [45, 52, 44.8, 51.5],
    [51.5, 55, 49.5, 54.5], [54.5, 55, 51, 51.5], [51.5, 52, 48.5, 50.5], [50.5, 56, 50, 55.5], [55.5, 60, 55, 59.5],
  ], {
    zones: [
      { from: 3, to: 9, top: 46, bot: 44.5, color: '#3b82f6', label: 'OB', labelPos: 'bottom' },
      { from: 3, to: 9, top: 49.5, bot: 46.5, color: '#a855f7', label: 'FVG' },
    ],
    lines: [{ level: 48, from: 1, to: 4, color: '#e5e9f0', label: 'BOS', anchor: 'start' }],
    marks: [{ i: 7, text: 'Kirish', pos: 'below', color: '#22c55e' }],
  }],

  /* ---- Bank manipulyatsiyasi ---- */
  AMD: [[
    [51, 52.5, 50.5, 52], [52, 53, 51, 51.5], [51.5, 52.5, 50.5, 51], [51, 52.8, 50.8, 52.5], [52.5, 53, 51.5, 52],
    [52, 52.3, 49, 49.5], [49.5, 50, 47, 48.5], [48.5, 51.5, 48, 51],
    [51, 55, 50.8, 54.5], [54.5, 57, 54, 56.5], [56.5, 59.5, 56, 59], [59, 61, 58.5, 60.5], [60.5, 62, 59.5, 61.5],
  ], {
    w: 720, h: 320, padTop: 30,
    zones: [{ from: 0, to: 4, top: 53, bot: 50.5, color: '#8b97ab', label: 'OSIYO DIAPAZONI', labelPos: 'bottom' }],
    lines: [{ level: 51, from: 0, color: '#f5b301', label: 'Kun ochilish narxi', anchor: 'end', below: true }],
    vlines: [{ i: 0, label: 'A — Akkumulyatsiya' }, { i: 5, label: 'M — Manipulyatsiya', color: '#ef4444' },
             { i: 8, label: 'D — Distribyutsiya', color: '#22c55e' }],
    marks: [{ i: 6, text: 'Stop hunt (Judas)', pos: 'below', color: '#ef4444' }],
  }],

  STOPHUNT: [[
    [50, 52, 49.5, 51.5], [51.5, 55, 51, 54.5], [54.5, 54.8, 52, 52.5], [52.5, 55, 52, 54], [54, 54.5, 52.5, 53],
    [53, 57.5, 52.8, 54], [54, 54.5, 49, 49.5], [49.5, 50, 46, 46.5], [46.5, 48, 45.5, 47.5], [47.5, 48, 43, 43.5],
  ], {
    lines: [{ level: 55, from: 1, to: 5, color: '#f59e0b', label: 'Equal highs — stoplar', anchor: 'start' }],
    marks: [{ i: 5, text: 'Stop hunt', pos: 'above', color: '#ef4444' }, { i: 6, text: 'Displacement', pos: 'below', color: '#e5e9f0' }],
    highlight: [5], dimOthers: false,
  }],

  WYCKOFF: [[
    [60, 61, 54, 55], [55, 56, 45, 46], [46, 53, 45.5, 52.5], [52.5, 53, 47, 47.5], [47.5, 52, 46.5, 51.5],
    [51.5, 53.5, 49, 49.5], [49.5, 50, 45.5, 46], [46, 46.5, 42, 45.5], [45.5, 51, 45, 50.5], [50.5, 53, 50, 52.5],
    [52.5, 58, 52, 57.5], [57.5, 58, 54, 54.5], [54.5, 62, 54, 61.5],
  ], {
    w: 640, h: 280,
    zones: [{ from: 1, to: 9, top: 53.5, bot: 45, color: '#8b97ab', label: 'AKKUMULYATSIYA', labelPos: 'bottom' }],
    marks: [
      { i: 1, text: 'SC', pos: 'below', color: '#ef4444' }, { i: 2, text: 'AR', pos: 'above', color: '#e5e9f0' },
      { i: 7, text: 'SPRING', pos: 'below', color: '#f59e0b' }, { i: 10, text: 'SOS', pos: 'above', color: '#22c55e' },
      { i: 11, text: 'LPS', pos: 'below', color: '#22c55e' },
    ],
  }],

  BANK_SELL: [[
    [51.5, 53, 51, 52.5], [52.5, 53, 51.2, 51.5], [51.5, 52.5, 50, 50.5], [50.5, 52, 50.2, 51.8], [51.8, 52.8, 51, 52.3],
    [52.3, 56, 52, 55.5], [55.5, 57, 54.5, 56], [56, 56.3, 52.5, 53], [53, 53.5, 50.3, 50.8],
    [50.8, 54, 50.5, 53.8], [53.8, 54, 49.5, 50], [50, 50.5, 47, 47.5], [47.5, 48, 45, 45.5],
  ], {
    w: 760, h: 340, rightPad: 50, padTop: 30,
    zones: [
      { from: 0, to: 4, top: 53, bot: 50, color: '#8b97ab', label: 'OSIYO', labelPos: 'bottom', labelAnchor: 'start' },
      { from: 6, to: 12, top: 54.5, bot: 53.5, color: '#a855f7', label: 'FVG', labelPos: 'bottom' },
    ],
    lines: [
      { level: 53, from: 0, to: 5, color: '#f59e0b', label: 'Osiyo high (BSL)', anchor: 'start' },
      { level: 51, from: 4, to: 8, color: '#e5e9f0', label: 'MSS', anchor: 'start', below: true },
      { level: 54, from: 9, color: '#f5b301', label: 'KIRISH (SELL)', dash: false },
      { level: 57.5, from: 9, color: '#ef4444', label: 'STOP LOSS' },
      { level: 46, from: 9, color: '#22c55e', label: 'TAKE PROFIT', below: true },
    ],
    vlines: [{ i: 0, label: 'Osiyo' }, { i: 5, label: 'London', color: '#ef4444' }, { i: 10, label: 'Nyu-York', color: '#22c55e' }],
    marks: [{ i: 6, text: 'Judas swing', pos: 'above', color: '#ef4444' }, { i: 9, text: '▼', pos: 'above', color: '#f5b301', size: 14 }],
  }],

  TURTLE: [[
    [50, 51, 47, 47.5], [47.5, 48, 44, 45], [45, 49, 44.5, 48.5], [48.5, 50, 47, 47.5], [47.5, 48, 45.5, 46],
    [46, 46.5, 42.5, 45.8], [45.8, 50, 45.5, 49.5], [49.5, 53, 49, 52.5], [52.5, 55, 52, 54.5],
  ], {
    lines: [{ level: 44, from: 1, to: 5, color: '#f59e0b', label: 'Eski low (SSL)', anchor: 'start', below: true }],
    marks: [{ i: 5, text: 'Turtle soup', pos: 'below', color: '#f59e0b' }, { i: 6, text: 'BUY', pos: 'above', color: '#22c55e' }],
    highlight: [5], dimOthers: false,
  }],
};

/* ================= TEKSHIRUV RO'YXATI ================= */
const CHECKLIST = [
  'Yuqori timeframe (H4/D1) trendi aniqlandi va savdo shu yo\'nalishda',
  'Narx to\'g\'ri zonada: BUY uchun Discount, SELL uchun Premium',
  'Likvidlik olindi (equal highs/lows yoki sessiya high/low sweep qilindi)',
  'Kuchli displacement va struktura buzilishi (BOS / MSS) bor',
  'Tegilmagan Order Block va/yoki FVG belgilandi',
  'Narx zonaga Killzone vaqtida qaytdi (London / Nyu-York)',
  'Kichik TF da sham patterni bilan tasdiq bor',
  'Stop Loss belgilandi, risk hisobning 1–2% idan oshmaydi',
  'Risk/Reward kamida 1:2 va TP likvidlikka qaratilgan',
  'Muhim yangiliklar (NFP, CPI, FOMC) yaqin emas',
];

/* ================= BILIM TESTI ================= */
const QUIZ = [
  { q: "Bullish Order Block bu...", a: ["Kuchli ko'tarilishdan oldingi oxirgi qizil sham", "Har qanday katta yashil sham", "Eng yuqori nuqtadagi sham", "Doji sham"], c: 0,
    e: "Bullish OB — impuls (displacement) va BOS dan oldingi oxirgi qarama-qarshi (bearish) sham." },
  { q: "Bullish FVG qachon hosil bo'ladi?", a: ["3-sham Low > 1-sham High", "1-sham Low > 3-sham High", "Ikki sham bir xil High ga ega", "Doji paydo bo'lganda"], c: 0,
    e: "1-shamning High i va 3-shamning Low i orasida qoplanmagan bo'shliq qoladi." },
  { q: "Consequent Encroachment (CE) — bu FVG ning qaysi darajasi?", a: ["50%", "0%", "100%", "61.8%"], c: 0,
    e: "CE — FVG ning o'rta nuqtasi (50%). Ko'pincha eng aniq kirish shu yerda." },
  { q: "CHoCH nimani bildiradi?", a: ["Trend xarakterining o'zgarishi — birinchi qarama-qarshi struktura buzilishi", "Trend davom etishi", "Yangilik chiqishi", "Hajmning oshishi"], c: 0,
    e: "Change of Character — o'sish trendida oxirgi HL buzilsa (yoki aksincha), trend burilishi mumkin." },
  { q: "AMD modelida \"M\" harfi nimani anglatadi?", a: ["Manipulyatsiya", "Momentum", "Market", "Maksimum"], c: 0,
    e: "Accumulation → Manipulation → Distribution (Power of 3)." },
  { q: "Judas swing odatda qaysi sessiyada sodir bo'ladi?", a: ["London ochilishida", "Osiyo yopilishida", "Dam olish kunlari", "Nyu-York yopilishida"], c: 0,
    e: "London ochilishida narx ko'pincha kunning haqiqiy yo'nalishiga teskari yolg'on harakat qiladi." },
  { q: "Buy-side liquidity (BSL) qayerda joylashgan?", a: ["Swing high va equal highs ustida", "Swing low ostida", "Tana o'rtasida", "FVG ichida"], c: 0,
    e: "Sotuvchilarning stop-losslari va breakout buy-stoplari high lar ustida to'planadi." },
  { q: "Wyckoff modelida \"Spring\" nima?", a: ["Diapazon pastidan yolg'on chiqish va tez qaytish", "Diapazon yuqorisidan chiqish", "Birinchi impuls", "Kuchli yangilik"], c: 0,
    e: "Spring — akkumulyatsiya pastki chegarasi ostidagi stoplarni yig'ish, keyin markup boshlanadi." },
  { q: "1:3 RR da foydaga chiqish uchun minimal yutuq foizi taxminan qancha?", a: ["25%", "50%", "33%", "75%"], c: 0,
    e: "Yutuq foizi > 1 / (1 + RR) = 1/4 = 25%." },
  { q: "Hisob 50% zarar ko'rsa, uni tiklash uchun necha % foyda kerak?", a: ["100%", "50%", "75%", "150%"], c: 0,
    e: "50% dan qolgan summa ikki baravar o'sishi kerak — 100%." },
  { q: "BUY savdolari uchun qaysi zona afzal?", a: ["Discount (diapazonning pastki 50%)", "Premium (yuqori 50%)", "Equilibrium ustida", "Farqi yo'q"], c: 0,
    e: "Arzon narxda sotib olish — Discount zonasida." },
  { q: "Breaker Block qanday hosil bo'ladi?", a: ["Order Block buzilib, qarama-qarshi rolga o'tganda", "Ikki FVG ustma-ust tushganda", "Doji paydo bo'lganda", "Sessiya ochilganda"], c: 0,
    e: "Buzilgan bullish OB endi qarshilik, buzilgan bearish OB esa support bo'lib ishlaydi." },
  { q: "Bullish Engulfing ning ishonchliligi qachon yuqori?", a: ["Kuchli support / OB zonasida, tushish trendidan keyin", "Trend o'rtasida", "Har doim bir xil", "Flat bozorda"], c: 0,
    e: "Pattern kontekstda — muhim zonada va trend oxirida ishonchli." },
  { q: "Turtle Soup strategiyasining mohiyati nima?", a: ["Eski high/low dan yolg'on breakoutga qarshi savdo", "Trend bo'ylab breakout savdosi", "Faqat yangiliklarda savdo", "Grid strategiyasi"], c: 0,
    e: "Breakout savdogarlarining stoplari yig'iladi, narx qaytadi — biz qaytishni olamiz." },
  { q: "Bitta savdoda tavsiya etilgan maksimal risk?", a: ["Hisobning 1–2%", "10%", "25%", "Butun hisob"], c: 0,
    e: "1–2% risk ketma-ket zararlarda ham hisobni saqlab qoladi." },
];
