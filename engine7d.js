const tg = window.Telegram?.WebApp;
if (tg) { tg.expand(); tg.ready(); }

// 1. 8 TA GLOBAL TIL LUG'ATI
const I18N = {
  uz: {
    profil: "Profil", predmet: "Predmetlar", dunyo: "Dunyo", shahrim: "Shahrim", birja: "Birja",
    sub: "Sening imperiyang va merosing", buildFloor: "QAVAT QURISH", nextCard: "Keyingi karta",
    click: "klik", hour: "soat", active: "Faol", stage: "Muhit",
    tiers: ["1. ODDIY USTA", "2. TAJRIBALI PRORAB", "3. BOSH MUHANDIS", "4. QURILISH DIREKTORI", "5. SHAHAR MAGNATI", "6. IMPERATOR • QORA KARTA"]
  },
  kz: {
    profil: "Профиль", predmet: "Заттар", dunyo: "Әлем", shahrim: "Қалашығым", birja: "Биржа",
    sub: "Сенің империяң мен мұраң", buildFloor: "ҚАБАТ САЛУ", nextCard: "Келесі карта",
    click: "клик", hour: "сағат", active: "Белсенді", stage: "Орта",
    tiers: ["1. ҚАРАПАЙЫМ ШЕБЕР", "2. ТӘЖІРИБЕЛІ ПРОРАБ", "3. БАС ИНЖЕНЕР", "4. ҚҰРЫЛЫС ДИРЕКТОРЫ", "5. ҚАЛА МАГНАТЫ", "6. ИМПЕРАТОР • ҚАРА КАРТА"]
  },
  ru: {
    profil: "Профиль", predmet: "Предметы", dunyo: "Мир", shahrim: "Городок", birja: "Биржа",
    sub: "Твоя империя, твоё наследие", buildFloor: "ПОСТРОИТЬ ЭТАЖ", nextCard: "След. карта",
    click: "клик", hour: "час", active: "Проект", stage: "Среда",
    tiers: ["1. ОБЫЧНЫЙ МАСТЕР", "2. ОПЫТНЫЙ ПРОРАБ", "3. ГЛАВНЫЙ ИНЖЕНЕР", "4. ДИРЕКТОР СТРОЙКИ", "5. МАГНАТ ГОРОДА", "6. ИМПЕРАТОР • ЧЁРНАЯ КАРТА"]
  },
  en: {
    profil: "Profile", predmet: "Items", dunyo: "World", shahrim: "My City", birja: "Exchange",
    sub: "Your empire & legacy", buildFloor: "BUILD FLOOR", nextCard: "Next card",
    click: "click", hour: "hr", active: "Active", stage: "Stage",
    tiers: ["1. ROOKIE BUILDER", "2. SENIOR FOREMAN", "3. CHIEF ENGINEER", "4. CONSTRUCTION DIRECTOR", "5. CITY TYCOON", "6. EMPEROR • BLACK CARD"]
  },
  tr: {
    profil: "Profil", predmet: "Eşyalar", dunyo: "Dünya", shahrim: "Şehrim", birja: "Borsa",
    sub: "İmparatorluğun ve mirasın", buildFloor: "KAT İNŞA ET", nextCard: "Sonraki kart",
    click: "tık", hour: "saat", active: "Aktif", stage: "Ortam",
    tiers: ["1. ACEMİ USTA", "2. KIDEMLİ ŞEF", "3. BAŞ MÜHENDİS", "4. İNŞAAT DİREKTÖRÜ", "5. ŞEHİR MAGNATI", "6. İMPARATOR • SİYAH KART"]
  },
  ar: {
    profil: "الملف", predmet: "المقتنيات", dunyo: "العالم", shahrim: "مدينتي", birja: "البورصة",
    sub: "إمبراطوريتك وإرثك", buildFloor: "بناء طابق", nextCard: "البطاقة التالية",
    click: "نقرة", hour: "ساعة", active: "المشروع", stage: "البيئة",
    tiers: ["1. عامل مبتدئ", "2. مشرف خبير", "3. كبير المهندسين", "4. مدير البناء", "5. قطب المدينة", "6. الإمبراطور • البطاقة السوداء"]
  },
  zh: {
    profil: "个人", predmet: "藏品", dunyo: "世界", shahrim: "我的城市", birja: "交易所",
    sub: "你的帝国与荣耀", buildFloor: "建造楼层", nextCard: "下一张卡",
    click: "点击", hour: "小时", active: "项目", stage: "环境",
    tiers: ["1. 初级工匠", "2. 资深工头", "3. 总工程师", "4. 建设总监", "5. 城市大亨", "6. 帝国黑卡至尊"]
  },
  es: {
    profil: "Perfil", predmet: "Objetos", dunyo: "Mundo", shahrim: "Mi Ciudad", birja: "Bolsa",
    sub: "Tu imperio y legado", buildFloor: "CONSTRUIR PISO", nextCard: "Sig. tarjeta",
    click: "clic", hour: "hora", active: "Activo", stage: "Entorno",
    tiers: ["1. MAESTRO NOVATO", "2. CAPATAZ EXPERTO", "3. INGENIERO JEFE", "4. DIRECTOR DE OBRA", "5. MAGNATE URBANO", "6. EMPERADOR • TARJETA NEGRA"]
  }
};

const COUNTRIES = [
  { flag: "🇺🇿", name: "O‘zbekiston" }, { flag: "🇰🇿", name: "Qozog‘iston" }, { flag: "🇹🇷", name: "Turkiya" },
  { flag: "🇷🇺", name: "Rossiya" }, { flag: "🇦🇪", name: "BAA / Dubay" }, { flag: "🇺🇸", name: "AQSH" },
  { flag: "🇸🇦", name: "Saudiya" }, { flag: "🇨🇳", name: "Xitoy" }, { flag: "🇪🇸", name: "Ispaniya" }
];

const CARD_THRESHOLDS = [0, 5e9, 2e12, 8e14, 5e17, 2e20];
const CARD_MULTS = [1, 4, 18, 90, 500, 3000];

// 6 TA QURILISH ZONASI (DISTRICTS) & ASL ARXITEKTURA BINOLARI
const ZONES = [
  { id: 0, name: "1. Xususiy Sektor", unlock: 0, mult: 1 },
  { id: 1, name: "2. Turar-Joy & Ta’lim", unlock: 1e9, mult: 12 },
  { id: 2, name: "3. Kurort & Mehmonxona", unlock: 5e11, mult: 150 },
  { id: 3, name: "4. Savdo & Expo Siti", unlock: 2e14, mult: 2200 },
  { id: 4, name: "5. Osmono‘par Siti", unlock: 1e17, mult: 35000 },
  { id: 5, name: "6. Kelajak & Kosmos ∞", unlock: 5e19, mult: 600000 }
];

const BUILDINGS = [
  { id: "cottage", zone: 0, arch: "cottage", name: "Zamonaviy Kottej", baseCost: 6.8e6, baseRent: 22.5e6, floors: 4 },
  { id: "villa", zone: 0, arch: "villa", name: "Smart Villa & Hovuz", baseCost: 24e6, baseRent: 95e6, floors: 4 },
  { id: "school", zone: 1, arch: "school", name: "Xalqaro Maktab", baseCost: 450e6, baseRent: 1.8e9, floors: 5 },
  { id: "residence", zone: 1, arch: "tower", name: "Smart Residence 7D", baseCost: 2.2e9, baseRent: 9.5e9, floors: 6 },
  { id: "hotel", zone: 2, arch: "hotel", name: "5★ Garden Hotel", baseCost: 48e9, baseRent: 210e9, floors: 8 },
  { id: "burjalarab", zone: 2, arch: "sail", name: "Burj Al Arab (Parus)", baseCost: 290e9, baseRent: 1.35e12, floors: 8 },
  { id: "mall", zone: 3, arch: "dome", name: "Tashkent City Mall", baseCost: 6.5e12, baseRent: 32e12, floors: 6 },
  { id: "future", zone: 3, arch: "torus", name: "Museum of the Future", baseCost: 45e12, baseRent: 240e12, floors: 6 },
  { id: "nestone", zone: 4, arch: "spire", name: "Nest One • 266.5m", baseCost: 950e12, baseRent: 5.2e15, floors: 10 },
  { id: "abudhabi", zone: 4, arch: "spire", name: "Abu Dhabi Plaza • 311m", baseCost: 8.5e15, baseRent: 48e15, floors: 10 },
  { id: "shanghai", zone: 4, arch: "twist", name: "Shanghai Tower • 632m", baseCost: 75e15, baseRent: 420e15, floors: 12 },
  { id: "burj", zone: 4, arch: "burj", name: "Burj Khalifa • 828m", baseCost: 680e15, baseRent: 3.9e18, floors: 14 },
  { id: "jeddah", zone: 5, arch: "burj", name: "Jeddah Tower • 1,008m", baseCost: 15e18, baseRent: 92e18, floors: 16 },
  { id: "megainf", zone: 5, arch: "spire", name: "Mega-Tower #∞ (Cheksiz)", baseCost: 250e18, baseRent: 1.6e21, floors: 20 }
];

const CONTRACTS = [
  { id: "c1", name: "Poydevor & Beton (Subpodryad)", cost: 4e6, rent: 14e6 },
  { id: "c2", name: "Fasad & Shisha Montaj", cost: 18e6, rent: 65e6 },
  { id: "c3", name: "Minora Kran Parki (Genpodryad)", cost: 120e6, rent: 480e6 },
  { id: "c4", name: "Sement & Armatura Zavodi", cost: 1.5e9, rent: 6.4e9 },
  { id: "c5", name: "Davlat Mega-Tenderi", cost: 35e9, rent: 160e9 },
  { id: "c6", name: "Xalqaro Xolding Konsorsiumi", cost: 900e9, rent: 4.5e12 }
];

const DIRECTORS = [
  { id: "d1", zone: 0, name: "Bosh Prorab Azizbek", role: "1-Zona: -20% narx, ×1.5 ijara", cost: 15e6 },
  { id: "d2", zone: 1, name: "Arxitektor Madina", role: "2-Zona: -20% narx, ×1.5 ijara", cost: 850e6 },
  { id: "d3", zone: 2, name: "Kurort Direktori Timur", role: "3-Zona: -20% narx, ×1.5 ijara", cost: 95e9 },
  { id: "d4", zone: 3, name: "Expo Menejeri Elena", role: "4-Zona: -20% narx, ×1.5 ijara", cost: 14e12 },
  { id: "d5", zone: 4, name: "Skyline CEO Al-Maktoum", role: "5-Zona: -20% narx, ×1.5 ijara", cost: 2.5e15 },
  { id: "d6", zone: 5, name: "Kosmos Injeneri Elon-X", role: "6-Zona: -20% narx, ×1.5 ijara", cost: 40e18 }
];

const GARAGE_DATA = {
  auto: [
    { id: "a1", name: "Elektro Velosiped", cost: 5e5, bonus: 2e6 },
    { id: "a2", name: "Chevrolet Malibu Turbo", cost: 8e6, bonus: 35e6 },
    { id: "a3", name: "Mercedes G63 AMG", cost: 65e6, bonus: 290e6 },
    { id: "a4", name: "Rolls-Royce Cullinan", cost: 450e6, bonus: 2.1e9 },
    { id: "a5", name: "Bugatti Chiron Pur Sport", cost: 4.5e9, bonus: 22e9 },
    { id: "a6", name: "Rolls-Royce Boat Tail VIP", cost: 38e9, bonus: 195e9 }
  ],
  yacht: [
    { id: "y1", name: "Sport Kater 40ft", cost: 35e6, bonus: 150e6 },
    { id: "y2", name: "Sunseeker Predator", cost: 420e6, bonus: 1.9e9 },
    { id: "y3", name: "Benetti 70m Superyacht", cost: 6.8e9, bonus: 34e9 },
    { id: "y4", name: "Azzam 180m Qirollik Yaxtasi", cost: 120e9, bonus: 620e9 }
  ],
  jet: [
    { id: "j1", name: "Cessna Citation X", cost: 280e6, bonus: 1.3e9 },
    { id: "j2", name: "Gulfstream G650ER", cost: 5.2e9, bonus: 26e9 },
    { id: "j3", name: "Boeing 747-8 VIP Palace", cost: 85e9, bonus: 440e9 }
  ],
  watch: [
    { id: "w1", name: "Rolex Daytona Gold", cost: 12e6, bonus: 55e6 },
    { id: "w2", name: "Patek Philippe Nautilus", cost: 160e6, bonus: 780e6 },
    { id: "w3", name: "Richard Mille RM 56-02", cost: 2.4e9, bonus: 12e9 },
    { id: "w4", name: "Graff Diamonds Hallucination", cost: 55e9, bonus: 290e9 }
  ]
};

const STOCKS = [
  { id: "s1", sym: "STROY", name: "StroyCement Holding", price: 120, base: 120, hist: [110, 115, 118, 120] },
  { id: "s2", sym: "NVZ", name: "Nvizia AI Chips", price: 480, base: 480, hist: [450, 470, 465, 480] },
  { id: "s3", sym: "VOLT", name: "Volt Motors EV", price: 290, base: 290, hist: [310, 300, 295, 290] },
  { id: "s4", sym: "LION", name: "Lion Royal Bank", price: 850, base: 850, hist: [820, 835, 845, 850] },
  { id: "s5", sym: "BYTE", name: "ByteCoin Global", price: 3200, base: 3200, hist: [2950, 3100, 3050, 3200] }
];

// DEFAULT STATE
let state = {
  onboarded: false,
  country: "🇺🇿",
  company: "STROY MAGNATE",
  lang: "uz",
  sound: true,
  isDay: false,
  tier: 1,
  balance: 1500000,
  turnover: 1500000,
  prestige: 0,
  empirePts: 0,
  activeZone: 0,
  townSub: "binolar",
  garageCat: "auto",
  activeProjId: "cottage",
  projFloorsDone: 1,
  bldLevels: { cottage: 1 },
  contractLevels: {},
  directors: {},
  ownedGarage: {},
  shares: {},
  claimedAch: {},
  dailyStreak: 0,
  lastDaily: 0,
  x2Until: 0,
  autoAiUntil: 0,
  totalClicks: 0
};

try {
  const saved = JSON.parse(localStorage.getItem("sm_royal_2027_v1"));
  if (saved) state = { ...state, ...saved };
} catch (e) {}

function saveState() {
  try { localStorage.setItem("sm_royal_2027_v1", JSON.stringify(state)); } catch (e) {}
}

// BIG NUMBER FORMATTER ($M -> $B -> $T -> $Qa -> $Qi -> $Sx -> $Sp -> $Oc -> $No -> $Dc -> ∞)
const SUFFIXES = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc", "Ud", "Dd", "Td"];
function fmtMoney(n, showCents = false) {
  if (!isFinite(n) || n < 0) n = 0;
  if (n < 1e7) {
    return "$" + n.toLocaleString("en-US", { minimumFractionDigits: showCents ? 2 : 0, maximumFractionDigits: showCents ? 2 : 0 });
  }
  const tier = Math.min(SUFFIXES.length - 1, Math.floor(Math.log10(n) / 3));
  const scaled = n / Math.pow(10, tier * 3);
  return "$" + scaled.toFixed(2) + SUFFIXES[tier];
}

// WEB AUDIO SYNTHESIZER + HAPTIC
let audioCtx = null;
function playTone(freq = 520, dur = 0.07, type = "sine") {
  if (tg?.HapticFeedback) { try { tg.HapticFeedback.impactOccurred("light"); } catch (e) {} }
  if (!state.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(window._tTimer);
  window._tTimer = setTimeout(() => el.classList.remove("show"), 2300);
}

function floatText(x, y, txt) {
  const d = document.createElement("div");
  d.className = "float-txt"; d.textContent = txt;
  d.style.left = (x - 25) + "px"; d.style.top = (y - 20) + "px";
  document.body.appendChild(d);
  setTimeout(() => d.remove(), 900);
}

// RATES CALCULATION
function getRates() {
  const mult = CARD_MULTS[state.tier - 1] * (1 + state.empirePts * 0.25) * (Date.now() < state.x2Until ? 2 : 1);
  let hourRent = 157.5e6;
  BUILDINGS.forEach(b => {
    const lvl = state.bldLevels[b.id] || 0;
    if (lvl > 0) {
      const dirBonus = state.directors["d" + (b.zone + 1)] ? 1.5 : 1;
      hourRent += b.baseRent * lvl * dirBonus;
    }
  });
  CONTRACTS.forEach(c => {
    const lvl = state.contractLevels[c.id] || 0;
    hourRent += c.rent * lvl;
  });
  Object.values(GARAGE_DATA).flat().forEach(g => {
    if (state.ownedGarage[g.id]) hourRent += g.bonus;
  });
  hourRent *= mult;
  const clickVal = (250000 + hourRent * 0.0012) * (Date.now() < state.x2Until ? 2 : 1);
  return { clickVal, hourRent };
}

// 3.5 SONIYALIK SPLASH & ONBOARDING
function startSplash() {
  const tasks = [
    "🎯 Vazifa: 3 ta qavat quring va +$50.00M VIP bonus oling!",
    "🛸 Vazifa: 7D Dron orqali investor sarmoyasini yig‘ing!",
    "💳 Vazifa: Oborotni oshirib keyingi VIP Kartani oching!"
  ];
  document.getElementById("loaderTask").textContent = tasks[Math.floor(Math.random() * tasks.length)];
  let pct = 0;
  const iv = setInterval(() => {
    pct += 4;
    if (pct > 100) pct = 100;
    document.getElementById("loaderFill").style.width = pct + "%";
    document.getElementById("loaderPct").textContent = pct + "%";
    if (pct >= 100) {
      clearInterval(iv);
      setTimeout(() => {
        document.getElementById("splashScreen").classList.add("hide");
        if (!state.onboarded) openOnboardingEdit();
      }, 350);
    }
  }, 125);
}

function openOnboardingEdit() {
  const grid = document.getElementById("countryGrid");
  grid.innerHTML = COUNTRIES.map(c => `
    <div class="country-btn ${state.country === c.flag ? 'active' : ''}" onclick="selectCountry('${c.flag}')">
      ${c.flag} ${c.name}
    </div>
  `).join("");
  document.getElementById("companyInput").value = state.company;
  document.getElementById("onboardingModal").classList.add("show");
}

function selectCountry(flag) {
  state.country = flag;
  openOnboardingEdit();
}

function completeOnboarding() {
  const val = document.getElementById("companyInput").value.trim();
  state.company = val || "STROY MAGNATE";
  state.onboarded = true;
  document.getElementById("onboardingModal").classList.remove("show");
  saveState(); updateUI();
  toast("🏢 " + state.country + " " + state.company + " ro‘yxatdan o‘tdi!");
  playTone(780, 0.18, "triangle");
}

// VIP CARD AUTO-UPGRADE (KARTA ALMASHGANDA O'YIN NOLDAN BOSHLANADI + DOIMIY MULTIPLIER)
function checkCardUpgrade() {
  if (state.tier >= 6) return;
  const nextReq = CARD_THRESHOLDS[state.tier];
  if (state.turnover >= nextReq) {
    state.tier += 1;
    state.balance = 1500000 * CARD_MULTS[state.tier - 1];
    state.bldLevels = { cottage: 1 };
    state.contractLevels = {};
    state.activeProjId = "cottage";
    state.projFloorsDone = 1;
    document.body.className = "tier-" + state.tier;
    playTone(880, 0.35, "triangle");
    toast("💳 YANGI VIP KARTA OCHILDI! ×" + CARD_MULTS[state.tier - 1] + " KUCH!");
    saveState();
  }
}

// ULTRA-DETAILED 7D FOTOREALISTIK SVG KARTOCHKALAR (BINOLAR UCHUN)
function getArchSVG(arch) {
  const skyBg = `<defs>
    <linearGradient id="sG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#09152b"/><stop offset="100%" stop-color="#1e293b"/></linearGradient>
    <linearGradient id="glG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#38bdf8"/><stop offset="55%" stop-color="#0284c7"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
    <linearGradient id="auG" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></linearGradient>
  </defs>
  <rect width="160" height="92" fill="url(#sG)"/>
  <circle cx="24" cy="16" r="1.2" fill="#fff" opacity="0.7"/><circle cx="136" cy="14" r="1.4" fill="#fde047" opacity="0.8"/>
  <rect x="0" y="74" width="160" height="18" fill="#0b1120"/>`;

  if (arch === "cottage") {
    return `<svg viewBox="0 0 160 92" width="145" height="86">${skyBg}
      <polygon points="34,46 80,22 108,38 62,62" fill="#b45309" stroke="#fde047" stroke-width="1"/>
      <polygon points="80,22 126,46 108,38" fill="#78350f"/>
      <polygon points="38,45 64,59 64,78 38,65" fill="#1e293b" stroke="#64748b" stroke-width="0.8"/>
      <polygon points="64,59 120,45 120,66 64,78" fill="#0f172a" stroke="#475569" stroke-width="0.8"/>
      <polygon points="44,53 56,59 56,68 44,62" fill="#fde047"/>
      <polygon points="72,58 88,54 88,65 72,69" fill="#38bdf8"/>
      <polygon points="96,52 112,48 112,59 96,63" fill="#fde047"/>
      <circle cx="22" cy="66" r="9" fill="#15803d"/><circle cx="138" cy="64" r="10" fill="#166534"/>
    </svg>`;
  }
  if (arch === "villa") {
    return `<svg viewBox="0 0 160 92" width="145" height="86">${skyBg}
      <polygon points="22,38 78,26 106,36 50,48" fill="#e2e8f0"/>
      <polygon points="24,38 50,48 50,72 24,62" fill="#334155"/>
      <polygon points="50,48 104,36 104,60 50,72" fill="#1e293b"/>
      <polygon points="58,49 96,41 96,53 58,61" fill="#fde047" opacity="0.9"/>
      <polygon points="74,72 138,58 152,68 88,84" fill="#0284c7" stroke="#7dd3fc" stroke-width="1.5"/>
      <line x1="88" y1="73" x2="132" y2="63" stroke="#bae6fd" stroke-width="1" opacity="0.7"/>
    </svg>`;
  }
  if (arch === "hotel" || arch === "school") {
    return `<svg viewBox="0 0 160 92" width="145" height="86">${skyBg}
      <polygon points="42,24 80,14 80,78 42,68" fill="#1e3a8a" stroke="#60a5fa" stroke-width="1"/>
      <polygon points="80,14 118,24 118,68 80,78" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
      <polygon points="48,30 74,24 74,32 48,38" fill="#fde047"/><polygon points="48,44 74,38 74,46 48,52" fill="#38bdf8"/>
      <polygon points="86,24 112,30 112,38 86,32" fill="#fde047"/><polygon points="86,38 112,44 112,52 86,46" fill="#fde047"/>
      <ellipse cx="80" cy="78" rx="22" ry="5" fill="#0ea5e9" opacity="0.7"/>
    </svg>`;
  }
  if (arch === "dome" || arch === "torus") {
    return `<svg viewBox="0 0 160 92" width="145" height="86">${skyBg}
      <path d="M32,64 Q80,6 128,64 Z" fill="url(#glG)" stroke="#fde047" stroke-width="1.6"/>
      <path d="M52,64 Q80,16 108,64" fill="none" stroke="#bae6fd" stroke-width="1"/>
      <polygon points="24,62 80,72 136,62 136,76 80,86 24,76" fill="#0f172a" stroke="url(#auG)" stroke-width="1.2"/>
    </svg>`;
  }
  if (arch === "sail") {
    return `<svg viewBox="0 0 160 92" width="145" height="86">${skyBg}
      <ellipse cx="80" cy="80" rx="58" ry="8" fill="#0369a1" opacity="0.5"/>
      <line x1="62" y1="8" x2="62" y2="80" stroke="#f8fafc" stroke-width="3"/>
      <path d="M62,12 Q122,42 62,76 Z" fill="url(#glG)" stroke="#fde047" stroke-width="1.4"/>
      <line x1="62" y1="30" x2="94" y2="30" stroke="#bae6fd" stroke-width="1"/>
      <line x1="62" y1="48" x2="98" y2="48" stroke="#bae6fd" stroke-width="1"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 160 92" width="145" height="86">${skyBg}
    <line x1="80" y1="2" x2="80" y2="18" stroke="#fde047" stroke-width="2"/>
    <circle cx="80" cy="2" r="2.5" fill="#ef4444"/>
    <polygon points="80,14 91,42 102,78 80,84 58,78 69,42" fill="url(#glG)" stroke="#bae6fd" stroke-width="1.2"/>
    <polygon points="80,14 80,84 58,78 69,42" fill="rgba(255,255,255,0.18)"/>
    <line x1="80" y1="14" x2="80" y2="84" stroke="#fde047" stroke-width="1.2"/>
    <polygon points="48,56 62,52 62,78 48,75" fill="#1e293b" stroke="#38bdf8" stroke-width="0.8"/>
    <polygon points="112,56 98,52 98,78 112,75" fill="#0f172a" stroke="#fde047" stroke-width="0.8"/>
  </svg>`;
}

// =========================================================================
// ULTRA-REALISTIC 7D ISOMETRIC MEGAPOLIS RENDERER (DUNYO & MENING SHAHARCHAM)
// =========================================================================
let animTick = 0;
function render7DScenes() {
  animTick += 0.035;
  drawDunyoCanvas();
  drawShahrimCanvas();
  requestAnimationFrame(render7DScenes);
}

// 3D Izometrik Bino Chizish Yordamchisi (3 tomonlama hajmli soya, oyna, favvora va arxitektura)
function drawIsoBuilding7D(ctx, cx, baseY, bw, bd, bh, arch, isUnderConst, pct) {
  ctx.save();
  const h = isUnderConst ? Math.max(24, bh * pct) : bh;
  const topY = baseY - h;

  // Yerdagi yumshoq 3D soya
  ctx.fillStyle = "rgba(0, 0, 0, 0.48)";
  ctx.beginPath();
  ctx.ellipse(cx + 8, baseY + 4, bw * 0.95, bd * 0.55, 0, 0, Math.PI * 2);
  ctx.fill();

  // Chap (Yorug' shisha/devor) fasad
  const leftGrad = ctx.createLinearGradient(cx - bw, topY, cx, baseY);
  if (arch === "cottage" || arch === "villa") {
    leftGrad.addColorStop(0, "#334155"); leftGrad.addColorStop(1, "#1e293b");
  } else {
    leftGrad.addColorStop(0, "#0284c7"); leftGrad.addColorStop(0.5, "#1d4ed8"); leftGrad.addColorStop(1, "#0f172a");
  }
  ctx.fillStyle = leftGrad;
  ctx.beginPath();
  ctx.moveTo(cx - bw, topY);
  ctx.lineTo(cx, topY + bd);
  ctx.lineTo(cx, baseY + bd);
  ctx.lineTo(cx - bw, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = isUnderConst ? "#f59e0b" : "rgba(186, 230, 253, 0.45)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // O'ng (Soyali) fasad
  const rightGrad = ctx.createLinearGradient(cx, topY, cx + bw, baseY);
  rightGrad.addColorStop(0, "#0f172a"); rightGrad.addColorStop(1, "#020617");
  ctx.fillStyle = rightGrad;
  ctx.beginPath();
  ctx.moveTo(cx, topY + bd);
  ctx.lineTo(cx + bw, topY);
  ctx.lineTo(cx + bw, baseY);
  ctx.lineTo(cx, baseY + bd);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Yorug' deraza qatorlari
  for (let wy = topY + 10; wy < baseY - 6; wy += 12) {
    ctx.fillStyle = (Math.floor(wy + animTick * 2) % 3 === 0) ? "#fde047" : "#38bdf8";
    ctx.beginPath();
    ctx.moveTo(cx - bw + 6, wy);
    ctx.lineTo(cx - 5, wy + bd - 3);
    ctx.lineTo(cx - 5, wy + bd + 2);
    ctx.lineTo(cx - bw + 6, wy + 5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.moveTo(cx + 5, wy + bd - 3);
    ctx.lineTo(cx + bw - 6, wy);
    ctx.lineTo(cx + bw - 6, wy + 5);
    ctx.lineTo(cx + 5, wy + bd + 2);
    ctx.closePath();
    ctx.fill();
  }

  // Arxitekturaga qarab maxsus 3D Tom / Gumbaz / Shpil
  if (arch === "cottage") {
    ctx.fillStyle = "#b45309";
    ctx.beginPath();
    ctx.moveTo(cx, topY - 18);
    ctx.lineTo(cx - bw - 4, topY + 2);
    ctx.lineTo(cx, topY + bd + 3);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#78350f";
    ctx.beginPath();
    ctx.moveTo(cx, topY - 18);
    ctx.lineTo(cx + bw + 4, topY + 2);
    ctx.lineTo(cx, topY + bd + 3);
    ctx.closePath();
    ctx.fill();
  } else if (arch === "villa") {
    ctx.fillStyle = "#475569";
    ctx.beginPath();
    ctx.moveTo(cx, topY - bd); ctx.lineTo(cx + bw, topY); ctx.lineTo(cx, topY + bd); ctx.lineTo(cx - bw, topY);
    ctx.closePath(); ctx.fill();

    // 3D Moviy basseyn
    ctx.fillStyle = "#0ea5e9"; ctx.strokeStyle = "#bae6fd"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + bw + 4, baseY - 2);
    ctx.lineTo(cx + bw + 34, baseY - 14);
    ctx.lineTo(cx + bw + 48, baseY - 5);
    ctx.lineTo(cx + bw + 18, baseY + 7);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  } else if (arch === "dome" || arch === "torus") {
    const gGrad = ctx.createRadialGradient(cx - 6, topY - 12, 3, cx, topY, bw);
    gGrad.addColorStop(0, "#fde047"); gGrad.addColorStop(0.6, "#0284c7"); gGrad.addColorStop(1, "#0f172a");
    ctx.fillStyle = gGrad;
    ctx.beginPath();
    ctx.arc(cx, topY + 2, bw * 0.88, Math.PI, 0);
    ctx.fill();
  } else if (arch === "burj" || arch === "spire" || arch === "twist") {
    ctx.fillStyle = "#38bdf8";
    ctx.beginPath();
    ctx.moveTo(cx, topY - 36);
    ctx.lineTo(cx + bw * 0.45, topY);
    ctx.lineTo(cx, topY + bd * 0.5);
    ctx.lineTo(cx - bw * 0.45, topY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx, topY - 36); ctx.lineTo(cx, topY - 58); ctx.stroke();
    if (Math.sin(animTick * 5) > 0) {
      ctx.fillStyle = "#ef4444";
      ctx.beginPath(); ctx.arc(cx, topY - 59, 3, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.moveTo(cx, topY - bd); ctx.lineTo(cx + bw, topY); ctx.lineTo(cx, topY + bd); ctx.lineTo(cx - bw, topY);
    ctx.closePath(); ctx.fill();
  }

  // Qurilish lesalari, minora kran va uchqunlar
  if (isUnderConst) {
    ctx.strokeStyle = "rgba(251, 146, 60, 0.85)";
    ctx.lineWidth = 1.4;
    ctx.setLineDash([4, 3]);
    ctx.strokeRect(cx - bw - 4, topY - 6, bw * 2 + 8, h + bd + 6);
    ctx.setLineDash([]);

    const kx = cx + bw + 14;
    const kTop = topY - 34;
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(kx, kTop, 5, (baseY - kTop) + 4);
    ctx.fillRect(kx - bw - 26, kTop + 4, bw + 42, 4);
    const hookY = kTop + 14 + Math.sin(animTick * 2.2) * 8;
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(kx - bw - 8, kTop + 8); ctx.lineTo(kx - bw - 8, hookY); ctx.stroke();
    ctx.fillStyle = "#cbd5e1"; ctx.fillRect(kx - bw - 15, hookY, 14, 7);

    if (Math.sin(animTick * 9) > 0.2) {
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.arc(cx - 4, topY + 2, 4.5, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.restore();
}

// 3D Daraxt va Favvora
function drawTree3D(ctx, x, y) {
  ctx.fillStyle = "rgba(0,0,0,0.4)";
  ctx.beginPath(); ctx.ellipse(x + 3, y + 3, 9, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#78350f"; ctx.fillRect(x - 2, y - 8, 4, 9);
  const g = ctx.createRadialGradient(x - 3, y - 16, 2, x, y - 13, 12);
  g.addColorStop(0, "#4ade80"); g.addColorStop(1, "#14532d");
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y - 13, 10, 0, Math.PI * 2); ctx.fill();
}

function drawFountain3D(ctx, x, y) {
  ctx.fillStyle = "#0284c7"; ctx.strokeStyle = "#bae6fd"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(x, y, 22, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  const spH = 12 + Math.sin(animTick * 6) * 3;
  ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - spH); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y - spH, 6, Math.PI, 0); ctx.stroke();
}

function drawEnvBackground(ctx, w, h) {
  const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
  if (state.isDay) {
    sky.addColorStop(0, "#0369a1"); sky.addColorStop(0.55, "#38bdf8"); sky.addColorStop(1, "#bae6fd");
  } else {
    const topCols = ["#050914", "#140b06", "#041126", "#031b18", "#150726", "#1a1204"];
    const midCols = ["#0f172a", "#291509", "#0c2d48", "#064e3b", "#3b0764", "#422006"];
    sky.addColorStop(0, topCols[state.tier - 1] || "#050914");
    sky.addColorStop(1, midCols[state.tier - 1] || "#0f172a");
  }
  ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h * 0.62);

  if (state.isDay) {
    ctx.fillStyle = "#fef08a";
    ctx.beginPath(); ctx.arc(w - 48, 38, 18, 0, Math.PI * 2); ctx.fill();
  } else {
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = i % 3 === 0 ? "#fde047" : "#ffffff";
      ctx.globalAlpha = 0.4 + 0.5 * Math.sin(animTick * 2 + i);
      ctx.fillRect((i * 53) % w, (i * 29) % (h * 0.42), 2, 2);
    }
    ctx.globalAlpha = 1;
  }

  // Ufqdagi megapolis silueti
  const count = 8 + state.tier * 2;
  const step = w / count;
  for (let i = 0; i < count; i++) {
    const bh = 36 + ((i * 37 + state.tier * 19) % (58 + state.tier * 12));
    const bx = i * step;
    const by = h * 0.56 - bh;
    ctx.fillStyle = state.isDay ? "rgba(15, 23, 42, 0.35)" : "rgba(15, 23, 42, 0.85)";
    ctx.fillRect(bx, by, step - 2, bh);
    if (!state.isDay) {
      ctx.fillStyle = state.tier >= 5 ? "#fde047" : "#38bdf8";
      ctx.fillRect(bx + 4, by + 7, 3, 3);
      ctx.fillRect(bx + 10, by + 15, 3, 3);
    }
  }

  // Ko'rfaz suvi
  const waterGrad = ctx.createLinearGradient(0, h * 0.55, 0, h * 0.64);
  waterGrad.addColorStop(0, "#0284c7"); waterGrad.addColorStop(1, "#082f49");
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, h * 0.55, w, h * 0.09);

  // Yashil bog'lar va prospekt
  const groundGrad = ctx.createLinearGradient(0, h * 0.63, 0, h);
  groundGrad.addColorStop(0, "#064e3b");
  groundGrad.addColorStop(0.28, "#0f172a");
  groundGrad.addColorStop(1, "#020617");
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, h * 0.63, w, h * 0.37);

  if (state.tier === 6) {
    ctx.strokeStyle = "rgba(250, 204, 21, 0.65)"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(w * 0.5, h * 0.65, 130, Math.PI, 0); ctx.stroke();
  }

  ctx.fillStyle = "#1e293b";
  ctx.fillRect(0, h * 0.83, w, h * 0.14);
  ctx.strokeStyle = "#f5c451"; ctx.setLineDash([14, 10]); ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, h * 0.90); ctx.lineTo(w, h * 0.90); ctx.stroke();
  ctx.setLineDash([]);

  drawTree3D(ctx, 22, h * 0.81);
  drawTree3D(ctx, w - 24, h * 0.81);
  if (state.tier >= 3) drawFountain3D(ctx, 64, h * 0.79);

  // Harakatlanuvchi mashinalar
  const car1X = ((animTick * 55) % (w + 80)) - 40;
  ctx.fillStyle = state.tier >= 5 ? "#fde047" : "#ef4444";
  ctx.beginPath(); ctx.roundRect(car1X, h * 0.85, 28, 9, 3); ctx.fill();
  ctx.fillStyle = "#fef08a"; ctx.fillRect(car1X + 26, h * 0.87, 10, 4);

  const car2X = w - (((animTick * 42) % (w + 80)) - 40);
  ctx.fillStyle = "#38bdf8";
  ctx.beginPath(); ctx.roundRect(car2X, h * 0.91, 26, 8, 3); ctx.fill();
}

// 4 PARRAKLI HAJMLI 7D KVADROKOPTER DRON
function drawDrone7D(ctx, w) {
  const dx = w * 0.5 + Math.sin(animTick * 0.85) * (w * 0.30);
  const dy = 48 + Math.cos(animTick * 1.3) * 9;
  ctx.save(); ctx.translate(dx, dy);

  const beam = ctx.createLinearGradient(0, 8, 0, 105);
  beam.addColorStop(0, "rgba(250, 204, 21, 0.38)"); beam.addColorStop(1, "transparent");
  ctx.fillStyle = beam;
  ctx.beginPath(); ctx.moveTo(-7, 8); ctx.lineTo(7, 8); ctx.lineTo(34, 105); ctx.lineTo(-34, 105); ctx.fill();

  ctx.strokeStyle = "#cbd5e1"; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-26, -8); ctx.lineTo(26, 8); ctx.moveTo(-26, 8); ctx.lineTo(26, -8); ctx.stroke();

  const propW = 16 * Math.abs(Math.cos(animTick * 14));
  [[-26, -8, "#ef4444"], [26, -8, "#22c55e"], [-26, 8, "#38bdf8"], [26, 8, "#38bdf8"]].forEach(([px, py, col]) => {
    ctx.fillStyle = "rgba(186, 230, 253, 0.85)";
    ctx.fillRect(px - propW / 2, py - 2.5, propW, 2.5);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(px, py + 1, 2.2, 0, Math.PI * 2); ctx.fill();
  });

  ctx.fillStyle = "#090d16"; ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(-13, -6, 26, 12, 5); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#f59e0b"; ctx.fillRect(-7, 7, 14, 9);
  ctx.strokeStyle = "#fef08a"; ctx.strokeRect(-7, 7, 14, 9);
  ctx.restore();
}

function drawDunyoCanvas() {
  const c = document.getElementById("canvasDunyo");
  if (!c) return;
  const ctx = c.getContext("2d");
  c.width = c.clientWidth || 360; c.height = 295;
  const w = c.width, h = c.height;
  drawEnvBackground(ctx, w, h);

  const proj = BUILDINGS.find(b => b.id === state.activeProjId) || BUILDINGS[0];
  const pct = Math.min(1, state.projFloorsDone / proj.floors);
  drawIsoBuilding7D(ctx, w * 0.48, h * 0.78, 44, 15, 118, proj.arch, true, pct);

  const badgeY = Math.max(76, h * 0.78 - Math.max(24, 118 * pct) - 34);
  ctx.fillStyle = "rgba(9, 14, 28, 0.9)";
  ctx.beginPath(); ctx.roundRect(w * 0.48 - 54, badgeY, 108, 20, 8); ctx.fill();
  ctx.strokeStyle = "#fde047"; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = "#fde047"; ctx.font = "bold 10px sans-serif";
  ctx.fillText(`🏗️ ${Math.round(pct * 100)}% (${state.projFloorsDone}/${proj.floors})`, w * 0.48 - 46, badgeY + 13);

  drawDrone7D(ctx, w);
}

function drawShahrimCanvas() {
  const c = document.getElementById("canvasShahrim");
  if (!c) return;
  const ctx = c.getContext("2d");
  c.width = c.clientWidth || 360; c.height = 295;
  const w = c.width, h = c.height;
  drawEnvBackground(ctx, w, h);

  const doneList = BUILDINGS.filter(b => (state.bldLevels[b.id] || 0) >= 1);
  doneList.slice(0, 3).forEach((b, idx) => {
    const cx = 56 + idx * 66;
    const bh = 54 + idx * 22;
    drawIsoBuilding7D(ctx, cx, h * 0.78, 24, 9, bh, b.arch, false, 1);
    ctx.fillStyle = "#4ade80"; ctx.font = "bold 9px sans-serif";
    ctx.fillText("L" + state.bldLevels[b.id], cx - 8, h * 0.78 - bh - 12);
  });

  const proj = BUILDINGS.find(b => b.id === state.activeProjId) || BUILDINGS[0];
  const pct = Math.max(0.35, state.projFloorsDone / proj.floors);
  drawIsoBuilding7D(ctx, w - 68, h * 0.78, 28, 10, 86, proj.arch, true, pct);

  drawDrone7D(ctx, w);
}

// QAVAT QURISH (KLIK & ASOSIY TUGMA)
function getFloorCost(b) {
  const lvl = state.bldLevels[b.id] || 0;
  const dirDisc = state.directors["d" + (b.zone + 1)] ? 0.8 : 1;
  return b.baseCost * Math.pow(1.45, lvl) * dirDisc;
}

function buildActiveFloor(ev) {
  const proj = BUILDINGS.find(b => b.id === state.activeProjId) || BUILDINGS[0];
  const cost = getFloorCost(proj);
  const { clickVal } = getRates();

  if (state.balance >= cost) {
    state.balance -= cost;
    state.projFloorsDone += 1;
    playTone(620 + state.projFloorsDone * 45, 0.1, "triangle");
    if (ev) floatText(ev.clientX || 180, ev.clientY || 320, "🏗️ +1 QAVAT!");
    if (state.projFloorsDone >= proj.floors) {
      state.bldLevels[proj.id] = (state.bldLevels[proj.id] || 0) + 1;
      state.projFloorsDone = 0;
      toast("🎉 " + proj.name + " L" + state.bldLevels[proj.id] + " BITDI!");
      playTone(920, 0.25, "sine");
    }
  } else {
    state.balance += clickVal;
    state.turnover += clickVal;
    state.totalClicks += 1;
    playTone(440, 0.05, "sine");
    if (ev) floatText(ev.clientX || 180, ev.clientY || 320, "+" + fmtMoney(clickVal));
  }
  checkCardUpgrade();
  updateUI();
}

document.getElementById("canvasDunyo").addEventListener("click", (ev) => {
  const { clickVal } = getRates();
  state.balance += clickVal;
  state.turnover += clickVal;
  state.totalClicks += 1;
  playTone(480, 0.05, "sine");
  floatText(ev.clientX, ev.clientY, "+" + fmtMoney(clickVal));
  checkCardUpgrade();
  updateUI();
});

// UI & NAVIGATION
function switchTab(tab) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("view-" + tab).classList.add("active");
  document.getElementById("nav-" + tab).classList.add("active");
  if (tab === "profil") closeProfilSub();
  if (tab === "shahrim") renderTown();
  if (tab === "predmet") renderGarage();
  if (tab === "birja") renderStocks();
  playTone(500, 0.04);
}

function changeLang(l) { state.lang = l; saveState(); updateUI(); }
function toggleDayNight() { state.isDay = !state.isDay; document.getElementById("dayNightBtn").textContent = state.isDay ? "☀️" : "🌙"; saveState(); }
function toggleSound() { state.sound = !state.sound; document.getElementById("soundBtn").textContent = state.sound ? "🔊" : "🔇"; saveState(); }

function updateUI() {
  const t = I18N[state.lang] || I18N.uz;
  document.body.className = "tier-" + state.tier;
  document.getElementById("langSelect").value = state.lang;
  document.getElementById("hdrFlag").textContent = state.country;
  document.getElementById("hdrCompany").textContent = state.company;
  document.getElementById("vipCardTitle").textContent = t.tiers[state.tier - 1];

  document.getElementById("tNavProfil").textContent = t.profil;
  document.getElementById("tNavPredmet").textContent = t.predmet;
  document.getElementById("tNavDunyo").textContent = t.dunyo;
  document.getElementById("tNavShahrim").textContent = t.shahrim;
  document.getElementById("tNavBirja").textContent = t.birja;

  const { clickVal, hourRent } = getRates();
  document.getElementById("balanceTxt").textContent = fmtMoney(state.balance, true);
  document.getElementById("clickRateTxt").textContent = "+" + fmtMoney(clickVal) + " / " + t.click;
  document.getElementById("hourRateTxt").textContent = "+" + fmtMoney(hourRent) + " / " + t.hour;
  document.getElementById("droneRewardTxt").textContent = fmtMoney(hourRent * 0.65);

  const nextReq = CARD_THRESHOLDS[state.tier] || state.turnover;
  const pct = state.tier >= 6 ? 100 : Math.min(100, Math.floor((state.turnover / nextReq) * 100));
  document.getElementById("nextCardTxt").textContent = state.tier >= 6 ? "MAX VIP • ∞" : `${t.nextCard}: ${pct}%`;
  document.getElementById("cardProgFill").style.width = pct + "%";

  const proj = BUILDINGS.find(b => b.id === state.activeProjId) || BUILDINGS[0];
  const fCost = getFloorCost(proj);
  document.getElementById("activeProjLabel").textContent = `🏗️ ${t.active}: ${proj.name} (${state.projFloorsDone}/${proj.floors})`;
  document.getElementById("envStageLabel").textContent = `${t.stage}: ${state.tier}-Bosqich`;
  document.getElementById("mainBuildBtn").textContent = `🏗️ ${t.buildFloor} — ${fmtMoney(fCost)}`;

  const doneCnt = Object.values(state.bldLevels).filter(v => v > 0).length;
  document.getElementById("townCountTxt").textContent = `🏙️ Bitgan: ${doneCnt} | Qurilmoqda: 1`;
  document.getElementById("townRentTxt").textContent = `Ijara: +${fmtMoney(hourRent)}/${t.hour}`;

  document.getElementById("statsBox").innerHTML = `
    <div style="font-weight:800;color:var(--accent-1);margin-bottom:6px">📈 Imperiya Statistikasi</div>
    <div style="font-size:12px;line-height:1.7">
      • Umumiy oborot: <b>${fmtMoney(state.turnover)}</b><br>
      • Jami kliklar: <b>${state.totalClicks.toLocaleString()}</b><br>
      • VIP Karta ko‘paytirgichi: <b>×${CARD_MULTS[state.tier - 1]}</b><br>
      • Prestij ochkolari: <b>${state.empirePts}</b>
    </div>
  `;
}

// SHAHRIM (6 ZONA + BINOLAR + PUDRAT + DIREKTORLAR)
function setTownSub(s) {
  state.townSub = s;
  ["binolar", "pudrat", "direktor"].forEach(k => {
    document.getElementById("subTab" + k[0].toUpperCase() + k.slice(1)).classList.toggle("active", k === s);
  });
  renderTown();
}

function renderTown() {
  const zWrap = document.getElementById("zoneTabs");
  zWrap.innerHTML = ZONES.map(z => {
    const locked = state.turnover < z.unlock;
    return `<button class="pill-tab ${state.activeZone === z.id ? 'active' : ''}" onclick="selectZone(${z.id})">
      ${locked ? '🔒 ' : ''}${z.name}
    </button>`;
  }).join("");

  const grid = document.getElementById("townGrid");
  if (state.townSub === "binolar") {
    const list = BUILDINGS.filter(b => b.zone === state.activeZone);
    grid.innerHTML = list.map(b => {
      const lvl = state.bldLevels[b.id] || 0;
      const cost = getFloorCost(b);
      return `<div class="item-card">
        <div class="lvl-tag">Daraja: L${lvl} • ${b.floors} qavat</div>
        <div class="arch-box">${getArchSVG(b.arch)}</div>
        <div class="item-title">${b.name}</div>
        <div class="item-sub">+${fmtMoney(b.baseRent * CARD_MULTS[state.tier - 1])}/soat</div>
        <button class="buy-btn" onclick="selectAndBuild('${b.id}')">🏗️ Qurish • ${fmtMoney(cost)}</button>
      </div>`;
    }).join("");
  } else if (state.townSub === "pudrat") {
    grid.innerHTML = CONTRACTS.map(c => {
      const lvl = state.contractLevels[c.id] || 0;
      const cost = c.cost * Math.pow(1.6, lvl);
      return `<div class="item-card">
        <div class="lvl-tag">Brigada: L${lvl}</div>
        <div class="item-title">${c.name}</div>
        <div class="item-sub">+${fmtMoney(c.rent * CARD_MULTS[state.tier - 1])}/soat</div>
        <button class="buy-btn" onclick="buyContract('${c.id}')">🤝 Shartnoma • ${fmtMoney(cost)}</button>
      </div>`;
    }).join("");
  } else {
    grid.innerHTML = DIRECTORS.map(d => {
      const hired = !!state.directors[d.id];
      return `<div class="item-card">
        <div class="lvl-tag">${hired ? '✅ TAYINLANGAN' : '👔 BO‘SH O‘RIN'}</div>
        <div class="item-title">${d.name}</div>
        <div class="item-sub">${d.role}</div>
        <button class="buy-btn" ${hired ? 'disabled' : ''} onclick="hireDirector('${d.id}')">
          ${hired ? 'Faol Direktor' : 'Yollash • ' + fmtMoney(d.cost)}
        </button>
      </div>`;
    }).join("");
  }
}

function selectZone(id) {
  const z = ZONES[id];
  if (state.turnover < z.unlock) { toast("🔒 Oborot kerak: " + fmtMoney(z.unlock)); return; }
  state.activeZone = id; renderTown();
}

function selectAndBuild(id) {
  state.activeProjId = id;
  const b = BUILDINGS.find(x => x.id === id);
  const cost = getFloorCost(b);
  if (state.balance >= cost) {
    state.balance -= cost;
    state.bldLevels[id] = (state.bldLevels[id] || 0) + 1;
    playTone(740, 0.14, "triangle");
    toast("✅ " + b.name + " L" + state.bldLevels[id] + " qurildi!");
    updateUI(); renderTown();
  } else {
    switchTab("dunyo");
    toast("🏗️ Dunyo maydonida bosib pul yig‘ing!");
  }
}

function buyContract(id) {
  const c = CONTRACTS.find(x => x.id === id);
  const lvl = state.contractLevels[id] || 0;
  const cost = c.cost * Math.pow(1.6, lvl);
  if (state.balance < cost) { toast("❌ Mablag‘ yetarli emas"); return; }
  state.balance -= cost; state.contractLevels[id] = lvl + 1;
  playTone(680, 0.1); toast("🤝 Yangi pudrat ochildi!"); updateUI(); renderTown();
}

function hireDirector(id) {
  const d = DIRECTORS.find(x => x.id === id);
  if (state.balance < d.cost) { toast("❌ Mablag‘ yetarli emas"); return; }
  state.balance -= d.cost; state.directors[id] = true;
  playTone(820, 0.18, "triangle"); toast("👔 " + d.name + " ishga olindi!"); updateUI(); renderTown();
}

// PREDMETLAR / GARAJ
function renderGarage() {
  const cats = [
    { id: "auto", label: "🏎️ Avtomobillar" }, { id: "yacht", label: "🛥️ Yaxtalar" },
    { id: "jet", label: "🛩️ Samolyotlar" }, { id: "watch", label: "⌚ Oltin Soatlar" }
  ];
  document.getElementById("garageCats").innerHTML = cats.map(c => `
    <button class="pill-tab ${state.garageCat === c.id ? 'active' : ''}" onclick="state.garageCat='${c.id}';renderGarage()">${c.label}</button>
  `).join("");

  const list = GARAGE_DATA[state.garageCat] || [];
  document.getElementById("garageGrid").innerHTML = list.map(g => {
    const owned = !!state.ownedGarage[g.id];
    return `<div class="item-card">
      <div class="lvl-tag">${owned ? '💎 KOLLEKSIYADA' : 'VIP TROFEY'}</div>
      <div class="item-title">${g.name}</div>
      <div class="item-sub">+${fmtMoney(g.bonus * CARD_MULTS[state.tier - 1])}/soat</div>
      <button class="buy-btn" ${owned ? 'disabled' : ''} onclick="buyGarage('${g.id}')">
        ${owned ? 'Sotib olingan' : fmtMoney(g.cost)}
      </button>
    </div>`;
  }).join("");
}

function buyGarage(id) {
  const g = Object.values(GARAGE_DATA).flat().find(x => x.id === id);
  if (state.balance < g.cost) { toast("❌ Mablag‘ yetarli emas"); return; }
  state.balance -= g.cost; state.ownedGarage[id] = true;
  playTone(840, 0.15, "triangle"); toast("💎 " + g.name + " xarid qilindi!"); updateUI(); renderGarage();
}

// BIRJA
function renderStocks() {
  document.getElementById("stockList").innerHTML = STOCKS.map(s => {
    const qty = state.shares[s.id] || 0;
    const diff = ((s.price - s.base) / s.base * 100).toFixed(1);
    const up = s.price >= s.base;
    return `<div class="stock-row">
      <div>
        <div style="font-weight:800;font-size:13px">${s.sym} • ${s.name}</div>
        <div style="font-size:11px;color:${up ? '#4ade80' : '#f87171'}">$${s.price.toFixed(2)} (${up ? '+' : ''}${diff}%) • Portfel: ${qty}</div>
      </div>
      <div style="display:flex;gap:5px">
        <button class="buy-btn" style="padding:7px 10px" onclick="tradeStock('${s.id}', 10)">+10</button>
        <button class="buy-btn" style="padding:7px 10px;background:#334155;color:#fff" onclick="tradeStock('${s.id}', -10)">Sotish</button>
      </div>
    </div>`;
  }).join("");
}

function tradeStock(id, delta) {
  const s = STOCKS.find(x => x.id === id);
  if (delta > 0) {
    const cost = s.price * delta * 1000;
    if (state.balance < cost) { toast("❌ Mablag‘ yetarli emas"); return; }
    state.balance -= cost; state.shares[id] = (state.shares[id] || 0) + delta;
    toast("📈 +" + delta + " aksiya olindi");
  } else {
    const qty = state.shares[id] || 0;
    if (qty <= 0) return;
    state.balance += s.price * qty * 1000; state.shares[id] = 0;
    toast("💰 Barcha aksiyalar sotildi!");
  }
  updateUI(); renderStocks();
}

// PROFIL 5 CHUQUR BO'LIMI
function closeProfilSub() {
  document.getElementById("profil-home").style.display = "block";
  document.getElementById("profil-sub").style.display = "none";
}

function openProfilSub(type) {
  document.getElementById("profil-home").style.display = "none";
  const box = document.getElementById("profil-sub");
  box.style.display = "block";

  if (type === "shop") {
    box.innerHTML = `<div class="subpage-head"><button class="back-btn" onclick="closeProfilSub()">←</button><h3>🏪 Magazin</h3></div>
      <div class="item-card" style="text-align:left;margin-bottom:10px">
        <div style="font-weight:800;color:#fde047;font-size:15px">👑 VIP Reklamasiz Rejim + ×2 Doimiy</div>
        <div style="font-size:12px;color:#cbd5e1;margin:6px 0 10px">• Barcha bonuslar videosiz<br>• Oflayn daromad: 3 soat → 12 soat</div>
        <button class="action-main-btn" onclick="toast('⭐ Telegram Stars to‘lov oynasi tayyor!')">⭐ 250 Telegram Stars</button>
      </div>`;
  } else if (type === "prestige") {
    const canP = state.turnover >= 1e15;
    box.innerHTML = `<div class="subpage-head"><button class="back-btn" onclick="closeProfilSub()">←</button><h3>🎖 Prestij & Ko‘nikmalar</h3></div>
      <div class="item-card" style="margin-bottom:10px">
        <div style="font-size:15px;font-weight:800;color:#fde047">Imperiya Ochkolari: ${state.empirePts} (Prestij ${state.prestige})</div>
        <div style="font-size:12px;color:#94a3b8;margin:6px 0">Talab: $1.00Qa oborot • Har bir ochko +25% daromad beradi</div>
        <button class="action-main-btn" ${canP ? '' : 'disabled'} onclick="doPrestige()">🎖 Imperiyani Sotish (+2 Ochko)</button>
      </div>`;
  } else if (type === "forbes") {
    const list = [
      { n: "Eleon Misk", c: "🇺🇸 Teszla, SpaceZ", v: "$50.00Sx" },
      { n: "Jaff Bizot", c: "🇺🇸 Mamazone", v: "$27.50Sx" },
      { n: "Lary Paig", c: "🇺🇸 Gogol", v: "$15.10Sx" },
      { n: state.company, c: state.country + " Sizning Holding", v: fmtMoney(state.turnover), me: true }
    ];
    box.innerHTML = `<div class="subpage-head"><button class="back-btn" onclick="closeProfilSub()">←</button><h3>🏆 Forbes 100</h3></div>` +
      list.map((r, i) => `<div class="menu-tile ${r.me ? 'gold-tile' : ''}">
        <div><b>#${r.me ? 94 : i + 1} ${r.n}</b><div style="font-size:11px;color:#94a3b8">${r.c}</div></div>
        <b style="color:#4ade80">${r.v}</b>
      </div>`).join("");
  } else if (type === "rating") {
    box.innerHTML = `<div class="subpage-head"><button class="back-btn" onclick="closeProfilSub()">←</button><h3>📊 Reyting (Liga / Davlat / Dunyo)</h3></div>
      <div class="menu-tile gold-tile"><div><b>1. ${state.country} ${state.company}</b><div style="font-size:11px">Bronza Liga • +$61.9B mukofot</div></div><b>${fmtMoney(state.turnover)}</b></div>
      <div class="menu-tile"><div><b>2. 🇰🇿 Astana Tower Group</b><div style="font-size:11px">Bronza Liga</div></div><b>$380.00T</b></div>
      <div class="menu-tile"><div><b>3. 🇹🇷 Istanbul Mega Yapı</b><div style="font-size:11px">Bronza Liga</div></div><b>$326.00T</b></div>`;
  } else if (type === "achieve") {
    const achs = [
      { id: "ac1", title: "Boylik: $100M yig‘ish", req: 1e8, rew: 2.5e8 },
      { id: "ac2", title: "Imperiya: 5 ta bino qurish", req: 5, rew: 5e9, isBld: true },
      { id: "ac3", title: "Magnat: 3-VIP Kartaga o‘tish", req: 3, rew: 5e12, isTier: true }
    ];
    box.innerHTML = `<div class="subpage-head"><button class="back-btn" onclick="closeProfilSub()">←</button><h3>🏅 Yutuqlar</h3></div>` +
      achs.map(a => {
        const cur = a.isBld ? Object.values(state.bldLevels).reduce((x, y) => x + y, 0) : (a.isTier ? state.tier : state.turnover);
        const ok = cur >= a.req && !state.claimedAch[a.id];
        return `<div class="menu-tile">
          <div><b>${a.title}</b><div style="font-size:11px;color:#4ade80">Mukofot: +${fmtMoney(a.rew)}</div></div>
          <button class="buy-btn" style="width:auto;padding:8px 12px" ${ok ? '' : 'disabled'} onclick="claimAch('${a.id}', ${a.rew})">
            ${state.claimedAch[a.id] ? '✅ Olindi' : 'Olish'}
          </button>
        </div>`;
      }).join("");
  }
}

function claimAch(id, rew) {
  state.claimedAch[id] = true; state.balance += rew; state.turnover += rew;
  playTone(860, 0.2, "triangle"); toast("🏅 Yutuq mukofoti: +" + fmtMoney(rew));
  updateUI(); openProfilSub("achieve");
}

function doPrestige() {
  state.prestige += 1; state.empirePts += 2;
  state.balance = 1500000; state.bldLevels = { cottage: 1 };
  toast("🎖 Prestij +" + state.prestige + "! Daromad doimiy oshdi!");
  updateUI(); closeProfilSub();
}

// STROY AI & BONUS MODALS
function openAIModal() {
  const best = BUILDINGS.filter(b => state.turnover >= ZONES[b.zone].unlock).sort((a, b) => (b.baseRent / getFloorCost(b)) - (a.baseRent / getFloorCost(a)))[0] || BUILDINGS[0];
  document.getElementById("modalBody").innerHTML = `
    <div style="font-size:17px;font-weight:800;color:#c4b5fd;margin-bottom:8px">🤖 Stroy AI — Bosh Arxitektor</div>
    <div style="font-size:12px;line-height:1.6;background:rgba(124,58,237,0.15);border:1px solid rgba(196,181,253,0.4);padding:12px;border-radius:14px;margin-bottom:12px">
      <b>AI Tahlili:</b> Hozirgi balansingiz va bozor koeffitsiyentiga ko‘ra eng tez o‘zini qoplaydigan obyekt — <b>${best.name}</b> (Ijara: +${fmtMoney(best.baseRent * CARD_MULTS[state.tier - 1])}/soat).
    </div>
    <button class="action-main-btn" onclick="toggleAutoAI();closeModal()">⚡ AI Avto-Quruvchini Yoqish / O‘chirish</button>
  `;
  document.getElementById("genericModal").classList.add("show");
}

function toggleAutoAI() {
  if (Date.now() < state.autoAiUntil) {
    state.autoAiUntil = 0; toast("🤖 AI Avto-Quruvchi to‘xtatildi");
  } else {
    state.autoAiUntil = Date.now() + 5 * 60 * 1000;
    toast("🤖 AI Avto-Quruvchi 5 daqiqaga yoqildi!");
  }
}

function openDailyModal() {
  const rew = getRates().hourRent * 1.5;
  document.getElementById("modalBody").innerHTML = `
    <div style="font-size:17px;font-weight:800;color:#fde047;margin-bottom:8px">🎁 7 Kunlik VIP Bonus</div>
    <div style="font-size:12px;color:#cbd5e1;margin-bottom:12px">Bugungi mukofotingiz: <b>+${fmtMoney(rew)}</b></div>
    <button class="action-main-btn" onclick="claimDaily(${rew})">🎁 Bonusni Olish</button>
  `;
  document.getElementById("genericModal").classList.add("show");
}

function claimDaily(rew) {
  if (Date.now() - state.lastDaily < 12 * 3600 * 1000) { toast("⏳ Bugungi bonus olingan!"); closeModal(); return; }
  state.lastDaily = Date.now(); state.balance += rew; state.turnover += rew;
  playTone(880, 0.2, "triangle"); toast("🎁 +" + fmtMoney(rew) + " qo‘shildi!"); closeModal(); updateUI();
}

function openWheelModal() {
  const rew = getRates().hourRent * 2;
  document.getElementById("modalBody").innerHTML = `
    <div style="font-size:17px;font-weight:800;color:#fde047;margin-bottom:8px">🎡 Omad Charxpalagi</div>
    <div style="font-size:12px;color:#cbd5e1;margin-bottom:12px">Aylantiring va <b>+${fmtMoney(rew)}</b> yutib oling!</div>
    <button class="action-main-btn" onclick="state.balance+=${rew};state.turnover+=${rew};toast('🎉 Yutuq: +${fmtMoney(rew)}!');closeModal();updateUI()">🎡 Aylantirish (Reklama)</button>
  `;
  document.getElementById("genericModal").classList.add("show");
}

function triggerDroneAd() {
  const rew = getRates().hourRent * 0.65;
  state.balance += rew; state.turnover += rew;
  playTone(900, 0.2, "triangle"); toast("🛸 7D Dron sarmoyasi: +" + fmtMoney(rew)); updateUI();
}

function triggerX2Ad() {
  state.x2Until = Date.now() + 5 * 60 * 1000;
  toast("⚡ ×2 Daromad 5 daqiqaga faollashdi!"); updateUI();
}

function triggerBannerAd() { toast("📢 Adsgram / Monetag Block ID ulashga tayyor!"); }
function closeModal() { document.getElementById("genericModal").classList.remove("show"); }

// MAIN LOOP (20 FPS JONLI SENTLAR + BIRJA TEBRANISHI + AI AUTO-BUILDER)
setInterval(() => {
  const { hourRent } = getRates();
  const inc = (hourRent / 3600) * 0.05;
  state.balance += inc;
  state.turnover += inc;
  checkCardUpgrade();
  document.getElementById("balanceTxt").textContent = fmtMoney(state.balance, true);

  const aiActive = Date.now() < state.autoAiUntil;
  document.getElementById("autoAiBtn").textContent = aiActive ? "🤖 AI Quruvchi: ON" : "🤖 AI Quruvchi: OFF";
  if (aiActive) {
    const proj = BUILDINGS.find(b => b.id === state.activeProjId) || BUILDINGS[0];
    if (state.balance >= getFloorCost(proj)) buildActiveFloor();
  }
}, 50);

setInterval(() => {
  STOCKS.forEach(s => {
    const chg = (Math.random() - 0.48) * 0.06;
    s.price = Math.max(25, s.price * (1 + chg));
  });
  if (document.getElementById("view-birja").classList.contains("active")) renderStocks();
  saveState();
}, 3000);

// INIT
startSplash();
updateUI();
render7DScenes();
