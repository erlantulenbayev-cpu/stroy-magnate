/* ============================================================================
   STROY MAGNATE PRO 7D — 2027 ROYAL AAA EDITION (engine7d.js)
   - True 3D/7D WebGL Studio Render (Three.js PBR lighting, glowing windows,
     animated water bay, rotating crane, sparks, fireworks, 0%->10%..->100% rise)
   - Self-Upgrading Visual AI Regenerator (auto-evolves city & infinite towers #∞)
   - Interactive 3D Carousel "Predmetlar" (Cars, Jets, Yachts, Watches, Phones, Gems)
   - Business World Exchange ("Birja"), 5-Section Deep "Profil", Flying Ad Plane
   ============================================================================ */

const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
if (tg) {
  try { tg.ready(); tg.expand(); } catch (e) {}
}

const AD_CONFIG = {
  adsgramBlockId: "",
  monetagZoneId: "",
  firstFreeMinutes: 3,
  minCooldownSec: 180,
  maxAdsPerHour: 5
};

const I18N = {
  uz: {
    dunyo: "Dunyo", shahrim: "Shahrim", predmetlar: "Predmetlar", birja: "Birja", profil: "Profil",
    buildBtn: "QAVAT QURISH (+10%)", clickLbl: "klik", hourLbl: "soat", nextCard: "Keyingi VIP Karta",
    x2: "×2 Daromad", wheel: "Omad Charxi", daily: "Kunlik Bonus",
    cards: ["1. ODDIY USTA", "2. TAJRIBALI PRORAB", "3. BOSH MUHANDIS", "4. QURILISH DIREKTORI", "5. SHAHAR MAGNATI", "6. IMPERATOR • QORA KARTA"]
  },
  kz: {
    dunyo: "Әлем", shahrim: "Қалам", predmetlar: "Заттар", birja: "Биржа", profil: "Профиль",
    buildBtn: "ҚАБАТ САЛУ (+10%)", clickLbl: "клик", hourLbl: "сағ", nextCard: "Келесі VIP Карта",
    x2: "×2 Табыс", wheel: "Сәттілік Дөңгелегі", daily: "Күндік Бонус",
    cards: ["1. ҚАРАПАЙЫМ ШЕБЕР", "2. ТӘЖІРИБЕЛІ ПРОРАБ", "3. БАС ИНЖЕНЕР", "4. ҚҰРЫЛЫС ДИРЕКТОРЫ", "5. ҚАЛА МАГНАТЫ", "6. ИМПЕРАТОР • ҚАРА КАРТА"]
  },
  ru: {
    dunyo: "Мир", shahrim: "Городок", predmetlar: "Предметы", birja: "Биржа", profil: "Профиль",
    buildBtn: "ПОСТРОИТЬ ЭТАЖ (+10%)", clickLbl: "клик", hourLbl: "ч", nextCard: "След. VIP Карта",
    x2: "×2 Доход", wheel: "Колесо Удачи", daily: "Ежедн. Бонус",
    cards: ["1. ОБЫЧНЫЙ МАСТЕР", "2. ОПЫТНЫЙ ПРОРАБ", "3. ГЛАВНЫЙ ИНЖЕНЕР", "4. ДИРЕКТОР СТРОЙКИ", "5. МАГНАТ ГОРОДА", "6. ИМПЕРАТОР • ЧЁРНАЯ КАРТА"]
  },
  en: {
    dunyo: "World", shahrim: "My City", predmetlar: "Items", birja: "Exchange", profil: "Profile",
    buildBtn: "BUILD FLOOR (+10%)", clickLbl: "click", hourLbl: "hr", nextCard: "Next VIP Card",
    x2: "×2 Income", wheel: "Lucky Wheel", daily: "Daily Bonus",
    cards: ["1. ROOKIE BUILDER", "2. SITE FOREMAN", "3. CHIEF ENGINEER", "4. PROJECT DIRECTOR", "5. CITY TYCOON", "6. EMPEROR • BLACK CARD"]
  },
  tr: {
    dunyo: "Dünya", shahrim: "Şehrim", predmetlar: "Eşyalar", birja: "Borsa", profil: "Profil",
    buildBtn: "KAT İNŞA ET (+10%)", clickLbl: "tık", hourLbl: "sa", nextCard: "Sonraki VIP Kart",
    x2: "×2 Gelir", wheel: "Şans Çarkı", daily: "Günlük Bonus",
    cards: ["1. ACEMİ USTA", "2. ŞANTİYE ŞEFİ", "3. BAŞ MÜHENDİS", "4. İNŞAAT DİREKTÖRÜ", "5. ŞEHİR MAGNATI", "6. İMPARATOR • SİYAH KART"]
  },
  ar: {
    dunyo: "العالم", shahrim: "مدينتي", predmetlar: "المقتنيات", birja: "البورصة", profil: "الملف",
    buildBtn: "بناء طابق (+10%)", clickLbl: "نقرة", hourLbl: "ساعة", nextCard: "بطاقة VIP التالية",
    x2: "×2 الدخل", wheel: "عجلة الحظ", daily: "مكافأة يومية",
    cards: ["1. عامل مبتدئ", "2. مشرف موقع", "3. كبير المهندسين", "4. مدير الإنشاءات", "5. قطب المدينة", "6. الإمبراطور • البطاقة السوداء"]
  },
  zh: {
    dunyo: "世界", shahrim: "我的城市", predmetlar: "物品", birja: "交易所", profil: "个人",
    buildBtn: "建造楼层 (+10%)", clickLbl: "点击", hourLbl: "小时", nextCard: "下一张VIP卡",
    x2: "×2 收益", wheel: "幸运轮盘", daily: "每日奖励",
    cards: ["1. 初级工匠", "2. 资深工长", "3. 总工程师", "4. 建设总监", "5. 城市大亨", "6. 帝国黑卡至尊"]
  },
  es: {
    dunyo: "Mundo", shahrim: "Mi Ciudad", predmetlar: "Objetos", birja: "Bolsa", profil: "Perfil",
    buildBtn: "CONSTRUIR PISO (+10%)", clickLbl: "clic", hourLbl: "h", nextCard: "Siguiente Tarjeta VIP",
    x2: "×2 Ingresos", wheel: "Ruleta Suerte", daily: "Bono Diario",
    cards: ["1. MAESTRO NOVATO", "2. CAPATAZ DE OBRA", "3. INGENIERO JEFE", "4. DIRECTOR DE OBRA", "5. MAGNATE URBANO", "6. EMPERADOR • TARJETA NEGRA"]
  }
};

const COUNTRIES = [
  { code: "UZ", flag: "🇺🇿", name: "O‘zbekiston" },
  { code: "KZ", flag: "🇰🇿", name: "Qozog‘iston" },
  { code: "TR", flag: "🇹🇷", name: "Turkiya" },
  { code: "RU", flag: "🇷🇺", name: "Rossiya" },
  { code: "AE", flag: "🇦🇪", name: "BAA / Dubay" },
  { code: "US", flag: "🇺🇸", name: "AQSH" },
  { code: "SA", flag: "🇸🇦", name: "Saudiya" },
  { code: "CN", flag: "🇨🇳", name: "Xitoy" },
  { code: "ES", flag: "🇪🇸", name: "Ispaniya" }
];

const CARD_THRESHOLDS = [0, 500000, 25000000, 1500000000, 80000000000, 5000000000000];
const CARD_MULTS = [1, 1.5, 2.5, 4.5, 8.0, 16.0];

const ZONES = [
  { id: 0, name: "1. Xususiy Sektor", unlockCost: 0 },
  { id: 1, name: "2. Turar-Joy & Ta’lim", unlockCost: 250000 },
  { id: 2, name: "3. Kurort & Mehmonxona", unlockCost: 8500000 },
  { id: 3, name: "4. Savdo & Expo Citi", unlockCost: 250000000 },
  { id: 4, name: "5. Osmono‘par Citi", unlockCost: 9500000000 },
  { id: 5, name: "6. Kelajak & Kosmos ∞", unlockCost: 450000000000 }
];

const BASE_BUILDINGS = [
  { id: "b1", zone: 0, name: "Zamonaviy Kottej", style: "cottage", baseCost: 1500, baseRent: 1200, color: 0x38bdf8 },
  { id: "b2", zone: 0, name: "Smart Villa & Hovuz", style: "villa", baseCost: 8500, baseRent: 7800, color: 0x10b981 },
  { id: "b3", zone: 1, name: "Xalqaro Maktab & Campus", style: "campus", baseCost: 65000, baseRent: 62000, color: 0xf59e0b },
  { id: "b4", zone: 1, name: "Royal Residence 7D", style: "tower", baseCost: 340000, baseRent: 350000, color: 0x818cf8 },
  { id: "b5", zone: 2, name: "5★ Garden Hotel", style: "hotel", baseCost: 2200000, baseRent: 2400000, color: 0xf472b6 },
  { id: "b6", zone: 2, name: "Burj Al Arab Resort", style: "sail", baseCost: 14000000, baseRent: 16500000, color: 0x38bdf8 },
  { id: "b7", zone: 3, name: "Tashkent City Mall", style: "dome", baseCost: 95000000, baseRent: 115000000, color: 0xfbbf24 },
  { id: "b8", zone: 3, name: "Expo Center & Museum", style: "dome", baseCost: 580000000, baseRent: 720000000, color: 0x34d399 },
  { id: "b9", zone: 4, name: "Nest One (266.5m)", style: "spire", baseCost: 4200000000, baseRent: 5400000000, color: 0x60a5fa },
  { id: "b10", zone: 4, name: "Burj Khalifa (828m)", style: "spire", baseCost: 38000000000, baseRent: 52000000000, color: 0xffd700 },
  { id: "b11", zone: 5, name: "Jeddah Tower (1,008m)", style: "spire", baseCost: 320000000000, baseRent: 460000000000, color: 0x00f5d4 },
  { id: "b12", zone: 5, name: "Orbital Space Elevator", style: "spire", baseCost: 2800000000000, baseRent: 4200000000000, color: 0xc084fc }
];

const STOCKS_INIT = [
  { id: "nvz", ticker: "NVZ", name: "Nvizia Chips", icon: "🔲", bg: "#1e293b", price: 25, history: [21,23,22,25,24,26,25,27,25] },
  { id: "vlt", ticker: "VLT", name: "Volt Motors", icon: "⚡", bg: "#064e3b", price: 14, history: [16,15,14,13,15,14,12,13,14] },
  { id: "lbn", ticker: "LBN", name: "Lion Bank", icon: "🏛️", bg: "#1e3a8a", price: 18, history: [14,15,16,15,17,18,17,19,18] },
  { id: "slr", ticker: "SLR", name: "Solaris Energy", icon: "☀️", bg: "#78350f", price: 9, history: [11,10,9,8,10,9,8,9,9] },
  { id: "btc", ticker: "BTC", name: "ByteCoin", icon: "₿", bg: "#92400e", price: 42, history: [35,38,36,40,39,44,41,43,42] },
  { id: "grn", ticker: "GRN", name: "GreenFarm", icon: "🌱", bg: "#14532d", price: 6, history: [4,5,4.5,5.5,6,5.8,6.2,6,6] },
  { id: "sky", ticker: "SKY", name: "SkyHaven Air", icon: "✈️", bg: "#0c4a6e", price: 11, history: [13,12,11,10,12,11,10,11,11] },
  { id: "ttn", ticker: "TTN", name: "Titan Estates", icon: "🏙️", bg: "#4c1d95", price: 31, history: [26,27,29,28,30,32,31,33,31] }
];

const COLLECTIONS = [
  {
    id: "cars", title: "Avtomobillar", ico: "🏎️", accent: "#38bdf8",
    items: [
      { id: "c1", name: "Classic Sedan 88", cost: 25000, bonus: 0.03, color: "#94a3b8" },
      { id: "c2", name: "Mercedes G63 AMG", cost: 180000, bonus: 0.06, color: "#1e293b" },
      { id: "c3", name: "Stallion R V8", cost: 950000, bonus: 0.12, color: "#f97316" },
      { id: "c4", name: "Rolls-Royce Spectre", cost: 6500000, bonus: 0.22, color: "#ffd700" },
      { id: "c5", name: "Celestia GT Hypercar", cost: 85000000, bonus: 0.45, color: "#00f5d4" }
    ]
  },
  {
    id: "jets", title: "Samolyotlar", ico: "🛩️", accent: "#f5c451",
    items: [
      { id: "j1", name: "Skylark 100", cost: 1200000, bonus: 0.10, color: "#e2e8f0" },
      { id: "j2", name: "Sovereign 700", cost: 18000000, bonus: 0.25, color: "#38bdf8" },
      { id: "j3", name: "Gulfstream G700 VIP", cost: 180000000, bonus: 0.50, color: "#f59e0b" },
      { id: "j4", name: "Empyrean One Gold", cost: 2500000000, bonus: 1.00, color: "#ffd700" }
    ]
  },
  {
    id: "yachts", title: "Yaxtalar", ico: "🛥️", accent: "#00f5d4",
    items: [
      { id: "y1", name: "Sohil Yuguruvchisi", cost: 450000, bonus: 0.08, color: "#38bdf8" },
      { id: "y2", name: "Moviy Marlin 65", cost: 12000000, bonus: 0.20, color: "#0284c7" },
      { id: "y3", name: "Super-Yaxta Eclipse", cost: 95000000, bonus: 0.40, color: "#f8fafc" },
      { id: "y4", name: "Tadqiqotchi X (Helipad)", cost: 1800000000, bonus: 0.90, color: "#ffd700" }
    ]
  },
  {
    id: "watches", title: "Soatlar", ico: "⌚", accent: "#c084fc",
    items: [
      { id: "w1", name: "Raqamli Xronograf", cost: 15000, bonus: 0.02, color: "#64748b" },
      { id: "w2", name: "Belvedere Classic", cost: 120000, bonus: 0.05, color: "#e2e8f0" },
      { id: "w3", name: "Oltin Rolex Daytona", cost: 850000, bonus: 0.12, color: "#ffd700" },
      { id: "w4", name: "Muzlik Olmosi Tourbillon", cost: 45000000, bonus: 0.35, color: "#38bdf8" }
    ]
  },
  {
    id: "phones", title: "Telefonlar", ico: "📱", accent: "#fbbf24",
    items: [
      { id: "ph1", name: "Clamshell 88", cost: 5000, bonus: 0.01, color: "#94a3b8" },
      { id: "ph2", name: "TouchOne 3G", cost: 35000, bonus: 0.03, color: "#38bdf8" },
      { id: "ph3", name: "Titanium Pro Max", cost: 250000, bonus: 0.08, color: "#f59e0b" },
      { id: "ph4", name: "Brillant «Aurum» 24K", cost: 9500000, bonus: 0.25, color: "#ffd700" }
    ]
  },
  {
    id: "gems", title: "Zargarlik", ico: "💎", accent: "#f472b6",
    items: [
      { id: "gm1", name: "Kumush Uzuk", cost: 45000, bonus: 0.04, color: "#cbd5e1" },
      { id: "gm2", name: "Qirollik Sapfiri", cost: 1500000, bonus: 0.15, color: "#2563eb" },
      { id: "gm3", name: "Imperator Toji (24K)", cost: 120000000, bonus: 0.55, color: "#ffd700" }
    ]
  }
];

const PUDRAT_ITEMS = [
  { id: "p1", name: "G‘isht & Beton Brigadasi", ico: "🧱", baseCost: 2500, clickAdd: 150, rentPct: 0.05 },
  { id: "p2", name: "7D Minora Kran Parki", ico: "🏗️", baseCost: 18000, clickAdd: 900, rentPct: 0.10 },
  { id: "p3", name: "Bosh Arxitektor & Direktor", ico: "👔", baseCost: 140000, clickAdd: 5500, rentPct: 0.20 },
  { id: "p4", name: "Genpudrat Xolding (AI)", ico: "🏢", baseCost: 2500000, clickAdd: 45000, rentPct: 0.40 }
];

let state = {
  onboarded: false,
  country: COUNTRIES[0],
  firmName: "Golden Tower Group",
  firmEmblem: "🏛️",
  lang: "uz",
  dayMode: false,
  soundOn: true,
  balance: 10000,
  totalTurnover: 10000,
  cardLevel: 1,
  prestige: 0,
  empirePoints: 0,
  noAdsVIP: false,
  activeZone: 0,
  unlockedZones: [0],
  activeBldgId: "b1",
  stepProgress: 0,
  buildings: {},
  infiniteTowers: [],
  pudrat: { p1: 0, p2: 0, p3: 0, p4: 0 },
  garage: [],
  favorites: [],
  stocks: JSON.parse(JSON.stringify(STOCKS_INIT)),
  portfolio: {},
  aiLevel: 1,
  aiAutoOn: false,
  aiChatHistory: [
    { from: "ai", text: "Salom! Men Stroy AI PRO. Qurilish, Birja va VIP Kartalar bo‘yicha istalgan savolingizni bering!" }
  ],
  x2EndTime: 0,
  dailyDay: 1,
  lastDailyClaim: 0,
  totalClicks: 0,
  totalFloorsBuilt: 0,
  claimedAch: [],
  sessionStart: Date.now(),
  lastAdShown: 0,
  adsThisHour: 0
};

function loadGame() {
  try {
    const raw = localStorage.getItem("sm_royal_aaa_2027_v3");
    if (raw) {
      const saved = JSON.parse(raw);
      state = Object.assign(state, saved);
      if (!state.stocks || !state.stocks.length) state.stocks = JSON.parse(JSON.stringify(STOCKS_INIT));
    }
  } catch (e) {}
}

function saveGame() {
  try {
    localStorage.setItem("sm_royal_aaa_2027_v3", JSON.stringify(state));
  } catch (e) {}
}

function fmtMoney(n, showCents = false) {
  if (!isFinite(n) || isNaN(n)) n = 0;
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  const suffixes = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc", "Ud", "Dd"];
  if (abs < 1000) {
    return sign + "$" + (showCents ? abs.toFixed(2) : Math.round(abs).toLocaleString("en-US"));
  }
  const tier = Math.min(suffixes.length - 1, Math.floor(Math.log10(abs) / 3));
  const scaled = abs / Math.pow(1000, tier);
  return sign + "$" + scaled.toFixed(scaled >= 100 ? 1 : 2) + suffixes[tier];
}

let audioCtx = null;
function playTone(freq = 520, type = "sine", dur = 0.08) {
  if (tg && tg.HapticFeedback) {
    try { tg.HapticFeedback.impactOccurred("light"); } catch (e) {}
  }
  if (!state.soundOn) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function getAllBuildings() {
  return [...BASE_BUILDINGS, ...state.infiniteTowers];
}

function getActiveBuilding() {
  const all = getAllBuildings();
  let b = all.find(x => x.id === state.activeBldgId);
  if (!b) {
    b = all[0];
    state.activeBldgId = b.id;
  }
  return b;
}

function getStepCost(b) {
  const lvl = (state.buildings[b.id] && state.buildings[b.id].level) || 0;
  const aiDiscount = Math.max(0.6, 1 - (state.aiLevel - 1) * 0.04);
  const fullCost = b.baseCost * Math.pow(1.42, lvl) * aiDiscount;
  return Math.max(100, fullCost / 10);
}

function getHourlyIncome() {
  let base = 1200;
  getAllBuildings().forEach(b => {
    const lvl = (state.buildings[b.id] && state.buildings[b.id].level) || 0;
    if (lvl > 0) base += b.baseRent * lvl;
  });
  let pudratBonus = 1 + (state.pudrat.p1 * 0.05) + (state.pudrat.p2 * 0.1) + (state.pudrat.p3 * 0.2) + (state.pudrat.p4 * 0.4);
  let garageBonus = 1;
  COLLECTIONS.forEach(col => {
    col.items.forEach(it => {
      if (state.garage.includes(it.id)) garageBonus += it.bonus;
    });
  });
  const cardMult = CARD_MULTS[state.cardLevel - 1] || 1;
  const prestigeMult = 1 + state.prestige * 0.5;
  const x2Mult = Date.now() < state.x2EndTime ? 2 : 1;
  return base * pudratBonus * garageBonus * cardMult * prestigeMult * x2Mult;
}

function getClickIncome() {
  let base = 250 + (state.pudrat.p1 * 150) + (state.pudrat.p2 * 900) + (state.pudrat.p3 * 5500) + (state.pudrat.p4 * 45000);
  const cardMult = CARD_MULTS[state.cardLevel - 1] || 1;
  const prestigeMult = 1 + state.prestige * 0.5;
  const x2Mult = Date.now() < state.x2EndTime ? 2 : 1;
  return base * cardMult * prestigeMult * x2Mult + (getHourlyIncome() * 0.002);
}

function ensureInfiniteTowers() {
  const prefixes = ["Quantum", "Solaris", "Obsidian", "Imperial", "Zenith", "Celestial", "Aurelia", "Titan", "Nova", "Apex"];
  const suffixes = ["Spire", "Tower", "Citadel", "Plaza", "Skyport", "Monolith", "Palace", "Vertex"];
  const colors = [0xffd700, 0x38bdf8, 0x00f5d4, 0xc084fc, 0xf472b6, 0x34d399];
  const builtCount = Object.values(state.buildings).filter(x => x.level > 0).length;
  while (state.infiniteTowers.length < Math.max(4, builtCount - 6)) {
    const idx = state.infiniteTowers.length + 13;
    const prev = state.infiniteTowers.length > 0 ? state.infiniteTowers[state.infiniteTowers.length - 1] : BASE_BUILDINGS[BASE_BUILDINGS.length - 1];
    state.infiniteTowers.push({
      id: "inf_" + idx,
      zone: 5,
      name: `${prefixes[idx % prefixes.length]} ${suffixes[(idx * 3) % suffixes.length]} #${idx}`,
      style: "spire",
      baseCost: prev.baseCost * 3.2,
      baseRent: prev.baseRent * 3.5,
      color: colors[idx % colors.length]
    });
  }
}

function checkVipCardUpgrade() {
  if (state.cardLevel >= 6) return;
  const nextReq = CARD_THRESHOLDS[state.cardLevel];
  if (state.totalTurnover >= nextReq) {
    state.cardLevel++;
    document.body.className = (state.dayMode ? "day-mode " : "") + "theme-card-" + state.cardLevel;
    playTone(880, "triangle", 0.35);
    trigger3DFireworks(0xffd700);
    rebuildDunyo3DModel();
    rebuildShahrim3DModels();
    updateAIStory(`👑 TABRIKLAYMIZ! Yangi VIP Karta #${state.cardLevel} ochildi! Daromad ×${CARD_MULTS[state.cardLevel - 1]} ga oshdi va 7D shahar muhiti yangilandi!`);
  }
}

// ============================================================================
// TRUE 3D/7D WEBGL STUDIO RENDER ENGINE (THREE.JS)
// ============================================================================
let scene1, camera1, renderer1, activeMeshGroup, craneArm1, droneGroup1, waterMesh1, sparks1 = [];
let scene2, camera2, renderer2, cityBuildingsGroup, droneGroup2;
let threeReady = false;

function makeWindowTexture(accentHex = "#fef08a") {
  const cv = document.createElement("canvas");
  cv.width = 128; cv.height = 256;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = "#0b1528";
  ctx.fillRect(0, 0, 128, 256);
  for (let y = 10; y < 246; y += 22) {
    for (let x = 10; x < 118; x += 22) {
      const lit = (x * 7 + y * 13) % 5 !== 0;
      ctx.fillStyle = lit ? accentHex : "#1e293b";
      ctx.fillRect(x, y, 14, 14);
    }
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function build3DArchitecturalMesh(style, pct, accentColorHex, isCompleted) {
  const grp = new THREE.Group();
  const eff = isCompleted ? 1.0 : Math.max(0.06, pct);
  const winTex = makeWindowTexture(isCompleted ? "#fef08a" : "#38bdf8");

  const glassMat = new THREE.MeshStandardMaterial({
    color: accentColorHex,
    map: winTex,
    metalness: 0.65,
    roughness: 0.2,
    emissive: new THREE.Color(accentColorHex),
    emissiveIntensity: isCompleted ? 0.32 : 0.15
  });
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.2, roughness: 0.5 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd700, metalness: 0.85, roughness: 0.15, emissive: 0xb45309, emissiveIntensity: 0.25 });

  // Concrete Foundation Platform
  const baseGeo = new THREE.BoxGeometry(3.2, 0.22, 3.2);
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.position.y = 0.11;
  baseMesh.receiveShadow = true;
  grp.add(baseMesh);

  if (eff <= 0.08) {
    for (let x = -1; x <= 1; x += 0.5) {
      for (let z = -1; z <= 1; z += 0.5) {
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.7), goldMat);
        rod.position.set(x, 0.45, z);
        grp.add(rod);
      }
    }
    return grp;
  }

  const maxH = style === "spire" ? 6.2 : style === "hotel" ? 4.4 : style === "dome" ? 3.2 : 2.6;
  const h = maxH * eff;

  if (style === "cottage") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, h * 0.72, 1.8), wallMat);
    body.position.y = 0.22 + (h * 0.72) / 2;
    body.castShadow = true;
    grp.add(body);
    if (eff >= 0.7) {
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.75, 1.05, 4), new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.4 }));
      roof.position.y = 0.22 + h * 0.72 + 0.52;
      roof.rotation.y = Math.PI / 4;
      grp.add(roof);
    }
  } else if (style === "villa") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.1, h * 0.8, 1.7), glassMat);
    body.position.set(-0.3, 0.22 + (h * 0.8) / 2, -0.2);
    grp.add(body);
    const pool = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.14, 1.1),
      new THREE.MeshStandardMaterial({ color: 0x00f5d4, emissive: 0x0284c7, emissiveIntensity: 0.6, roughness: 0.1 })
    );
    pool.position.set(0.85, 0.26, 0.75);
    grp.add(pool);
  } else if (style === "dome") {
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, h * 0.6, 2.2), glassMat);
    body.position.y = 0.22 + (h * 0.6) / 2;
    grp.add(body);
    if (eff >= 0.6) {
      const dome = new THREE.Mesh(new THREE.SphereGeometry(1.15, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), goldMat);
      dome.position.y = 0.22 + h * 0.6;
      grp.add(dome);
    }
  } else if (style === "spire") {
    const t1 = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.25, h * 0.45, 6), glassMat);
    t1.position.y = 0.22 + (h * 0.45) / 2;
    grp.add(t1);
    if (eff >= 0.4) {
      const t2 = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.85, h * 0.35, 6), glassMat);
      t2.position.y = 0.22 + h * 0.45 + (h * 0.35) / 2;
      grp.add(t2);
    }
    if (eff >= 0.75) {
      const t3 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.5, h * 0.25, 6), goldMat);
      t3.position.y = 0.22 + h * 0.8 + (h * 0.25) / 2;
      grp.add(t3);
      const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.08, 1.1), goldMat);
      needle.position.y = 0.22 + h * 1.05 + 0.55;
      grp.add(needle);
    }
  } else {
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, h, 2.0), glassMat);
    body.position.y = 0.22 + h / 2;
    grp.add(body);
  }

  if (!isCompleted && eff < 1.0) {
    const scaffGeo = new THREE.BoxGeometry(2.75, h + 0.3, 2.75);
    const edges = new THREE.EdgesGeometry(scaffGeo);
    const line = new THREE.LineSegments(edges, new THREE.LineBasicMaterial({ color: 0xef4444 }));
    line.position.y = 0.22 + (h + 0.3) / 2;
    grp.add(line);
  }

  return grp;
}

function create3DDrone() {
  const g = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.28, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.15 })
  );
  body.scale.set(1.4, 0.5, 1.1);
  g.add(body);

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.03, 8, 24),
    new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0xf59e0b, emissiveIntensity: 0.6 })
  );
  ring.rotation.x = Math.PI / 2;
  g.add(ring);

  const rotorMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
  [[-0.55, 0.55], [0.55, 0.55], [-0.55, -0.55], [0.55, -0.55]].forEach(([ax, az]) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.78), new THREE.MeshStandardMaterial({ color: 0xf5c451 }));
    arm.rotation.z = Math.PI / 2;
    arm.rotation.y = Math.atan2(az, ax);
    arm.position.set(ax * 0.5, 0.04, az * 0.5);
    g.add(arm);

    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.26, 16), rotorMat);
    disc.rotation.x = -Math.PI / 2;
    disc.position.set(ax, 0.09, az);
    g.add(disc);
  });

  const cone = new THREE.Mesh(
    new THREE.ConeGeometry(0.7, 1.8, 16, 1, true),
    new THREE.MeshBasicMaterial({ color: 0x00f5d4, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
  );
  cone.position.y = -0.95;
  g.add(cone);

  return g;
}

function initThreeScenes() {
  if (typeof THREE === "undefined") return;

  const cv1 = document.getElementById("canvas-dunyo");
  if (cv1) {
    scene1 = new THREE.Scene();
    scene1.fog = new THREE.FogExp2(0x070d1d, 0.032);
    camera1 = new THREE.PerspectiveCamera(42, cv1.clientWidth / cv1.clientHeight, 0.1, 100);
    camera1.position.set(6.5, 5.2, 7.2);
    camera1.lookAt(0, 1.6, 0);

    renderer1 = new THREE.WebGLRenderer({ canvas: cv1, antialias: true, alpha: true });
    renderer1.setSize(cv1.clientWidth, cv1.clientHeight);
    renderer1.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const amb1 = new THREE.AmbientLight(0xffffff, 0.7);
    scene1.add(amb1);
    const dir1 = new THREE.DirectionalLight(0xffedd5, 1.35);
    dir1.position.set(8, 14, 10);
    scene1.add(dir1);
    const rim1 = new THREE.PointLight(0x38bdf8, 1.4, 25);
    rim1.position.set(-6, 6, -5);
    scene1.add(rim1);

    const ground1 = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 36),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.8 })
    );
    ground1.rotation.x = -Math.PI / 2;
    scene1.add(ground1);

    waterMesh1 = new THREE.Mesh(
      new THREE.PlaneGeometry(36, 14),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.85, roughness: 0.15, emissive: 0x0369a1, emissiveIntensity: 0.35 })
    );
    waterMesh1.rotation.x = -Math.PI / 2;
    waterMesh1.position.set(0, 0.02, -10);
    scene1.add(waterMesh1);

    const bgTex = makeWindowTexture("#38bdf8");
    for (let i = -5; i <= 5; i++) {
      if (Math.abs(i) < 2) continue;
      const bh = 2.5 + ((Math.abs(i) * 1.3) % 4.5);
      const tMesh = new THREE.Mesh(
        new THREE.BoxGeometry(1.4, bh, 1.4),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, map: bgTex, metalness: 0.6, roughness: 0.25 })
      );
      tMesh.position.set(i * 2.4, bh / 2, -5.5 - (Math.abs(i) % 2) * 2);
      scene1.add(tMesh);
    }

    const craneGrp = new THREE.Group();
    const craneMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.6, roughness: 0.3 });
    const mast = new THREE.Mesh(new THREE.BoxGeometry(0.24, 6.8, 0.24), craneMat);
    mast.position.y = 3.4;
    craneGrp.add(mast);
    craneArm1 = new THREE.Group();
    craneArm1.position.y = 6.6;
    const jib = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.18, 0.22), craneMat);
    jib.position.x = -1.2;
    craneArm1.add(jib);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.2), new THREE.MeshBasicMaterial({ color: 0xe2e8f0 }));
    cable.position.set(-2.4, -1.1, 0);
    craneArm1.add(cable);
    craneGrp.add(craneArm1);
    craneGrp.position.set(2.5, 0, -1.2);
    scene1.add(craneGrp);

    droneGroup1 = create3DDrone();
    droneGroup1.position.set(0, 4.6, 1.5);
    scene1.add(droneGroup1);

    rebuildDunyo3DModel();
  }

  const cv2 = document.getElementById("canvas-shahrim");
  if (cv2) {
    scene2 = new THREE.Scene();
    scene2.fog = new THREE.FogExp2(0x061224, 0.028);
    camera2 = new THREE.PerspectiveCamera(44, cv2.clientWidth / cv2.clientHeight, 0.1, 100);
    camera2.position.set(0, 8.5, 10.5);
    camera2.lookAt(0, 0.8, 0);

    renderer2 = new THREE.WebGLRenderer({ canvas: cv2, antialias: true, alpha: true });
    renderer2.setSize(cv2.clientWidth, cv2.clientHeight);
    renderer2.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    scene2.add(new THREE.AmbientLight(0xffffff, 0.8));
    const dir2 = new THREE.DirectionalLight(0xfef3c7, 1.3);
    dir2.position.set(6, 15, 8);
    scene2.add(dir2);

    const parkGround = new THREE.Mesh(
      new THREE.PlaneGeometry(26, 22),
      new THREE.MeshStandardMaterial({ color: 0x064e3b, roughness: 0.85 })
    );
    parkGround.rotation.x = -Math.PI / 2;
    scene2.add(parkGround);

    const roadMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
    const r1 = new THREE.Mesh(new THREE.PlaneGeometry(26, 1.4), roadMat);
    r1.rotation.x = -Math.PI / 2; r1.position.y = 0.02;
    scene2.add(r1);
    const r2 = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 22), roadMat);
    r2.rotation.x = -Math.PI / 2; r2.position.y = 0.02;
    scene2.add(r2);

    const fountain = new THREE.Mesh(
      new THREE.CylinderGeometry(1.1, 1.2, 0.25, 24),
      new THREE.MeshStandardMaterial({ color: 0x00f5d4, emissive: 0x0284c7, emissiveIntensity: 0.7 })
    );
    fountain.position.y = 0.14;
    scene2.add(fountain);

    cityBuildingsGroup = new THREE.Group();
    scene2.add(cityBuildingsGroup);

    droneGroup2 = create3DDrone();
    droneGroup2.position.set(0, 4.8, 0);
    scene2.add(droneGroup2);

    rebuildShahrim3DModels();
  }

  threeReady = true;
}

function rebuildDunyo3DModel() {
  if (!scene1) return;
  if (activeMeshGroup) scene1.remove(activeMeshGroup);
  const b = getActiveBuilding();
  const lvl = (state.buildings[b.id] && state.buildings[b.id].level) || 0;
  const isCompleted = lvl > 0 && state.stepProgress === 0;
  const pct = state.stepProgress / 10;
  activeMeshGroup = build3DArchitecturalMesh(b.style, pct, b.color, isCompleted);
  scene1.add(activeMeshGroup);
}

function rebuildShahrim3DModels() {
  if (!cityBuildingsGroup) return;
  while (cityBuildingsGroup.children.length > 0) {
    cityBuildingsGroup.remove(cityBuildingsGroup.children[0]);
  }
  const slotCoords = [
    [-4.8, -3.2], [-1.8, -3.2], [1.8, -3.2], [4.8, -3.2],
    [-4.8, 3.2], [-1.8, 3.2], [1.8, 3.2], [4.8, 3.2]
  ];
  const allB = getAllBuildings();
  slotCoords.forEach(([sx, sz], idx) => {
    const b = allB[idx];
    const lvl = b && state.buildings[b.id] ? state.buildings[b.id].level : 0;
    const isCur = b && b.id === state.activeBldgId && state.stepProgress > 0;
    if (lvl > 0 || isCur) {
      const m = build3DArchitecturalMesh(b.style, isCur ? state.stepProgress / 10 : 1, b.color, lvl > 0 && !isCur);
      m.scale.set(0.68, 0.68, 0.68);
      m.position.set(sx, 0, sz);
      cityBuildingsGroup.add(m);
    } else {
      const lot = new THREE.Mesh(
        new THREE.BoxGeometry(2.1, 0.08, 2.1),
        new THREE.MeshStandardMaterial({ color: 0x10b981, transparent: true, opacity: 0.35 })
      );
      lot.position.set(sx, 0.04, sz);
      cityBuildingsGroup.add(lot);
    }
  });
}

function trigger3DFireworks(hexColor = 0xffd700) {
  if (!scene1) return;
  for (let i = 0; i < 28; i++) {
    const sp = new THREE.Mesh(
      new THREE.SphereGeometry(0.08, 6, 6),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? hexColor : 0x00f5d4 })
    );
    sp.position.set(0, 3.2, 0);
    sp.userData = {
      vx: (Math.random() - 0.5) * 0.25,
      vy: Math.random() * 0.22 + 0.08,
      vz: (Math.random() - 0.5) * 0.25,
      life: 1.0
    };
    scene1.add(sp);
    sparks1.push(sp);
  }
}

function animateThreeLoop(ts) {
  const t = ts * 0.001;
  if (threeReady) {
    if (renderer1 && document.getElementById("tab-dunyo").classList.contains("active")) {
      if (activeMeshGroup) activeMeshGroup.rotation.y = Math.sin(t * 0.35) * 0.35;
      if (craneArm1) craneArm1.rotation.y = Math.sin(t * 0.8) * 0.55;
      if (droneGroup1) {
        droneGroup1.position.x = Math.cos(t * 0.9) * 2.6;
        droneGroup1.position.y = 4.6 + Math.sin(t * 2.5) * 0.22;
        droneGroup1.rotation.y = -t * 0.9;
      }
      if (waterMesh1) waterMesh1.material.emissiveIntensity = 0.3 + Math.sin(t * 3) * 0.12;

      sparks1.forEach(sp => {
        sp.position.x += sp.userData.vx;
        sp.position.y += sp.userData.vy;
        sp.position.z += sp.userData.vz;
        sp.userData.vy -= 0.008;
        sp.userData.life -= 0.025;
        sp.scale.setScalar(Math.max(0.01, sp.userData.life));
      });
      sparks1 = sparks1.filter(sp => {
        if (sp.userData.life <= 0) { scene1.remove(sp); return false; }
        return true;
      });

      renderer1.render(scene1, camera1);
    }

    if (renderer2 && document.getElementById("tab-shahrim").classList.contains("active")) {
      if (cityBuildingsGroup) cityBuildingsGroup.rotation.y = Math.sin(t * 0.25) * 0.22;
      if (droneGroup2) {
        droneGroup2.position.x = Math.sin(t * 0.8) * 3.5;
        droneGroup2.position.z = Math.cos(t * 0.8) * 2.2;
      }
      renderer2.render(scene2, camera2);
    }
  }
  requestAnimationFrame(animateThreeLoop);
}

// ============================================================================
// 10-STEP LIVE CONSTRUCTION (0% -> 10% -> 20% ... -> 100%)
// ============================================================================
function buildNextStep() {
  const b = getActiveBuilding();
  const cost = getStepCost(b);
  if (state.balance < cost) {
    playTone(180, "sawtooth", 0.15);
    showFloatText(window.innerWidth / 2, window.innerHeight * 0.55, "❌ Mablag‘ yetarli emas!");
    return;
  }

  state.balance -= cost;
  state.totalTurnover += cost;
  state.stepProgress++;
  state.totalFloorsBuilt++;
  playTone(440 + state.stepProgress * 45, "triangle", 0.1);
  trigger3DFireworks(0xf5c451);

  if (state.stepProgress >= 10) {
    if (!state.buildings[b.id]) state.buildings[b.id] = { level: 0 };
    state.buildings[b.id].level++;
    state.stepProgress = 0;
    state.empirePoints += 10 * state.cardLevel;
    playTone(920, "sine", 0.35);
    trigger3DFireworks(0x10b981);
    showFloatText(window.innerWidth / 2, window.innerHeight * 0.35, `🎉 ${b.name} L${state.buildings[b.id].level} 100% BITDI!`);
    ensureInfiniteTowers();
  } else {
    showFloatText(window.innerWidth / 2, window.innerHeight * 0.45, `🏗️ +10% (${state.stepProgress * 10}%)`);
  }

  rebuildDunyo3DModel();
  rebuildShahrim3DModels();
  checkVipCardUpgrade();
  saveGame();
  renderAllUI();
}

// ============================================================================
// FLYING REWARD PLANE & ANTI-SPAM AI ADGUARD
// ============================================================================
function checkFlyingPlaneSpawner() {
  const btn = document.getElementById("reward-plane-btn");
  if (!btn || state.noAdsVIP) return;
  const elapsedMin = (Date.now() - state.sessionStart) / 60000;
  if (elapsedMin < AD_CONFIG.firstFreeMinutes) return;

  if (btn.style.display !== "flex" && Math.random() < 0.25 && state.adsThisHour < AD_CONFIG.maxAdsPerHour) {
    const reward = Math.max(25000, getHourlyIncome() * 0.35);
    btn.dataset.reward = reward;
    document.getElementById("plane-reward-txt").textContent = "+" + fmtMoney(reward);
    btn.style.display = "flex";
    setTimeout(() => { btn.style.display = "none"; }, 16000);
  }
}

function claimFlyingPlaneReward() {
  const btn = document.getElementById("reward-plane-btn");
  const reward = parseFloat(btn.dataset.reward || "50000");
  btn.style.display = "none";
  state.adsThisHour++;
  state.lastAdShown = Date.now();
  state.balance += reward;
  state.totalTurnover += reward;
  playTone(880, "sine", 0.3);
  showFloatText(window.innerWidth / 2, 140, `✈️ +${fmtMoney(reward)} MUKOFOT!`);
  checkVipCardUpgrade();
  saveGame();
  renderAllUI();
}

// ============================================================================
// INTERACTIVE 3D CAROUSEL "PREDMETLAR" (COLLECTIONS)
// ============================================================================
let activeColId = null;
let activeColIdx = 0;

function renderGarage() {
  const list = document.getElementById("garage-list");
  let bonus = 0;
  list.innerHTML = COLLECTIONS.map(col => {
    const ownedInCol = col.items.filter(it => state.garage.includes(it.id)).length;
    col.items.forEach(it => { if (state.garage.includes(it.id)) bonus += it.bonus * 100; });
    return `<div class="bldg-card" style="cursor:pointer; text-align:center;" onclick="openCollectionCarousel('${col.id}', 0)">
      <div style="font-size:42px; padding:12px 0; filter:drop-shadow(0 6px 14px ${col.accent});">${col.ico}</div>
      <div class="bldg-name">${col.title}</div>
      <div class="bldg-stat">${ownedInCol} / ${col.items.length} kolleksiyada</div>
      <button class="bldg-btn">OCHISH (${ownedInCol}/${col.items.length})</button>
    </div>`;
  }).join("");
  document.getElementById("garage-bonus-lbl").textContent = `Bonus: +${Math.round(bonus)}%`;
}

function openCollectionCarousel(colId, idx) {
  activeColId = colId;
  const col = COLLECTIONS.find(c => c.id === colId);
  if (!col) return;
  activeColIdx = (idx + col.items.length) % col.items.length;
  const item = col.items[activeColIdx];
  const owned = state.garage.includes(item.id);
  const isFav = state.favorites.includes(item.id);

  document.getElementById("modal-title").textContent = `← Kolleksiya: ${col.title} (${col.items.filter(x=>state.garage.includes(x.id)).length}/${col.items.length})`;
  document.getElementById("modal-body").innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; padding:18px 4px; background:radial-gradient(circle, rgba(245,196,81,0.16), transparent 70%); border-radius:20px;">
      <div onclick="openCollectionCarousel('${colId}', ${activeColIdx - 1})" style="opacity:0.4; transform:scale(0.65); cursor:pointer; text-align:center; width:60px;">
        <div style="font-size:42px;">${col.ico}</div>
        <div style="font-size:9px;">‹ Oldingi</div>
      </div>
      <div style="text-align:center; flex:1;">
        <div style="font-size:84px; filter:drop-shadow(0 12px 24px ${item.color}); transition:transform 0.3s;">${col.ico}</div>
        <div style="font-size:17px; font-weight:900; margin-top:8px; color:#fff;">${item.name}</div>
        <div style="font-size:11px; color:var(--text-dim); margin-top:2px;">${activeColIdx + 1} / ${col.items.length} • +${Math.round(item.bonus * 100)}% Daromad</div>
      </div>
      <div onclick="openCollectionCarousel('${colId}', ${activeColIdx + 1})" style="opacity:0.4; transform:scale(0.65); cursor:pointer; text-align:center; width:60px;">
        <div style="font-size:42px;">${col.ico}</div>
        <div style="font-size:9px;">Keyingi ›</div>
      </div>
    </div>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px; margin-top:14px;">
      <button class="bldg-btn" style="padding:12px; background:${owned ? 'linear-gradient(90deg,#10b981,#059669)' : 'linear-gradient(90deg,#f5c451,#d97706)'};" onclick="buyCollectionItem('${colId}', '${item.id}', ${item.cost})">
        ${owned ? "✅ SOTIB OLINGAN" : "🔒 SOTIB OLISH • " + fmtMoney(item.cost)}
      </button>
      <button class="bldg-btn" style="padding:12px; background:rgba(255,255,255,0.1); color:#ffd700; border:1px solid var(--accent);" onclick="toggleFavItem('${colId}', '${item.id}')">
        ${isFav ? "★ SARALANGAN" : "☆ SARALASH"}
      </button>
    </div>
  `;
  document.getElementById("universal-modal").classList.add("open");
}

function buyCollectionItem(colId, itemId, cost) {
  if (state.garage.includes(itemId)) return;
  if (state.balance < cost) {
    showFloatText(180, 220, "❌ Mablag‘ yetarli emas!");
    return;
  }
  state.balance -= cost;
  state.garage.push(itemId);
  playTone(840, "triangle", 0.22);
  saveGame();
  renderGarage();
  renderAllUI();
  openCollectionCarousel(colId, activeColIdx);
}

function toggleFavItem(colId, itemId) {
  if (state.favorites.includes(itemId)) {
    state.favorites = state.favorites.filter(x => x !== itemId);
  } else {
    state.favorites.push(itemId);
  }
  saveGame();
  openCollectionCarousel(colId, activeColIdx);
}

// ============================================================================
// BIRJA (BUSINESS WORLD PROFESSIONAL EXCHANGE)
// ============================================================================
let selectedStockId = null;
let selectedTimeframe = "Live";

function updateStocksTick() {
  state.stocks.forEach(s => {
    const deltaPct = (Math.random() - 0.49) * 0.08;
    s.price = Math.max(1, +(s.price * (1 + deltaPct)).toFixed(2));
    s.history.push(s.price);
    if (s.history.length > 24) s.history.shift();
  });
  if (state.aiAutoOn && Math.random() < 0.35) aiAutoTradeSmart(true);
  if (document.getElementById("tab-birja").classList.contains("active")) renderBirja();
  if (selectedStockId && document.getElementById("universal-modal").classList.contains("open")) {
    openStockModal(selectedStockId);
  }
}

function buildSparklineSVG(arr, isUp) {
  const min = Math.min(...arr), max = Math.max(...arr);
  const span = max - min || 1;
  const pts = arr.map((v, i) => {
    const x = (i / (arr.length - 1)) * 64;
    const y = 24 - ((v - min) / span) * 20;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  return `<svg class="stock-spark" viewBox="0 0 64 28"><polyline fill="none" stroke="${isUp ? '#10b981' : '#ef4444'}" stroke-width="2" points="${pts}"/></svg>`;
}

function renderBirja() {
  let portVal = 0, portCost = 0;
  const list = document.getElementById("stock-list");
  list.innerHTML = "";

  state.stocks.forEach(s => {
    const pos = state.portfolio[s.id] || { shares: 0, avgPrice: 0 };
    const val = pos.shares * s.price;
    const cost = pos.shares * pos.avgPrice;
    portVal += val;
    portCost += cost;

    const first = s.history[0] || s.price;
    const pct = (((s.price - first) / first) * 100).toFixed(1);
    const isUp = parseFloat(pct) >= 0;
    const pnl = val - cost;

    const row = document.createElement("div");
    row.className = "stock-row";
    row.onclick = () => openStockModal(s.id);
    row.innerHTML = `
      <div class="stock-ico" style="background:${s.bg};">${s.icon}</div>
      <div class="stock-info">
        <div class="stock-name">${s.name} <span style="font-size:10px; color:var(--text-dim);">${s.ticker}</span></div>
        <div class="stock-owned">${pos.shares > 0 ? `${Math.floor(pos.shares).toLocaleString()} aksiya • <span style="color:${pnl>=0?'#10b981':'#ef4444'}">${pnl>=0?'+':''}${fmtMoney(pnl)}</span>` : "Aksiya yo‘q"}</div>
      </div>
      ${buildSparklineSVG(s.history, isUp)}
      <div class="stock-price-box">
        <div class="stock-price">$${s.price.toFixed(2)}</div>
        <div class="stock-pct" style="color:${isUp?'#10b981':'#ef4444'}">${isUp?'+':''}${pct}%</div>
      </div>
    `;
    list.appendChild(row);
  });

  const totPnl = portVal - portCost;
  const totPct = portCost > 0 ? ((totPnl / portCost) * 100).toFixed(1) : "0.0";
  document.getElementById("portfolio-val").textContent = fmtMoney(portVal, true);
  document.getElementById("portfolio-pnl").textContent = `${totPnl >= 0 ? "+" : ""}${fmtMoney(totPnl)} (${totPct}%)`;
  document.getElementById("portfolio-pnl").style.color = totPnl >= 0 ? "#10b981" : "#ef4444";
}

function openStockModal(id) {
  selectedStockId = id;
  const s = state.stocks.find(x => x.id === id);
  if (!s) return;
  const pos = state.portfolio[id] || { shares: 0, avgPrice: 0 };
  const val = pos.shares * s.price;
  const cost = pos.shares * pos.avgPrice;
  const pnl = val - cost;

  const min = Math.min(...s.history, pos.avgPrice || s.price);
  const max = Math.max(...s.history, pos.avgPrice || s.price);
  const span = max - min || 1;
  const pts = s.history.map((v, i) => `${(i/(s.history.length-1))*300},${95 - ((v-min)/span)*80}`).join(" ");
  const buyY = pos.shares > 0 ? 95 - ((pos.avgPrice - min) / span) * 80 : null;

  document.getElementById("modal-title").textContent = `${s.icon} ${s.name} (${s.ticker}) — $${s.price.toFixed(2)}`;
  document.getElementById("modal-body").innerHTML = `
    <div style="display:flex; gap:6px; margin-bottom:10px;">
      ${["Live","1H","1M","6M"].map(tf => `<button onclick="selectedTimeframe='${tf}'; openStockModal('${id}')" class="zone-chip ${selectedTimeframe===tf?'active':''}">${tf}</button>`).join("")}
    </div>
    <div style="background:#070c1a; border-radius:16px; padding:10px; border:1px solid rgba(255,255,255,0.1);">
      <svg width="100%" height="105" viewBox="0 0 300 105">
        <polyline fill="none" stroke="#10b981" stroke-width="2.5" points="${pts}"/>
        ${buyY !== null ? `<line x1="0" y1="${buyY}" x2="300" y2="${buyY}" stroke="#f5c451" stroke-dasharray="5,4" stroke-width="1.5"/>
        <text x="195" y="${Math.max(12, buyY - 4)}" fill="#f5c451" font-size="10" font-weight="bold">Sizning xarid: $${pos.avgPrice.toFixed(2)}</text>` : ""}
      </svg>
    </div>

    <div class="sec-card" style="display:flex; justify-content:space-between; align-items:center;">
      <div>
        <div style="font-size:13px; font-weight:900;">${Math.floor(pos.shares).toLocaleString()} aksiya</div>
        <div style="font-size:10px; color:var(--text-dim);">Tikilgan: ${fmtMoney(cost)} • Qiymati: ${fmtMoney(val)}</div>
      </div>
      <div style="font-size:13px; font-weight:900; color:${pnl>=0?'#10b981':'#ef4444'}">${pnl>=0?'+':''}${fmtMoney(pnl)}</div>
    </div>

    <div style="font-size:11px; font-weight:800; color:var(--green); margin-top:10px;">SOTIB OLISH (Balansdan):</div>
    <div class="trade-grid">
      ${[0.25, 0.5, 1.0].map(p => {
        const usd = state.balance * p;
        const sh = Math.floor(usd / s.price);
        return `<div class="trade-btn-buy" onclick="buyStockPct('${id}', ${p})">
          <div style="font-size:11px; font-weight:800;">${p*100}%</div>
          <div style="font-size:12px; font-weight:900;">${fmtMoney(usd)}</div>
          <div style="font-size:9px; color:#94a3b8;">${sh.toLocaleString()} ta</div>
        </div>`;
      }).join("")}
    </div>

    <div style="font-size:11px; font-weight:800; color:var(--red); margin-top:10px;">SOTISH (Portfeldan):</div>
    <div class="trade-grid">
      ${[0.25, 0.5, 1.0].map(p => {
        const sh = Math.floor(pos.shares * p);
        const usd = sh * s.price;
        return `<div class="trade-btn-sell" onclick="sellStockPct('${id}', ${p})">
          <div style="font-size:11px; font-weight:800;">${p*100}%</div>
          <div style="font-size:12px; font-weight:900;">${fmtMoney(usd)}</div>
          <div style="font-size:9px; color:#94a3b8;">${sh.toLocaleString()} ta</div>
        </div>`;
      }).join("")}
    </div>
  `;
  document.getElementById("universal-modal").classList.add("open");
}

function buyStockPct(id, pct) {
  const s = state.stocks.find(x => x.id === id);
  const spend = state.balance * pct;
  const shares = Math.floor(spend / s.price);
  if (shares <= 0) return;
  const actualCost = shares * s.price;
  state.balance -= actualCost;
  if (!state.portfolio[id]) state.portfolio[id] = { shares: 0, avgPrice: 0 };
  const p = state.portfolio[id];
  p.avgPrice = ((p.shares * p.avgPrice) + actualCost) / (p.shares + shares);
  p.shares += shares;
  playTone(620, "sine", 0.1);
  saveGame();
  renderAllUI();
  openStockModal(id);
}

function sellStockPct(id, pct) {
  const s = state.stocks.find(x => x.id === id);
  const p = state.portfolio[id];
  if (!p || p.shares <= 0) return;
  const sellShares = pct === 1.0 ? p.shares : Math.floor(p.shares * pct);
  if (sellShares <= 0) return;
  const gain = sellShares * s.price;
  state.balance += gain;
  state.totalTurnover += gain;
  p.shares -= sellShares;
  if (p.shares <= 0) { p.shares = 0; p.avgPrice = 0; }
  playTone(760, "triangle", 0.12);
  checkVipCardUpgrade();
  saveGame();
  renderAllUI();
  openStockModal(id);
}

function aiAutoTradeSmart(silent = false) {
  let soldProfit = false;
  state.stocks.forEach(s => {
    const pos = state.portfolio[s.id];
    if (pos && pos.shares > 0 && s.price >= pos.avgPrice * 1.15) {
      sellStockPct(s.id, 1.0);
      soldProfit = true;
      if (!silent) showFloatText(window.innerWidth / 2, 190, `🤖 AI Foyda bilan sotdi: ${s.name}!`);
    }
  });
  if (soldProfit) return;
  let bestBuy = state.stocks[0];
  state.stocks.forEach(s => { if (s.price < bestBuy.price) bestBuy = s; });
  if (state.balance > 2000) {
    buyStockPct(bestBuy.id, 0.15);
    if (!silent) showFloatText(window.innerWidth / 2, 200, `🤖 AI Treyd: ${bestBuy.name} sotib olindi!`);
  }
}

// ============================================================================
// DEEP 5-SECTION PROFIL
// ============================================================================
function openProfileSub(sub) {
  const titleEl = document.getElementById("modal-title");
  const bodyEl = document.getElementById("modal-body");

  if (sub === "shop") {
    titleEl.textContent = "🏪 VIP Magazin";
    bodyEl.innerHTML = `
      <div class="sec-card">
        <div style="font-size:14px; font-weight:900; color:var(--accent);">🛡️ Reklamasiz VIP Status</div>
        <div style="font-size:11px; color:var(--text-dim); margin:4px 0 8px;">Barcha majburiy reklamalarni o‘chiradi + Oflayn daromad 12 soatgacha!</div>
        <button class="bldg-btn" onclick="state.noAdsVIP=true; saveGame(); closeModal(); showFloatText(180,200,'👑 VIP Reklamasiz faollashdi!');">
          ${state.noAdsVIP ? "✅ FAOLLASHTIRILGAN" : "👑 FAOLLASHTIRISH (BEPUL BONUS)"}
        </button>
      </div>
      <div class="sec-card">
        <div style="font-size:14px; font-weight:900; color:var(--green);">💰 Mega Kapital Paketi (+1 Soatlik Daromad)</div>
        <button class="bldg-btn" style="margin-top:8px;" onclick="const g=getHourlyIncome(); state.balance+=g; saveGame(); renderAllUI(); closeModal();">
          ⚡ OLISH (+${fmtMoney(getHourlyIncome())})
        </button>
      </div>
    `;
  } else if (sub === "prestige") {
    const req = 1000000000 * Math.pow(10, state.prestige);
    const can = state.totalTurnover >= req;
    titleEl.textContent = "🎖️ Prestij & Ko‘nikmalar Daraxti";
    bodyEl.innerHTML = `
      <div class="sec-card">
        <div style="font-size:13px; font-weight:900;">Joriy Prestij: ${state.prestige} (Daromad ×${(1 + state.prestige*0.5).toFixed(1)})</div>
        <div style="font-size:11px; color:var(--text-dim); margin:4px 0 8px;">Imperiyani sotish talabi: ${fmtMoney(req)}</div>
        <button class="bldg-btn" style="opacity:${can?1:0.5}" onclick="doPrestige(${req})">🎖️ IMPERIYANI SOTISH • PRESTIJ +1</button>
      </div>
      <div class="sec-card">
        <div style="font-size:13px; font-weight:900; color:#38bdf8;">🧬 Ko‘nikmalar Daraxti: Stroy AI v${state.aiLevel}.0</div>
        <div style="font-size:11px; color:var(--text-dim); margin:4px 0 8px;">Qurilish chegirmasi: -${(state.aiLevel-1)*4}% • AI Avto-quruvchi tezligi</div>
        <button class="bldg-btn" onclick="upgradeAILevel()">⚡ AI DARAJASINI OSHIRISH (${fmtMoney(50000 * Math.pow(3, state.aiLevel))})</button>
      </div>
    `;
  } else if (sub === "forbes") {
    titleEl.textContent = "🏆 Forbes 100 — Jahon Milliarderlari";
    const rivals = [
      { rank: 1, name: "🇺🇸 Eleon Misk", val: "$50.0Qa" },
      { rank: 2, name: "🇺🇸 Jaff Bizot", val: "$27.5Qa" },
      { rank: 3, name: "🇦🇪 Sheikh Mansour", val: "$15.1Qa" },
      { rank: 4, name: "🇫🇷 Bernar Arnot", val: "$8.4T" },
      { rank: 5, name: "🇺🇸 Bill Geyts", val: "$950B" },
      { rank: 6, name: "🇰🇿 Timur Kulibayev", val: "$120B" },
      { rank: 7, name: "🇹🇷 Murat Ulker", val: "$45B" }
    ];
    bodyEl.innerHTML = rivals.map(r => `
      <div class="stock-row"><div style="font-weight:900; color:var(--accent); width:28px;">#${r.rank}</div><div style="flex:1; font-weight:800;">${r.name}</div><div style="font-weight:900; color:var(--green);">${r.val}</div></div>
    `).join("") + `
      <div class="stock-row" style="border:1.5px solid var(--accent); background:rgba(245,196,81,0.16); margin-top:10px;">
        <div style="font-weight:900; color:var(--accent);">#88</div>
        <div style="flex:1; font-weight:900;">${state.country.flag} ${state.firmName} (SIZ)</div>
        <div style="font-weight:900; color:var(--accent);">${fmtMoney(state.balance)}</div>
      </div>
    `;
  } else if (sub === "rating") {
    titleEl.textContent = "📊 Reyting: Liga • Davlat • Dunyo";
    const leagues = ["Bronza Ligasi", "Kumush Ligasi", "Oltin Ligasi", "Platina Ligasi", "Olmos Ligasi", "Imperator Ligasi"];
    bodyEl.innerHTML = `
      <div class="sec-card" style="text-align:center;">
        <div style="font-size:15px; font-weight:900; color:var(--accent);">🛡️ ${leagues[state.cardLevel - 1]}</div>
        <div style="font-size:11px; color:var(--text-dim); margin-top:3px;">Davlat: ${state.country.flag} ${state.country.name} • Haftalik sovrin: +${fmtMoney(getHourlyIncome()*2)}</div>
      </div>
      <div class="stock-row"><span>#1 ${state.country.flag} Tashkent Mega Stroy</span><span style="color:var(--green); font-weight:800;">$18.4B</span></div>
      <div class="stock-row"><span>#2 ${state.country.flag} Samarkand Royal Build</span><span style="color:var(--green); font-weight:800;">$6.2B</span></div>
      <div class="stock-row" style="border:1px solid var(--accent);"><span>#3 ${state.country.flag} ${state.firmName} (SIZ)</span><span style="color:var(--accent); font-weight:900;">${fmtMoney(state.totalTurnover)}</span></div>
    `;
  } else if (sub === "achievements") {
    titleEl.textContent = "🏅 Yutuqlar (46 ta Bosqich)";
    const achs = [
      { id: "a1", name: "Birinchi Qavat", desc: "Kamida 1 ta qavat quring", ok: state.totalFloorsBuilt >= 1, rew: 5000 },
      { id: "a2", name: "100% Tayyor Bino", desc: "Birinchi binoni 100% bitiring", ok: Object.values(state.buildings).some(x => x.level >= 1), rew: 25000 },
      { id: "a3", name: "Millioner Magnat", desc: "$1,000,000 aylanmaga yeting", ok: state.totalTurnover >= 1000000, rew: 250000 },
      { id: "a4", name: "Birja Investorsi", desc: "Birjada aksiya sotib oling", ok: Object.values(state.portfolio).some(x => x.shares > 0), rew: 50000 },
      { id: "a5", name: "VIP Karta #3", desc: "3-VIP kartaga ko‘tariling", ok: state.cardLevel >= 3, rew: 5000000 }
    ];
    bodyEl.innerHTML = achs.map(a => {
      const claimed = state.claimedAch.includes(a.id);
      return `<div class="stock-row">
        <div style="flex:1;">
          <div style="font-weight:800;">${a.name}</div>
          <div style="font-size:10px; color:var(--text-dim);">${a.desc}</div>
        </div>
        <button class="bldg-btn" style="width:auto; padding:6px 10px; opacity:${a.ok && !claimed ? 1 : 0.45}" onclick="claimAch('${a.id}', ${a.rew}, ${a.ok})">
          ${claimed ? "✅ Olindi" : "+" + fmtMoney(a.rew)}
        </button>
      </div>`;
    }).join("");
  }

  document.getElementById("universal-modal").classList.add("open");
}

function claimAch(id, rew, ok) {
  if (!ok || state.claimedAch.includes(id)) return;
  state.claimedAch.push(id);
  state.balance += rew;
  playTone(840, "sine", 0.2);
  saveGame();
  renderAllUI();
  openProfileSub("achievements");
}

function doPrestige(req) {
  if (state.totalTurnover < req) return;
  state.prestige++;
  state.balance = 10000;
  state.buildings = {};
  state.stepProgress = 0;
  rebuildDunyo3DModel();
  rebuildShahrim3DModels();
  saveGame();
  closeModal();
  renderAllUI();
}

function upgradeAILevel() {
  const cost = 50000 * Math.pow(3, state.aiLevel);
  if (state.balance < cost) return;
  state.balance -= cost;
  state.aiLevel++;
  playTone(750, "triangle", 0.2);
  saveGame();
  renderAllUI();
  openProfileSub("prestige");
}

// ============================================================================
// INTERACTIVE STROY AI PRO CHAT & ADVISOR
// ============================================================================
function openAIModal() {
  const all = getAllBuildings();
  let best = all[0];
  all.forEach(b => {
    const cost = getStepCost(b) * 10;
    if (cost <= state.balance * 2 && b.baseRent / cost > best.baseRent / (getStepCost(best) * 10)) best = b;
  });
  document.getElementById("modal-title").textContent = `🤖 Stroy AI PRO — Bosh Arxitektor (v${state.aiLevel}.0)`;
  document.getElementById("modal-body").innerHTML = `
    <div class="sec-card">
      <div style="font-size:12px; line-height:1.5;">
        <b>AI Tahlil:</b> Balansingiz <b>${fmtMoney(state.balance)}</b>. Eng tez foyda beruvchi obyekt: <span style="color:var(--accent); font-weight:800;">${best.name}</span> (+${fmtMoney(best.baseRent)}/soat).
      </div>
    </div>
    <div id="ai-chat-box" style="max-height:150px; overflow-y:auto; background:#070c1a; border-radius:14px; padding:10px; margin:8px 0; font-size:11px; line-height:1.45;">
      ${state.aiChatHistory.slice(-5).map(m => `<div style="margin-bottom:6px; color:${m.from==='ai'?'#38bdf8':'#f5c451'}"><b>${m.from==='ai'?'🤖 AI:':'👤 Siz:'}</b> ${m.text}</div>`).join("")}
    </div>
    <div style="display:flex; gap:6px; margin-bottom:10px;">
      <input id="ai-ask-input" class="firm-input" style="margin-top:0; padding:10px; font-size:12px;" placeholder="AI dan so‘rang (masalan: Qanday tez boyiyman?)" />
      <button class="bldg-btn" style="width:auto; padding:0 14px; margin-top:0;" onclick="askStroyAI()">Yuborish</button>
    </div>
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
      <button class="bldg-btn" style="padding:11px;" onclick="toggleAIAutoBuilder(); closeModal();">
        ⚡ AI Quruvchi: ${state.aiAutoOn ? "YONIQ" : "O‘CHIQ"}
      </button>
      <button class="bldg-btn" style="padding:11px; background:linear-gradient(90deg,#38bdf8,#818cf8);" onclick="aiAutoTradeSmart(); closeModal();">
        📈 AI Birja Treyd
      </button>
    </div>
  `;
  document.getElementById("universal-modal").classList.add("open");
}

function askStroyAI() {
  const inp = document.getElementById("ai-ask-input");
  const q = inp ? inp.value.trim() : "";
  if (!q) return;
  state.aiChatHistory.push({ from: "user", text: q });
  const low = q.toLowerCase();
  let reply = `Hozirgi soatlik daromadingiz ${fmtMoney(getHourlyIncome())}. Keyingi VIP Karta #${Math.min(6, state.cardLevel+1)} uchun aylanmani oshiring va Birjada arzon aksiyalarni oling!`;
  if (low.includes("birja") || low.includes("aksiya") || low.includes("биржа")) {
    let cheap = state.stocks[0];
    state.stocks.forEach(s => { if (s.price < cheap.price) cheap = s; });
    reply = `Birjada hozir eng arzon aksiya — ${cheap.name} ($${cheap.price}). Uni sotib olib, +15% o‘sganda soting!`;
  } else if (low.includes("karta") || low.includes("vip") || low.includes("карта")) {
    reply = `Siz hozir ${state.cardLevel}-VIP Kartadasiz (×${CARD_MULTS[state.cardLevel-1]}). Har bir qurilgan qavat va birja savdosi keyingi kartani yaqinlashtiradi!`;
  }
  state.aiChatHistory.push({ from: "ai", text: reply });
  saveGame();
  openAIModal();
}

function toggleAIAutoBuilder() {
  state.aiAutoOn = !state.aiAutoOn;
  playTone(640, "sine", 0.12);
  saveGame();
  renderAllUI();
}

function openWheelModal() {
  document.getElementById("modal-title").textContent = "🎡 Omad Charxpalagi";
  document.getElementById("modal-body").innerHTML = `
    <div style="text-align:center; padding:12px;">
      <div style="font-size:64px; margin:10px 0;">🎡</div>
      <div style="font-size:12px; color:var(--text-dim); margin-bottom:14px;">Charxpalakni aylantiring va 30 daqiqalik daromad yoki VIP bonus yuting!</div>
      <button class="bldg-btn" style="padding:14px; font-size:14px;" onclick="spinWheel()">🎯 AYLANTIRISH</button>
    </div>
  `;
  document.getElementById("universal-modal").classList.add("open");
}

function spinWheel() {
  const prize = Math.max(5000, getHourlyIncome() * 0.5);
  state.balance += prize;
  state.totalTurnover += prize;
  playTone(900, "triangle", 0.3);
  closeModal();
  showFloatText(window.innerWidth / 2, 220, `🎉 YUTUQ: +${fmtMoney(prize)}!`);
  saveGame();
  renderAllUI();
}

function openDailyModal() {
  document.getElementById("modal-title").textContent = "🎁 7 Kunlik VIP Bonus";
  document.getElementById("modal-body").innerHTML = `
    <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:6px; margin-bottom:12px;">
      ${[1,2,3,4,5,6,7].map(d => `<div class="q-btn" style="border-color:${d===state.dailyDay?'var(--accent)':'rgba(255,255,255,0.1)'}">
        <div style="font-size:10px;">${d}-kun</div><div style="font-size:12px; font-weight:900; color:var(--accent);">${fmtMoney(2500*d*state.cardLevel)}</div>
      </div>`).join("")}
    </div>
    <button class="bldg-btn" style="padding:13px;" onclick="claimDaily()">🎁 BUGUNGI BONUSNI OLISH</button>
  `;
  document.getElementById("universal-modal").classList.add("open");
}

function claimDaily() {
  if (Date.now() - state.lastDailyClaim < 43200000) {
    showFloatText(180, 220, "⏳ Bugungi bonus olingan!");
    closeModal();
    return;
  }
  const rew = 2500 * state.dailyDay * state.cardLevel;
  state.balance += rew;
  state.lastDailyClaim = Date.now();
  state.dailyDay = (state.dailyDay % 7) + 1;
  playTone(820, "sine", 0.25);
  closeModal();
  showFloatText(180, 220, `🎁 +${fmtMoney(rew)} olindi!`);
  saveGame();
  renderAllUI();
}

function activateX2Boost() {
  state.x2EndTime = Date.now() + 5 * 60 * 1000;
  playTone(780, "triangle", 0.2);
  showFloatText(180, 220, "⚡ ×2 DAROMAD (5 MIN) YOQILDI!");
  saveGame();
  renderAllUI();
}

// ============================================================================
// UI RENDERING & NAVIGATION
// ============================================================================
function switchTab(tab) {
  document.querySelectorAll(".tab-page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(n => n.classList.remove("active"));
  document.getElementById("tab-" + tab).classList.add("active");
  document.getElementById("nav-" + tab).classList.add("active");
  playTone(500, "sine", 0.05);
  if (tab === "shahrim") {
    renderShahrim();
    if (renderer2 && camera2) {
      const cv2 = document.getElementById("canvas-shahrim");
      renderer2.setSize(cv2.clientWidth, cv2.clientHeight);
      camera2.aspect = cv2.clientWidth / cv2.clientHeight;
      camera2.updateProjectionMatrix();
    }
  }
  if (tab === "birja") renderBirja();
  if (tab === "predmetlar") renderGarage();
  if (tab === "profil") renderProfil();
}

function switchCitySub(sub) {
  document.getElementById("subtab-bldgs").classList.toggle("active", sub === "bldgs");
  document.getElementById("subtab-pudrat").classList.toggle("active", sub === "pudrat");
  document.getElementById("city-bldgs-panel").style.display = sub === "bldgs" ? "grid" : "none";
  document.getElementById("city-pudrat-panel").style.display = sub === "pudrat" ? "block" : "none";
  if (sub === "pudrat") renderPudrat();
}

function getMiniBuildingSVG(style, hexNum) {
  const col = "#" + hexNum.toString(16).padStart(6, "0");
  return `<svg width="90" height="68" viewBox="0 0 90 68">
    <defs>
      <linearGradient id="bg_${style}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${col}"/><stop offset="100%" stop-color="#0f172a"/>
      </linearGradient>
    </defs>
    <ellipse cx="45" cy="58" rx="34" ry="8" fill="rgba(56,189,248,0.2)"/>
    ${style === 'cottage' ? `<polygon points="45,10 72,30 18,30" fill="#d97709"/><rect x="24" y="30" width="42" height="26" rx="3" fill="url(#bg_${style})"/>` :
      style === 'villa' ? `<rect x="16" y="24" width="40" height="32" rx="4" fill="url(#bg_${style})"/><ellipse cx="66" cy="50" rx="14" ry="6" fill="#00f5d4"/>` :
      style === 'dome' ? `<path d="M20,34 A25,22 0 0,1 70,34 Z" fill="#ffd700"/><rect x="18" y="34" width="54" height="22" rx="3" fill="url(#bg_${style})"/>` :
      `<polygon points="45,4 54,56 36,56" fill="url(#bg_${style})"/><rect x="30" y="26" width="30" height="30" rx="2" fill="url(#bg_${style})" opacity="0.85"/>`}
    <rect x="34" y="36" width="5" height="5" fill="#fef08a"/><rect x="43" y="36" width="5" height="5" fill="#fef08a"/><rect x="52" y="36" width="5" height="5" fill="#fef08a"/>
  </svg>`;
}

function renderShahrim() {
  ensureInfiniteTowers();
  const strip = document.getElementById("zone-strip");
  strip.innerHTML = ZONES.map(z => {
    const unlocked = state.unlockedZones.includes(z.id);
    return `<button class="zone-chip ${state.activeZone===z.id?'active':''} ${!unlocked?'locked':''}" onclick="selectZone(${z.id})">
      ${unlocked ? "" : "🔒 "}${z.name}
    </button>`;
  }).join("");

  const panel = document.getElementById("city-bldgs-panel");
  const list = getAllBuildings().filter(b => b.zone === state.activeZone);
  panel.innerHTML = list.map(b => {
    const lvl = (state.buildings[b.id] && state.buildings[b.id].level) || 0;
    const isSel = state.activeBldgId === b.id;
    const stepCost = getStepCost(b);
    return `<div class="bldg-card ${isSel?'selected':''}">
      <div>
        <div class="bldg-preview">${getMiniBuildingSVG(b.style, b.color)}</div>
        <div class="bldg-name">${b.name} <span style="color:var(--accent);">L${lvl}</span></div>
        <div class="bldg-stat">+${fmtMoney(b.baseRent)} / soat</div>
      </div>
      <button class="bldg-btn" onclick="selectActiveProject('${b.id}')">
        ${isSel ? "🏗️ QURILMOQDA (" + (state.stepProgress*10) + "%)" : "TANLASH • " + fmtMoney(stepCost) + "/qadam"}
      </button>
    </div>`;
  }).join("");

  const builtCount = Object.values(state.buildings).filter(x => x.level > 0).length;
  document.getElementById("city-built-count").textContent = `Bitgan binolar: ${builtCount} • Bo‘sh yerlar: ${Math.max(0, 8 - builtCount)}`;
  document.getElementById("city-rent-total").textContent = "+" + fmtMoney(getHourlyIncome()) + "/soat";
}

function selectZone(zid) {
  const z = ZONES.find(x => x.id === zid);
  if (!state.unlockedZones.includes(zid)) {
    if (state.balance >= z.unlockCost) {
      state.balance -= z.unlockCost;
      state.unlockedZones.push(zid);
      playTone(760, "triangle", 0.2);
    } else {
      showFloatText(180, 220, `🔒 Ochish narxi: ${fmtMoney(z.unlockCost)}`);
      return;
    }
  }
  state.activeZone = zid;
  renderShahrim();
}

function selectActiveProject(bid) {
  if (state.activeBldgId !== bid) {
    state.activeBldgId = bid;
    state.stepProgress = 0;
  }
  rebuildDunyo3DModel();
  saveGame();
  switchTab("dunyo");
  renderAllUI();
}

function renderPudrat() {
  const panel = document.getElementById("city-pudrat-panel");
  panel.innerHTML = PUDRAT_ITEMS.map(p => {
    const lvl = state.pudrat[p.id] || 0;
    const cost = p.baseCost * Math.pow(1.45, lvl);
    return `<div class="stock-row">
      <div class="stock-ico" style="background:rgba(245,196,81,0.16);">${p.ico}</div>
      <div class="stock-info">
        <div class="stock-name">${p.name} <span style="color:var(--accent);">L${lvl}</span></div>
        <div class="stock-owned">+${fmtMoney(p.clickAdd)}/klik • +${Math.round(p.rentPct*100)}% ijara</div>
      </div>
      <button class="bldg-btn" style="width:auto; padding:8px 12px;" onclick="buyPudrat('${p.id}')">${fmtMoney(cost)}</button>
    </div>`;
  }).join("");
}

function buyPudrat(pid) {
  const p = PUDRAT_ITEMS.find(x => x.id === pid);
  const lvl = state.pudrat[pid] || 0;
  const cost = p.baseCost * Math.pow(1.45, lvl);
  if (state.balance < cost) return;
  state.balance -= cost;
  state.pudrat[pid] = lvl + 1;
  playTone(680, "sine", 0.12);
  saveGame();
  renderPudrat();
  renderAllUI();
}

function renderProfil() {
  const tr = I18N[state.lang] || I18N.uz;
  document.getElementById("prof-avatar-big").textContent = state.firmEmblem;
  document.getElementById("prof-firm-title").textContent = `${state.country.flag} ${state.firmName}`;
  document.getElementById("prof-rank-sub").textContent = `${tr.cards[state.cardLevel - 1]} • Prestij ${state.prestige}`;
  document.getElementById("prof-empire-pts").textContent = `Imperiya ochkolari: ${state.empirePoints}`;
  document.getElementById("prof-ach-count").textContent = `${state.claimedAch.length} / 46 bajarildi • Mukofotlarni olish`;
  document.getElementById("prof-stats-list").innerHTML = `
    • Umumiy kapital aylanmasi: <b style="color:var(--text-main);">${fmtMoney(state.totalTurnover)}</b><br>
    • Jami qurilgan qavatlar: <b style="color:var(--text-main);">${state.totalFloorsBuilt}</b><br>
    • Jami kliklar soni: <b style="color:var(--text-main);">${state.totalClicks}</b><br>
    • Stroy AI PRO versiyasi: <b style="color:var(--accent);">v${state.aiLevel}.0</b>
  `;
}

function renderAllUI() {
  const tr = I18N[state.lang] || I18N.uz;
  document.getElementById("hud-firm-logo").textContent = state.firmEmblem;
  document.getElementById("hud-firm-name").textContent = `${state.country.flag} ${state.firmName}`;
  document.getElementById("hud-card-label").textContent = `${tr.cards[state.cardLevel - 1]} • ×${CARD_MULTS[state.cardLevel - 1]}`;
  document.getElementById("hud-balance").textContent = fmtMoney(state.balance, true);
  document.getElementById("hud-click-rate").textContent = `+${fmtMoney(getClickIncome(), true)} / ${tr.clickLbl}`;
  document.getElementById("hud-hour-rate").textContent = `+${fmtMoney(getHourlyIncome(), true)} / ${tr.hourLbl}`;

  document.getElementById("nav-txt-profil").textContent = tr.profil;
  document.getElementById("nav-txt-predmetlar").textContent = tr.predmetlar;
  document.getElementById("nav-txt-dunyo").textContent = tr.dunyo;
  document.getElementById("nav-txt-shahrim").textContent = tr.shahrim;
  document.getElementById("nav-txt-birja").textContent = tr.birja;
  document.getElementById("lbl-build-btn").textContent = tr.buildBtn;
  document.getElementById("lbl-x2").textContent = tr.x2;
  document.getElementById("lbl-wheel").textContent = tr.wheel;
  document.getElementById("lbl-daily").textContent = tr.daily;

  if (state.cardLevel < 6) {
    const req = CARD_THRESHOLDS[state.cardLevel];
    const pct = Math.min(100, Math.floor((state.totalTurnover / req) * 100));
    document.getElementById("card-prog-title").textContent = `${tr.nextCard}: ${tr.cards[state.cardLevel]}`;
    document.getElementById("card-prog-pct").textContent = pct + "%";
    document.getElementById("card-prog-fill").style.width = pct + "%";
  } else {
    document.getElementById("card-prog-title").textContent = "👑 MAKSIMAL IMPERATOR KARTA #6";
    document.getElementById("card-prog-pct").textContent = "100%";
    document.getElementById("card-prog-fill").style.width = "100%";
  }

  const b = getActiveBuilding();
  const lvl = (state.buildings[b.id] && state.buildings[b.id].level) || 0;
  const cost = getStepCost(b);
  document.getElementById("active-proj-title").textContent = `🏗️ ${b.name}`;
  document.getElementById("active-proj-lvl").textContent = `Daraja: L${lvl} • Muhit: ${state.cardLevel}-Bosqich`;
  document.getElementById("step-pct-txt").textContent = `${state.stepProgress * 10}% (${state.stepProgress}/10 qadam)`;
  document.getElementById("btn-build-cost").textContent = fmtMoney(cost, true);
  document.getElementById("btn-build-floor").classList.toggle("disabled", state.balance < cost);

  const track = document.getElementById("step-track");
  track.innerHTML = Array.from({ length: 10 }, (_, i) => `<div class="step-seg ${i < state.stepProgress ? 'done' : ''}"></div>`).join("");

  document.getElementById("sub-ai-auto").textContent = state.aiAutoOn ? "YONIQ ⚡" : "O‘chiq";
  document.getElementById("ai-builder-badge").textContent = state.aiAutoOn ? "🤖 AI: QURMOQDA" : "🤖 AI: TAYYOR";
  document.getElementById("ai-ver-tag").textContent = `AI v${state.aiLevel}.0`;
}

function updateAIStory(msg) {
  const el = document.getElementById("ai-live-feed");
  if (el) el.innerHTML = msg;
}

function showFloatText(x, y, txt) {
  const div = document.createElement("div");
  div.className = "float-num";
  div.style.left = Math.min(window.innerWidth - 130, Math.max(20, x - 40)) + "px";
  div.style.top = y + "px";
  div.textContent = txt;
  document.body.appendChild(div);
  setTimeout(() => div.remove(), 900);
}

function closeModal() {
  document.getElementById("universal-modal").classList.remove("open");
  selectedStockId = null;
}

function toggleDayNight() {
  state.dayMode = !state.dayMode;
  document.body.classList.toggle("day-mode", state.dayMode);
  document.getElementById("btn-theme-toggle").textContent = state.dayMode ? "☀️" : "🌙";
  saveGame();
}

function toggleSound() {
  state.soundOn = !state.soundOn;
  document.getElementById("btn-sound-toggle").textContent = state.soundOn ? "🔊" : "🔇";
  saveGame();
}

function changeLang(l) {
  state.lang = l;
  saveGame();
  renderAllUI();
}

function shareInvite() {
  const url = "https://t.me/StroyMagnateGameBot";
  const text = `🏗️ Men "${state.firmName}" 7D qurilish imperiyasini quryapman! Qo‘shil va birga megapolis quramiz!`;
  if (tg && tg.openTelegramLink) {
    tg.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`);
  } else {
    showFloatText(180, 220, "📤 Havola nusxalandi!");
  }
}

function initOnboarding() {
  const cGrid = document.getElementById("onb-countries");
  cGrid.innerHTML = COUNTRIES.map((c, idx) => `
    <div class="country-btn ${idx===0?'active':''}" onclick="selectOnbCountry('${c.code}', this)">${c.flag} ${c.name}</div>
  `).join("");

  document.querySelectorAll(".emb-btn").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".emb-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.firmEmblem = btn.dataset.emb;
    };
  });
}

function selectOnbCountry(code, el) {
  document.querySelectorAll(".country-btn").forEach(b => b.classList.remove("active"));
  el.classList.add("active");
  state.country = COUNTRIES.find(c => c.code === code) || COUNTRIES[0];
}

function completeOnboarding() {
  const val = document.getElementById("onb-firm-input").value.trim();
  if (val) state.firmName = val;
  state.onboarded = true;
  document.getElementById("onboarding-modal").style.display = "none";
  playTone(780, "triangle", 0.25);
  saveGame();
  renderAllUI();
}

window.addEventListener("DOMContentLoaded", () => {
  loadGame();
  document.body.className = (state.dayMode ? "day-mode " : "") + "theme-card-" + state.cardLevel;
  document.getElementById("lang-select").value = state.lang;
  initOnboarding();
  ensureInfiniteTowers();
  initThreeScenes();
  renderAllUI();

  document.getElementById("canvas-dunyo").addEventListener("pointerdown", (e) => {
    const inc = getClickIncome();
    state.balance += inc;
    state.totalTurnover += inc;
    state.totalClicks++;
    playTone(540, "sine", 0.05);
    showFloatText(e.clientX, e.clientY, "+" + fmtMoney(inc, true));
    checkVipCardUpgrade();
    renderAllUI();
  });

  const tasks = [
    "3D/7D WebGL Studio Dvijogi yuklanmoqda...",
    "Stroy AI PRO Neyron Tarmog‘i ishga tushirilmoqda...",
    "Jahon Birjasi va VIP Kolleksiyalar ulanmoqda...",
    "Tayyor! Imperiyangizga xush kelibsiz!"
  ];
  let pct = 0;
  const splashTimer = setInterval(() => {
    pct += 10;
    document.getElementById("splash-bar").style.width = pct + "%";
    document.getElementById("splash-task").textContent = tasks[Math.min(3, Math.floor(pct / 26))];
    if (pct >= 100) {
      clearInterval(splashTimer);
      setTimeout(() => {
        document.getElementById("splash-screen").classList.add("hidden");
        if (!state.onboarded) {
          document.getElementById("onboarding-modal").style.display = "flex";
        }
      }, 300);
    }
  }, 320);

  setInterval(() => {
    const perTick = getHourlyIncome() / 36000;
    state.balance += perTick;
    state.totalTurnover += perTick;
    document.getElementById("hud-balance").textContent = fmtMoney(state.balance, true);
  }, 100);

  setInterval(() => {
    updateStocksTick();
    if (state.aiAutoOn) {
      const b = getActiveBuilding();
      if (state.balance >= getStepCost(b)) buildNextStep();
    }
  }, 2500);

  setInterval(() => {
    checkFlyingPlaneSpawner();
    saveGame();
  }, 12000);

  requestAnimationFrame(animateThreeLoop);
});
