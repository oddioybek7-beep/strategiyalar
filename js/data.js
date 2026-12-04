/* Trend konteksti */
const DOWN = [[60, 61, 55, 56], [56, 57, 51, 52], [52, 53, 47, 48]];
const UP = [[40, 45, 39, 44], [44, 49, 43, 48], [48, 53, 47, 52]];

/* Yapon sham patternlari */
const PATTERNS = [
  {
    name: "Bolg'a", en: 'Hammer', type: 'bullish',
    candles: [...DOWN, [46, 47.3, 39, 47], [47, 51, 46.5, 50.5]], hl: [3],
    desc: "Tushish trendi oxirida paydo bo'ladi. Kichik tana yuqorida, pastki soya tanadan kamida 2 baravar uzun. Sotuvchilar narxni tushirdi, lekin xaridorlar uni qaytarib oldi.",
    signal: "Yuqoriga burilish. Keyingi yashil sham tasdiqlaydi.",
  },
  {
    name: "Teskari bolg'a", en: 'Inverted Hammer', type: 'bullish',
    candles: [...DOWN, [46, 53, 45.7, 47], [47.5, 51, 47, 50.5]], hl: [3],
    desc: "Tushish trendi oxirida: kichik tana pastda, uzun yuqori soya. Xaridorlar birinchi marta kuch ko'rsatmoqda.",
    signal: "Yuqoriga burilish ehtimoli, tasdiq kerak.",
  },
  {
    name: 'Osilgan odam', en: 'Hanging Man', type: 'bearish',
    candles: [...UP, [53, 53.3, 45, 52.5], [52, 52.5, 47, 47.5]], hl: [3],
    desc: "Bolg'aga o'xshaydi, lekin o'sish trendi tepasida paydo bo'ladi. Sotuvchilar faollashayotganini ko'rsatadi.",
    signal: "Pastga burilish. Keyingi qizil sham tasdiqlaydi.",
  },
  {
    name: 'Otayotgan yulduz', en: 'Shooting Star', type: 'bearish',
    candles: [...UP, [53, 61, 52, 52.3], [52, 52.5, 47, 47.5]], hl: [3],
    desc: "O'sish trendi tepasida: kichik tana pastda, uzun yuqori soya. Narx yuqoriga urinib, qattiq rad etilgan.",
    signal: "Kuchli pastga burilish signali.",
  },
  {
    name: 'Doji', en: 'Doji', type: 'neutral',
    candles: [...DOWN, [47, 50.5, 43.5, 47.05], [47, 50, 46.5, 49.5]], hl: [3],
    desc: "Ochilish va yopilish deyarli teng. Bozorda ikkilanish — xaridor va sotuvchi kuchlari teng.",
    signal: "Trend zaiflashmoqda. Yo'nalishni keyingi sham belgilaydi.",
  },
  {
    name: 'Yutuvchi (Bullish)', en: 'Bullish Engulfing', type: 'bullish',
    candles: [...DOWN, [48, 48.5, 45, 45.5], [45, 52, 44.5, 51.5]], hl: [3, 4],
    desc: "Kichik qizil shamdan keyin uni to'liq \"yutib yuboradigan\" katta yashil sham. Xaridorlar nazoratni egalladi.",
    signal: "Eng kuchli yuqoriga burilish patternlaridan biri.",
  },
  {
    name: 'Yutuvchi (Bearish)', en: 'Bearish Engulfing', type: 'bearish',
    candles: [...UP, [52, 55, 51.5, 54.5], [55, 55.5, 48, 48.5]], hl: [3, 4],
    desc: "Kichik yashil shamdan keyin uni to'liq yutadigan katta qizil sham. Sotuvchilar nazoratni oldi.",
    signal: "Kuchli pastga burilish.",
  },
  {
    name: 'Tong yulduzi', en: 'Morning Star', type: 'bullish',
    candles: [...DOWN, [48, 48.5, 42, 42.5], [41.5, 42.5, 40, 41], [42, 49, 41.5, 48.5]], hl: [3, 4, 5],
    desc: "3 shamli pattern: katta qizil → kichik tanali \"yulduz\" → birinchi shamning yarmidan yuqori yopiladigan katta yashil.",
    signal: "Ishonchli yuqoriga burilish.",
  },
  {
    name: 'Kechki yulduz', en: 'Evening Star', type: 'bearish',
    candles: [...UP, [52, 58, 51.5, 57.5], [58.5, 60, 57.5, 59], [58, 58.5, 51, 51.5]], hl: [3, 4, 5],
    desc: "3 shamli pattern: katta yashil → kichik tanali yulduz → birinchi shamning yarmidan past yopiladigan katta qizil.",
    signal: "Ishonchli pastga burilish.",
  },
  {
    name: 'Uch oq askar', en: 'Three White Soldiers', type: 'bullish',
    candles: [...DOWN, [47, 51, 46.5, 50.5], [50, 54.5, 49.5, 54], [53.5, 58, 53, 57.5]], hl: [3, 4, 5],
    desc: "Ketma-ket 3 ta katta yashil sham, har biri oldingisidan yuqori yopiladi. Kichik soyalar.",
    signal: "Kuchli o'sish boshlanishi.",
  },
  {
    name: 'Uch qora qarg\'a', en: 'Three Black Crows', type: 'bearish',
    candles: [...UP, [53, 53.5, 49, 49.5], [50, 50.5, 45.5, 46], [46.5, 47, 42, 42.5]], hl: [3, 4, 5],
    desc: "Ketma-ket 3 ta katta qizil sham, har biri oldingisidan past yopiladi.",
    signal: "Kuchli tushish boshlanishi.",
  },
  {
    name: 'Teshib o\'tuvchi chiziq', en: 'Piercing Line', type: 'bullish',
    candles: [...DOWN, [48, 48.5, 42, 42.5], [41, 46.5, 40.5, 46], [46, 50, 45.5, 49.5]], hl: [3, 4],
    desc: "Katta qizil shamdan keyin pastroq ochilib, uning tanasining 50% dan yuqori yopiladigan yashil sham.",
    signal: "Yuqoriga burilish.",
  },
  {
    name: 'Qora bulut', en: 'Dark Cloud Cover', type: 'bearish',
    candles: [...UP, [52, 58, 51.5, 57.5], [59, 59.5, 53.5, 54], [54, 54.5, 50, 50.5]], hl: [3, 4],
    desc: "Katta yashil shamdan keyin yuqoriroq ochilib, uning tanasining 50% dan past yopiladigan qizil sham.",
    signal: "Pastga burilish.",
  },
  {
    name: 'Harami (Bullish)', en: 'Bullish Harami', type: 'bullish',
    candles: [...DOWN, [50, 50.5, 42, 42.5], [44, 46, 43.5, 45.5], [45.5, 49, 45, 48.5]], hl: [3, 4],
    desc: "Katta qizil shamning tanasi ichida joylashgan kichik yashil sham (\"homilador\" ayol). Tushish kuchi so'nmoqda.",
    signal: "Burilish ehtimoli, tasdiq kerak.",
  },
  {
    name: 'Harami (Bearish)', en: 'Bearish Harami', type: 'bearish',
    candles: [...UP, [52, 58.5, 51.5, 58], [56.5, 57, 54, 54.5], [54.5, 55, 51, 51.5]], hl: [3, 4],
    desc: "Katta yashil shamning tanasi ichidagi kichik qizil sham. O'sish kuchi tugamoqda.",
    signal: "Pastga burilish ehtimoli.",
  },
  {
    name: 'Pinset tubi', en: 'Tweezer Bottom', type: 'bullish',
    candles: [...DOWN, [48, 48.5, 44, 44.5], [44.5, 48, 44, 47.5], [47.5, 51, 47, 50.5]], hl: [3, 4],
    desc: "Ikki sham bir xil past nuqtaga ega. Narx bu darajadan pastga o'ta olmadi — kuchli support.",
    signal: "Yuqoriga burilish.",
  },
  {
    name: 'Pinset cho\'qqisi', en: 'Tweezer Top', type: 'bearish',
    candles: [...UP, [52, 56, 51.5, 55.5], [55.5, 56, 52, 52.5], [52.5, 53, 49, 49.5]], hl: [3, 4],
    desc: "Ikki sham bir xil yuqori nuqtaga ega. Narx bu darajadan o'ta olmadi — kuchli qarshilik.",
    signal: "Pastga burilish.",
  },
  {
    name: 'Marubozu', en: 'Marubozu', type: 'bullish',
    candles: [[50, 51, 48, 49], [49, 50.5, 47.5, 50], [50, 50.5, 48.5, 49.5], [49.5, 57, 49.5, 57], [57, 59, 56, 58.5]], hl: [3],
    desc: "Soyasiz yoki deyarli soyasiz katta tanali sham. Bir tomon to'liq nazoratda. Qizil marubozu — aksincha.",
    signal: "Harakat davom etishi (momentum).",
  },
  {
    name: 'Aylanuvchi tepa', en: 'Spinning Top', type: 'neutral',
    candles: [...UP, [52, 55, 49, 52.6], [52.5, 54, 50, 51]], hl: [3],
    desc: "Kichik tana, yuqori va pastki soyalar deyarli teng. Bozor qaror qabul qila olmayapti.",
    signal: "Noaniqlik — trend sekinlashishi mumkin.",
  },
];

/* ===== Order Block ===== */
const OB_CANDLES = [
  [60, 61, 57, 58], [58, 59, 55, 56], [56, 58, 55, 57.5], [57.5, 58, 53, 54],
  [54, 55, 51, 52],          // 4 - Bullish OB (oxirgi qizil sham)
  [52, 59, 51.5, 58.5], [58.5, 64, 58, 63.5],
  [63.5, 65, 61.5, 62], [62, 62.5, 57, 57.5], [57.5, 58, 53.5, 54.5],
  [54.5, 60, 54, 59.5], [59.5, 66, 59, 65.5],
];
const OB_OPTS = {
  zones: [{ from: 4, to: 11, top: 54, bot: 51, color: '#3b82f6', label: 'ORDER BLOCK', labelPos: 'bottom' }],
  lines: [{ level: 61, from: 0, to: 6, color: '#e5e9f0', label: 'BOS', anchor: 'start' }],
  marks: [{ i: 9, text: 'Kirish', pos: 'below', color: '#22c55e' }, { i: 4, text: 'OB', pos: 'below', color: '#3b82f6' }],
};

/* ===== FVG ===== */
const FVG_CANDLES = [
  [50, 51, 48, 49], [49, 50, 47, 48], [48, 49.5, 46.5, 49],
  [49, 52, 48.5, 51.5],      // 3 - 1-sham (High = 52)
  [51.5, 60, 51, 59.5],      // 4 - impuls
  [59.5, 62, 56, 61],        // 5 - 3-sham (Low = 56)
  [61, 63, 59, 59.5], [59.5, 60, 54.2, 56], [56, 61, 55.5, 60.5], [60.5, 66, 60, 65.5],
];
const FVG_OPTS = {
  zones: [{ from: 3, to: 9, top: 56, bot: 52, color: '#a855f7', label: 'FVG' }],
  lines: [{ level: 54, from: 3, to: 9, color: '#a855f7', label: 'CE 50%', dash: '2 3', below: true }],
  marks: [{ i: 3, text: '1', pos: 'above' }, { i: 4, text: '2', pos: 'above' }, { i: 5, text: '3', pos: 'above' },
          { i: 7, text: 'Kirish', pos: 'below', color: '#22c55e' }],
  highlight: [3, 4, 5], dimOthers: false,
};

/* ===== Kombinatsiyalangan strategiya ===== */
const COMBO_CANDLES = [
  [56, 57, 53, 54], [54, 55, 50, 51], [51, 54, 50.5, 53.5], [53.5, 54.5, 50.1, 51],
  [51, 51.5, 47, 48.5],      // 4 - sweep + OB
  [48.5, 56, 48, 55.5],      // 5 - displacement
  [55.5, 60, 54.5, 59.5],    // 6 - BOS, FVG (51.5 - 54.5)
  [59.5, 61, 57, 57.5], [57.5, 58, 53, 54],  // 8 - CE ga qaytish (kirish)
  [54, 59, 53.5, 58.5], [58.5, 64, 58, 63.5], [63.5, 66.5, 63, 66],
];
const COMBO_OPTS = {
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
};

/* ===== Hero grafigi ===== */
const HERO_CANDLES = [
  [52, 54, 50, 51], [51, 52, 47, 48], [48, 50, 46.5, 49.5], [49.5, 50, 45, 46], [46, 47, 43, 44.5],
  [44.5, 52, 44, 51.5], [51.5, 57, 51, 56.5], [56.5, 58, 54, 54.5], [54.5, 55, 51.5, 52.5],
  [52.5, 57, 52, 56.5], [56.5, 61, 56, 60.5], [60.5, 62, 58.5, 59], [59, 64, 58.5, 63.5], [63.5, 67, 63, 66.5],
];
const HERO_OPTS = {
  w: 480, h: 260,
  zones: [
    { from: 4, to: 13, top: 46, bot: 43, color: '#3b82f6', label: 'OB' },
    { from: 5, to: 13, top: 51, bot: 47, color: '#a855f7', label: 'FVG' },
  ],
  lines: [{ level: 54, from: 0, to: 6, color: '#e5e9f0', label: 'BOS', anchor: 'start' }],
};

/* ===== Tekshiruv ro'yxati ===== */
const CHECKLIST = [
  'Yuqori timeframe (H4/D1) trendi aniqlandi va savdo shu yo\'nalishda',
  'Likvidlik olindi (equal highs/lows yoki sessiya high/low sweep qilindi)',
  'Kuchli displacement va struktura buzilishi (BOS) bor',
  'Tegilmagan Order Block va/yoki FVG belgilandi',
  'Narx zonaga qaytdi (kirish CE yoki OB chetida)',
  'Kichik TF da sham patterni bilan tasdiq bor',
  'Stop Loss belgilandi, risk hisobning 1–2% idan oshmaydi',
  'Risk/Reward kamida 1:2',
  'Muhim yangiliklar (NFP, CPI, FOMC) yaqin emas',
];
