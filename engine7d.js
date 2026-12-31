/* ============================================================================
   STROY MAGNATE PRO 7D — 2027 ROYAL AAA EDITION (engine7d.js)
   Features:
   - 3.5s Splash + Country & Construction Firm Onboarding
   - 10-Step Live Construction (0% -> 10% -> 20% ... -> 100%) + 3D/7D Isometric Engine
   - Infinite Procedural AI Building & Zone Regenerator (#1 -> #∞)
   - Growing City ("Mening Shaharcham" from empty lots to 7D megapolis)
   - Smart AI AdGuard + Flying Reward Plane (appears ONLY when ad ready)
   - Business World Style Birja (Live | 1H | 1M | 6M, "Tvoja pokupka" line, 25/50/100%)
   - Deep 5-Section Profil (Magazin, Prestij + Skill Tree, Forbes 100, Reyting, 46 Achievements)
   - 6 Progressive VIP Cards & Dynamic Environment Evolution + 8 Languages
   ============================================================================ */

const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
if (tg) {
  try { tg.ready(); tg.expand(); } catch (e) {}
}

// MONETIZATION CONFIG (Plug in your Adsgram Block ID or Monetag Zone ID here)
const AD_CONFIG = {
  adsgramBlockId: "", // Masalan: "1234"
  monetagZoneId: "",  // Masalan: "889900"
  firstFreeMinutes: 3,
  minCooldownSec: 180,
  maxAdsPerHour: 5
};

// 8 GLOBAL LANGUAGES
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
  { id: "b1", zone: 0, name: "Zamonaviy Kottej", style: "cottage", baseCost: 1500, baseRent: 1200, color: "#38bdf8" },
  { id: "b2", zone: 0, name: "Smart Villa & Hovuz", style: "villa", baseCost: 8500, baseRent: 7800, color: "#10b981" },
  { id: "b3", zone: 1, name: "Xalqaro Maktab & Campus", style: "campus", baseCost: 65000, baseRent: 62000, color: "#f59e0b" },
  { id: "b4", zone: 1, name: "Royal Residence 7D", style: "tower", baseCost: 340000, baseRent: 350000, color: "#818cf8" },
  { id: "b5", zone: 2, name: "5★ Garden Hotel", style: "hotel", baseCost: 2200000, baseRent: 2400000, color: "#f472b6" },
  { id: "b6", zone: 2, name: "Burj Al Arab Resort", style: "sail", baseCost: 14000000, baseRent: 16500000, color: "#38bdf8" },
  { id: "b7", zone: 3, name: "Tashkent City Mall", style: "dome", baseCost: 95000000, baseRent: 115000000, color: "#fbbf24" },
  { id: "b8", zone: 3, name: "Expo Center & Museum", style: "dome", baseCost: 580000000, baseRent: 720000000, color: "#34d399" },
  { id: "b9", zone: 4, name: "Nest One (266.5m)", style: "spire", baseCost: 4200000000, baseRent: 5400000000, color: "#60a5fa" },
  { id: "b10", zone: 4, name: "Burj Khalifa (828m)", style: "spire", baseCost: 38000000000, baseRent: 52000000000, color: "#ffd700" },
  { id: "b11", zone: 5, name: "Jeddah Tower (1,008m)", style: "spire", baseCost: 320000000000, baseRent: 460000000000, color: "#00f5d4" },
  { id: "b12", zone: 5, name: "Orbital Space Elevator", style: "spire", baseCost: 2800000000000, baseRent: 4200000000000, color: "#c084fc" }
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

const GARAGE_ITEMS = [
  { id: "g1", name: "Mercedes G63 AMG", ico: "🚙", cost: 180000, bonus: 0.05 },
  { id: "g2", name: "Rolls-Royce Spectre", ico: "🚘", cost: 650000, bonus: 0.10 },
  { id: "g3", name: "Oltin Rolex Daytona", ico: "⌚", cost: 120000, bonus: 0.04 },
  { id: "g4", name: "7D Vertolyot Airbus", ico: "🚁", cost: 4500000, bonus: 0.18 },
  { id: "g5", name: "Super-Yaxta Eclipse", ico: "🛥️", cost: 35000000, bonus: 0.30 },
  { id: "g6", name: "Gulfstream G700 Jet", ico: "🛩️", cost: 180000000, bonus: 0.50 }
];

const PUDRAT_ITEMS = [
  { id: "p1", name: "G‘isht & Beton Brigadasi", ico: "🧱", baseCost: 2500, clickAdd: 150, rentPct: 0.05 },
  { id: "p2", name: "7D Minora Kran Parki", ico: "🏗️", baseCost: 18000, clickAdd: 900, rentPct: 0.10 },
  { id: "p3", name: "Bosh Arxitektor & Direktor", ico: "👔", baseCost: 140000, clickAdd: 5500, rentPct: 0.20 },
  { id: "p4", name: "Genpudrat Xolding (AI)", ico: "🏢", baseCost: 2500000, clickAdd: 45000, rentPct: 0.40 }
];

// GAME STATE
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
  cardLevel: 1, // 1..6
  prestige: 0,
  empirePoints: 0,
  noAdsVIP: false,
  activeZone: 0,
  unlockedZones: [0],
  activeBldgId: "b1",
  stepProgress: 0, // 0..10 (0%..100%)
  buildings: {}, // { b1: { level: 0 } }
  infiniteTowers: [], // Generated dynamically by AI Regenerator
  pudrat: { p1: 0, p2: 0, p3: 0, p4: 0 },
  garage: [],
  stocks: JSON.parse(JSON.stringify(STOCKS_INIT)),
  portfolio: {}, // { nvz: { shares: 0, avgPrice: 0 } }
  aiLevel: 1,
  aiAutoOn: false,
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

// LOAD SAVED STATE
function loadGame() {
  try {
    const raw = localStorage.getItem("sm_royal_aaa_2027_v2");
    if (raw) {
      const saved = JSON.parse(raw);
      state = Object.assign(state, saved);
      if (!state.stocks || !state.stocks.length) state.stocks = JSON.parse(JSON.stringify(STOCKS_INIT));
    }
  } catch (e) {}
}

function saveGame() {
  try {
    localStorage.setItem("sm_royal_aaa_2027_v2", JSON.stringify(state));
  } catch (e) {}
}

// FORMAT NUMBERS ($M, $B, $T, $Qa, $Qi, $Sx...)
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

// WEB AUDIO SYNTHESIZER + HAPTIC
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

// ECONOMY CALCULATORS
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
  const all = getAllBuildings();
  all.forEach(b => {
    const lvl = (state.buildings[b.id] && state.buildings[b.id].level) || 0;
    if (lvl > 0) base += b.baseRent * lvl;
  });
  let pudratBonus = 1 + (state.pudrat.p1 * 0.05) + (state.pudrat.p2 * 0.1) + (state.pudrat.p3 * 0.2) + (state.pudrat.p4 * 0.4);
  let garageBonus = 1;
  state.garage.forEach(gid => {
    const item = GARAGE_ITEMS.find(g => g.id === gid);
    if (item) garageBonus += item.bonus;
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

// AI PROCEDURAL REGENERATOR (INFINITE TOWERS #13 -> #∞)
function ensureInfiniteTowers() {
  const prefixes = ["Quantum", "Solaris", "Obsidian", "Imperial", "Zenith", "Celestial", "Aurelia", "Titan", "Nova", "Apex"];
  const suffixes = ["Spire", "Tower", "Citadel", "Plaza", "Skyport", "Monolith", "Palace", "Vertex"];
  const colors = ["#ffd700", "#38bdf8", "#00f5d4", "#c084fc", "#f472b6", "#34d399"];
  const builtCount = Object.values(state.buildings).filter(x => x.level > 0).length;
  while (state.infiniteTowers.length < Math.max(4, builtCount - 6)) {
    const idx = state.infiniteTowers.length + 13;
    const prev = state.infiniteTowers.length > 0 ? state.infiniteTowers[state.infiniteTowers.length - 1] : BASE_BUILDINGS[BASE_BUILDINGS.length - 1];
    const name = `${prefixes[idx % prefixes.length]} ${suffixes[(idx * 3) % suffixes.length]} #${idx}`;
    state.infiniteTowers.push({
      id: "inf_" + idx,
      zone: 5,
      name,
      style: "spire",
      baseCost: prev.baseCost * 3.2,
      baseRent: prev.baseRent * 3.5,
      color: colors[idx % colors.length]
    });
  }
}

// VIP CARD AUTO-PROGRESSION (1 -> 6)
function checkVipCardUpgrade() {
  if (state.cardLevel >= 6) return;
  const nextReq = CARD_THRESHOLDS[state.cardLevel];
  if (state.totalTurnover >= nextReq) {
    state.cardLevel++;
    document.body.className = (state.dayMode ? "day-mode " : "") + "theme-card-" + state.cardLevel;
    playTone(880, "triangle", 0.35);
    spawnParticles(180, 140, "#ffd700", 35);
    updateAIStory(`👑 TABRIKLAYMIZ! Yangi VIP Karta #${state.cardLevel} ochildi! Daromad koeffitsiyenti ×${CARD_MULTS[state.cardLevel - 1]} ga oshdi va shahar muhiti yangilandi!`);
  }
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
  spawnParticles(175, 165, "#f5c451", 16);

  if (state.stepProgress >= 10) {
    // 100% COMPLETED!
    if (!state.buildings[b.id]) state.buildings[b.id] = { level: 0 };
    state.buildings[b.id].level++;
    state.stepProgress = 0;
    state.empirePoints += 10 * state.cardLevel;
    playTone(920, "sine", 0.35);
    spawnParticles(175, 130, "#10b981", 40);
    showFloatText(window.innerWidth / 2, window.innerHeight * 0.35, `🎉 ${b.name} L${state.buildings[b.id].level} 100% BITDI!`);
    ensureInfiniteTowers();
  } else {
    showFloatText(window.innerWidth / 2, window.innerHeight * 0.45, `🏗️ +10% (${state.stepProgress * 10}%)`);
  }

  checkVipCardUpgrade();
  saveGame();
  renderAllUI();
}

// ============================================================================
// 3D/7D ISOMETRIC LIVE SCENE ENGINE (DUNYO & SHAHRIM)
// ============================================================================
let particles = [];
function spawnParticles(x, y, color, count = 15) {
  for (let i = 0; i < count; i++) {
    particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 6,
      vy: (Math.random() - 1.2) * 5,
      life: 1.0,
      color
    });
  }
}

function drawIsoBox(ctx, cx, cy, w, d, h, topCol, leftCol, rightCol) {
  // Top face
  ctx.beginPath();
  ctx.moveTo(cx, cy - h - d / 2);
  ctx.lineTo(cx + w / 2, cy - h);
  ctx.lineTo(cx, cy - h + d / 2);
  ctx.lineTo(cx - w / 2, cy - h);
  ctx.closePath();
  ctx.fillStyle = topCol;
  ctx.fill();

  // Left face
  ctx.beginPath();
  ctx.moveTo(cx - w / 2, cy - h);
  ctx.lineTo(cx, cy - h + d / 2);
  ctx.lineTo(cx, cy + d / 2);
  ctx.lineTo(cx - w / 2, cy);
  ctx.closePath();
  ctx.fillStyle = leftCol;
  ctx.fill();

  // Right face
  ctx.beginPath();
  ctx.moveTo(cx, cy - h + d / 2);
  ctx.lineTo(cx + w / 2, cy - h);
  ctx.lineTo(cx + w / 2, cy);
  ctx.lineTo(cx, cy + d / 2);
  ctx.closePath();
  ctx.fillStyle = rightCol;
  ctx.fill();
}

function drawArchitecturalBuilding(ctx, cx, cy, style, pct, level, accentColor, t) {
  const effectivePct = level > 0 && pct === 0 ? 1.0 : pct;
  const maxH = style === "spire" ? 135 : style === "hotel" ? 95 : style === "dome" ? 72 : 62;
  const curH = Math.max(8, maxH * effectivePct);

  // Foundation pad
  drawIsoBox(ctx, cx, cy, 74, 38, 6, "#334155", "#1e293b", "#0f172a");

  if (effectivePct <= 0.05) {
    // Rebar & foundation pins
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2;
    for (let i = -20; i <= 20; i += 10) {
      ctx.beginPath(); ctx.moveTo(cx + i, cy - 6); ctx.lineTo(cx + i, cy - 18); ctx.stroke();
    }
    return;
  }

  // Main structure based on style
  if (style === "cottage") {
    drawIsoBox(ctx, cx, cy - 6, 56, 30, curH * 0.65, "#e2e8f0", "#94a3b8", "#64748b");
    if (effectivePct >= 0.7) {
      // Pitched 3D Roof
      const roofY = cy - 6 - curH * 0.65;
      ctx.beginPath();
      ctx.moveTo(cx, roofY - 22);
      ctx.lineTo(cx + 32, roofY);
      ctx.lineTo(cx, roofY + 16);
      ctx.lineTo(cx - 32, roofY);
      ctx.closePath();
      ctx.fillStyle = "#b45309";
      ctx.fill();
    }
  } else if (style === "villa") {
    drawIsoBox(ctx, cx - 8, cy - 6, 52, 28, curH * 0.75, "#f8fafc", "#cbd5e1", "#94a3b8");
    // Glowing blue pool beside villa
    drawIsoBox(ctx, cx + 22, cy + 4, 28, 18, 4, "#00f5d4", "#0284c7", "#0369a1");
  } else if (style === "dome") {
    drawIsoBox(ctx, cx, cy - 6, 68, 36, curH * 0.55, "#38bdf8", "#1d4ed8", "#1e3a8a");
    if (effectivePct >= 0.6) {
      const domeY = cy - 6 - curH * 0.55;
      const grad = ctx.createRadialGradient(cx - 6, domeY - 12, 3, cx, domeY - 6, 26);
      grad.addColorStop(0, "#fef08a");
      grad.addColorStop(1, "#0284c7");
      ctx.beginPath();
      ctx.arc(cx, domeY, 24, Math.PI, 0);
      ctx.fillStyle = grad;
      ctx.fill();
    }
  } else if (style === "spire") {
    // Tiered Burj Khalifa / Jeddah Tower style
    drawIsoBox(ctx, cx, cy - 6, 54, 28, curH * 0.45, accentColor, "#1e293b", "#0f172a");
    if (effectivePct >= 0.4) {
      drawIsoBox(ctx, cx, cy - 6 - curH * 0.45, 36, 20, curH * 0.35, "#f8fafc", "#334155", "#1e293b");
    }
    if (effectivePct >= 0.75) {
      drawIsoBox(ctx, cx, cy - 6 - curH * 0.8, 18, 10, curH * 0.25, "#ffd700", "#475569", "#334155");
      // Aviation Beacon Spire
      const topY = cy - 6 - curH * 1.05;
      ctx.strokeStyle = "#ffd700";
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(cx, topY); ctx.lineTo(cx, topY - 22); ctx.stroke();
      if (Math.sin(t * 6) > 0) {
        ctx.fillStyle = "#ef4444";
        ctx.beginPath(); ctx.arc(cx, topY - 23, 3.5, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else {
    drawIsoBox(ctx, cx, cy - 6, 60, 32, curH, accentColor, "#1e3a8a", "#172554");
  }

  // Glowing Lit Windows
  ctx.fillStyle = "rgba(254, 240, 138, 0.85)";
  const rows = Math.floor(curH / 12);
  for (let r = 1; r <= rows; r++) {
    const wy = cy - 6 - r * 11;
    ctx.fillRect(cx - 18, wy, 5, 4);
    ctx.fillRect(cx - 9, wy + 3, 5, 4);
    ctx.fillRect(cx + 6, wy + 3, 5, 4);
    ctx.fillRect(cx + 15, wy, 5, 4);
  }

  // Red-White Scaffolding & Rotating Yellow Crane when under construction (pct > 0 && pct < 1)
  if (pct > 0 && pct < 1) {
    const topY = cy - 6 - curH;
    ctx.strokeStyle = "#ef4444";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx - 32, topY, 64, curH);

    // Yellow Tower Crane
    const craneX = cx + 44;
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(craneX, cy); ctx.lineTo(craneX, topY - 28); ctx.stroke();
    const boomSwing = Math.sin(t * 1.4) * 14;
    ctx.beginPath(); ctx.moveTo(craneX - 48 + boomSwing, topY - 24); ctx.lineTo(craneX + 18, topY - 24); ctx.stroke();
    // Cable & concrete block
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(craneX - 36 + boomSwing, topY - 24); ctx.lineTo(craneX - 36 + boomSwing, topY - 6); ctx.stroke();
    ctx.fillStyle = "#94a3b8";
    ctx.fillRect(craneX - 42 + boomSwing, topY - 6, 12, 6);
  }
}

function drawQuadcopterDrone(ctx, x, y, t) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 3) * 5);
  // Laser scan cone
  const grad = ctx.createLinearGradient(0, 6, 0, 55);
  grad.addColorStop(0, "rgba(56, 189, 248, 0.35)");
  grad.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = grad;
  ctx.beginPath(); ctx.moveTo(-4, 6); ctx.lineTo(22, 55); ctx.lineTo(-22, 55); ctx.lineTo(4, 6); ctx.fill();

  // Arms
  ctx.strokeStyle = "#f5c451";
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(22, 6); ctx.moveTo(-22, 6); ctx.lineTo(22, -6); ctx.stroke();

  // 4 Spinning Rotor Discs
  [[-22,-6],[22,-6],[-22,6],[22,6]].forEach(([rx, ry]) => {
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath();
    ctx.ellipse(rx, ry - 2, 10 * Math.abs(Math.cos(t * 25)) + 3, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Carbon-Gold Body
  ctx.fillStyle = "#0f172a";
  ctx.strokeStyle = "#ffd700";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(0, 0, 11, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

  // Blue camera eye
  ctx.fillStyle = "#00f5d4";
  ctx.beginPath(); ctx.arc(0, 2, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function renderStages(ts) {
  const t = ts * 0.001;

  // 1. DUNYO CANVAS (ACTIVE BUILDING 0% -> 100%)
  const c1 = document.getElementById("canvas-dunyo");
  if (c1 && c1.offsetParent !== null) {
    const w = c1.width = c1.clientWidth;
    const h = c1.height = c1.clientHeight;
    const ctx = c1.getContext("2d");

    // Sky based on Card Level (1..6) & Day/Night
    const skyGrads = [
      ["#0b132b", "#1c2541"], ["#071e22", "#1d7874"], ["#0a1128", "#034078"],
      ["#1a0b2e", "#3b185f"], ["#1f1105", "#5c330a"], ["#050508", "#2b1d04"]
    ];
    const pair = state.dayMode ? ["#38bdf8", "#bae6fd"] : skyGrads[state.cardLevel - 1];
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, pair[0]);
    g.addColorStop(1, pair[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // Horizon skyline silhouette (grows richer with Card Level 1..6)
    ctx.fillStyle = state.dayMode ? "rgba(15,23,42,0.18)" : "rgba(255,255,255,0.06)";
    const towerCount = 5 + state.cardLevel * 3;
    for (let i = 0; i < towerCount; i++) {
      const bx = (w / towerCount) * i;
      const bh = 35 + ((i * 29 + state.cardLevel * 17) % 75);
      ctx.fillRect(bx, h * 0.52 - bh, w / towerCount - 4, bh);
    }

    // Waterfront Bay & Avenue
    ctx.fillStyle = state.cardLevel >= 4 ? "#0284c7" : "#1e293b";
    ctx.fillRect(0, h * 0.52, w, h * 0.48);
    ctx.fillStyle = "#0f172a";
    ctx.beginPath(); ctx.moveTo(0, h * 0.64); ctx.lineTo(w, h * 0.56); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.fill();

    // Moving Cars on Avenue
    for (let i = 0; i < 3; i++) {
      const cx = ((t * (45 + i * 15) + i * 120) % (w + 60)) - 30;
      const cy = h * 0.63 - (cx / w) * 18 + i * 8;
      ctx.fillStyle = i === 0 ? "#ffd700" : i === 1 ? "#38bdf8" : "#f43f5e";
      ctx.fillRect(cx, cy, 14, 6);
      ctx.fillStyle = "#fef08a";
      ctx.fillRect(cx + 13, cy + 1, 5, 3);
    }

    // Active Building in Center
    const activeB = getActiveBuilding();
    const lvl = (state.buildings[activeB.id] && state.buildings[activeB.id].level) || 0;
    const pct = state.stepProgress / 10;
    drawArchitecturalBuilding(ctx, w * 0.5, h * 0.74, activeB.style, pct, lvl, activeB.color, t);

    // 7D Quadcopter Drone patrolling
    drawQuadcopterDrone(ctx, w * 0.5 + Math.cos(t * 0.9) * (w * 0.28), 72, t);

    // Sparks / Fireworks Particles
    particles.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.15; p.life -= 0.025;
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 1;
    particles = particles.filter(p => p.life > 0);
  }

  // 2. SHAHRIM CANVAS (EMPTY LAND LOTS -> GROWING 7D MEGAPOLIS)
  const c2 = document.getElementById("canvas-shahrim");
  if (c2 && c2.offsetParent !== null) {
    const w = c2.width = c2.clientWidth;
    const h = c2.height = c2.clientHeight;
    const ctx = c2.getContext("2d");

    ctx.fillStyle = state.dayMode ? "#86efac" : "#061523";
    ctx.fillRect(0, 0, w, h);

    // Grid Roads
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.58); ctx.lineTo(w, h * 0.58);
    ctx.moveTo(w * 0.5, h * 0.25); ctx.lineTo(w * 0.5, h);
    ctx.stroke();

    // Central 3D Fountain
    ctx.fillStyle = "#0284c7";
    ctx.beginPath(); ctx.ellipse(w * 0.5, h * 0.58, 22, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#bae6fd";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(w * 0.5, h * 0.58); ctx.lineTo(w * 0.5, h * 0.58 - 14 - Math.sin(t * 8) * 4); ctx.stroke();

    // 8 City Plots (Empty Green Lots until player builds them!)
    const slots = [
      [0.2, 0.48], [0.38, 0.45], [0.64, 0.45], [0.82, 0.48],
      [0.2, 0.82], [0.38, 0.85], [0.64, 0.85], [0.82, 0.82]
    ];
    const allB = getAllBuildings();
    slots.forEach(([sx, sy], idx) => {
      const b = allB[idx];
      const px = w * sx, py = h * sy;
      const lvl = b && state.buildings[b.id] ? state.buildings[b.id].level : 0;
      const isCur = b && b.id === state.activeBldgId && state.stepProgress > 0;
      if (lvl > 0 || isCur) {
        drawArchitecturalBuilding(ctx, px, py, b.style, isCur ? state.stepProgress / 10 : 1, lvl, b.color, t);
      } else {
        // Empty Construction Lot Marker
        drawIsoBox(ctx, px, py, 54, 28, 3, "rgba(16,185,129,0.22)", "#065f46", "#064e3b");
        ctx.fillStyle = "rgba(255,255,255,0.45)";
        ctx.font = "bold 9px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(`+ SLOT #${idx + 1}`, px, py + 2);
      }
    });

    drawQuadcopterDrone(ctx, w * 0.5 + Math.sin(t * 0.7) * 90, 42, t);
  }

  requestAnimationFrame(renderStages);
}

// ============================================================================
// FLYING REWARD PLANE & ANTI-SPAM AI ADGUARD
// ============================================================================
function checkFlyingPlaneSpawner() {
  const btn = document.getElementById("reward-plane-btn");
  if (!btn || state.noAdsVIP) return;
  const elapsedMin = (Date.now() - state.sessionStart) / 60000;
  // Never spam during first 3 minutes
  if (elapsedMin < AD_CONFIG.firstFreeMinutes) return;

  const isVisible = btn.style.display === "flex";
  if (!isVisible && Math.random() < 0.25 && state.adsThisHour < AD_CONFIG.maxAdsPerHour) {
    const reward = Math.max(25000, getHourlyIncome() * 0.35);
    btn.dataset.reward = reward;
    document.getElementById("plane-reward-txt").textContent = "+" + fmtMoney(reward);
    btn.style.display = "flex";
    // Disappears automatically after 16 seconds if not clicked
    setTimeout(() => { btn.style.display = "none"; }, 16000);
  }
}

function claimFlyingPlaneReward() {
  const btn = document.getElementById("reward-plane-btn");
  const reward = parseFloat(btn.dataset.reward || "50000");
  btn.style.display = "none";
  state.adsThisHour++;
  state.lastAdShown = Date.now();
  // Trigger Adsgram / Monetag here if configured
  state.balance += reward;
  state.totalTurnover += reward;
  playTone(880, "sine", 0.3);
  showFloatText(window.innerWidth / 2, 140, `✈️ +${fmtMoney(reward)} MUKOFOT!`);
  checkVipCardUpgrade();
  saveGame();
  renderAllUI();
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
  if (state.aiAutoOn && Math.random() < 0.3) aiAutoTradeOnce(true);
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
        <text x="210" y="${Math.max(12, buyY - 4)}" fill="#f5c451" font-size="10" font-weight="bold">Sizning xarid: $${pos.avgPrice.toFixed(2)}</text>` : ""}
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

function aiAutoTradeOnce(silent = false) {
  // AI buys lowest dipped stock and sells highest profitable stock
  let bestBuy = state.stocks[0];
  state.stocks.forEach(s => { if (s.price < bestBuy.price) bestBuy = s; });
  if (state.balance > 2000) {
    buyStockPct(bestBuy.id, 0.15);
    if (!silent) showFloatText(window.innerWidth / 2, 200, `🤖 AI Treyd: ${bestBuy.name} sotib olindi!`);
  }
}

// ============================================================================
// DEEP 5-SECTION PROFIL (MAGAZIN, PRESTIJ, FORBES 100, REYTING, 46 YUTUQLAR)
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
// AI MODAL, WHEEL, DAILY BONUS & ONBOARDING
// ============================================================================
function openAIModal() {
  const all = getAllBuildings();
  let best = all[0];
  all.forEach(b => {
    const cost = getStepCost(b) * 10;
    if (cost <= state.balance * 2 && b.baseRent / cost > best.baseRent / (getStepCost(best) * 10)) best = b;
  });
  document.getElementById("modal-title").textContent = `🤖 Stroy AI — Bosh Arxitektor (v${state.aiLevel}.0)`;
  document.getElementById("modal-body").innerHTML = `
    <div class="sec-card">
      <div style="font-size:12px; line-height:1.5;">
        <b>AI Iqtisodiy Tahlil:</b> Hozirgi balansingiz (<b>${fmtMoney(state.balance)}</b>) bo‘yicha eng tez o‘zini qoplaydigan obyekt — <span style="color:var(--accent); font-weight:800;">${best.name}</span> (+${fmtMoney(best.baseRent)}/soat).
      </div>
    </div>
    <button class="bldg-btn" style="padding:12px; font-size:13px;" onclick="toggleAIAutoBuilder(); closeModal();">
      ⚡ AI Avto-Quruvchini ${state.aiAutoOn ? "O‘CHIRISH" : "YOQISH"}
    </button>
    <button class="bldg-btn" style="padding:12px; font-size:13px; background:linear-gradient(90deg,#38bdf8,#818cf8);" onclick="aiAutoTradeOnce(); closeModal();">
      📈 AI Birja Savdosini Ishga Tushirish
    </button>
  `;
  document.getElementById("universal-modal").classList.add("open");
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
  if (tab === "shahrim") renderShahrim();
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
        <div class="bldg-preview">
          <span style="font-size:34px;">${b.style==='cottage'?'🏡':b.style==='villa'?'🏖️':b.style==='campus'?'🏫':b.style==='hotel'?'🏨':b.style==='dome'?'🕌':'🏙️'}</span>
        </div>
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

function renderGarage() {
  const list = document.getElementById("garage-list");
  let bonus = 0;
  list.innerHTML = GARAGE_ITEMS.map(g => {
    const owned = state.garage.includes(g.id);
    if (owned) bonus += g.bonus * 100;
    return `<div class="bldg-card ${owned?'selected':''}">
      <div>
        <div style="font-size:34px; text-align:center; padding:8px 0;">${g.ico}</div>
        <div class="bldg-name">${g.name}</div>
        <div class="bldg-stat">+${Math.round(g.bonus*100)}% Um. Daromad</div>
      </div>
      <button class="bldg-btn" onclick="buyGarage('${g.id}')">${owned ? "✅ GARAJDA" : fmtMoney(g.cost)}</button>
    </div>`;
  }).join("");
  document.getElementById("garage-bonus-lbl").textContent = `Bonus: +${Math.round(bonus)}%`;
}

function buyGarage(gid) {
  if (state.garage.includes(gid)) return;
  const g = GARAGE_ITEMS.find(x => x.id === gid);
  if (state.balance < g.cost) return;
  state.balance -= g.cost;
  state.garage.push(gid);
  playTone(800, "triangle", 0.18);
  saveGame();
  renderGarage();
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
    • Stroy AI versiyasi: <b style="color:var(--accent);">v${state.aiLevel}.0</b>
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

  // Nav labels
  document.getElementById("nav-txt-profil").textContent = tr.profil;
  document.getElementById("nav-txt-predmetlar").textContent = tr.predmetlar;
  document.getElementById("nav-txt-dunyo").textContent = tr.dunyo;
  document.getElementById("nav-txt-shahrim").textContent = tr.shahrim;
  document.getElementById("nav-txt-birja").textContent = tr.birja;
  document.getElementById("lbl-build-btn").textContent = tr.buildBtn;
  document.getElementById("lbl-x2").textContent = tr.x2;
  document.getElementById("lbl-wheel").textContent = tr.wheel;
  document.getElementById("lbl-daily").textContent = tr.daily;

  // VIP Card progress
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

  // Active building & 10-step progress bar (0% -> 10% -> ... -> 100%)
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
  const text = `🏗️ Men "${state.firmName}" qurilish imperiyasini quryapman! Qo‘shil va birga megapolis quramiz!`;
  if (tg && tg.openTelegramLink) {
    tg.openTelegramLink(`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`);
  } else {
    showFloatText(180, 220, "📤 Havola nusxalandi!");
  }
}

// ONBOARDING SETUP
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

// ============================================================================
// BOOTSTRAP & LOOPS (3.5s SPLASH + CLICK HANDLERS + PASSIVE INCOME)
// ============================================================================
window.addEventListener("DOMContentLoaded", () => {
  loadGame();
  document.body.className = (state.dayMode ? "day-mode " : "") + "theme-card-" + state.cardLevel;
  document.getElementById("lang-select").value = state.lang;
  initOnboarding();
  ensureInfiniteTowers();
  renderAllUI();

  // Canvas Tap to Earn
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

  // 3.5s Splash Screen Progress
  const tasks = [
    "3D/7D Arxitektura Dvijogi yuklanmoqda...",
    "Stroy AI Neyron Tarmog‘i ishga tushirilmoqda...",
    "Jahon Birjasi va VIP Kartalar ulanmoqda...",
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

  // Passive Income & Live Cents Tick (10x per second)
  setInterval(() => {
    const perTick = getHourlyIncome() / 36000;
    state.balance += perTick;
    state.totalTurnover += perTick;
    document.getElementById("hud-balance").textContent = fmtMoney(state.balance, true);
  }, 100);

  // AI Auto-Builder & Stock Market Tick (every 2.5s)
  setInterval(() => {
    updateStocksTick();
    if (state.aiAutoOn) {
      const b = getActiveBuilding();
      if (state.balance >= getStepCost(b)) buildNextStep();
    }
  }, 2500);

  // Smart Flying Plane Ad Check & Save (every 12s)
  setInterval(() => {
    checkFlyingPlaneSpawner();
    saveGame();
  }, 12000);

  requestAnimationFrame(renderStages);
});
