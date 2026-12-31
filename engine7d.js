/* ============================================================================
   STROY MAGNATE PRO 7D — 2027 ROYAL AAA (31-MODULE AUTONOMOUS AI CORE)
   FAYL: engine7d.js — 1-QISM / 4 (Ctrl+A -> Ctrl+V, oxirida 2 marta Enter!)
   ============================================================================ */

const SAVE_KEY = "stroy_magnate_2027_aaa31_v1";

const ADMIN_CONFIG = {
  telegramBotToken: "", // @BotFather tokenini kiritsangiz Telegramingizga SMS-hisobot boradi
  adminChatId: "",      // O'zingizning Telegram ID raqamingiz
  reportIntervalMin: 5
};

const AD_CONFIG = {
  adsgramBlockId: "",   // Adsgram.ai block ID
  monetagZoneId: "",    // Monetag zone ID
  droneIntervalSec: 75  // Reklama-Dron chiqish oralig'i (Anti-Spam himoyasi)
};

const VIP_CARDS = [
  { id: 1, name: "1. ODDIY USTA", mult: 1, goal: 0, theme: "theme-1", envLevel: 1 },
  { id: 2, name: "2. TAJRIBALI PRORAB", mult: 3, goal: 50000, theme: "theme-2", envLevel: 2 },
  { id: 3, name: "3. BOSH MUHANDIS", mult: 10, goal: 2500000, theme: "theme-3", envLevel: 3 },
  { id: 4, name: "4. QURILISH MAGNATI", mult: 35, goal: 150000000, theme: "theme-4", envLevel: 4 },
  { id: 5, name: "5. GLOBAL INVESTOR", mult: 120, goal: 10000000000, theme: "theme-5", envLevel: 5 },
  { id: 6, name: "6. IMPERATOR • QORA KARTA", mult: 500, goal: 1000000000000, theme: "theme-6", envLevel: 6 }
];

const BASE_BUILDINGS = [
  { id: "b1", zone: 1, name: "Zamonaviy Kottej", stepCost: 150, rent: 1200, color: 0xf59e0b, floors: 2 },
  { id: "b2", zone: 1, name: "Smart Villa & Hovuz", stepCost: 850, rent: 7800, color: 0x38bdf8, floors: 3 },
  { id: "b3", zone: 2, name: "Eco Turar-Joy Majmuasi", stepCost: 4800, rent: 46000, color: 0x10b981, floors: 5 },
  { id: "b4", zone: 2, name: "7D Texno-Universitet", stepCost: 26000, rent: 265000, color: 0x818cf8, floors: 6 },
  { id: "b5", zone: 3, name: "5★ Garden Hotel & SPA", stepCost: 145000, rent: 1520000, color: 0xf43f5e, floors: 8 },
  { id: "b6", zone: 3, name: "Tashkent City Mega-Mall", stepCost: 820000, rent: 8900000, color: 0xa855f7, floors: 7 },
  { id: "b7", zone: 4, name: "Quantum IT-Park Hub", stepCost: 4600000, rent: 52000000, color: 0x06b6d4, floors: 11 },
  { id: "b8", zone: 4, name: "7D Oltin Moliya Markazi", stepCost: 25000000, rent: 295000000, color: 0xeab308, floors: 14 },
  { id: "b9", zone: 5, name: "Dubai Marina Skyscraper", stepCost: 140000000, rent: 1700000000, color: 0x3b82f6, floors: 18 },
  { id: "b10", zone: 5, name: "Burj Royal Khalifa 7D", stepCost: 780000000, rent: 9800000000, color: 0xfbbf24, floors: 24 },
  { id: "b11", zone: 6, name: "Solaris Orbital Port", stepCost: 4400000000, rent: 58000000000, color: 0xec4899, floors: 28 },
  { id: "b12", zone: 6, name: "2027 Imperator Qasri", stepCost: 25000000000, rent: 340000000000, color: 0xfde047, floors: 34 }
];

const I18N = {
  UZ: { dunyo: "Dunyo", shahrim: "Shahrim", predmetlar: "Predmetlar", birja: "Birja", profil: "Profil", buildBtn: "QAVAT QURISH (+10%)", nextCard: "Keyingi VIP Karta:", perClick: "/ klik", perHour: "/ soat", progress: "Qurilish jarayoni (0% → 100%):", step: "qadam", x2: "×2 Daromad", wheel: "Omad Charxi", daily: "Kunlik Bonus", aiAuto: "AI Quruvchi", on: "Yoqiq", off: "O'chiq" },
  KZ: { dunyo: "Әлем", shahrim: "Менің Қалам", predmetlar: "Заттар", birja: "Биржа", profil: "Профиль", buildBtn: "ҚАБАТ САЛУ (+10%)", nextCard: "Келесі VIP Карта:", perClick: "/ клик", perHour: "/ сағ", progress: "Құрылыс барысы (0% → 100%):", step: "қадам", x2: "×2 Табыс", wheel: "Сәттілік Дөңгелегі", daily: "Күндік Бонус", aiAuto: "AI Құрылысшы", on: "Қосулы", off: "Өшірулі" },
  RU: { dunyo: "Мир", shahrim: "Мой Город", predmetlar: "Предметы", birja: "Биржа", profil: "Профиль", buildBtn: "СТРОИТЬ ЭТАЖ (+10%)", nextCard: "След. VIP Карта:", perClick: "/ клик", perHour: "/ час", progress: "Прогресс стройки (0% → 100%):", step: "шаг", x2: "×2 Доход", wheel: "Колесо Удачи", daily: "Ежедн. Бонус", aiAuto: "AI Строитель", on: "Вкл", off: "Выкл" },
  EN: { dunyo: "World", shahrim: "My City", predmetlar: "Items", birja: "Exchange", profil: "Profile", buildBtn: "BUILD FLOOR (+10%)", nextCard: "Next VIP Card:", perClick: "/ click", perHour: "/ hour", progress: "Construction Progress (0% → 100%):", step: "step", x2: "×2 Income", wheel: "Lucky Wheel", daily: "Daily Bonus", aiAuto: "AI Builder", on: "On", off: "Off" },
  TR: { dunyo: "Dünya", shahrim: "Şehrim", predmetlar: "Eşyalar", birja: "Borsa", profil: "Profil", buildBtn: "KAT İNŞA ET (+10%)", nextCard: "Sonraki VIP Kart:", perClick: "/ tık", perHour: "/ saat", progress: "İnşaat İlerlemesi (0% → 100%):", step: "adım", x2: "×2 Gelir", wheel: "Şans Çarkı", daily: "Günlük Bonus", aiAuto: "AI İnşaatçı", on: "Açık", off: "Kapalı" },
  AR: { dunyo: "العالم", shahrim: "مدينتي", predmetlar: "المقتنيات", birja: "البورصة", profil: "الملف", buildBtn: "بناء طابق (+10%)", nextCard: "البطاقة التالية:", perClick: "/ نقرة", perHour: "/ ساعة", progress: "تقدم البناء (0% → 100%):", step: "خطوة", x2: "×2 دخل", wheel: "عجلة الحظ", daily: "مكافأة يومية", aiAuto: "بناء AI", on: "مفعل", off: "متوقف" },
  ZH: { dunyo: "世界", shahrim: "我的城市", predmetlar: "收藏品", birja: "交易所", profil: "个人", buildBtn: "建造楼层 (+10%)", nextCard: "下一张VIP卡:", perClick: "/ 点击", perHour: "/ 小时", progress: "施工进度 (0% → 100%):", step: "步", x2: "×2 收益", wheel: "幸运转盘", daily: "每日奖励", aiAuto: "AI建造", on: "开启", off: "关闭" },
  ES: { dunyo: "Mundo", shahrim: "Mi Ciudad", predmetlar: "Artículos", birja: "Bolsa", profil: "Perfil", buildBtn: "CONSTRUIR PISO (+10%)", nextCard: "Siguiente Tarjeta VIP:", perClick: "/ clic", perHour: "/ hora", progress: "Progreso (0% → 100%):", step: "paso", x2: "×2 Ingresos", wheel: "Ruleta", daily: "Bono Diario", aiAuto: "Constructor AI", on: "On", off: "Off" }
};

let state = {
  registered: false, flag: "🇺🇿", company: "Golden Tower Group", logo: "🏛️",
  lang: "UZ", dark: true, sound: true,
  balance: 1000, totalEarned: 1000, cardIndex: 0,
  activeProjId: "b1", projStep: 0, levels: { b1: 0 },
  contractors: 0, directors: 0,
  aiLevel: 1, aiPatchVer: 1, aiAuto: false, aiTrader: false,
  boostEnd: 0, boomEnd: 0, noAds: false,
  prestige: 0, skills: { speed: 0, discount: 0, stock: 0 },
  portfolio: {}, ownedItems: [], favItems: [],
  dailyDay: 1, lastDaily: 0, lastWheel: 0, lastSave: Date.now(),
  syndicateContrib: 0, wonderStep: 0, clickCount: 0, tradeCount: 0, smsLogs: []
};

let runtime = {
  tab: "dunyo", zone: 1, subTab: "buildings", profTab: "shop", rankTab: "league",
  selectedStockId: "nvz", stockTf: "Live", activeColId: "cars", activeColIdx: 0,
  camAngle: 0.78, camZoom: 1.0, isDragging: false, dragStartX: 0,
  victoryFlyTimer: 0, shakeTimer: 0,
  droneActive: false, droneTimer: 0, droneReward: 0,
  hardcoreMode: false, recentBuilds: [], updateAvailable: false,
  activeNews: { text: "Bozor barqaror — qurilish jadal davom etmoqda.", discount: 1.0, rentBoost: 1.0 },
  tenderTarget: 3, tenderDone: 0, tenderReward: 15000, startTime: Date.now()
};

const SUFFIXES = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc", "Ud", "Dd", "Td", "Qad", "Qid", "Sxd", "Spd", "Ocd", "Nod", "Vg"];
function fmt(n) {
  if (!isFinite(n) || isNaN(n)) return "$0.00";
  if (n < 1000) return "$" + n.toFixed(2);
  const tier = Math.min(SUFFIXES.length - 1, Math.floor(Math.log10(Math.abs(n)) / 3));
  return "$" + (n / Math.pow(10, tier * 3)).toFixed(2) + SUFFIXES[tier];
}

// MODUL 5: Cheksiz AI-Regenerator (#13 -> #∞)
const AI_PREFIXES = ["Quantum", "Solaris", "Obsidian", "Imperial", "Zenith", "Celestia", "Aurelia", "Titan"];
const AI_TYPES = ["Apex Spire", "Galaxy Hub", "Diamond Tower", "Horizon Citadel", "Skyline Palace"];
const AI_COLORS = [0xf59e0b, 0x38bdf8, 0xa855f7, 0x10b981, 0xf43f5e, 0xfde047];

function getAllBuildings() {
  const list = [...BASE_BUILDINGS];
  let maxOwnedIdx = 0;
  Object.keys(state.levels).forEach(id => {
    if (state.levels[id] > 0) maxOwnedIdx = Math.max(maxOwnedIdx, parseInt(id.replace("b", ""), 10) || 0);
  });
  const needUpTo = Math.max(14, maxOwnedIdx + 4);
  for (let i = 13; i <= needUpTo; i++) {
    const prev = list[list.length - 1];
    list.push({
      id: "b" + i, zone: 6,
      name: `${AI_PREFIXES[(i * 7) % AI_PREFIXES.length]} ${AI_TYPES[(i * 3) % AI_TYPES.length]} #${i}`,
      stepCost: prev.stepCost * 4.8, rent: prev.rent * 5.2,
      color: AI_COLORS[i % AI_COLORS.length], floors: Math.min(48, 28 + (i - 12) * 2), isAI: true
    });
  }
  return list;
}

// MODUL 21: 3D Ovoz Sintezatori
let audioCtx = null;
function playSpatialSound(type, pitchShift = 0) {
  if (!state.sound) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    const now = audioCtx.currentTime;
    if (type === "build") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220 + pitchShift * 35, now);
      osc.frequency.exponentialRampToValueAtTime(520 + pitchShift * 40, now + 0.14);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      osc.start(now); osc.stop(now + 0.16);
    } else if (type === "victory") {
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = "sine"; o.frequency.setValueAtTime(freq, now + idx * 0.07);
        g.gain.setValueAtTime(0.12, now + idx * 0.07);
        g.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.07 + 0.35);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(now + idx * 0.07); o.stop(now + idx * 0.07 + 0.36);
      });
    } else {
      osc.type = "sine"; osc.frequency.setValueAtTime(type === "drone" ? 240 : 640, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.start(now); osc.stop(now + 0.12);
    }
    if (navigator.vibrate) navigator.vibrate(type === "victory" ? [30, 40, 60] : 12);
  } catch (e) {}
}

/* ============================================================================
   STROY MAGNATE PRO 7D — 2027 ROYAL AAA (31-MODULE AUTONOMOUS AI CORE)
   FAYL: engine7d.js — 2-QISM / 4 (1-qism oxirida Enter bosib qo'ying!)
   ============================================================================ */

let scene, camera, renderer, sunLight, hemiLight, neonLight;
let dunyoGroup, shahrimGroup, craneArm, craneHook, mixerTruck, waterMesh, droneMesh;
let sparks = [], weatherParticles = [], cityCars = [], activeBuildingGroup = null;
let glassFacadeTex, concreteTex;

function createProceduralTextures() {
  const c1 = document.createElement("canvas");
  c1.width = 256; c1.height = 256;
  const g1 = c1.getContext("2d");
  g1.fillStyle = "#0b192c"; g1.fillRect(0, 0, 256, 256);
  for (let y = 8; y < 256; y += 32) {
    for (let x = 8; x < 256; x += 32) {
      const lit = ((x * 7 + y * 13) % 5) !== 0;
      g1.fillStyle = lit ? "rgba(253, 224, 71, 0.85)" : "rgba(56, 189, 248, 0.35)";
      g1.fillRect(x, y, 22, 20);
      g1.strokeStyle = "rgba(245, 158, 11, 0.45)";
      g1.strokeRect(x - 1, y - 1, 24, 22);
    }
  }
  glassFacadeTex = new THREE.CanvasTexture(c1);
  glassFacadeTex.wrapS = THREE.RepeatWrapping; glassFacadeTex.wrapT = THREE.RepeatWrapping;

  const c2 = document.createElement("canvas");
  c2.width = 128; c2.height = 128;
  const g2 = c2.getContext("2d");
  g2.fillStyle = "#334155"; g2.fillRect(0, 0, 128, 128);
  g2.strokeStyle = "#475569"; g2.lineWidth = 2;
  for (let i = 0; i < 128; i += 16) {
    g2.beginPath(); g2.moveTo(0, i); g2.lineTo(128, i); g2.stroke();
    g2.beginPath(); g2.moveTo(i, 0); g2.lineTo(i, 128); g2.stroke();
  }
  concreteTex = new THREE.CanvasTexture(c2);
  concreteTex.wrapS = THREE.RepeatWrapping; concreteTex.wrapT = THREE.RepeatWrapping;
}

function initThreeEngine() {
  const canvas = document.getElementById("threeCanvas");
  if (!canvas || typeof THREE === "undefined") return;

  createProceduralTextures();
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x091326);
  scene.fog = new THREE.FogExp2(0x091326, 0.016);

  camera = new THREE.PerspectiveCamera(44, 1.4, 0.1, 250);
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.shadowMap.enabled = true;
  if (THREE.ACESFilmicToneMapping) {
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
  }

  hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.95);
  scene.add(hemiLight);
  sunLight = new THREE.DirectionalLight(0xfffbeb, 1.45);
  sunLight.position.set(16, 28, 18); sunLight.castShadow = true;
  scene.add(sunLight);
  neonLight = new THREE.PointLight(0xf59e0b, 1.4, 45);
  neonLight.position.set(-8, 12, 8);
  scene.add(neonLight);

  dunyoGroup = new THREE.Group();
  shahrimGroup = new THREE.Group();
  scene.add(dunyoGroup, shahrimGroup);

  buildStaticEnvironment();
  buildDetailedCraneAndMixer();
  buildVIPCarbonGoldDrone();
  initWeatherSystem();
  rebuildDunyoBuilding(false);
  rebuildShahrimCity();
  setupCameraTouchControls(canvas);
  resizeThreeCanvas();
  window.addEventListener("resize", resizeThreeCanvas);
  requestAnimationFrame(animateThree);
}

function resizeThreeCanvas() {
  if (!renderer || !camera) return;
  const host = document.getElementById(runtime.tab === "shahrim" ? "shahrimCanvasHost" : "dunyoCanvasHost");
  if (!host) return;
  const w = Math.max(280, host.clientWidth || 360);
  const h = Math.max(210, host.clientHeight || 245);
  renderer.setSize(w, h, false);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function buildStaticEnvironment() {
  const ground = new THREE.Mesh(new THREE.BoxGeometry(34, 0.8, 34), new THREE.MeshStandardMaterial({ color: 0x111c33, roughness: 0.85 }));
  ground.position.y = -0.4; ground.receiveShadow = true;
  dunyoGroup.add(ground);

  const pad = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.25, 8.5), new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.7 }));
  pad.position.y = 0.05; pad.receiveShadow = true;
  dunyoGroup.add(pad);

  waterMesh = new THREE.Mesh(new THREE.PlaneGeometry(42, 16, 20, 10), new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.8, roughness: 0.15 }));
  waterMesh.rotation.x = -Math.PI / 2; waterMesh.position.set(0, -0.05, -15);
  dunyoGroup.add(waterMesh);

  [[-6.5, 5.5], [-7.5, -3.5], [6.8, 5.2], [7.2, -4.2], [-5.2, 7.2]].forEach(([tx, tz]) => {
    const tr = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.9, 8), new THREE.MeshStandardMaterial({ color: 0x78350f }));
    trunk.position.y = 0.45;
    const crown = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 1), new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.6 }));
    crown.position.y = 1.25; crown.castShadow = true;
    tr.add(trunk, crown); tr.position.set(tx, 0, tz);
    dunyoGroup.add(tr);
  });
}

function buildDetailedCraneAndMixer() {
  const craneGroup = new THREE.Group();
  craneGroup.position.set(-5.6, 0, -4.6);
  const yellowMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.55, roughness: 0.35 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.7 });

  const mast = new THREE.Mesh(new THREE.BoxGeometry(0.65, 11.5, 0.65), yellowMat);
  mast.position.y = 5.75; mast.castShadow = true;
  craneGroup.add(mast);

  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 8), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  beacon.position.y = 11.8; craneGroup.add(beacon);

  craneArm = new THREE.Group(); craneArm.position.y = 10.6;
  const jib = new THREE.Mesh(new THREE.BoxGeometry(9.8, 0.42, 0.45), yellowMat); jib.position.x = 2.8;
  const counterWeight = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.9, 0.8), darkMat); counterWeight.position.x = -1.7;
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.95, 0.85), new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 }));
  cab.position.set(0.5, -0.35, 0.55);
  craneArm.add(jib, counterWeight, cab);

  craneHook = new THREE.Group(); craneHook.position.set(5.4, -2.5, 0);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 5, 6), darkMat);
  const slab = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.28, 1.8), new THREE.MeshStandardMaterial({ map: concreteTex }));
  slab.position.y = -2.5;
  craneHook.add(cable, slab); craneArm.add(craneHook);
  craneGroup.add(craneArm); dunyoGroup.add(craneGroup);

  mixerTruck = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.65, 0.8), new THREE.MeshStandardMaterial({ color: 0xf97316 }));
  body.position.y = 0.45;
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.35, 1.1, 12), new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.4 }));
  drum.rotation.z = Math.PI / 2.3; drum.position.set(-0.15, 0.85, 0);
  mixerTruck.add(body, drum); mixerTruck.position.set(5.5, 0, 5.2);
  dunyoGroup.add(mixerTruck);
}

function buildVIPCarbonGoldDrone() {
  droneMesh = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 1), new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.15 }));
  hull.scale.set(1.3, 0.45, 1.1);
  const goldRing = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.06, 8, 24), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.95, roughness: 0.1 }));
  goldRing.rotation.x = Math.PI / 2;
  const goldCase = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.36, 0.42), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9, roughness: 0.2 }));
  goldCase.position.y = -0.52;
  [[-0.85, -0.85], [0.85, -0.85], [-0.85, 0.85], [0.85, 0.85]].forEach(([rx, rz]) => {
    const rotor = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.03, 14), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 }));
    rotor.position.set(rx, 0.18, rz); droneMesh.add(rotor);
  });
  droneMesh.add(hull, goldRing, goldCase);
  droneMesh.visible = false;
  scene.add(droneMesh);
}

function rebuildDunyoBuilding(withSparks = false) {
  if (!dunyoGroup) return;
  if (activeBuildingGroup) dunyoGroup.remove(activeBuildingGroup);
  activeBuildingGroup = new THREE.Group();

  const blds = getAllBuildings();
  const proj = blds.find(b => b.id === state.activeProjId) || blds[0];
  const pct = state.projStep / 10;
  const totalH = Math.max(1.8, proj.floors * 0.42);
  const curH = Math.max(0.35, totalH * Math.max(0.08, pct));

  const baseMesh = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.35, 4.4), new THREE.MeshStandardMaterial({ map: concreteTex, roughness: 0.8 }));
  baseMesh.position.y = 0.25; baseMesh.castShadow = true;
  activeBuildingGroup.add(baseMesh);

  if (state.projStep > 0) {
    const core = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, curH, 3.4),
      new THREE.MeshStandardMaterial({ map: glassFacadeTex, color: proj.color, metalness: 0.72, roughness: 0.18 })
    );
    core.position.y = 0.4 + curH / 2; core.castShadow = true; core.receiveShadow = true;
    activeBuildingGroup.add(core);

    const tiers = Math.max(1, state.projStep);
    for (let t = 1; t <= tiers; t++) {
      const ring = new THREE.Mesh(new THREE.BoxGeometry(3.55, 0.08, 3.55), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.9, roughness: 0.15 }));
      ring.position.y = 0.4 + (curH / tiers) * t;
      activeBuildingGroup.add(ring);
    }

    if (state.projStep < 10) {
      const scaff = new THREE.Mesh(new THREE.BoxGeometry(3.85, curH + 0.4, 3.85), new THREE.MeshBasicMaterial({ color: 0xf43f5e, wireframe: true, transparent: true, opacity: 0.55 }));
      scaff.position.y = 0.4 + curH / 2;
      activeBuildingGroup.add(scaff);
    } else {
      const spire = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.2, 8), new THREE.MeshStandardMaterial({ color: 0xfde047, metalness: 0.95, roughness: 0.1 }));
      spire.position.y = 0.4 + curH + 1.1;
      activeBuildingGroup.add(spire);
    }
  }

  if (withSparks) spawnBuildSparks(0, 0.5 + curH, 0, state.projStep === 0 ? 45 : 18);
  dunyoGroup.add(activeBuildingGroup);
}

function rebuildShahrimCity() {
  if (!shahrimGroup) return;
  while (shahrimGroup.children.length > 0) shahrimGroup.remove(shahrimGroup.children[0]);
  cityCars = [];

  const base = new THREE.Mesh(new THREE.BoxGeometry(28, 0.6, 28), new THREE.MeshStandardMaterial({ color: 0x0d1b2a, roughness: 0.8 }));
  base.position.y = -0.3; base.receiveShadow = true;
  shahrimGroup.add(base);

  const roadX = new THREE.Mesh(new THREE.BoxGeometry(26, 0.08, 2.2), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  roadX.position.y = 0.03;
  const roadZ = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.08, 26), new THREE.MeshStandardMaterial({ color: 0x1e293b }));
  roadZ.position.y = 0.03;
  const fountain = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 0.45, 20), new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.8, roughness: 0.1 }));
  fountain.position.y = 0.22;
  shahrimGroup.add(roadX, roadZ, fountain);

  const slots = [[-5.5, -5.5], [5.5, -5.5], [-5.5, 5.5], [5.5, 5.5], [-9.5, -3.5], [9.5, -3.5], [-9.5, 3.5], [9.5, 3.5], [-3.5, -9.5], [3.5, -9.5], [-3.5, 9.5], [3.5, 9.5]];
  const blds = getAllBuildings();
  let bitganCount = 0;

  slots.forEach(([sx, sz], idx) => {
    const b = blds[idx];
    const lv = b ? (state.levels[b.id] || 0) : 0;
    if (lv > 0) {
      bitganCount++;
      const h = Math.min(11, 1.6 + lv * 0.65 + idx * 0.35);
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(2.4, h, 2.4), new THREE.MeshStandardMaterial({ map: glassFacadeTex, color: b.color, metalness: 0.75, roughness: 0.2 }));
      mesh.position.set(sx, h / 2, sz); mesh.castShadow = true;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(0.65, 1.1, 6), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.95 }));
      cap.position.set(sx, h + 0.55, sz);
      shahrimGroup.add(mesh, cap);
    } else {
      const lot = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.12, 2.5), new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.9 }));
      lot.position.set(sx, 0.06, sz);
      shahrimGroup.add(lot);
    }
  });

  [0xfbbf24, 0x38bdf8, 0xf43f5e].forEach((col, i) => {
    const car = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.35, 0.48), new THREE.MeshStandardMaterial({ color: col, metalness: 0.8 }));
    car.position.set(-10 + i * 7, 0.24, 0.55);
    shahrimGroup.add(car);
    cityCars.push({ mesh: car, speed: 0.06 + i * 0.015 });
  });

  const statEl = document.getElementById("shahrimStatsText");
  if (statEl) statEl.textContent = `Bitgan binolar: ${bitganCount} • Bo'sh yerlar: ${Math.max(0, slots.length - bitganCount)}`;
}

function spawnBuildSparks(x, y, z, count = 20) {
  if (!scene) return;
  for (let i = 0; i < count; i++) {
    const sp = new THREE.Mesh(new THREE.SphereGeometry(0.11, 6, 6), new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xfde047 : 0x38bdf8 }));
    sp.position.set(x + (Math.random() - 0.5) * 2.5, y, z + (Math.random() - 0.5) * 2.5);
    scene.add(sp);
    sparks.push({ mesh: sp, vx: (Math.random() - 0.5) * 0.18, vy: 0.08 + Math.random() * 0.18, vz: (Math.random() - 0.5) * 0.18, life: 1.0 });
  }
}

function initWeatherSystem() {
  for (let i = 0; i < 65; i++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.06, 4, 4), new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.5 }));
    p.position.set((Math.random() - 0.5) * 24, 1 + Math.random() * 14, (Math.random() - 0.5) * 24);
    scene.add(p); weatherParticles.push(p);
  }
}

function setupCameraTouchControls(canvas) {
  canvas.addEventListener("pointerdown", e => { runtime.isDragging = true; runtime.dragStartX = e.clientX; });
  window.addEventListener("pointermove", e => {
    if (!runtime.isDragging) return;
    runtime.camAngle -= (e.clientX - runtime.dragStartX) * 0.008;
    runtime.dragStartX = e.clientX;
  });
  window.addEventListener("pointerup", () => { runtime.isDragging = false; });
}

function resetCameraView() { runtime.camAngle = 0.78; runtime.camZoom = 1.0; }

function spawnHologramVFX(text) {
  const host = document.getElementById(runtime.tab === "shahrim" ? "shahrimCanvasHost" : "dunyoCanvasHost");
  if (!host) return;
  const el = document.createElement("div");
  el.className = "holo-float"; el.textContent = text;
  el.style.left = (35 + Math.random() * 30) + "%"; el.style.top = "45%";
  host.appendChild(el);
  setTimeout(() => el.remove(), 1150);
}

let lastFrameTs = performance.now();
function animateThree(now) {
  requestAnimationFrame(animateThree);
  if (!renderer || !scene || !camera) return;
  const dt = Math.min(0.05, (now - lastFrameTs) / 1000);
  lastFrameTs = now;
  const t = now * 0.001;

  const activeHost = document.getElementById(runtime.tab === "shahrim" ? "shahrimCanvasHost" : "dunyoCanvasHost");
  if (activeHost && renderer.domElement.parentElement !== activeHost) {
    activeHost.insertBefore(renderer.domElement, activeHost.firstChild);
    resizeThreeCanvas();
  }
  dunyoGroup.visible = runtime.tab !== "shahrim";
  shahrimGroup.visible = runtime.tab === "shahrim";

  scene.background.setHex(state.dark ? 0x091326 : 0xbae6fd);
  scene.fog.color.setHex(state.dark ? 0x091326 : 0xbae6fd);
  sunLight.intensity = state.dark ? 1.1 : 1.85;
  neonLight.intensity = state.dark ? 1.8 : 0.5;

  if (craneArm) craneArm.rotation.y = Math.sin(t * 0.45) * 0.75;
  if (craneHook) craneHook.position.y = -2.2 + Math.sin(t * 1.4) * 0.65;
  if (mixerTruck) {
    mixerTruck.position.x = Math.cos(t * 0.4) * 6.5;
    mixerTruck.position.z = Math.sin(t * 0.4) * 6.5;
    mixerTruck.rotation.y = -t * 0.4;
  }
  if (waterMesh) waterMesh.position.y = -0.05 + Math.sin(t * 2) * 0.03;

  if (droneMesh) {
    droneMesh.visible = runtime.droneActive;
    if (runtime.droneActive) {
      droneMesh.position.set(Math.cos(t * 1.3) * 4.5, 6.2 + Math.sin(t * 3) * 0.35, Math.sin(t * 1.3) * 4.5);
      droneMesh.rotation.y += 0.04;
    }
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.mesh.position.x += s.vx; s.mesh.position.y += s.vy; s.mesh.position.z += s.vz;
    s.vy -= 0.008; s.life -= dt * 1.4;
    s.mesh.scale.setScalar(Math.max(0.01, s.life));
    if (s.life <= 0) { scene.remove(s.mesh); sparks.splice(i, 1); }
  }
  weatherParticles.forEach(p => { p.position.y -= dt * 0.8; if (p.position.y < 0.5) p.position.y = 14; });
  cityCars.forEach(c => { c.mesh.position.x += c.speed; if (c.mesh.position.x > 12) c.mesh.position.x = -12; });

  if (runtime.victoryFlyTimer > 0) { runtime.victoryFlyTimer -= dt; runtime.camAngle += dt * 1.4; }
  const dist = (runtime.tab === "shahrim" ? 18.5 : 14.5) * runtime.camZoom;
  const shake = runtime.shakeTimer > 0 ? (Math.random() - 0.5) * 0.18 : 0;
  if (runtime.shakeTimer > 0) runtime.shakeTimer -= dt;

  camera.position.set(Math.cos(runtime.camAngle) * dist + shake, (runtime.tab === "shahrim" ? 12.5 : 9.2) + shake, Math.sin(runtime.camAngle) * dist);
  camera.lookAt(0, runtime.tab === "shahrim" ? 1.5 : 2.5, 0);
  renderer.render(scene, camera);
}

/* ============================================================================
   FAYL: engine7d.js — 3A-QISM (2-qism oxirida Enter bosib qo'ying!)
   ============================================================================ */

const STOCKS = [
  { id: "nvz", name: "Nvizia Chips", ico: "🔲", price: 25, base: 25, hist: [21, 22, 24, 23, 26, 24, 25] },
  { id: "vlt", name: "Volt Motors", ico: "⚡", price: 18, base: 18, hist: [19, 17, 16, 18, 17, 19, 18] },
  { id: "lnb", name: "Lion Bank", ico: "🦁", price: 42, base: 42, hist: [38, 40, 41, 39, 43, 41, 42] },
  { id: "slr", name: "Solaris Energy", ico: "☀️", price: 14, base: 14, hist: [12, 13, 15, 14, 13, 15, 14] },
  { id: "btc", name: "ByteCoin", ico: "🪙", price: 65, base: 65, hist: [58, 62, 70, 61, 68, 63, 65] },
  { id: "grn", name: "GreenFarm", ico: "🌿", price: 11, base: 11, hist: [10, 11, 10.5, 12, 11.5, 11, 11] },
  { id: "vtl", name: "Vitalis Pharma", ico: "🧬", price: 33, base: 33, hist: [30, 31, 34, 32, 35, 34, 33] },
  { id: "sky", name: "SkyHaven Air", ico: "✈️", price: 29, base: 29, hist: [27, 28, 26, 30, 28, 29, 29] },
  { id: "tok", name: "TokTok Media", ico: "🎵", price: 21, base: 21, hist: [19, 22, 20, 23, 21, 22, 21] },
  { id: "ttn", name: "Titan Estates", ico: "🏛️", price: 54, base: 54, hist: [49, 51, 53, 52, 55, 53, 54] }
];

const COLLECTIONS = [
  { id: "cars", title: "Avtomobillar", ico: "🏎️", bonus: 0.08, items: [
    { id: "c1", name: "Mercedes G63 AMG", cost: 250000, ico: "🚙" },

/* ============================================================================
   FAYL: engine7d.js — 3B-QISM (3A-qism oxirida Enter bosib qo'ying!)
   ============================================================================ */

function buildActiveFloor() {
  state.clickCount += 1;
  const blds = getAllBuildings();
  const proj = blds.find(b => b.id === state.activeProjId) || blds[0];
  const cost = proj.stepCost * Math.pow(1.45, state.levels[proj.id] || 0) * getMultipliers().costDiscount;

  if (state.balance < cost) {
    const clickEarn = getClickIncome();
    state.balance += clickEarn;
    state.totalEarned += clickEarn;
    playSpatialSound("click");
    spawnHologramVFX("+" + fmt(clickEarn));
    updateUI();
    return;
  }

  state.balance -= cost;
  state.projStep += 1;
  runtime.shakeTimer = 0.12;
  playSpatialSound("build", state.projStep);
  spawnHologramVFX("+10% (" + (state.projStep * 10) + "%)");

  if (state.projStep >= 10) {
    state.projStep = 0;
    state.levels[proj.id] = (state.levels[proj.id] || 0) + 1;
    runtime.victoryFlyTimer = 2.8;
    runtime.shakeTimer = 0.35;
    runtime.tenderDone += 1;
    runtime.recentBuilds.push(Date.now());
    runtime.recentBuilds = runtime.recentBuilds.filter(ts => Date.now() - ts < 60000);
    state.syndicateContrib += cost * 2;
    playSpatialSound("victory");
    spawnHologramVFX("🎉 100% BITDI!");
    showToast(`🎉 ${proj.name} L${state.levels[proj.id]} 100% BITDI!`);

    if (runtime.recentBuilds.length >= 3 && !runtime.hardcoreMode) {
      runtime.hardcoreMode = true;
      showToast("⚠️ AI Hardcore Rejim (×1.5) yoqildi — tezlik yuqori!");
    }

    const totalDone = Object.values(state.levels).reduce((a, b) => a + b, 0);
    if (totalDone > 0 && totalDone % 3 === 0 && !runtime.updateAvailable) {
      runtime.updateAvailable = true;
      document.getElementById("aiUpdatePill")?.classList.add("show");
    }
    rebuildShahrimCity();
  }

  checkVipCardProgress();
  rebuildDunyoBuilding(true);
  updateUI();
  saveState();
}

function checkVipCardProgress() {
  const next = VIP_CARDS[state.cardIndex + 1];
  if (next && state.totalEarned >= next.goal) {
    state.cardIndex += 1;
    state.balance = 2500 * next.mult;
    state.levels = { b1: 0 };
    state.projStep = 0;
    state.activeProjId = "b1";
    runtime.victoryFlyTimer = 3.5;
    applyVipTheme();
    rebuildDunyoBuilding(true);
    rebuildShahrimCity();
    showToast(`👑 YANGI VIP KARTA: ${next.name} (×${next.mult})!`);
    if (typeof sendAdminSMSReport === "function") sendAdminSMSReport(`👑 Yangi VIP Karta: ${next.name}`);
  }
}

function applyVipTheme() {
  const card = VIP_CARDS[state.cardIndex] || VIP_CARDS[0];
  document.body.classList.remove("theme-1", "theme-2", "theme-3", "theme-4", "theme-5", "theme-6");
  document.body.classList.add(card.theme);
  if (!state.dark) document.body.classList.add("light-mode");
}

function openAIUpdateModal() {
  document.getElementById("aiUpdateTitle").textContent = `Yangi AI Patch v2027.${state.aiPatchVer + 1} Tayyor!`;
  document.getElementById("aiUpdateBarWrap").style.display = "none";
  openModal("modalAIUpdate");
}

function installAIUpdate() {
  const wrap = document.getElementById("aiUpdateBarWrap");
  const fill = document.getElementById("aiUpdateFill");
  const pct = document.getElementById("aiUpdatePct");
  wrap.style.display = "block";
  let p = 0;
  const iv = setInterval(() => {
    p += 10; fill.style.width = p + "%"; pct.textContent = p + "%";
    if (p >= 100) {
      clearInterval(iv);
      state.aiPatchVer += 1;
      runtime.updateAvailable = false;
      document.getElementById("aiUpdatePill")?.classList.remove("show");
      const bonus = Math.max(15000, getHourlyIncome() * 0.5);
      state.balance += bonus; state.totalEarned += bonus;
      playSpatialSound("victory"); closeModal("modalAIUpdate");
      showToast(`🚀 AI Patch v2027.${state.aiPatchVer} o'rnatildi! (+${fmt(bonus)})`);
      if (typeof sendAdminSMSReport === "function") sendAdminSMSReport(`🔄 AI Obnovleniye v2027.${state.aiPatchVer} o'rnatildi.`);
      updateUI(); saveState();
    }
  }, 150);
}

function checkDroneAdSchedule() {
  const elapsedSec = (Date.now() - runtime.startTime) / 1000;
  if (state.noAds) return;
  if (!runtime.droneActive) {
    if (elapsedSec >= 18 && Math.floor(elapsedSec) % AD_CONFIG.droneIntervalSec === 0) {
      runtime.droneActive = true; runtime.droneTimer = 18;
      runtime.droneReward = Math.max(5000, getHourlyIncome() * 0.45);
      const pill = document.getElementById("droneAdPill");
      if (pill) { pill.textContent = `🛸 VIP DRON ▶ +${fmt(runtime.droneReward)}`; pill.classList.add("show"); }
      playSpatialSound("drone");
    }
  } else {
    runtime.droneTimer -= 1;
    if (runtime.droneTimer <= 0) { runtime.droneActive = false; document.getElementById("droneAdPill")?.classList.remove("show"); }
  }
}

function triggerAdReward(type) {
  const giveReward = () => {
    if (type === "drone") {
      const rw = runtime.droneReward || Math.max(5000, getHourlyIncome() * 0.45);
      state.balance += rw; state.totalEarned += rw;
      runtime.droneActive = false; document.getElementById("droneAdPill")?.classList.remove("show");
      playSpatialSound("victory"); spawnHologramVFX("+" + fmt(rw));
      showToast(`🛸 VIP Dron mukofoti: +${fmt(rw)}!`);
    } else if (type === "x2") {
      state.boostEnd = Date.now() + 300000;
      playSpatialSound("victory"); showToast("⚡ ×2 Daromad 5 daqiqaga yoqildi!");
    }
    updateUI(); saveState();
  };
  if (state.noAds) { giveReward(); return; }
  if (AD_CONFIG.adsgramBlockId && window.Adsgram) {
    try { window.Adsgram.init({ blockId: AD_CONFIG.adsgramBlockId }).show().then(giveReward).catch(giveReward); return; } catch (e) {}
  }
  giveReward();
}

/* ============================================================================
   FAYL: engine7d.js — 3C-QISM (3B-qism oxirida Enter bosib qo'ying!)
   ============================================================================ */

function renderBirja() {
  const cont = document.getElementById("stockListContainer");
  if (!cont) return;
  let portVal = 0, portCost = 0;

  cont.innerHTML = STOCKS.map(st => {
    const pos = state.portfolio[st.id] || { shares: 0, cost: 0 };
    const curVal = pos.shares * st.price;
    portVal += curVal;
    portCost += pos.cost;
    const chgPct = ((st.price - st.base) / st.base) * 100;
    const up = chgPct >= 0;
    return `
      <div class="stock-row" onclick="openStockModal('${st.id}')">
        <div class="stock-left">
          <div class="stock-ico">${st.ico}</div>
          <div>
            <div style="font-weight:900; font-size:13px;">${st.name}</div>
            <div style="font-size:11px; color:var(--muted);">${pos.shares > 0 ? pos.shares.toFixed(1) + " aksiya • " + fmt(curVal) : "Aksiya yo'q"}</div>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:900; font-size:13px;">${fmt(st.price)}</div>
          <div style="font-size:11px; font-weight:800; color:${up ? "var(--success)" : "var(--danger)"};">${up ? "+" : ""}${chgPct.toFixed(1)}%</div>
        </div>
      </div>`;
  }).join("");

  const pnl = portVal - portCost;
  const pnlPct = portCost > 0 ? (pnl / portCost) * 100 : 0;
  document.getElementById("portfolioTotalVal").textContent = fmt(portVal);
  const pEl = document.getElementById("portfolioProfitVal");
  pEl.textContent = `${pnl >= 0 ? "+" : ""}${fmt(pnl)} (${pnlPct.toFixed(1)}%)`;
  pEl.style.color = pnl >= 0 ? "var(--success)" : "var(--danger)";
}

function openStockModal(id) {
  runtime.selectedStockId = id;
  openModal("modalStock");
  updateStockModal();
}

function setStockTf(tf) {
  runtime.stockTf = tf;
  ["Live", "1H", "1M", "6M"].forEach(k => document.getElementById("tf_" + k)?.classList.toggle("active", k === tf));
  updateStockModal();
}

function updateStockModal() {
  const st = STOCKS.find(s => s.id === runtime.selectedStockId) || STOCKS[0];
  const pos = state.portfolio[st.id] || { shares: 0, cost: 0 };
  const chgPct = ((st.price - st.base) / st.base) * 100;

  document.getElementById("stModalTitle").textContent = `${st.ico} ${st.name}`;
  document.getElementById("stModalPrice").textContent = fmt(st.price);
  const chEl = document.getElementById("stModalChg");
  chEl.textContent = `${chgPct >= 0 ? "+" : ""}${chgPct.toFixed(2)}% (${runtime.stockTf})`;
  chEl.style.color = chgPct >= 0 ? "var(--success)" : "var(--danger)";

  const curVal = pos.shares * st.price;
  const pnl = curVal - pos.cost;
  const avgBuy = pos.shares > 0 ? pos.cost / pos.shares : 0;
  document.getElementById("stPositionBox").innerHTML = pos.shares > 0
    ? `<b>${pos.shares.toFixed(2)} aksiya</b> • Kiritilgan: ${fmt(pos.cost)} • Qiymati: ${fmt(curVal)} • <span style="color:${pnl >= 0 ? "#34d399" : "#f87171"}">${pnl >= 0 ? "+" : ""}${fmt(pnl)}</span>`
    : "Sizda hali bu kompaniya aksiyalari yo'q. Pastdan sotib oling!";

  [25, 50, 100].forEach(p => {
    document.getElementById("buyUsd" + p).textContent = fmt(state.balance * (p / 100));
    document.getElementById("sellUsd" + p).textContent = fmt(curVal * (p / 100));
  });

  const cvs = document.getElementById("stockChartCanvas");
  if (!cvs) return;
  const ctx = cvs.getContext("2d");
  ctx.clearRect(0, 0, cvs.width, cvs.height);
  const mult = runtime.stockTf === "Live" ? 1 : (runtime.stockTf === "1H" ? 1.05 : (runtime.stockTf === "1M" ? 1.15 : 1.3));
  const pts = st.hist.map((v, i) => i === st.hist.length - 1 ? st.price : v * mult);
  const min = Math.min(...pts, avgBuy || Infinity) * 0.94;
  const max = Math.max(...pts, avgBuy || 0) * 1.06;

  ctx.strokeStyle = chgPct >= 0 ? "#10b981" : "#ef4444";
  ctx.lineWidth = 3;
  ctx.beginPath();
  pts.forEach((v, idx) => {
    const x = 16 + (idx / (pts.length - 1)) * (cvs.width - 32);
    const y = cvs.height - 18 - ((v - min) / (max - min || 1)) * (cvs.height - 36);
    if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  });
  ctx.stroke();

  if (avgBuy > 0) {
    const yBuy = cvs.height - 18 - ((avgBuy - min) / (max - min || 1)) * (cvs.height - 36);
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(16, yBuy); ctx.lineTo(cvs.width - 16, yBuy); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#fde047";
    ctx.font = "bold 10px sans-serif";
    ctx.fillText("Sizning xarid: " + fmt(avgBuy), 20, Math.max(14, yBuy - 4));
  }
}

function tradeStock(side, pct) {
  state.tradeCount += 1;
  const st = STOCKS.find(s => s.id === runtime.selectedStockId) || STOCKS[0];
  if (!state.portfolio[st.id]) state.portfolio[st.id] = { shares: 0, cost: 0 };
  const pos = state.portfolio[st.id];

  if (side === "buy") {
    const spend = state.balance * (pct / 100);
    if (spend < 1) return showToast("Balans yetarli emas!");
    state.balance -= spend;
    pos.shares += spend / st.price;
    pos.cost += spend;
    playSpatialSound("click");
    showToast(`✅ ${st.name}: ${fmt(spend)} ga olindi!`);
  } else {
    if (pos.shares <= 0) return showToast("Sotish uchun aksiya yo'q!");
    const sellShares = pos.shares * (pct / 100);
    const gain = sellShares * st.price;
    const costRatio = pos.cost * (pct / 100);
    pos.shares -= sellShares;
    pos.cost = Math.max(0, pos.cost - costRatio);
    state.balance += gain;
    if (gain > costRatio) state.totalEarned += (gain - costRatio);
    playSpatialSound("victory");
    showToast(`💰 ${st.name}: ${fmt(gain)} ga sotildi!`);
  }
  updateStockModal();
  renderBirja();
  updateUI();
  saveState();
}

function renderCollections() {
  const grid = document.getElementById("collectionsGrid");
  if (!grid) return;
  document.getElementById("itemsTotalBonus").textContent = `Bonus: +${Math.round(getItemBonus() * 100)}%`;
  grid.innerHTML = COLLECTIONS.map(c => {
    const ownedCnt = c.items.filter(i => state.ownedItems.includes(i.id)).length;
    return `
      <div class="b-card" onclick="openCollectionModal('${c.id}')">
        <div class="b-art" style="font-size:38px;">${c.ico}</div>
        <div class="b-name">${c.title}</div>
        <div class="b-rent">+${Math.round(c.bonus * 100)}% daromad / dona</div>
        <button class="b-act">OCHISH (${ownedCnt}/${c.items.length})</button>
      </div>`;
  }).join("");
}

function openCollectionModal(colId) {
  runtime.activeColId = colId;
  runtime.activeColIdx = 0;
  openModal("modalCollection");
  updateCollectionCarousel();
}

function stepCollection(dir) {
  const col = COLLECTIONS.find(c => c.id === runtime.activeColId) || COLLECTIONS[0];
  runtime.activeColIdx = (runtime.activeColIdx + dir + col.items.length) % col.items.length;
  updateCollectionCarousel();
}

function updateCollectionCarousel() {
  const col = COLLECTIONS.find(c => c.id === runtime.activeColId) || COLLECTIONS[0];
  const prevIt = col.items[(runtime.activeColIdx - 1 + col.items.length) % col.items.length];
  const curIt = col.items[runtime.activeColIdx];
  const nextIt = col.items[(runtime.activeColIdx + 1) % col.items.length];
  const owned = state.ownedItems.includes(curIt.id);
  const fav = state.favItems.includes(curIt.id);

  document.getElementById("colModalTitle").textContent = `${col.ico} ${col.title}`;
  document.getElementById("colCounter").textContent = `${runtime.activeColIdx + 1} / ${col.items.length}`;
  document.getElementById("colSidePrev").textContent = prevIt.ico;
  document.getElementById("colCenterItem").textContent = curIt.ico;
  document.getElementById("colSideNext").textContent = nextIt.ico;
  document.getElementById("colItemName").textContent = curIt.name;
  document.getElementById("colItemBonus").textContent = `+${Math.round(col.bonus * 100)}% Doimiy Daromad`;

  const buyBtn = document.getElementById("colBuyBtn");
  buyBtn.textContent = owned ? "✅ SOTIB OLINGAN" : `SOTIB OLISH • ${fmt(curIt.cost)}`;
  buyBtn.style.opacity = owned ? "0.65" : "1";
  document.getElementById("colFavBtn").textContent = fav ? "★ Tanlanganlarda" : "☆ Tanlanganlarga";
}

function buyActiveColItem() {
  const col = COLLECTIONS.find(c => c.id === runtime.activeColId) || COLLECTIONS[0];
  const curIt = col.items[runtime.activeColIdx];
  if (state.ownedItems.includes(curIt.id)) return showToast("Allaqachon sotib olingan!");
  if (state.balance < curIt.cost) return showToast("Balans yetarli emas!");
  state.balance -= curIt.cost;
  state.ownedItems.push(curIt.id);
  playSpatialSound("victory");
  showToast(`💎 ${curIt.name} kolleksiyaga qo'shildi!`);
  updateCollectionCarousel();
  renderCollections();
  updateUI();
  saveState();
}

function toggleFavColItem() {
  const col = COLLECTIONS.find(c => c.id === runtime.activeColId) || COLLECTIONS[0];
  const curIt = col.items[runtime.activeColIdx];
  const idx = state.favItems.indexOf(curIt.id);
  if (idx >= 0) state.favItems.splice(idx, 1); else state.favItems.push(curIt.id);
  updateCollectionCarousel();
  saveState();
}
/* ============================================================================
   FAYL: engine7d.js — 4-QISM / 4 (3C-qism oxirida Enter bosib qo'ying!)
   ASOSIY 31-MODULLI AI YADRO: Quant Trader, Profil (5 bo'lim), AI Sindikat,
   Xalqaro Tender, Oflayn Boshqaruvchi, Admin SMS, 8-Tilli AI Chat & initGame
   ============================================================================ */

const AI_RIVALS = [
  { name: "Dubai Royal Build", flag: "🇦🇪", mult: 1.35 },
  { name: "Tashkent Apex Corp", flag: "🇺🇿", mult: 1.15 },
  { name: "Astana Nomad Tower", flag: "🇰🇿", mult: 0.95 },
  { name: "Istanbul Bosphorus", flag: "🇹🇷", mult: 0.85 },
  { name: "New York Titan", flag: "🇺🇸", mult: 1.65 },
  { name: "Riyadh Neom Vision", flag: "🇸🇦", mult: 1.50 },
  { name: "Shanghai Dragon", flag: "🇨🇳", mult: 1.25 },
  { name: "Moscow Kremlin Stroy", flag: "🇷🇺", mult: 1.05 }
];

// MODUL 6: AI QUANT AUTO-TRADER (Arzon olib, +18% foydada avtomatik sotadi)
function runAIQuantTrader() {
  if (!state.aiTrader) return;
  STOCKS.forEach(st => {
    const pos = state.portfolio[st.id] || { shares: 0, cost: 0 };
    if (pos.shares > 0) {
      const curVal = pos.shares * st.price;
      if (curVal >= pos.cost * 1.18) {
        state.balance += curVal;
        state.totalEarned += (curVal - pos.cost);
        state.portfolio[st.id] = { shares: 0, cost: 0 };
      }
    } else if (st.price <= st.base * 0.88 && state.balance > 2000) {
      const spend = state.balance * 0.08;
      state.balance -= spend;
      state.portfolio[st.id] = { shares: spend / st.price, cost: spend };
    }
  });
}

// MODUL 23 & 27: AI TENDER & JONLI IQTISODIY YANGILIKLAR
function rotateAIWorldEvents() {
  const events = [
    { text: "🚨 Po'lat narxi 35% tushdi — qurilish arzonlashdi!", discount: 0.65, rentBoost: 1.0 },
    { text: "📈 Global IT-markazlarga talab oshdi — ijara ×1.4!", discount: 1.0, rentBoost: 1.4 },
    { text: "💎 Oltin Investitsiya Boomi — daromad ×1.6!", discount: 0.9, rentBoost: 1.6 },
    { text: "⚖️ Bozor barqaror — AI barcha jarayonlarni nazorat qilmoqda.", discount: 1.0, rentBoost: 1.0 }
  ];
  runtime.activeNews = events[Math.floor(Math.random() * events.length)];
  const ticker = document.getElementById("newsTickerText");
  if (ticker) ticker.textContent = runtime.activeNews.text;
}

function claimTenderReward() {
  if (runtime.tenderDone < runtime.tenderTarget) return showToast("Tender hali bajarilmadi!");
  state.balance += runtime.tenderReward;
  state.totalEarned += runtime.tenderReward;
  runtime.tenderDone = 0;
  runtime.tenderTarget += 1;
  runtime.tenderReward *= 2.4;
  playSpatialSound("victory");
  spawnHologramVFX("+" + fmt(runtime.tenderReward / 2.4));
  showToast("🎯 Xalqaro Tender mukofoti olindi!");
  updateUI(); saveState();
}

// MODUL 25: ADMIN TELEGRAM-SMS & DEV DIAGNOSTICS REPORTER
function sendAdminSMSReport(msg) {
  const stamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.smsLogs.unshift(`[${stamp}] ${msg}`);
  if (state.smsLogs.length > 20) state.smsLogs.pop();
  const logEl = document.getElementById("aiSmsLogBox");
  if (logEl) logEl.innerHTML = state.smsLogs.map(l => `<div>📩 ${l}</div>`).join("");

  if (ADMIN_CONFIG.telegramBotToken && ADMIN_CONFIG.adminChatId) {
    const text = `🏗️ STROY MAGNATE AI SMS:\n${msg}\n🏢 Firma: ${state.flag} ${state.company}\n💰 Kapital: ${fmt(state.totalEarned)}`;
    fetch(`https://api.telegram.org/bot${ADMIN_CONFIG.telegramBotToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: ADMIN_CONFIG.adminChatId, text })
    }).catch(() => {});
  }
}

// MODUL 7 & 30: 8-TILLI STROY AI PRO JONLI CHAT & TEZKOR BUYRUQLAR
function openAIModal() {
  openModal("modalAI");
  const stEl = document.getElementById("aiCoreStatus");
  if (stEl) {
    stEl.innerHTML = `🧠 <b>Stroy AI v${state.aiLevel}.0 (Patch v2027.${state.aiPatchVer})</b> • 31 Modul Faol • Chegirma: -${Math.round((1 - getMultipliers().costDiscount) * 100)}% • Rejim: ${runtime.hardcoreMode ? "⚠️ HARDCORE ×1.5" : "✅ NORMAL"}`;
  }
  const logEl = document.getElementById("aiSmsLogBox");
  if (logEl) logEl.innerHTML = (state.smsLogs.length ? state.smsLogs : ["📩 AI barcha 31 modulni muvaffaqiyatli ishga tushirdi."]).map(l => `<div>${l}</div>`).join("");
}

function sendAIPrompt(preset) {
  const inp = document.getElementById("aiChatInput");
  const q = (preset || (inp ? inp.value : "")).trim();
  if (!q) return;
  if (inp) inp.value = "";
  const box = document.getElementById("aiChatHistory");
  const low = q.toLowerCase();
  let reply = "";

  if (low.includes("aksiya") || low.includes("birja") || low.includes("stock")) {
    const best = [...STOCKS].sort((a, b) => (a.price / a.base) - (b.price / b.base))[0];
    reply = `📈 Tahlil: Hozir eng arzon aksiya — <b>${best.ico} ${best.name}</b> (${fmt(best.price)}). Uni olib +18% da sotish eng katta foyda beradi!`;
  } else if (low.includes("qur") || low.includes("tez") || low.includes("build")) {
    buildActiveFloor();
    reply = `🏗️ Buyruq bajarildi! Qurilish jarayoni tezlashtirildi (${state.projStep * 10}%).`;
  } else if (low.includes("tun") || low.includes("kun") || low.includes("night")) {
    toggleTheme();
    reply = `🌗 Rejim o'zgartirildi (${state.dark ? "Tungi Neon" : "Kunduzgi"}).`;
  } else if (low.includes("sms") || low.includes("hisobot")) {
    sendAdminSMSReport("Admin so'rovi bo'yicha jonli diagnostika hisoboti yuborildi (31/31 modul sog'lom).");
    reply = `📲 Admin SMS-hisobot yuborildi va AI jurnaliga yozildi!`;
  } else {
    const hr = getHourlyIncome();
    const nextCard = VIP_CARDS[state.cardIndex + 1];
    reply = `🤖 <b>Stroy AI (${state.lang}):</b> Soatlik daromadingiz <b>${fmt(hr)}</b>. ${nextCard ? `Keyingi <b>${nextCard.name}</b> kartasiga o'tish uchun yana <b>${fmt(Math.max(0, nextCard.goal - state.totalEarned))}</b> kapital kerak.` : "Siz eng oliy IMPERATOR kartasidasiz!"}`;
  }

  if (box) {
    box.innerHTML += `<div style="margin-bottom:6px;text-align:right;"><span style="background:rgba(245,158,11,0.2);padding:5px 9px;border-radius:10px;display:inline-block;">${q}</span></div>`;
    box.innerHTML += `<div style="margin-bottom:8px;"><span style="background:rgba(56,189,248,0.16);padding:6px 10px;border-radius:10px;display:inline-block;">${reply}</span></div>`;
    box.scrollTop = box.scrollHeight;
  }
}

function upgradeAILevel() {
  const cost = 5000 * Math.pow(3.2, state.aiLevel - 1);
  if (state.balance < cost) return showToast(`AI Upgrade uchun ${fmt(cost)} kerak!`);
  state.balance -= cost;
  state.aiLevel += 1;
  playSpatialSound("victory");
  showToast(`🧬 Stroy AI v${state.aiLevel}.0 ga ko'tarildi!`);
  openAIModal(); updateUI(); saveState();
}

// SHAHRIM & 5 CHUQUR BO'LIMLI PROFIL + AI SINDIKAT
function renderShahrimSub() {
  const cont = document.getElementById("shahrimSubContent");
  if (!cont) return;
  const blds = getAllBuildings();
  if (runtime.subTab === "buildings") {
    const list = blds.filter(b => b.zone === runtime.zone || (runtime.zone === 6 && b.isAI));
    cont.innerHTML = `<div class="b-grid">${list.map(b => {
      const lv = state.levels[b.id] || 0;
      const active = state.activeProjId === b.id;
      const stepC = b.stepCost * Math.pow(1.45, lv) * getMultipliers().costDiscount;
      return `<div class="b-card ${active ? "active-proj" : ""}" onclick="selectProject('${b.id}')">
        <div class="b-art" style="font-size:30px;">${b.isAI ? "🛸" : "🏢"}</div>
        <div class="b-name">${b.name} <span style="color:var(--gold);">L${lv}</span></div>
        <div class="b-rent">+${fmt(b.rent * getMultipliers().totalRentMult)} / soat</div>
        <button class="b-act">${active ? "TANLANGAN (" + (state.projStep * 10) + "%)" : "QURISH • " + fmt(stepC)}</button>
      </div>`;
    }).join("")}</div>`;
  } else {
    const cCost = 2500 * Math.pow(2.4, state.contractors);
    const dCost = 18000 * Math.pow(3.1, state.directors);
    cont.innerHTML = `
      <div class="stock-row"><div><b>👷 Subpudrat Brigadasi (L${state.contractors})</b><div style="font-size:11px;color:var(--muted);">+20% klik daromadi</div></div><button class="pill-btn" onclick="hireStaff('c',${cCost})">${fmt(cCost)}</button></div>
      <div class="stock-row"><div><b>👔 Bosh Direktor & AI Menejer (L${state.directors})</b><div style="font-size:11px;color:var(--muted);">+25% barcha binolar ijarasi</div></div><button class="pill-btn" onclick="hireStaff('d',${dCost})">${fmt(dCost)}</button></div>`;
  }
}

function selectProject(id) {
  state.activeProjId = id;
  state.projStep = 0;
  rebuildDunyoBuilding(true);
  renderShahrimSub();
  updateUI();
}

function hireStaff(type, cost) {
  if (state.balance < cost) return showToast("Balans yetarli emas!");
  state.balance -= cost;
  if (type === "c") state.contractors += 1; else state.directors += 1;
  playSpatialSound("victory");
  renderShahrimSub(); updateUI(); saveState();
}

function renderProfileSub() {
  const cont = document.getElementById("profileSubContent");
  if (!cont) return;
  if (runtime.profTab === "shop") {
    cont.innerHTML = `
      <div class="stock-row"><div><b>🚫 Reklamasiz VIP + Oflayn ×2</b><div style="font-size:11px;color:var(--muted);">Majburiy reklamalar o'chadi</div></div><button class="pill-btn" onclick="state.noAds=true;saveState();renderProfileSub();showToast('VIP Reklamasiz rejim yoqildi!')">${state.noAds ? "✅ FAOL" : "$50,000"}</button></div>
      <div class="stock-row"><div><b>🤖 AI Auto-Quruvchi (${state.aiAuto ? "Yoqiq" : "O'chiq"})</b><div style="font-size:11px;color:var(--muted);">Avtomatik qavat quradi</div></div><button class="pill-btn" onclick="state.aiAuto=!state.aiAuto;saveState();renderProfileSub();updateUI()">${state.aiAuto ? "O'CHIRISH" : "YOQISH"}</button></div>
      <div class="stock-row"><div><b>📈 AI Quant Auto-Trader (${state.aiTrader ? "Yoqiq" : "O'chiq"})</b><div style="font-size:11px;color:var(--muted);">Birjada +18% foyda bilan sotadi</div></div><button class="pill-btn" onclick="state.aiTrader=!state.aiTrader;saveState();renderProfileSub()">${state.aiTrader ? "O'CHIRISH" : "YOQISH"}</button></div>`;
  } else if (runtime.profTab === "prestige") {
    const pGain = Math.floor(Math.sqrt(state.totalEarned / 1000000));
    cont.innerHTML = `
      <div class="portfolio-box" style="margin:0 0 10px;">
        <div style="font-size:12px;color:var(--muted);">Joriy Prestij Darajasi: <b>${state.prestige}</b> (+${state.prestige * 50}% doimiy bonus)</div>
        <button class="build-main-btn" style="margin-top:8px;" onclick="doPrestige(${pGain})">👑 PRESTIJ QILISH (+${pGain} ball)</button>
      </div>
      <div class="stock-row"><div><b>🌍 AI Sindikat & Kosmik Lift Mo'jizasi</b><div style="font-size:11px;color:var(--muted);">Jami hissa: ${fmt(state.syndicateContrib)}</div></div><span style="color:var(--gold);font-weight:900;">${Math.min(100, Math.floor(state.syndicateContrib / 100000))}%</span></div>`;
  } else if (runtime.profTab === "forbes" || runtime.profTab === "rating") {
    const board = [...AI_RIVALS.map(r => ({ name: `${r.flag} ${r.name}`, val: Math.max(25000, state.totalEarned * r.mult * 0.85) })), { name: `${state.flag} ${state.company} (SIZ)`, val: state.totalEarned, me: true }].sort((a, b) => b.val - a.val);
    cont.innerHTML = board.map((r, i) => `<div class="stock-row" style="${r.me ? "border-color:var(--gold);" : ""}"><div><b>#${i + 1} ${r.name}</b></div><div style="font-weight:900;color:var(--gold);">${fmt(r.val)}</div></div>`).join("");
  } else {
    const totalFloors = Object.values(state.levels).reduce((a, b) => a + b, 0);
    cont.innerHTML = `
      <div class="stock-row"><div><b>🏆 Jami Bitgan Binolar</b></div><b>${totalFloors} ta</b></div>
      <div class="stock-row"><div><b>👆 Jami Qurilish Kliklari</b></div><b>${state.clickCount}</b></div>
      <div class="stock-row"><div><b>📊 Birja Bitimlari</b></div><b>${state.tradeCount}</b></div>
      <div class="stock-row"><div><b>💎 VIP Kolleksiyalar</b></div><b>${state.ownedItems.length} / 24</b></div>`;
  }
}

function doPrestige(gain) {
  if (gain < 1) return showToast("Prestij uchun kamida $1.00M kapital kerak!");
  state.prestige += gain;
  state.balance = 5000; state.levels = { b1: 0 }; state.projStep = 0; state.activeProjId = "b1";
  rebuildDunyoBuilding(true); rebuildShahrimCity(); renderProfileSub(); updateUI(); saveState();
  showToast(`👑 Prestij amalga oshirildi! (+${gain} ball)`);
}

// ============================================================================
// UI YANGILASH, MODALLAR, SAQLASH VA O'YINNI ISHGA TUSHIRISH (initGame)
// ============================================================================
function updateUI() {
  const t = I18N[state.lang] || I18N.UZ;
  const card = VIP_CARDS[state.cardIndex] || VIP_CARDS[0];
  const nextCard = VIP_CARDS[state.cardIndex + 1];
  const blds = getAllBuildings();
  const proj = blds.find(b => b.id === state.activeProjId) || blds[0];
  const stepCost = proj.stepCost * Math.pow(1.45, state.levels[proj.id] || 0) * getMultipliers().costDiscount;

  document.getElementById("hdrFlag").textContent = state.flag;
  document.getElementById("hdrCompanyName").textContent = state.company;
  document.getElementById("hdrCardBadge").textContent = `${card.name} • ×${card.mult}`;
  document.getElementById("balanceDisplay").textContent = fmt(state.balance);
  document.getElementById("perClickDisplay").textContent = `+${fmt(getClickIncome())} ${t.perClick}`;
  document.getElementById("perHourDisplay").textContent = `+${fmt(getHourlyIncome())} ${t.perHour}`;

  if (nextCard) {
    document.getElementById("nextCardName").textContent = nextCard.name;
    document.getElementById("nextCardProgressText").textContent = `${fmt(state.totalEarned)} / ${fmt(nextCard.goal)}`;
    document.getElementById("nextCardBarFill").style.width = Math.min(100, (state.totalEarned / nextCard.goal) * 100) + "%";
  } else {
    document.getElementById("nextCardName").textContent = "MAKSIMAL IMPERATOR KARTA";
    document.getElementById("nextCardProgressText").textContent = fmt(state.totalEarned);
    document.getElementById("nextCardBarFill").style.width = "100%";
  }

  document.getElementById("activeProjectBadge").textContent = `${proj.name} • L${state.levels[proj.id] || 0}`;
  document.getElementById("buildPctText").textContent = `${state.projStep * 10}% (${state.projStep}/10 ${t.step})`;
  document.getElementById("buildBarFill").style.width = (state.projStep * 10) + "%";
  document.getElementById("buildBtnLabel").textContent = t.buildBtn;
  document.getElementById("buildCostText").textContent = fmt(stepCost);
  document.getElementById("aiAutoLabel").textContent = `${t.aiAuto}: ${state.aiAuto ? t.on : t.off}`;
  document.getElementById("tenderSummaryText").textContent = `🎯 Tender: ${runtime.tenderDone}/${runtime.tenderTarget} bino → +${fmt(runtime.tenderReward)}`;
  document.getElementById("profTitle").textContent = `${state.flag} ${state.company}`;
  document.getElementById("profSub").textContent = `${card.name} • AI v${state.aiLevel}.0 (Patch v2027.${state.aiPatchVer})`;
}

function switchTab(tab) {
  runtime.tab = tab;
  ["dunyo", "shahrim", "predmetlar", "birja", "profil"].forEach(k => {
    document.getElementById("view-" + k)?.classList.toggle("active", k === tab);
    document.getElementById("nav-" + k)?.classList.toggle("active", k === tab);
  });
  const canvas = document.getElementById("threeCanvas");
  const targetHost = document.getElementById(tab === "shahrim" ? "shahrimCanvasHost" : "dunyoCanvasHost");
  if (canvas && targetHost && canvas.parentElement !== targetHost) {
    targetHost.insertBefore(canvas, targetHost.firstChild);
  }
  if (dunyoGroup && shahrimGroup) {
    dunyoGroup.visible = (tab !== "shahrim");
    shahrimGroup.visible = (tab === "shahrim");
  }
  resizeThreeCanvas();
  if (tab === "shahrim") renderShahrimSub();
  if (tab === "predmetlar") renderCollections();
  if (tab === "birja") renderBirja();
  if (tab === "profil") renderProfileSub();
}

function setZone(z) { runtime.zone = z; document.querySelectorAll(".zone-pill").forEach((el, i) => el.classList.toggle("active", i + 1 === z)); renderShahrimSub(); }
function setSubTab(st) { runtime.subTab = st; document.getElementById("subTabBld")?.classList.toggle("active", st === "buildings"); document.getElementById("subTabStaff")?.classList.toggle("active", st === "staff"); renderShahrimSub(); }
function setProfileTab(pt) { runtime.profTab = pt; ["shop", "prestige", "forbes", "rating", "ach"].forEach(k => document.getElementById("pTab_" + k)?.classList.toggle("active", k === pt)); renderProfileSub(); }
function toggleAIAuto() { state.aiAuto = !state.aiAuto; updateUI(); saveState(); showToast(state.aiAuto ? "🤖 AI Auto-Quruvchi yoqildi!" : "🤖 AI Auto-Quruvchi o'chirildi"); }
function toggleTheme() { state.dark = !state.dark; applyVipTheme(); saveState(); }
function toggleSound() { state.sound = !state.sound; document.getElementById("soundBtn").textContent = state.sound ? "🔊" : "🔇"; saveState(); }
function openModal(id) { document.getElementById(id)?.classList.add("open"); }
function closeModal(id) { document.getElementById(id)?.classList.remove("open"); }

function cycleLanguage() {
  const langs = Object.keys(I18N);
  state.lang = langs[(langs.indexOf(state.lang) + 1) % langs.length];
  document.getElementById("langBtn").textContent = state.lang;
  const t = I18N[state.lang];
  ["dunyo", "shahrim", "predmetlar", "birja", "profil"].forEach(k => { const el = document.getElementById("navLbl_" + k); if (el) el.textContent = t[k]; });
  updateUI(); saveState();
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg; el.classList.add("show");
  clearTimeout(runtime.toastT);
  runtime.toastT = setTimeout(() => el.classList.remove("show"), 2600);
}

function spawnHologramVFX(text) {
  const host = document.getElementById("dunyoCanvasHost");
  if (!host) return;
  const d = document.createElement("div");
  d.className = "holo-float"; d.textContent = text;
  d.style.left = (35 + Math.random() * 30) + "%"; d.style.top = "42%";
  host.appendChild(d);
  setTimeout(() => d.remove(), 1150);
}

function spinLuckyWheel() {
  if (Date.now() - state.lastWheel < 300000) return showToast("Omad charxi har 5 daqiqada 1 marta!");
  state.lastWheel = Date.now();
  const rw = Math.max(2500, getHourlyIncome() * 0.6);
  state.balance += rw; state.totalEarned += rw;
  playSpatialSound("victory"); closeModal("modalWheel");
  showToast(`🎡 Omad Charxi yutug'i: +${fmt(rw)}!`);
  updateUI(); saveState();
}

function claimDailyBonus() {
  if (Date.now() - state.lastDaily < 86400000) return showToast("Bugungi bonus olingan!");
  state.lastDaily = Date.now();
  const rw = Math.max(5000, getHourlyIncome() * state.dailyDay);
  state.balance += rw; state.totalEarned += rw;
  state.dailyDay = (state.dailyDay % 7) + 1;
  playSpatialSound("victory"); closeModal("modalDaily");
  showToast(`🎁 Kunlik bonus olindi: +${fmt(rw)}!`);
  updateUI(); saveState();
}

function completeRegistration() {
  const nm = document.getElementById("regCompanyInput")?.value.trim();
  if (nm) state.company = nm;
  state.registered = true;
  document.getElementById("regOverlay")?.classList.remove("open");
  saveState(); updateUI();
  sendAdminSMSReport(`🆕 Yangi o'yinchi ro'yxatdan o'tdi: ${state.flag} ${state.company}`);
}

function saveState() {
  try { state.lastSave = Date.now(); localStorage.setItem(SAVE_KEY, JSON.stringify(state)); } catch (e) {}
}

function loadState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) Object.assign(state, JSON.parse(raw));
  } catch (e) {}
}

function initGame() {
  loadState();
  applyVipTheme();
  document.getElementById("langBtn").textContent = state.lang;
  document.getElementById("soundBtn").textContent = state.sound ? "🔊" : "🔇";

  // MODUL 22: OFFLINE IMPERIYA BOSHQARUVCHISI
  const offlineSec = Math.min(28800, Math.max(0, (Date.now() - (state.lastSave || Date.now())) / 1000));
  if (offlineSec > 30) {
    const offEarn = (getHourlyIncome() / 3600) * offlineSec;
    state.balance += offEarn; state.totalEarned += offEarn;
    setTimeout(() => showToast(`🤖 Oflayn AI daromadi: +${fmt(offEarn)}!`), 4000);
  }

  // Flag & Logo tanlash tugmalarini ulash
  document.querySelectorAll("#flagPicker .pick-chip").forEach(el => {
    el.onclick = () => { document.querySelectorAll("#flagPicker .pick-chip").forEach(x => x.classList.remove("active")); el.classList.add("active"); state.flag = el.dataset.val; };
  });
  document.querySelectorAll("#logoPicker .pick-chip").forEach(el => {
    el.onclick = () => { document.querySelectorAll("#logoPicker .pick-chip").forEach(x => x.classList.remove("active")); el.classList.add("active"); state.logo = el.dataset.val; };
  });

  initThreeEngine();
  updateUI();

  // 3.5 soniyalik Zagruzka ekrani
  setTimeout(() => {
    const sp = document.getElementById("splashScreen");
    if (sp) { sp.style.opacity = "0"; setTimeout(() => sp.remove(), 600); }
    if (!state.registered) document.getElementById("regOverlay")?.classList.add("open");
  }, 3500);

  // 1 soniyalik Asosiy Game Loop + AI Self-Healing Watchdog
  setInterval(() => {
    const inc = getHourlyIncome() / 3600;
    state.balance += inc;
    state.totalEarned += inc;
    if (state.aiAuto) buildActiveFloor();
    checkDroneAdSchedule();
    updateUI();

    // MODUL 3: SELF-HEALING WATCHDOG (Qora ekran va NaN nazorati)
    if (!isFinite(state.balance) || isNaN(state.balance)) state.balance = 1000;
    const cvs = document.getElementById("threeCanvas");
    if (cvs && (cvs.width < 50 || cvs.height < 50)) resizeThreeCanvas();
  }, 1000);

  // 4 soniyalik Birja + AI Quant Auto-Trader
  setInterval(() => {
    STOCKS.forEach(st => {
      const chg = (Math.random() - 0.485) * 0.08;
      st.price = Math.max(st.base * 0.35, Math.min(st.base * 3.5, st.price * (1 + chg)));
      st.hist.push(st.price); if (st.hist.length > 14) st.hist.shift();
    });
    runAIQuantTrader();
    if (runtime.tab === "birja") renderBirja();
    if (document.getElementById("modalStock")?.classList.contains("open")) updateStockModal();
  }, 4000);

  // 45 soniyalik AI Bozor Yangiliklari & Avto-Saqlash
  setInterval(() => { rotateAIWorldEvents(); saveState(); }, 45000);
}

window.addEventListener("DOMContentLoaded", initGame);

