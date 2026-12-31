<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Stroy Magnate PRO 7D • 2027 Edition</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    :root {
      --bg: #040711;
      --glass: rgba(16, 24, 44, 0.68);
      --glass-border: rgba(255, 255, 255, 0.14);
      --gold: #f59e0b;
      --gold-bright: #fde047;
      --emerald: #10b981;
      --cyan: #38bdf8;
      --purple: #a855f7;
      --text: #f8fafc;
      --muted: #94a3b8;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; user-select: none; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Segoe UI", Roboto, sans-serif;
      background: radial-gradient(circle at 50% -10%, #1d3566 0%, #070c1a 55%, #03050c 100%);
      color: var(--text);
      min-height: 100vh;
      overflow-x: hidden;
      padding-bottom: 114px;
      transition: background 0.6s ease;
    }
    body.day-theme {
      background: radial-gradient(circle at 50% -10%, #0284c7 0%, #1e3a8a 60%, #0f172a 100%);
    }

    /* 2027 LIQUID GLASS TOP HUD */
    .top-hud {
      display: flex; justify-content: space-between; align-items: center; gap: 6px;
      padding: 10px 12px 6px; position: relative; z-index: 25;
    }
    .user-glass {
      display: flex; align-items: center; gap: 7px;
      background: var(--glass); backdrop-filter: blur(18px); -webkit-backdrop-filter: blur(18px);
      border: 1px solid var(--glass-border); padding: 6px 12px; border-radius: 24px;
      font-size: 11px; font-weight: 800; box-shadow: 0 8px 20px rgba(0,0,0,0.4);
    }
    .hud-actions { display: flex; align-items: center; gap: 6px; }
    .glass-pill-btn {
      background: var(--glass); backdrop-filter: blur(16px); border: 1px solid var(--glass-border);
      color: var(--gold-bright); border-radius: 16px; padding: 5px 9px; font-size: 11px; font-weight: 800; cursor: pointer;
    }
    .lang-picker {
      background: var(--glass); backdrop-filter: blur(16px); border: 1px solid rgba(253,224,71,0.35);
      color: var(--gold-bright); border-radius: 16px; padding: 5px 9px; font-size: 11px; font-weight: 900; outline: none;
    }
    .lang-picker option { background: #0b1120; color: #fff; }

    /* NEXT-GEN HOLOGRAPHIC BANK CARD */
    .holo-card {
      margin: 4px 12px 10px; border-radius: 24px; padding: 15px 17px; position: relative; overflow: hidden;
      backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
      border: 1px solid rgba(253, 224, 71, 0.45);
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.7), inset 0 1px 1px rgba(255,255,255,0.3);
      transition: background 0.5s ease;
    }
    .holo-card::before {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(120deg, rgba(255,255,255,0.16) 0%, transparent 40%, rgba(56,189,248,0.12) 75%, rgba(253,224,71,0.18) 100%);
      pointer-events: none;
    }
    .card-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
    .chip-group { display: flex; align-items: center; gap: 8px; }
    .gold-chip { width: 34px; height: 23px; border-radius: 6px; background: linear-gradient(135deg, #fef08a, #d97706); border: 1px solid rgba(255,255,255,0.6); }
    .card-circles { display: flex; }
    .card-circles span { width: 18px; height: 18px; border-radius: 50%; }
    .card-circles span:first-child { background: #ef4444; opacity: 0.92; }
    .card-circles span:last-child { background: #f59e0b; margin-left: -7px; opacity: 0.92; }
    .status-tag {
      background: rgba(0,0,0,0.55); border: 1px solid rgba(253,224,71,0.5); color: var(--gold-bright);
      font-size: 10px; font-weight: 900; padding: 4px 11px; border-radius: 20px; letter-spacing: 0.5px;
    }
    .balance-main { font-size: 28px; font-weight: 900; color: #fff; font-variant-numeric: tabular-nums; text-shadow: 0 2px 12px rgba(0,0,0,0.5); }
    .balance-cents { font-size: 18px; color: var(--gold-bright); }
    .card-footer { display: flex; justify-content: space-between; align-items: flex-end; margin-top: 6px; }
    .income-stats { font-size: 11px; font-weight: 800; line-height: 1.45; }
    .income-stats .tap-v { color: #34d399; }
    .income-stats .hr-v { color: #38bdf8; }
    .tier-info { text-align: right; }
    .tier-name { font-size: 11px; font-weight: 900; color: var(--gold-bright); }
    .tier-tower { font-size: 10px; color: #cbd5e1; font-weight: 700; }
    .bar-bg { margin-top: 8px; height: 6px; background: rgba(0,0,0,0.5); border-radius: 8px; overflow: hidden; }
    .bar-fill { height: 100%; background: linear-gradient(90deg, #f59e0b, #fde047, #38bdf8); width: 0%; transition: width 0.25s; }
    .rebirth-cta {
      margin-top: 9px; width: 100%; border: none; border-radius: 12px; padding: 9px;
      background: linear-gradient(90deg, #f59e0b, #fde047); color: #000;
      font-size: 11px; font-weight: 900; cursor: pointer; display: none;
      box-shadow: 0 0 20px rgba(253,224,71,0.6);
    }

    /* PAGES */
    .tab-page { display: none; padding: 0 12px; }
    .tab-page.active { display: block; }

    .quick-row { display: flex; gap: 8px; margin-bottom: 10px; }
    .sq-glass {
      width: 44px; height: 44px; border-radius: 15px; background: var(--glass); backdrop-filter: blur(16px);
      border: 1px solid var(--glass-border); color: var(--gold-bright); font-size: 19px;
      display: flex; align-items: center; justify-content: center; cursor: pointer; position: relative;
    }
    .notif-dot { position: absolute; top: -3px; right: -3px; width: 10px; height: 10px; border-radius: 50%; background: #ef4444; border: 2px solid var(--bg); }
    .turbo-btn {
      flex: 1; height: 44px; border-radius: 15px; background: var(--glass); backdrop-filter: blur(16px);
      border: 1px solid rgba(253,224,71,0.45); color: var(--gold-bright); font-size: 12px; font-weight: 900;
      display: flex; align-items: center; justify-content: center; gap: 7px; cursor: pointer;
    }
    .turbo-btn.active { background: linear-gradient(90deg, #059669, #10b981); color: #fff; border-color: #6ee7b7; }

    /* 7D STAGE */
    .stage-7d {
      position: relative; height: 345px; border-radius: 26px; overflow: hidden; cursor: pointer;
      background: radial-gradient(circle at 50% 30%, #1e3b70 0%, #050914 90%);
      border: 1px solid rgba(56, 189, 248, 0.42);
      box-shadow: 0 20px 50px rgba(0,0,0,0.8), inset 0 0 45px rgba(56,189,248,0.16);
    }
    body.day-theme .stage-7d { background: radial-gradient(circle at 50% 20%, #38bdf8 0%, #1d4ed8 88%); }
    canvas { width: 100%; height: 100%; display: block; }
    .drone-badge {
      position: absolute; top: 12px; left: 12px; z-index: 15; display: flex; align-items: center; gap: 8px;
      background: rgba(8, 13, 26, 0.86); backdrop-filter: blur(14px);
      border: 1px solid rgba(253,224,71,0.7); padding: 6px 12px; border-radius: 28px; cursor: pointer;
    }
    .pulse-green { width: 9px; height: 9px; border-radius: 50%; background: #10b981; box-shadow: 0 0 12px #10b981; }
    .zone-chip {
      position: absolute; top: 12px; right: 12px; background: rgba(12, 19, 36, 0.85); backdrop-filter: blur(12px);
      border: 1px solid var(--glass-border); color: var(--gold-bright); font-size: 10px; font-weight: 900;
      padding: 6px 11px; border-radius: 16px; pointer-events: none;
    }
    .stage-hint {
      position: absolute; bottom: 10px; width: 100%; text-align: center; font-size: 10px; font-weight: 800;
      color: rgba(255,255,255,0.92); text-shadow: 0 2px 10px rgba(0,0,0,0.95); pointer-events: none;
    }
    .pop-money {
      position: absolute; font-weight: 900; font-size: 19px; color: #fde047;
      text-shadow: 0 2px 12px rgba(0,0,0,0.95); pointer-events: none; animation: popRise 0.85s ease-out forwards; z-index: 30;
    }
    @keyframes popRise { 0% { opacity: 1; transform: translateY(0) scale(1); } 100% { opacity: 0; transform: translateY(-78px) scale(1.18); } }

    .glass-panel {
      margin-top: 10px; background: var(--glass); backdrop-filter: blur(18px);
      border: 1px solid var(--glass-border); border-radius: 20px; padding: 13px 15px;
    }
    .sec-title { font-size: 14px; font-weight: 900; margin: 6px 0 10px; display: flex; justify-content: space-between; align-items: center; }
    .pill-row { display: flex; gap: 6px; margin-bottom: 10px; overflow-x: auto; padding-bottom: 2px; }
    .pill-tab {
      border: 1px solid var(--glass-border); background: var(--glass); backdrop-filter: blur(12px); color: var(--muted);
      padding: 7px 12px; border-radius: 14px; font-size: 11px; font-weight: 800; white-space: nowrap; cursor: pointer;
    }
    .pill-tab.active { background: rgba(245,158,11,0.24); border-color: var(--gold); color: var(--gold-bright); }

    .list-item {
      background: var(--glass); backdrop-filter: blur(14px); border: 1px solid var(--glass-border);
      border-radius: 18px; padding: 11px 13px; margin-bottom: 8px;
      display: flex; justify-content: space-between; align-items: center; gap: 10px;
    }
    .item-l { display: flex; align-items: center; gap: 10px; }
    .ico-box {
      width: 44px; height: 44px; border-radius: 14px; background: rgba(255,255,255,0.07);
      display: flex; align-items: center; justify-content: center; font-size: 21px; flex-shrink: 0;
    }
    .t-main { font-size: 13px; font-weight: 800; }
    .t-sub { font-size: 11px; color: var(--muted); margin-top: 2px; }
    .t-gain { font-size: 11px; color: #34d399; font-weight: 800; margin-top: 2px; }
    .cta-gold {
      border: none; border-radius: 13px; padding: 9px 12px; font-size: 11px; font-weight: 900;
      background: linear-gradient(90deg, #f59e0b, #eab308); color: #000; cursor: pointer; white-space: nowrap;
    }
    .cta-gold.done { background: rgba(16,185,129,0.2); color: #34d399; border: 1px solid rgba(16,185,129,0.45); }
    .cta-gold:disabled { background: rgba(30,41,59,0.75); color: #64748b; }

    /* TOWN & ARCHITECTURE CARDS */
    .town-viewport {
      background: radial-gradient(circle at 50% 25%, #1c396b 0%, #060c1a 90%);
      border: 1px solid rgba(56,189,248,0.42); border-radius: 22px; padding: 8px; margin-bottom: 10px;
    }
    #town7DCanvas { height: 255px; border-radius: 15px; }
    .town-bar { display: flex; justify-content: space-between; font-size: 11px; font-weight: 800; color: #cbd5e1; margin-top: 6px; padding: 0 4px; }
    .cards-2col { display: grid; grid-template-columns: repeat(2, 1fr); gap: 9px; margin-bottom: 12px; }
    .arch-card {
      background: var(--glass); backdrop-filter: blur(14px); border: 1px solid rgba(56,189,248,0.3);
      border-radius: 18px; padding: 10px; text-align: center;
    }
    .arch-preview { height: 78px; display: flex; align-items: center; justify-content: center; margin: 4px 0; }
    .lvl-pill { display: inline-block; font-size: 10px; font-weight: 900; background: rgba(56,189,248,0.2); color: #38bdf8; padding: 2px 9px; border-radius: 10px; }

    /* FLOATING DOCK NAV */
    .dock-nav {
      position: fixed; bottom: 32px; left: 10px; right: 10px; height: 66px;
      background: rgba(10, 16, 30, 0.86); backdrop-filter: blur(22px); -webkit-backdrop-filter: blur(22px);
      border: 1px solid rgba(255,255,255,0.15); border-radius: 24px;
      display: flex; justify-content: space-around; align-items: center; padding: 0 4px; z-index: 50;
      box-shadow: 0 12px 35px rgba(0,0,0,0.8);
    }
    .dock-btn {
      background: transparent; border: 1px solid transparent; color: var(--muted);
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3px;
      padding: 6px 8px; border-radius: 16px; cursor: pointer; min-width: 58px; transition: all 0.2s;
    }
    .dock-btn svg { width: 20px; height: 20px; stroke: currentColor; fill: none; stroke-width: 2.1; }
    .dock-btn span { font-size: 10px; font-weight: 800; }
    .dock-btn.active { color: var(--gold-bright); background: rgba(245,158,11,0.18); border-color: rgba(253,224,71,0.45); transform: translateY(-2px); }
    .dock-btn.w-center.active { background: linear-gradient(135deg, rgba(16,185,129,0.28), rgba(245,158,11,0.25)); border-color: #34d399; color: #6ee7b7; }

    .ad-footer {
      position: fixed; bottom: 0; left: 0; right: 0; height: 28px; background: #050811;
      border-top: 1px solid rgba(245,158,11,0.22); display: flex; align-items: center; justify-content: space-between;
      padding: 0 14px; font-size: 10px; z-index: 55;
    }
    .ad-badge { background: var(--gold); color: #000; font-weight: 900; padding: 1px 5px; border-radius: 4px; margin-right: 6px; }

    /* MODALS & TOAST */
    .modal-wrap { position: fixed; inset: 0; background: rgba(0,0,0,0.82); backdrop-filter: blur(8px); display: none; align-items: center; justify-content: center; padding: 16px; z-index: 100; }
    .modal-wrap.open { display: flex; }
    .modal-inner { width: 100%; max-width: 390px; background: #0f172a; border: 1px solid rgba(253,224,71,0.45); border-radius: 24px; padding: 18px; text-align: center; }
    .days-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 12px 0; }
    .d-cell { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 11px; padding: 7px 4px; font-size: 10px; }
    .d-cell.today { border-color: var(--gold-bright); background: rgba(245,158,11,0.22); }
    .d-cell.claimed { opacity: 0.5; border-color: #10b981; }
    .btn-close { width: 100%; padding: 10px; border-radius: 13px; border: none; background: rgba(255,255,255,0.1); color: #fff; font-weight: 800; margin-top: 8px; cursor: pointer; }

    .toast {
      position: fixed; top: 14px; left: 50%; transform: translateX(-50%) translateY(-80px);
      background: rgba(15,23,42,0.96); border: 1px solid var(--gold); color: #fff; padding: 9px 16px;
      border-radius: 22px; font-size: 12px; font-weight: 800; z-index: 200; transition: transform 0.3s ease; white-space: nowrap;
    }
    .toast.show { transform: translateX(-50%) translateY(0); }
  </style>
</head>
<body>

  <div id="toast" class="toast"></div>

  <!-- TOP HUD -->
  <div class="top-hud">
    <div class="user-glass">
      <span>🌐</span>
      <span id="playerName">Stroy Magnate</span>
    </div>
    <div class="hud-actions">
      <button class="glass-pill-btn" id="themeBtn" onclick="toggleTheme()">🌙</button>
      <button class="glass-pill-btn" id="soundBtn" onclick="toggleSound()">🔊</button>
      <select class="lang-picker" id="langSelect" onchange="setLang(this.value)">
        <option value="uz">🇺🇿 UZ</option>
        <option value="kz">🇰🇿 KZ</option>
        <option value="ru">🇷🇺 RU</option>
        <option value="en">🇬🇧 EN</option>
        <option value="tr">🇹🇷 TR</option>
        <option value="ar">🇦🇪 AR</option>
        <option value="zh">🇨🇳 ZH</option>
        <option value="es">🇪🇸 ES</option>
      </select>
    </div>
  </div>

  <!-- HOLOGRAPHIC VIP CARD -->
  <div class="holo-card" id="vipCard" style="background: linear-gradient(135deg, rgba(30,41,59,0.88), rgba(15,23,42,0.95));">
    <div class="card-header">
      <div class="chip-group">
        <div class="gold-chip"></div>
        <div class="card-circles"><span></span><span></span></div>
      </div>
      <div class="status-tag" id="roleBadge">SUBPODRYADCHIK</div>
    </div>
    <div class="balance-main" id="balanceDisplay">$1,500,000<span class="balance-cents">.00</span></div>
    <div class="card-footer">
      <div class="income-stats">
        <div class="tap-v" id="clickRateText">+$250.00K / klik</div>
        <div class="hr-v" id="hourRateText">+$180.00M / soat</div>
      </div>
      <div class="tier-info">
        <div class="tier-name" id="cardTierName">1. ODDIY USTA</div>
        <div class="tier-tower" id="cardLandmarkLbl">Nest One • 266.5m</div>
      </div>
    </div>
    <div class="bar-bg"><div class="bar-fill" id="cardProgressFill"></div></div>
    <button class="rebirth-cta" id="rebirthBtn" onclick="upgradeToNextCardReset()"></button>
  </div>

  <!-- 1. DUNYO -->
  <div id="page-dunyo" class="tab-page active">
    <div class="quick-row">
      <button class="sq-glass" onclick="openDailyModal()">🎁<span class="notif-dot" id="dailyDot"></span></button>
      <button class="turbo-btn" id="boostBtn" onclick="activateBoost()"><span>▶</span> <span id="boostLabel">×2 DAROMAD (5 MIN)</span></button>
      <button class="sq-glass" onclick="openWheelModal()">🎡</button>
    </div>

    <div class="stage-7d" id="arenaBox" onclick="handleArenaClick(event)">
      <div class="drone-badge" onclick="event.stopPropagation(); triggerDroneReward();">
        <div class="pulse-green"></div>
        <div>
          <div style="font-size:9px; font-weight:900; color:var(--gold-bright);" id="droneHudTitle">7D INVESTOR DRONI</div>
          <div style="font-size:11px; font-weight:900; color:#38bdf8;" id="droneRewardText">▶ +$100.00M</div>
        </div>
      </div>
      <div class="zone-chip" id="arenaZoneBadge">🏡 ZONA 1</div>
      <canvas id="dunyo7DCanvas"></canvas>
      <div class="stage-hint" id="tapHintText">QURILISH MARKAZIGA BOSING • AYLANTIRING</div>
    </div>

    <div class="glass-panel">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <div style="font-size:13px; font-weight:900;" id="activeProjName">Zamonaviy Kottej (L1)</div>
        <div style="font-size:12px; font-weight:900; color:var(--gold);" id="activeProjFloor">0 / 4 qavat</div>
      </div>
      <div class="bar-bg" style="height:8px; margin-bottom:10px;"><div class="bar-fill" id="activeProjFill" style="background:linear-gradient(90deg,#10b981,#34d399);"></div></div>
      <button class="cta-gold" style="width:100%; padding:11px; font-size:13px;" id="buildFloorBtn" onclick="buildNextFloor()">QAVAT QURISH</button>
    </div>
  </div>

  <!-- 2. SHAHRIM -->
  <div id="page-shahrim" class="tab-page">
    <div class="sec-title">
      <span id="secTownTitle">🏙 Mening Shaharcham (7D)</span>
      <span style="font-size:12px; color:#34d399;" id="townRentHeader">+$0.00</span>
    </div>

    <div class="pill-row" id="districtTabs"></div>

    <div class="town-viewport">
      <canvas id="town7DCanvas"></canvas>
      <div class="town-bar">
        <span id="townCountText">Binolar: 0</span>
        <span id="townZoneNameText">🏡 1. Xususiy Sektor</span>
      </div>
    </div>

    <div class="pill-row">
      <button class="pill-tab active" id="sub-houses-btn" onclick="switchCitySub('houses', this)">🏠 Binolar (∞)</button>
      <button class="pill-tab" id="sub-pudrat-btn" onclick="switchCitySub('pudrat', this)">🤝 Pudrat (∞)</button>
      <button class="pill-tab" id="sub-infra-btn" onclick="switchCitySub('infra', this)">🏛 Infratuzilma</button>
    </div>

    <div id="city-sub-houses"></div>
    <div id="city-sub-pudrat" style="display:none;"></div>
    <div id="city-sub-infra" style="display:none;"></div>
  </div>

  <!-- 3. PREDMETLAR -->
  <div id="page-garaj" class="tab-page">
    <div class="sec-title">
      <span id="secGarageTitle">🎛 Predmetlar & VIP Kartalar</span>
      <span style="font-size:12px; color:var(--gold);" id="trophyCountText">0 / 9</span>
    </div>
    <div class="pill-row">
      <button class="pill-tab active" id="sub-cards-btn" onclick="switchGarageSub('cards', this)">💳 VIP Kartalar</button>
      <button class="pill-tab" id="sub-veh-btn" onclick="switchGarageSub('vehicles', this)">🏎 Transport</button>
      <button class="pill-tab" id="sub-lux-btn" onclick="switchGarageSub('luxury', this)">⌚ Meros</button>
    </div>
    <div id="garage-sub-cards"></div>
    <div id="garage-sub-vehicles" style="display:none;"></div>
    <div id="garage-sub-luxury" style="display:none;"></div>
  </div>

  <!-- 4. BIRJA -->
  <div id="page-birja" class="tab-page">
    <div class="sec-title">
      <span id="secStockTitle">📈 Global Qurilish Birjasi</span>
      <span style="font-size:11px; color:#34d399;">LIVE 3s</span>
    </div>
    <div id="stocksList"></div>
  </div>

  <!-- 5. PROFIL -->
  <div id="page-profil" class="tab-page">
    <div class="sec-title">
      <span id="secProfTitle">👤 Profil — Imperiya</span>
      <span style="font-size:12px; color:var(--gold);" id="prestigeBadge">VIP: #1</span>
    </div>

    <div class="list-item" style="border-color: rgba(56,189,248,0.4);">
      <div class="item-l">
        <div class="ico-box">🤝</div>
        <div>
          <div class="t-main" id="refTitle">Do‘stlarni Taklif Qilish (+5%)</div>
          <div class="t-sub" id="refCountText">0 • +$50.00M</div>
        </div>
      </div>
      <button class="cta-gold" id="refBtn" onclick="inviteFriend()">Taklif</button>
    </div>

    <div class="glass-panel" style="margin-bottom:12px;">
      <div style="font-size:13px; font-weight:900; color:var(--gold); margin-bottom:8px;" id="statHeader">📊 Statistika</div>
      <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:5px;">
        <span style="color:var(--muted);" id="statTurnLbl">Oborot:</span>
        <span style="font-weight:900;" id="statTurnover">$1.50M</span>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:12px; margin-bottom:5px;">
        <span style="color:var(--muted);" id="statCardLbl">VIP Karta:</span>
        <span style="font-weight:900; color:var(--gold-bright);" id="statCardName">1. ODDIY USTA</span>
      </div>
      <div style="display:flex; justify-content:space-between; font-size:12px;">
        <span style="color:var(--muted);" id="statTapLbl">Bosishlar:</span>
        <span style="font-weight:900;" id="statTapCount">0</span>
      </div>
    </div>

    <div class="sec-title">
      <span>🏆 Forbes Global 100</span>
      <span style="font-size:11px; color:#38bdf8;">7D ›</span>
    </div>
    <div id="leaderboardList"></div>
  </div>

  <!-- FLOATING DOCK -->
  <nav class="dock-nav">
    <button class="dock-btn" id="nav-profil" onclick="switchTab('profil')">
      <svg viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
      <span id="lbl-profil">Profil</span>
    </button>
    <button class="dock-btn" id="nav-garaj" onclick="switchTab('garaj')">
      <svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>
      <span id="lbl-garaj">Predmetlar</span>
    </button>
    <button class="dock-btn w-center active" id="nav-dunyo" onclick="switchTab('dunyo')">
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8M11.5 3a17 17 0 0 0 0 18M12.5 3a17 17 0 0 1 0 18"/></svg>
      <span id="lbl-dunyo">Dunyo</span>
    </button>
    <button class="dock-btn" id="nav-shahrim" onclick="switchTab('shahrim')">
      <svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4"/></svg>
      <span id="lbl-shahrim">Shahrim</span>
    </button>
    <button class="dock-btn" id="nav-birja" onclick="switchTab('birja')">
      <svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
      <span id="lbl-birja">Birja</span>
    </button>
  </nav>

  <div class="ad-footer" onclick="triggerDroneReward()">
    <div><span class="ad-badge">AD</span><span>StroyDoc AI PRO • 2027 Cloud</span></div>
    <span style="color:var(--gold-bright); font-weight:900;">VIP ›</span>
  </div>

  <!-- MODALS -->
  <div class="modal-wrap" id="dailyModal">
    <div class="modal-inner">
      <div style="font-size:17px; font-weight:900; color:var(--gold-bright);" id="dailyModalTitle">🎁 7 Kunlik Bonus</div>
      <div class="days-grid" id="dailyDaysGrid"></div>
      <button class="cta-gold" style="width:100%; padding:11px;" id="claimDailyBtn" onclick="claimDailyBonus()">OLISH</button>
      <button class="btn-close" id="closeDailyBtn" onclick="closeModal('dailyModal')">Yopish</button>
    </div>
  </div>

  <div class="modal-wrap" id="wheelModal">
    <div class="modal-inner">
      <div style="font-size:17px; font-weight:900; color:var(--gold-bright);" id="wheelModalTitle">🎡 Omad Charxpalagi</div>
      <div style="font-size:52px; margin:12px 0;">🎡</div>
      <button class="cta-gold" style="width:100%; padding:11px;" id="spinWheelBtn" onclick="spinLuckyWheel()">▶ AYLANTIRISH</button>
      <button class="btn-close" id="closeWheelBtn" onclick="closeModal('wheelModal')">Yopish</button>
    </div>
  </div>

  <!-- 2-FAYL: 7D ARXITEKTURA VA O'YIN MANTIQI -->
  <script src="engine7d.js"></script>
</body>
</html>
const tg = window.Telegram && window.Telegram.WebApp;
if (tg) { tg.ready(); tg.expand(); }

// ==================== WEB AUDIO + HAPTIC ENGINE ====================
let soundOn = true;
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playTone(freq, dur = 0.08, type = "sine") {
  if (!soundOn) return;
  try {
    if (!audioCtx) audioCtx = new AudioCtx();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + dur);
  } catch (e) {}
}

function haptic(style = "light") {
  try {
    if (tg && tg.HapticFeedback) tg.HapticFeedback.impactOccurred(style);
    else if (navigator.vibrate) navigator.vibrate(15);
  } catch (e) {}
}

function toggleSound() {
  soundOn = !soundOn;
  document.getElementById("soundBtn").textContent = soundOn ? "🔊" : "🔇";
}

function toggleTheme() {
  document.body.classList.toggle("day-theme");
  document.getElementById("themeBtn").textContent = document.body.classList.contains("day-theme") ? "☀️" : "🌙";
}

// ==================== 8-LANGUAGE DICTIONARY ====================
const I18N = {
  uz: {
    profil: "Profil", garaj: "Predmetlar", dunyo: "Dunyo", shahrim: "Shahrim", birja: "Birja",
    hint: "QURILISH MARKAZIGA BOSING • AYLANTIRING", boost: "×2 DAROMAD (5 MIN)", boostActive: "🔥 ×2 FAOL",
    drone: "7D INVESTOR DRONI", buildFloor: "QAVAT QURISH", floorUnit: "qavat",
    townTitle: "🏙 Mening Shaharcham (7D)", rent: "Ijara", buildings: "Binolar",
    subHouses: "🏠 Binolar (∞)", subPudrat: "🤝 Pudrat (∞)", subInfra: "🏛 Infratuzilma",
    lvl: "Daraja", upgrade: "Qurish / Oshirish", hour: "soat", click: "klik",
    garageTitle: "🎛 Predmetlar & VIP Kartalar", subCards: "💳 VIP Kartalar", subVeh: "🏎 Transport", subLux: "⌚ Meros",
    activeCard: "AKTIV ✔", openedCard: "O‘tilgan ✔", lockedCard: "Keyingi", inGarage: "Meros ✔",
    resetReady: "⚡ YANGI KARTA TAYYOR! NOLDAN BOSHLASH (×{m})",
    stockTitle: "📈 Global Qurilish Birjasi", portfolio: "Portfel", buy10: "+10 Olish", sell10: "-10 Sotish",
    profTitle: "👤 Profil — Imperiya", inviteTitle: "Do‘stlarni Taklif Qilish (+5%)", inviteBtn: "Taklif",
    statHeader: "📊 Statistika", statTurn: "Oborot:", statCard: "VIP Karta:", statTap: "Bosishlar:",
    dailyTitle: "🎁 7 Kunlik Bonus", claim: "OLISH", close: "Yopish", wheelTitle: "🎡 Omad Charxpalagi", spin: "▶ AYLANTIRISH",
    noMoney: "❌ Mablag‘ yetarli emas!", unlockZone: "Zonani Ochish",
    roles: ["SUBPODRYADCHIK", "KATTA SUBPODRYADCHI", "GENPODRYADCHIK", "XOLDING RAHBARI", "XALQARO DEVELOPER", "DUNYO MAGNATI"],
    cards: ["1. ODDIY USTA", "2. TAJRIBALI PRORAB", "3. BOSH MUHANDIS", "4. QURILISH DIREKTORI", "5. SHAHAR MAGNATI", "6. IMPERATOR • QORA KARTA"],
    zones: ["🏡 1. Xususiy Sektor", "🏢 2. Turar-Joy & Ta’lim", "🏨 3. Kurort & Mehmonxona", "🛍️ 4. Savdo & Ekspo", "🏙️ 5. Osmono‘par Siti", "🚀 6. Kelajak & Kosmos ∞"]
  },
  kz: {
    profil: "Профиль", garaj: "Заттар", dunyo: "Әлем", shahrim: "Қалашығым", birja: "Биржа",
    hint: "ҚҰРЫЛЫС ОРТАЛЫҒЫНА БАСЫҢЫЗ • БҰРАҢЫЗ", boost: "×2 ТАБЫС (5 МИН)", boostActive: "🔥 ×2 БЕЛСЕНДІ",
    drone: "7D ИНВЕСТОР ДРОНЫ", buildFloor: "ҚАБАТ САЛУ", floorUnit: "қабат",
    townTitle: "🏙 Менің Қалашығым (7D)", rent: "Жалдау", buildings: "Ғимараттар",
    subHouses: "🏠 Ғимараттар (∞)", subPudrat: "🤝 Мердігерлік (∞)", subInfra: "🏛 Инфрақұрылым",
    lvl: "Деңгей", upgrade: "Салу / Көтеру", hour: "сағ", click: "клик",
    garageTitle: "🎛 Заттар & VIP Карталар", subCards: "💳 VIP Карталар", subVeh: "🏎 Көліктер", subLux: "⌚ Мұра",
    activeCard: "БЕЛСЕНДІ ✔", openedCard: "Өтілген ✔", lockedCard: "Келесі", inGarage: "Мұра ✔",
    resetReady: "⚡ ЖАҢА КАРТА ДАЙЫН! НӨЛДЕН БАСТАУ (×{m})",
    stockTitle: "📈 Жаһандық Құрылыс Биржасы", portfolio: "Портфель", buy10: "+10 Алу", sell10: "-10 Сату",
    profTitle: "👤 Профиль — Империя", inviteTitle: "Достарды Шақыру (+5%)", inviteBtn: "Шақыру",
    statHeader: "📊 Статистика", statTurn: "Айналым:", statCard: "VIP Карта:", statTap: "Басу саны:",
    dailyTitle: "🎁 7 Күндік Бонус", claim: "АЛУ", close: "Жабу", wheelTitle: "🎡 Сәттілік Дөңгелегі", spin: "▶ АЙНАЛДЫРУ",
    noMoney: "❌ Қаражат жеткіліксіз!", unlockZone: "Аймақты Ашу",
    roles: ["СУБМЕРДІГЕР", "АҒА СУБМЕРДІГЕР", "БАС МЕРДІГЕР", "ХОЛДИНГ БАСШЫСЫ", "ХАЛЫҚАРАЛЫҚ ДЕВЕЛОПЕР", "ӘЛЕМ МАГНАТЫ"],
    cards: ["1. ҚАРАПАЙЫМ ШЕБЕР", "2. ТӘЖІРИБЕЛІ ПРОРАБ", "3. БАС ИНЖЕНЕР", "4. ҚҰРЫЛЫС ДИРЕКТОРЫ", "5. ҚАЛА МАГНАТЫ", "6. ИМПЕРАТОР • ҚАРА КАРТА"],
    zones: ["🏡 1. Жеке Сектор", "🏢 2. Тұрғын Үй & Білім", "🏨 3. Курорт & Қонақүй", "🛍️ 4. Сауда & Экспо", "🏙️ 5. Зәулім Мұнаралар", "🚀 6. Болашақ & Ғарыш ∞"]
  },
  ru: {
    profil: "Профиль", garaj: "Предметы", dunyo: "Мир", shahrim: "Городок", birja: "Биржа",
    hint: "НАЖИМАЙТЕ НА СТРОЙКУ • ВРАЩАЙТЕ", boost: "×2 ДОХОД (5 МИН)", boostActive: "🔥 ×2 АКТИВНО",
    drone: "7D ДРОН ИНВЕСТОРА", buildFloor: "ПОСТРОИТЬ ЭТАЖ", floorUnit: "этаж",
    townTitle: "🏙 Мой Городок (7D)", rent: "Аренда", buildings: "Здания",
    subHouses: "🏠 Здания (∞)", subPudrat: "🤝 Подряд (∞)", subInfra: "🏛 Инфраструктура",
    lvl: "Уровень", upgrade: "Построить / Улучшить", hour: "час", click: "клик",
    garageTitle: "🎛 Предметы & VIP Карты", subCards: "💳 VIP Карты", subVeh: "🏎 Транспорт", subLux: "⌚ Наследие",
    activeCard: "АКТИВНА ✔", openedCard: "Пройдена ✔", lockedCard: "Далее", inGarage: "Наследие ✔",
    resetReady: "⚡ НОВАЯ КАРТА ГОТОВА! СТАРТ С НУЛЯ (×{m})",
    stockTitle: "📈 Глобальная Строй-Биржа", portfolio: "Портфель", buy10: "+10 Купить", sell10: "-10 Продать",
    profTitle: "👤 Профиль — Империя", inviteTitle: "Пригласить Друзей (+5%)", inviteBtn: "Пригласить",
    statHeader: "📊 Статистика", statTurn: "Оборот:", statCard: "VIP Карта:", statTap: "Нажатий:",
    dailyTitle: "🎁 7-Дневный Бонус", claim: "ЗАБРАТЬ", close: "Закрыть", wheelTitle: "🎡 Колесо Фортуны", spin: "▶ КРУТИТЬ",
    noMoney: "❌ Недостаточно средств!", unlockZone: "Открыть Зону",
    roles: ["СУБПОДРЯДЧИК", "СТАРШИЙ СУБПОДРЯДЧИК", "ГЕНПОДРЯДЧИК", "ГЛАВА ХОЛДИНГА", "МЕЖДУНАРОДНЫЙ ДЕВЕЛОПЕР", "МИРОВОЙ МАГНАТ"],
    cards: ["1. ОБЫЧНЫЙ МАСТЕР", "2. ОПЫТНЫЙ ПРОРАБ", "3. ГЛАВНЫЙ ИНЖЕНЕР", "4. ДИРЕКТОР СТРОЙКИ", "5. МАГНАТ ГОРОДА", "6. ИМПЕРАТОР • ЧЁРНАЯ КАРТА"],
    zones: ["🏡 1. Частный Сектор", "🏢 2. Жильё & Образование", "🏨 3. Курорт & Отели", "🛍️ 4. Торговля & Экспо", "🏙️ 5. Небоскрёбы Мира", "🚀 6. Будущее & Космос ∞"]
  },
  en: {
    profil: "Profile", garaj: "Items", dunyo: "World", shahrim: "My Town", birja: "Exchange",
    hint: "TAP TO BUILD & EARN • DRAG TO ROTATE", boost: "×2 INCOME (5 MIN)", boostActive: "🔥 ×2 ACTIVE",
    drone: "7D INVESTOR DRONE", buildFloor: "BUILD FLOOR", floorUnit: "floor",
    townTitle: "🏙 My 7D Town", rent: "Rent", buildings: "Buildings",
    subHouses: "🏠 Buildings (∞)", subPudrat: "🤝 Contracts (∞)", subInfra: "🏛 Infrastructure",
    lvl: "Level", upgrade: "Build / Upgrade", hour: "hr", click: "tap",
    garageTitle: "🎛 Items & VIP Cards", subCards: "💳 VIP Cards", subVeh: "🏎 Vehicles", subLux: "⌚ Legacy",
    activeCard: "ACTIVE ✔", openedCard: "Cleared ✔", lockedCard: "Next", inGarage: "Legacy ✔",
    resetReady: "⚡ NEW CARD READY! START FROM ZERO (×{m})",
    stockTitle: "📈 Global Construction Exchange", portfolio: "Portfolio", buy10: "+10 Buy", sell10: "-10 Sell",
    profTitle: "👤 Profile — Empire", inviteTitle: "Invite Friends (+5%)", inviteBtn: "Invite",
    statHeader: "📊 Statistics", statTurn: "Turnover:", statCard: "VIP Card:", statTap: "Taps:",
    dailyTitle: "🎁 7-Day Bonus", claim: "CLAIM", close: "Close", wheelTitle: "🎡 Lucky Wheel", spin: "▶ SPIN NOW",
    noMoney: "❌ Insufficient funds!", unlockZone: "Unlock Zone",
    roles: ["SUBCONTRACTOR", "SENIOR SUBCONTRACTOR", "GENERAL CONTRACTOR", "HOLDING CEO", "GLOBAL DEVELOPER", "WORLD TYCOON"],
    cards: ["1. MASTER BUILDER", "2. SITE FOREMAN", "3. CHIEF ENGINEER", "4. CONSTRUCTION DIRECTOR", "5. CITY TYCOON", "6. EMPEROR • BLACK CARD"],
    zones: ["🏡 1. Private Sector", "🏢 2. Residence & Edu", "🏨 3. Resort & Hotels", "🛍️ 4. Mall & Expo", "🏙️ 5. World Skyscrapers", "🚀 6. Future & Space ∞"]
  },
  tr: {
    profil: "Profil", garaj: "Eşyalar", dunyo: "Dünya", shahrim: "Şehrim", birja: "Borsa",
    hint: "İNŞA ETMEK İÇİN DOKUN • DÖNDÜR", boost: "×2 GELİR (5 DK)", boostActive: "🔥 ×2 AKTİF",
    drone: "7D YATIRIMCI DRONU", buildFloor: "KAT İNŞA ET", floorUnit: "kat",
    townTitle: "🏙 Benim 7D Şehrim", rent: "Kira", buildings: "Binalar",
    subHouses: "🏠 Binalar (∞)", subPudrat: "🤝 Taşeronluk (∞)", subInfra: "🏛 Altyapı",
    lvl: "Seviye", upgrade: "İnşa Et / Yükselt", hour: "saat", click: "tık",
    garageTitle: "🎛 Eşyalar & VIP Kartlar", subCards: "💳 VIP Kartlar", subVeh: "🏎 Araçlar", subLux: "⌚ Miras",
    activeCard: "AKTİF ✔", openedCard: "Geçildi ✔", lockedCard: "Sonraki", inGarage: "Miras ✔",
    resetReady: "⚡ YENİ KART HAZIR! SIFIRDAN BAŞLA (×{m})",
    stockTitle: "📈 Küresel İnşaat Borsası", portfolio: "Portföy", buy10: "+10 Al", sell10: "-10 Sat",
    profTitle: "👤 Profil — İmparatorluk", inviteTitle: "Arkadaş Davet Et (+%5)", inviteBtn: "Davet",
    statHeader: "📊 İstatistikler", statTurn: "Ciro:", statCard: "VIP Kart:", statTap: "Tıklama:",
    dailyTitle: "🎁 7 Günlük Bonus", claim: "AL", close: "Kapat", wheelTitle: "🎡 Şans Çarkı", spin: "▶ ÇEVİR",
    noMoney: "❌ Yetersiz bakiye!", unlockZone: "Bölgeyi Aç",
    roles: ["TAŞERON", "KIDEMLİ TAŞERON", "ANA MÜTEAHHİT", "HOLDİNG BAŞKANI", "KÜRESEL GELİŞTİRİCİ", "DÜNYA MAGNATI"],
    cards: ["1. USTA İNŞAATÇI", "2. ŞANTİYE ŞEFİ", "3. BAŞ MÜHENDİS", "4. İNŞAAT DİREKTÖRÜ", "5. ŞEHİR MAGNATI", "6. İMPARATOR • SİYAH KART"],
    zones: ["🏡 1. Özel Sektör", "🏢 2. Konut & Eğitim", "🏨 3. Tatil & Oteller", "🛍️ 4. AVM & Fuar", "🏙️ 5. Dünya Gökdelenleri", "🚀 6. Gelecek & Uzay ∞"]
  },
  ar: {
    profil: "الملف", garaj: "المقتنيات", dunyo: "العالم", shahrim: "مدينتي", birja: "البورصة",
    hint: "اضغط للبناء والربح • اسحب للتدوير", boost: "×2 دخل (5 دقائق)", boostActive: "🔥 ×2 نشط",
    drone: "درون المستثمر 7D", buildFloor: "بناء طابق", floorUnit: "طابق",
    townTitle: "🏙 مدينتي 7D", rent: "إيجار", buildings: "مباني",
    subHouses: "🏠 المباني (∞)", subPudrat: "🤝 المقاولات (∞)", subInfra: "🏛 البنية التحتية",
    lvl: "مستوى", upgrade: "بناء / ترقية", hour: "ساعة", click: "نقرة",
    garageTitle: "🎛 المقتنيات وبطاقات VIP", subCards: "💳 بطاقات VIP", subVeh: "🏎 المركبات", subLux: "⌚ الإرث",
    activeCard: "نشط ✔", openedCard: "مكتمل ✔", lockedCard: "التالي", inGarage: "إرث ✔",
    resetReady: "⚡ بطاقة جديدة جاهزة! ابدأ من الصفر (×{m})",
    stockTitle: "📈 بورصة البناء العالمية", portfolio: "المحفظة", buy10: "+10 شراء", sell10: "-10 بيع",
    profTitle: "👤 الملف — الإمبراطورية", inviteTitle: "دعوة الأصدقاء (+5%)", inviteBtn: "دعوة",
    statHeader: "📊 الإحصائيات", statTurn: "الدوران:", statCard: "بطاقة VIP:", statTap: "النقرات:",
    dailyTitle: "🎁 مكافأة 7 أيام", claim: "استلام", close: "إغلاق", wheelTitle: "🎡 عجلة الحظ", spin: "▶ تدوير",
    noMoney: "❌ رصيد غير كافٍ!", unlockZone: "فتح المنطقة",
    roles: ["مقاول باطن", "كبير مقاولي الباطن", "مقاول عام", "رئيس القابضة", "مطور عالمي", "قطب العالم"],
    cards: ["1. بناء محترف", "2. مشرف موقع", "3. كبير المهندسين", "4. مدير البناء", "5. قطب المدينة", "6. الإمبراطور • البطاقة السوداء"],
    zones: ["🏡 1. القطاع الخاص", "🏢 2. السكن والتعليم", "🏨 3. المنتجعات والفنادق", "🛍️ 4. المولات والمعارض", "🏙️ 5. ناطحات السحاب", "🚀 6. المستقبل والفضاء ∞"]
  },
  zh: {
    profil: "个人", garaj: "藏品", dunyo: "世界", shahrim: "我的城市", birja: "交易所",
    hint: "点击建造赚钱 • 拖动旋转", boost: "×2 收益 (5分钟)", boostActive: "🔥 ×2 激活中",
    drone: "7D 投资无人机", buildFloor: "建造楼层", floorUnit: "层",
    townTitle: "🏙 我的7D城市", rent: "租金", buildings: "建筑",
    subHouses: "🏠 建筑 (∞)", subPudrat: "🤝 工程承包 (∞)", subInfra: "🏛 基础设施",
    lvl: "等级", upgrade: "建造 / 升级", hour: "小时", click: "点击",
    garageTitle: "🎛 藏品与VIP卡", subCards: "💳 VIP卡", subVeh: "🏎 载具", subLux: "⌚ 遗产",
    activeCard: "当前 ✔", openedCard: "已通过 ✔", lockedCard: "下一级", inGarage: "遗产 ✔",
    resetReady: "⚡ 新卡已就绪！从零重新开始 (×{m})",
    stockTitle: "📈 全球建筑交易所", portfolio: "持仓", buy10: "+10 买入", sell10: "-10 卖出",
    profTitle: "👤 个人 — 帝国", inviteTitle: "邀请好友 (+5%)", inviteBtn: "邀请",
    statHeader: "📊 统计数据", statTurn: "营业额:", statCard: "VIP卡:", statTap: "点击次数:",
    dailyTitle: "🎁 7日签到奖励", claim: "领取", close: "关闭", wheelTitle: "🎡 幸运转盘", spin: "▶ 立即旋转",
    noMoney: "❌ 资金不足！", unlockZone: "解锁区域",
    roles: ["分包商", "高级分包商", "总承包商", "集团总裁", "国际开发商", "世界大亨"],
    cards: ["1. 建筑工匠", "2. 现场工长", "3. 总工程师", "4. 建设总监", "5. 城市大亨", "6. 帝国黑卡"],
    zones: ["🏡 1. 私人别墅区", "🏢 2. 住宅与教育", "🏨 3. 度假与酒店", "🛍️ 4. 商业与会展", "🏙️ 5. 世界摩天楼", "🚀 6. 未来与太空 ∞"]
  },
  es: {
    profil: "Perfil", garaj: "Objetos", dunyo: "Mundo", shahrim: "Ciudad", birja: "Bolsa",
    hint: "TOCA PARA CONSTRUIR • ARRASTRA PARA GIRAR", boost: "×2 INGRESOS (5 MIN)", boostActive: "🔥 ×2 ACTIVO",
    drone: "DRON INVERSOR 7D", buildFloor: "CONSTRUIR PISO", floorUnit: "piso",
    townTitle: "🏙 Mi Ciudad 7D", rent: "Renta", buildings: "Edificios",
    subHouses: "🏠 Edificios (∞)", subPudrat: "🤝 Contratos (∞)", subInfra: "🏛 Infraestructura",
    lvl: "Nivel", upgrade: "Construir / Mejorar", hour: "h", click: "clic",
    garageTitle: "🎛 Objetos y Tarjetas VIP", subCards: "💳 Tarjetas VIP", subVeh: "🏎 Vehículos", subLux: "⌚ Legado",
    activeCard: "ACTIVA ✔", openedCard: "Superada ✔", lockedCard: "Siguiente", inGarage: "Legado ✔",
    resetReady: "⚡ ¡NUEVA TARJETA LISTA! REINICIAR DE CERO (×{m})",
    stockTitle: "📈 Bolsa Global de Construcción", portfolio: "Cartera", buy10: "+10 Comprar", sell10: "-10 Vender",
    profTitle: "👤 Perfil — Imperio", inviteTitle: "Invitar Amigos (+5%)", inviteBtn: "Invitar",
    statHeader: "📊 Estadísticas", statTurn: "Volumen:", statCard: "Tarjeta VIP:", statTap: "Toques:",
    dailyTitle: "🎁 Bono de 7 Días", claim: "RECLAMAR", close: "Cerrar", wheelTitle: "🎡 Ruleta de la Suerte", spin: "▶ GIRAR",
    noMoney: "❌ ¡Fondos insuficientes!", unlockZone: "Desbloquear Zona",
    roles: ["SUBCONTRATISTA", "SUBCONTRATISTA SR.", "CONTRATISTA GENERAL", "CEO DE HOLDING", "DESARROLLADOR GLOBAL", "MAGNATE MUNDIAL"],
    cards: ["1. MAESTRO DE OBRA", "2. CAPATAZ", "3. INGENIERO JEFE", "4. DIRECTOR DE OBRA", "5. MAGNATE URBANO", "6. EMPERADOR • TARJETA NEGRA"],
    zones: ["🏡 1. Sector Privado", "🏢 2. Residencia y Edu", "🏨 3. Resort y Hoteles", "🛍️ 4. Mall y Expo", "🏙️ 5. Rascacielos Mundiales", "🚀 6. Futuro y Espacio ∞"]
  }
};

function T() { return I18N[state.lang] || I18N.uz; }

const SUFFIXES = ["", "K", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc", "Ud", "Dd", "Td"];

function formatMoney(num, showCents = false) {
  if (!isFinite(num)) return "$∞";
  if (num < 1e6) {
    if (showCents) {
      const p = num.toFixed(2).split(".");
      return "$" + Number(p[0]).toLocaleString("en-US") + `<span class="balance-cents">.${p[1]}</span>`;
    }
    return num >= 1e3 ? "$" + (num / 1e3).toFixed(2) + "K" : "$" + num.toFixed(2);
  }
  const tier = Math.min(SUFFIXES.length - 1, Math.floor(Math.log10(num) / 3));
  const scaled = num / Math.pow(1000, tier);
  if (showCents) {
    const p = scaled.toFixed(3).split(".");
    return "$" + p[0] + `<span class="balance-cents">.${p[1]}${SUFFIXES[tier]}</span>`;
  }
  return "$" + scaled.toFixed(2) + SUFFIXES[tier];
}

// ==================== 6 VIP CARDS + 10 WORLD TOWERS + INFINITE ====================
const VIP_CARDS = [
  { id: 0, req: 0, mult: 1, landmark: "Nest One • 266.5m", bg: "linear-gradient(135deg, rgba(30,41,59,0.9), rgba(15,23,42,0.96))" },
  { id: 1, req: 5e9, mult: 4, landmark: "Abu Dhabi Plaza (311m) & Çamlıca (369m)", bg: "linear-gradient(135deg, rgba(30,58,138,0.9), rgba(15,23,42,0.96))" },
  { id: 2, req: 2e13, mult: 20, landmark: "Lakhta Center (462m) & One WTC (541m)", bg: "linear-gradient(135deg, rgba(49,46,129,0.9), rgba(15,23,42,0.96))" },
  { id: 3, req: 8e16, mult: 120, landmark: "Abraj Al-Bait (601m) & Shanghai Tower (632m)", bg: "linear-gradient(135deg, rgba(88,28,135,0.9), rgba(15,23,42,0.96))" },
  { id: 4, req: 5e20, mult: 850, landmark: "Merdeka 118 (678.9m) & Burj Khalifa (828m)", bg: "linear-gradient(135deg, rgba(146,64,14,0.9), rgba(15,23,42,0.96))" },
  { id: 5, req: 3e24, mult: 6500, landmark: "Jeddah Tower (1,008m) & Mega-Tower #∞", bg: "linear-gradient(135deg, rgba(24,24,27,0.95), rgba(0,0,0,0.98))" }
];

// DISTINCT 7D ARCHITECTURAL SHAPES: cottage, poolvilla, campus, hotel, dome, tower, spire
const DISTRICTS = [
  {
    id: 0, unlockCost: 0,
    buildings: [
      { id: "villa", arch: "cottage", name: "Zamonaviy Kottej", baseCost: 2e6, rent: 1.5e7, h: 1.3, color: "#f59e0b" },
      { id: "townhouse", arch: "poolvilla", name: "Smart Villa & Hovuz", baseCost: 1.8e7, rent: 9.5e7, h: 1.5, color: "#38bdf8" }
    ]
  },
  {
    id: 1, unlockCost: 5e8,
    buildings: [
      { id: "school", arch: "campus", name: "Xalqaro Maktab", baseCost: 1.2e9, rent: 4.8e9, h: 1.8, color: "#3b82f6" },
      { id: "campus", arch: "campus", name: "Smart Residence & Campus", baseCost: 1.5e10, rent: 4.5e10, h: 2.1, color: "#60a5fa" }
    ]
  },
  {
    id: 2, unlockCost: 3e11,
    buildings: [
      { id: "hotel", arch: "hotel", name: "5★ Garden Hotel", baseCost: 8e11, rent: 2.4e12, h: 2.5, color: "#10b981" },
      { id: "burjalarab", arch: "spire", name: "Burj Al Arab Resort (321m)", baseCost: 9e12, rent: 2.2e13, h: 2.9, color: "#34d399" }
    ]
  },
  {
    id: 3, unlockCost: 1.5e14,
    buildings: [
      { id: "mall", arch: "dome", name: "Tashkent City Mall", baseCost: 4e14, rent: 1.1e15, h: 2.2, color: "#a855f7" },
      { id: "futuremuseum", arch: "dome", name: "Museum of the Future & Expo", baseCost: 5e15, rent: 1.2e16, h: 2.6, color: "#c084fc" }
    ]
  },
  {
    id: 4, unlockCost: 8e16,
    buildings: [
      { id: "nestone", arch: "tower", name: "Nest One & Stroy Magnat Tower (266.5m)", baseCost: 2e17, rent: 4.5e17, h: 3.1, color: "#fbbf24" },
      { id: "abudhabi", arch: "spire", name: "Abu Dhabi Plaza (311m) & Çamlıca (369m)", baseCost: 1.5e18, rent: 3.1e18, h: 3.4, color: "#38bdf8" },
      { id: "lakhta", arch: "spire", name: "Lakhta Center (462m) & One WTC (541m)", baseCost: 1.2e19, rent: 2.4e19, h: 3.7, color: "#60a5fa" },
      { id: "shanghai", arch: "tower", name: "Abraj Al-Bait (601m) & Shanghai Tower (632m)", baseCost: 9e19, rent: 1.7e20, h: 4.0, color: "#34d399" },
      { id: "burjkhalifa", arch: "spire", name: "Merdeka 118 (678.9m) & Burj Khalifa (828m)", baseCost: 7e20, rent: 1.3e21, h: 4.5, color: "#fde047" }
    ]
  },
  {
    id: 5, unlockCost: 5e21,
    buildings: [
      { id: "jeddah", arch: "spire", name: "Jeddah Tower (1,008m • 1 KM)", baseCost: 1.5e22, rent: 2.8e22, h: 4.9, color: "#f59e0b" },
      { id: "megainf", arch: "spire", name: "Mega-Tower #∞ (Orbital Skyscraper)", baseCost: 2e23, rent: 3.5e23, h: 5.3, color: "#ec4899" }
    ]
  }
];

const PUDRAT_JOBS = [
  { id: "brick", icon: "🧱", baseCost: 1.2e6, gain: 8.5e6 },
  { id: "mixer", icon: "🚛", baseCost: 5e8, gain: 2.5e9 },
  { id: "facade", icon: "🏢", baseCost: 2e11, gain: 8e11 },
  { id: "crane", icon: "🏗️", baseCost: 1e14, gain: 3.5e14 },
  { id: "plant", icon: "🏭", baseCost: 5e16, gain: 1.5e17 },
  { id: "orbital", icon: "🛰️", baseCost: 3e19, gain: 8e19 }
];

const INFRA_ITEMS = [
  { id: "park", icon: "🌳", cost: 2.5e7, bonus: 15 },
  { id: "solar", icon: "☀️", cost: 8e10, bonus: 30 },
  { id: "metro", icon: "🚇", cost: 4e14, bonus: 55 }
];

const VEHICLES = [
  { id: "bike", icon: "🏍️", cost: 4e6, gain: 1e7 },
  { id: "maybach", icon: "🚗", cost: 6e8, gain: 1.4e9 },
  { id: "bugatti", icon: "🏎️", cost: 3e11, gain: 6e11 },
  { id: "yacht", icon: "🛥️", cost: 1.5e14, gain: 2.8e14 },
  { id: "jet", icon: "🛩️", cost: 8e16, gain: 1.4e17 }
];

const LUXURY = [
  { id: "watch", icon: "⌚", cost: 2e7, gain: 4e7 },
  { id: "phone", icon: "📱", cost: 1.2e9, gain: 2.5e9 },
  { id: "ring", icon: "💍", cost: 9e11, gain: 1.8e12 },
  { id: "art", icon: "🗿", cost: 5e14, gain: 9e14 }
];

const STOCKS = [
  { id: "nvz", name: "Nvizia Tech", ticker: "NVZ", price: 350000, change: 8.4 },
  { id: "stc", name: "StroyCement", ticker: "STC", price: 420000, change: 11.2 },
  { id: "ema", name: "Emaar Global", ticker: "EMA", price: 680000, change: -3.5 },
  { id: "btc", name: "ByteCoin", ticker: "BTC", price: 950000, change: 15.6 }
];

const RIVALS = [
  { name: "Alisher Usmanov (UZ)", net: 8.5e22 },
  { name: "Emaar Burj Group (UAE)", net: 2.4e21 },
  { name: "Limak Holding (TR)", net: 4.2e18 },
  { name: "BI Group Astana (KZ)", net: 6.8e15 }
];

let state = {
  balance: 1500000.0,
  turnover: 1500000.0,
  taps: 0,
  cardIndex: 0,
  activeDistrict: 0,
  unlockedDistricts: { 0: true },
  buildingLevels: { villa: 1 },
  pudratLevels: {},
  infraOwned: {},
  ownedVehicles: {},
  legacyItems: {},
  stocksOwned: { nvz: 0, stc: 0, ema: 0, btc: 0 },
  activeProjIdx: 0,
  currentFloors: 0,
  boostUntil: 0,
  dailyDay: 1,
  dailyClaimed: false,
  referrals: 0,
  lang: "uz"
};

function loadGame() {
  try {
    const s = localStorage.getItem("stroy_magnate_2027_v8");
    if (s) state = { ...state, ...JSON.parse(s) };
    if (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) {
      document.getElementById("playerName").textContent = tg.initDataUnsafe.user.first_name;
    }
  } catch (e) {}
}

function saveGame() {
  try { localStorage.setItem("stroy_magnate_2027_v8", JSON.stringify(state)); } catch (e) {}
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2300);
}

// ==================== 7D ARCHITECTURAL SVG MINIATURE FOR CARDS ====================
function getArchSVG(arch, color) {
  if (arch === "cottage") {
    return `<svg width="86" height="72" viewBox="0 0 86 72">
      <polygon points="43,10 14,32 72,32" fill="${color}" stroke="#fff" stroke-width="1.2"/>
      <rect x="20" y="32" width="46" height="30" rx="3" fill="#1e3a8a" stroke="#38bdf8" stroke-width="1"/>
      <rect x="27" y="40" width="10" height="10" fill="#fde047"/><rect x="49" y="40" width="10" height="10" fill="#fde047"/>
      <rect x="38" y="47" width="10" height="15" fill="#f59e0b"/>
    </svg>`;
  }
  if (arch === "poolvilla") {
    return `<svg width="86" height="72" viewBox="0 0 86 72">
      <rect x="10" y="24" width="42" height="36" rx="4" fill="#1e40af" stroke="#60a5fa" stroke-width="1.2"/>
      <polygon points="31,10 8,24 54,24" fill="${color}"/>
      <rect x="16" y="32" width="12" height="10" fill="#fde047"/><rect x="34" y="32" width="12" height="10" fill="#fde047"/>
      <ellipse cx="66" cy="54" rx="15" ry="7" fill="#06b6d4" stroke="#67e8f9" stroke-width="1.5"/>
    </svg>`;
  }
  if (arch === "dome") {
    return `<svg width="86" height="72" viewBox="0 0 86 72">
      <path d="M18,34 A25,22 0 0,1 68,34 Z" fill="${color}" opacity="0.9" stroke="#fde047" stroke-width="1.2"/>
      <rect x="14" y="34" width="58" height="28" rx="4" fill="#1e1b4b" stroke="#c084fc" stroke-width="1.2"/>
      <rect x="22" y="42" width="42" height="12" rx="2" fill="#38bdf8" opacity="0.75"/>
    </svg>`;
  }
  if (arch === "hotel" || arch === "campus") {
    return `<svg width="86" height="72" viewBox="0 0 86 72">
      <rect x="16" y="16" width="54" height="48" rx="5" fill="#0f172a" stroke="${color}" stroke-width="1.5"/>
      <rect x="24" y="10" width="38" height="6" rx="2" fill="${color}"/>
      <rect x="23" y="23" width="40" height="5" fill="#fde047"/><rect x="23" y="33" width="40" height="5" fill="#38bdf8"/>
      <rect x="23" y="43" width="40" height="5" fill="#fde047"/><rect x="36" y="53" width="14" height="11" fill="${color}"/>
    </svg>`;
  }
  // spire / tower (Burj Khalifa, Jeddah, Shanghai, Nest One)
  return `<svg width="86" height="72" viewBox="0 0 86 72">
    <line x1="43" y1="2" x2="43" y2="14" stroke="#fde047" stroke-width="2.2"/>
    <polygon points="43,12 35,28 51,28" fill="${color}"/>
    <polygon points="33,28 53,28 57,46 29,46" fill="#1d4ed8" stroke="${color}" stroke-width="1.2"/>
    <polygon points="27,46 59,46 64,66 22,66" fill="#0f172a" stroke="#38bdf8" stroke-width="1.3"/>
    <line x1="36" y1="35" x2="50" y2="35" stroke="#fde047" stroke-width="2"/>
    <line x1="31" y1="54" x2="55" y2="54" stroke="#38bdf8" stroke-width="2.5"/>
  </svg>`;
}

// ==================== 7D MULTI-SHAPE ISOMETRIC ENGINE ====================
let sceneAngle = 0.62, isDragging = false, lastX = 0, spinBoost = 0, tick = 0;

function proj(x, y, z, cx, cy, sc, ang) {
  const c = Math.cos(ang), s = Math.sin(ang);
  const rx = x * c - z * s, rz = x * s + z * c;
  return { x: cx + (rx - rz) * 0.866 * sc, y: cy + (rx + rz) * 0.46 * sc - y * sc, d: rx + rz };
}

function drawBox7D(ctx, x, y, z, w, h, d, cTop, cLeft, cRight, cx, cy, sc, ang, glow = true) {
  const hw = w / 2, hd = d / 2;
  const p000 = proj(x - hw, y, z - hd, cx, cy, sc, ang), p100 = proj(x + hw, y, z - hd, cx, cy, sc, ang);
  const p101 = proj(x + hw, y, z + hd, cx, cy, sc, ang), p001 = proj(x - hw, y, z + hd, cx, cy, sc, ang);
  const p010 = proj(x - hw, y + h, z - hd, cx, cy, sc, ang), p110 = proj(x + hw, y + h, z - hd, cx, cy, sc, ang);
  const p111 = proj(x + hw, y + h, z + hd, cx, cy, sc, ang), p011 = proj(x - hw, y + h, z + hd, cx, cy, sc, ang);

  ctx.fillStyle = cLeft;
  ctx.beginPath(); ctx.moveTo(p001.x, p001.y); ctx.lineTo(p101.x, p101.y); ctx.lineTo(p111.x, p111.y); ctx.lineTo(p011.x, p011.y); ctx.closePath(); ctx.fill();

  ctx.fillStyle = cRight;
  ctx.beginPath(); ctx.moveTo(p101.x, p101.y); ctx.lineTo(p100.x, p100.y); ctx.lineTo(p110.x, p110.y); ctx.lineTo(p111.x, p111.y); ctx.closePath(); ctx.fill();

  ctx.fillStyle = cTop;
  ctx.beginPath(); ctx.moveTo(p010.x, p010.y); ctx.lineTo(p110.x, p110.y); ctx.lineTo(p111.x, p111.y); ctx.lineTo(p011.x, p011.y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.32)"; ctx.lineWidth = 1; ctx.stroke();

  if (glow && h > 0.45) {
    const fl = Math.max(2, Math.floor(h / 0.42));
    for (let f = 1; f < fl; f++) {
      const wy = y + (h * f) / fl;
      const a1 = proj(x - hw * 0.72, wy, z + hd, cx, cy, sc, ang), a2 = proj(x + hw * 0.72, wy, z + hd, cx, cy, sc, ang);
      ctx.strokeStyle = f % 2 === 0 ? "#fde047" : "#38bdf8"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke();
    }
  }
}

function drawPyramidRoof7D(ctx, x, y, z, w, h, d, c1, c2, cx, cy, sc, ang) {
  const hw = w / 2, hd = d / 2;
  const p0 = proj(x - hw, y, z + hd, cx, cy, sc, ang), p1 = proj(x + hw, y, z + hd, cx, cy, sc, ang);
  const p2 = proj(x + hw, y, z - hd, cx, cy, sc, ang), p3 = proj(x - hw, y, z - hd, cx, cy, sc, ang);
  const apex = proj(x, y + h, z, cx, cy, sc, ang);

  ctx.fillStyle = c1;
  ctx.beginPath(); ctx.moveTo(p0.x, p0.y); ctx.lineTo(p1.x, p1.y); ctx.lineTo(apex.x, apex.y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = c2;
  ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.lineTo(apex.x, apex.y); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.4)"; ctx.stroke();
}

function drawBuilding7D(ctx, o, cx, cy, sc, ang) {
  const cTop = o.built ? o.color : "#64748b";
  const cLeft = o.built ? "#1d4ed8" : "#334155";
  const cRight = o.built ? "#0f172a" : "#1e293b";

  if (o.arch === "cottage") {
    drawBox7D(ctx, o.x, 0.04, o.z, 1.45, o.h * 0.65, 1.35, cTop, cLeft, cRight, cx, cy, sc, ang, true);
    drawPyramidRoof7D(ctx, o.x, 0.04 + o.h * 0.65, o.z, 1.65, o.h * 0.45, 1.55, o.built ? "#f59e0b" : "#475569", o.built ? "#b45309" : "#334155", cx, cy, sc, ang);
  } else if (o.arch === "poolvilla") {
    drawBox7D(ctx, o.x - 0.25, 0.04, o.z, 1.25, o.h * 0.85, 1.35, cTop, cLeft, cRight, cx, cy, sc, ang, true);
    drawPyramidRoof7D(ctx, o.x - 0.25, 0.04 + o.h * 0.85, o.z, 1.4, 0.4, 1.5, "#38bdf8", "#0284c7", cx, cy, sc, ang);
    drawBox7D(ctx, o.x + 0.65, 0.04, o.z + 0.1, 0.65, 0.08, 1.1, "#22d3ee", "#0891b2", "#0e7490", cx, cy, sc, ang, false);
  } else if (o.arch === "dome") {
    drawBox7D(ctx, o.x, 0.04, o.z, 1.75, o.h * 0.72, 1.65, cTop, "#312e81", "#1e1b4b", cx, cy, sc, ang, true);
    drawPyramidRoof7D(ctx, o.x, 0.04 + o.h * 0.72, o.z, 1.4, o.h * 0.42, 1.4, "#fde047", "#a855f7", cx, cy, sc, ang);
  } else if (o.arch === "spire" || o.arch === "tower") {
    // 3-Tier Stepped Skyscraper + Glowing Spire (Burj Khalifa / Jeddah / Shanghai)
    drawBox7D(ctx, o.x, 0.04, o.z, 1.45, o.h * 0.45, 1.45, cTop, cLeft, cRight, cx, cy, sc, ang, true);
    drawBox7D(ctx, o.x, 0.04 + o.h * 0.45, o.z, 1.0, o.h * 0.35, 1.0, cTop, "#2563eb", "#1e3a8a", cx, cy, sc, ang, true);
    drawBox7D(ctx, o.x, 0.04 + o.h * 0.8, o.z, 0.58, o.h * 0.25, 0.58, "#fde047", "#38bdf8", "#0284c7", cx, cy, sc, ang, true);
    const sb = proj(o.x, 0.04 + o.h * 1.05, o.z, cx, cy, sc, ang);
    const st = proj(o.x, 0.04 + o.h * 1.32, o.z, cx, cy, sc, ang);
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(sb.x, sb.y); ctx.lineTo(st.x, st.y); ctx.stroke();
    ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(st.x, st.y, 3, 0, Math.PI * 2); ctx.fill();
  } else {
    drawBox7D(ctx, o.x, 0.04, o.z, 1.65, o.h, 1.4, cTop, cLeft, cRight, cx, cy, sc, ang, true);
  }

  const topY = o.arch === "spire" || o.arch === "tower" ? o.h * 1.38 : o.h * 1.15;
  const tp = proj(o.x, topY + 0.2, o.z, cx, cy, sc, ang);
  ctx.font = "bold 9px sans-serif";
  const tw = ctx.measureText(o.label).width + 10;
  ctx.fillStyle = "rgba(5, 9, 20, 0.88)";
  ctx.fillRect(tp.x - tw / 2, tp.y - 11, tw, 14);
  ctx.strokeStyle = "rgba(253, 224, 71, 0.7)"; ctx.strokeRect(tp.x - tw / 2, tp.y - 11, tw, 14);
  ctx.fillStyle = "#fde047"; ctx.textAlign = "center"; ctx.fillText(o.label, tp.x, tp.y - 1);
}

function renderScene7D(canvasId, isTown) {
  const c = document.getElementById(canvasId);
  if (!c) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const r = c.getBoundingClientRect();
  if (!r.width) return;
  if (c.width !== Math.round(r.width * dpr)) { c.width = Math.round(r.width * dpr); c.height = Math.round(r.height * dpr); }
  const ctx = c.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, r.width, r.height);

  const cx = r.width / 2, cy = isTown ? r.height * 0.67 : r.height * 0.64;
  const sc = isTown ? 23 : 26;
  const ang = isTown ? sceneAngle * 0.65 + 0.4 : sceneAngle;

  drawBox7D(ctx, 0, -0.35, 0, 8.0, 0.35, 8.0, "#142c52", "#0a162b", "#071020", cx, cy, sc, ang, false);
  drawBox7D(ctx, -2.1, 0.01, -2.1, 2.5, 0.04, 2.5, "#065f46", "#064e3b", "#022c22", cx, cy, sc, ang, false);
  drawBox7D(ctx, 2.1, 0.01, 2.1, 2.5, 0.04, 2.5, "#065f46", "#064e3b", "#022c22", cx, cy, sc, ang, false);
  drawBox7D(ctx, 0, 0.015, 0, 7.8, 0.03, 0.85, "#1e293b", "#0f172a", "#0f172a", cx, cy, sc, ang, false);
  drawBox7D(ctx, 0, 0.015, 0, 0.85, 0.03, 7.8, "#1e293b", "#0f172a", "#0f172a", cx, cy, sc, ang, false);

  const car = ((tick * 0.05) % 6.8) - 3.4;
  drawBox7D(ctx, car, 0.05, 0.18, 0.44, 0.18, 0.24, "#ef4444", "#b91c1c", "#7f1d1d", cx, cy, sc, ang, false);
  drawBox7D(ctx, -0.18, 0.05, -car, 0.24, 0.18, 0.44, "#38bdf8", "#0284c7", "#0369a1", cx, cy, sc, ang, false);

  const slots = [
    { x: -2.15, z: -2.05 }, { x: 2.15, z: -2.05 }, { x: -2.15, z: 2.05 }, { x: 2.15, z: 2.05 }, { x: 0, z: 0 }
  ];
  const dist = DISTRICTS[state.activeDistrict] || DISTRICTS[0];
  let objs = [];

  dist.buildings.forEach((b, idx) => {
    const sp = slots[idx % slots.length];
    const lvl = state.buildingLevels[b.id] || 0;
    const h = lvl > 0 ? b.h + Math.min(lvl - 1, 5) * 0.26 : b.h * 0.65;
    objs.push({
      x: sp.x, z: sp.z, h, arch: b.arch, color: b.color, built: lvl > 0,
      label: `${b.name.split(" (")[0]}${lvl > 0 ? " L" + lvl : ""}`
    });
  });

  objs.sort((a, b) => proj(a.x, 0, a.z, cx, cy, sc, ang).d - proj(b.x, 0, b.z, cx, cy, sc, ang).d);
  objs.forEach(o => drawBuilding7D(ctx, o, cx, cy, sc, ang));

  if (!isTown) {
    const cb = proj(1.1, 0.04, 0.95, cx, cy, sc, ang), ct = proj(1.1, 3.8, 0.95, cx, cy, sc, ang);
    ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(cb.x, cb.y); ctx.lineTo(ct.x, ct.y); ctx.stroke();
    const sw = Math.sin(tick * 0.04) * 0.5;
    const je = proj(1.1 - Math.cos(sw) * 2.1, 3.75, 0.95 - Math.sin(sw) * 2.1, cx, cy, sc, ang);
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ct.x, ct.y); ctx.lineTo(je.x, je.y); ctx.stroke();
  }

  const dx = Math.sin(tick * 0.045) * 2.15, dz = Math.cos(tick * 0.035) * 1.65;
  const dp = proj(dx, 4.3 + Math.sin(tick * 0.1) * 0.15, dz, cx, cy, sc, ang);
  ctx.fillStyle = "#10b981"; ctx.fillRect(dp.x - 6, dp.y + 4, 12, 8);
  ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.ellipse(dp.x, dp.y, 14, 5, 0, 0, Math.PI * 2); ctx.fill();
  const rw = 8 + Math.sin(tick * 0.9) * 5;
  ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2;
  [[-14, -4], [14, -4], [-10, 3], [10, 3]].forEach(([ox, oy]) => {
    ctx.beginPath(); ctx.moveTo(dp.x + ox - rw, dp.y + oy); ctx.lineTo(dp.x + ox + rw, dp.y + oy); ctx.stroke();
  });
}

function init7DLoop() {
  const box = document.getElementById("arenaBox");
  box.addEventListener("pointerdown", e => { isDragging = true; lastX = e.clientX; });
  window.addEventListener("pointermove", e => { if (isDragging) { sceneAngle += (e.clientX - lastX) * 0.01; lastX = e.clientX; } });
  window.addEventListener("pointerup", () => { isDragging = false; });

  function loop() {
    requestAnimationFrame(loop);
    tick += 1;
    if (!isDragging) sceneAngle += 0.004 + spinBoost * 0.03;
    spinBoost *= 0.9;
    if (document.getElementById("page-dunyo").classList.contains("active")) renderScene7D("dunyo7DCanvas", false);
    if (document.getElementById("page-shahrim").classList.contains("active")) renderScene7D("town7DCanvas", true);
  }
  loop();
}

// ==================== RATES & CARD RESET FROM ZERO ====================
function getRates() {
  const card = VIP_CARDS[state.cardIndex] || VIP_CARDS[0];
  const boost = Date.now() < state.boostUntil ? 2 : 1;
  const refMult = 1 + state.referrals * 0.05;

  let clickPower = 250000 * card.mult * boost * refMult;
  let hourly = 180000000;

  PUDRAT_JOBS.forEach(j => {
    const lvl = state.pudratLevels[j.id] || 0;
    if (lvl > 0) hourly += j.gain * Math.pow(1.45, lvl - 1);
  });

  let infraBonus = 0;
  INFRA_ITEMS.forEach(inf => { if (state.infraOwned[inf.id]) infraBonus += inf.bonus; });

  let townRent = 0;
  DISTRICTS.forEach(d => {
    d.buildings.forEach(b => {
      const lvl = state.buildingLevels[b.id] || 0;
      if (lvl > 0) townRent += b.rent * Math.pow(1.5, lvl - 1);
    });
  });
  townRent *= (1 + infraBonus / 100);
  hourly += townRent;

  VEHICLES.forEach(v => { if (state.ownedVehicles[v.id]) hourly += v.gain; });
  LUXURY.forEach(l => { if (state.legacyItems[l.id]) hourly += l.gain; });

  hourly = hourly * card.mult * boost * refMult;
  return { clickPower, hourly, townRent };
}

function upgradeToNextCardReset() {
  const nextIdx = state.cardIndex + 1;
  if (nextIdx >= VIP_CARDS.length) return;
  const nextCard = VIP_CARDS[nextIdx];
  if (state.turnover < nextCard.req) return;

  playTone(880, 0.25, "triangle");
  haptic("heavy");

  state.cardIndex = nextIdx;
  state.balance = 1500000.0;
  state.turnover = 1500000.0;
  state.activeDistrict = 0;
  state.unlockedDistricts = { 0: true };
  state.buildingLevels = { villa: 1 };
  state.pudratLevels = {};
  state.infraOwned = {};
  state.ownedVehicles = {};
  state.activeProjIdx = 0;
  state.currentFloors = 0;

  showToast(`💳 ${T().cards[nextIdx]} (×${nextCard.mult})!`);
  renderTown(); renderGarage(); updateUI(); saveGame();
}

function handleArenaClick(e) {
  const { clickPower } = getRates();
  state.balance += clickPower; state.turnover += clickPower; state.taps += 1;
  spinBoost = 1.0;
  playTone(540 + (state.taps % 5) * 40, 0.06, "sine");
  haptic("light");

  const box = document.getElementById("arenaBox");
  const rect = box.getBoundingClientRect();
  const el = document.createElement("div");
  el.className = "pop-money";
  el.style.left = ((e.clientX ? e.clientX - rect.left : rect.width / 2) - 25) + "px";
  el.style.top = ((e.clientY ? e.clientY - rect.top : rect.height / 2) - 10) + "px";
  el.textContent = "+" + formatMoney(clickPower);
  box.appendChild(el);
  setTimeout(() => el.remove(), 850);
  updateUI();
}

function buildNextFloor() {
  const dist = DISTRICTS[state.activeDistrict] || DISTRICTS[0];
  const b = dist.buildings[state.activeProjIdx % dist.buildings.length];
  const lvl = state.buildingLevels[b.id] || 0;
  const cost = b.baseCost * Math.pow(3.2, lvl) * (1 + state.currentFloors * 0.4);
  if (state.balance < cost) return showToast(T().noMoney);

  state.balance -= cost;
  state.currentFloors += 1;
  playTone(660, 0.09, "triangle"); haptic("medium");

  if (state.currentFloors >= 4) {
    state.buildingLevels[b.id] = lvl + 1;
    state.currentFloors = 0;
    state.activeProjIdx += 1;
    showToast(`🏙 ${b.name} L${lvl + 1} ✔`);
    renderTown();
  }
  updateUI(); saveGame();
}

function playRewardedAd(cb) { setTimeout(() => { cb(); saveGame(); updateUI(); }, 650); }

function triggerDroneReward() {
  const { hourly } = getRates();
  const rw = Math.max(1e8, hourly * 0.65);
  playRewardedAd(() => {
    state.balance += rw; state.turnover += rw;
    playTone(780, 0.18, "triangle");
    showToast(`🛸 +${formatMoney(rw)}`);
  });
}

function activateBoost() {
  if (Date.now() < state.boostUntil) return;
  playRewardedAd(() => { state.boostUntil = Date.now() + 5 * 60 * 1000; showToast(T().boostActive); });
}

// ==================== RENDER TOWN WITH UNIQUE 7D ARCHITECTURAL SVG CARDS ====================
function renderTown() {
  const t = T();
  document.getElementById("districtTabs").innerHTML = DISTRICTS.map((d, i) => {
    const unl = !!state.unlockedDistricts[i];
    return `<button class="pill-tab ${state.activeDistrict === i ? 'active' : ''}" onclick="selectDistrict(${i})">${unl ? t.zones[i] : '🔒 ' + t.zones[i]}</button>`;
  }).join("");

  const dist = DISTRICTS[state.activeDistrict];
  const { townRent } = getRates();
  let totalB = 0; Object.values(state.buildingLevels).forEach(v => totalB += v);

  document.getElementById("townCountText").textContent = `${t.buildings}: ${totalB}`;
  document.getElementById("townZoneNameText").textContent = t.zones[state.activeDistrict];
  document.getElementById("townRentHeader").textContent = `${t.rent}: +${formatMoney(townRent)}/${t.hour}`;

  if (!state.unlockedDistricts[state.activeDistrict]) {
    document.getElementById("city-sub-houses").innerHTML = `
      <div class="glass-panel" style="text-align:center; padding:22px;">
        <div style="font-size:32px; margin-bottom:8px;">🔒</div>
        <div style="font-size:15px; font-weight:900; margin-bottom:6px;">${t.zones[state.activeDistrict]}</div>
        <button class="cta-gold" style="padding:11px 18px; font-size:13px;" onclick="unlockDistrict(${state.activeDistrict})">
          ${t.unlockZone} — ${formatMoney(dist.unlockCost)}
        </button>
      </div>
    `;
  } else {
    document.getElementById("city-sub-houses").innerHTML = `<div class="cards-2col">` + dist.buildings.map(b => {
      const lvl = state.buildingLevels[b.id] || 0;
      const cost = b.baseCost * Math.pow(3.4, lvl);
      return `
        <div class="arch-card">
          <div class="lvl-pill">${t.lvl} ${lvl} / ∞</div>
          <div class="arch-preview">${getArchSVG(b.arch, b.color)}</div>
          <div class="t-main">${b.name}</div>
          <div class="t-gain">+${formatMoney(b.rent * Math.pow(1.5, lvl))}/${t.hour}</div>
          <button class="cta-gold" style="width:100%; margin-top:8px;" onclick="upgradeBuilding('${b.id}', ${cost})">
            ${t.upgrade}<br>${formatMoney(cost)}
          </button>
        </div>
      `;
    }).join("") + `</div>`;
  }

  document.getElementById("city-sub-pudrat").innerHTML = PUDRAT_JOBS.map(j => {
    const lvl = state.pudratLevels[j.id] || 0;
    const cost = j.baseCost * Math.pow(2.8, lvl);
    return `
      <div class="list-item">
        <div class="item-l">
          <div class="ico-box">${j.icon}</div>
          <div>
            <div class="t-main">${j.id.toUpperCase()} (${t.lvl} ${lvl} / ∞)</div>
            <div class="t-gain">+${formatMoney(j.gain * Math.pow(1.45, lvl))} / ${t.hour}</div>
          </div>
        </div>
        <button class="cta-gold" onclick="upgradePudrat('${j.id}', ${cost})">${formatMoney(cost)}</button>
      </div>
    `;
  }).join("");

  document.getElementById("city-sub-infra").innerHTML = INFRA_ITEMS.map(inf => {
    const owned = !!state.infraOwned[inf.id];
    return `
      <div class="list-item">
        <div class="item-l">
          <div class="ico-box">${inf.icon}</div>
          <div>
            <div class="t-main">${inf.id.toUpperCase()}</div>
            <div class="t-gain">${t.rent} +${inf.bonus}%</div>
          </div>
        </div>
        <button class="cta-gold ${owned ? 'done' : ''}" ${owned ? 'disabled' : ''} onclick="buyInfra('${inf.id}', ${inf.cost})">
          ${owned ? '✔' : formatMoney(inf.cost)}
        </button>
      </div>
    `;
  }).join("");
}

function selectDistrict(i) { state.activeDistrict = i; renderTown(); updateUI(); }
function unlockDistrict(i) {
  const cost = DISTRICTS[i].unlockCost;
  if (state.balance < cost) return showToast(T().noMoney);
  state.balance -= cost; state.unlockedDistricts[i] = true;
  playTone(720, 0.15, "triangle"); renderTown(); updateUI(); saveGame();
}
function upgradeBuilding(id, cost) {
  if (state.balance < cost) return showToast(T().noMoney);
  state.balance -= cost; state.buildingLevels[id] = (state.buildingLevels[id] || 0) + 1;
  playTone(680, 0.1, "triangle"); renderTown(); updateUI(); saveGame();
}
function upgradePudrat(id, cost) {
  if (state.balance < cost) return showToast(T().noMoney);
  state.balance -= cost; state.pudratLevels[id] = (state.pudratLevels[id] || 0) + 1;
  playTone(620, 0.1, "triangle"); renderTown(); updateUI(); saveGame();
}
function buyInfra(id, cost) {
  if (state.balance < cost) return showToast(T().noMoney);
  state.balance -= cost; state.infraOwned[id] = true;
  renderTown(); updateUI(); saveGame();
}

// ==================== GARAGE, STOCKS & PROFILE ====================
function renderGarage() {
  const t = T();
  document.getElementById("garage-sub-cards").innerHTML = VIP_CARDS.map((c, idx) => {
    const active = state.cardIndex === idx;
    const passed = state.cardIndex > idx;
    return `
      <div class="list-item" style="${active ? 'border-color: var(--gold-bright);' : ''}">
        <div class="item-l">
          <div class="ico-box">💳</div>
          <div>
            <div class="t-main">${t.cards[idx]} (×${c.mult})</div>
            <div class="t-sub">${c.landmark} • ${formatMoney(c.req)}</div>
          </div>
        </div>
        <span class="cta-gold ${active || passed ? 'done' : ''}">${active ? t.activeCard : passed ? t.openedCard : t.lockedCard}</span>
      </div>
    `;
  }).join("");

  document.getElementById("garage-sub-vehicles").innerHTML = VEHICLES.map(v => {
    const owned = !!state.ownedVehicles[v.id];
    return `
      <div class="list-item">
        <div class="item-l">
          <div class="ico-box">${v.icon}</div>
          <div>
            <div class="t-main">${v.id.toUpperCase()}</div>
            <div class="t-gain">+${formatMoney(v.gain)} / ${t.hour}</div>
          </div>
        </div>
        <button class="cta-gold ${owned ? 'done' : ''}" ${owned ? 'disabled' : ''} onclick="buyVehicle('${v.id}', ${v.cost})">
          ${owned ? '✔' : formatMoney(v.cost)}
        </button>
      </div>
    `;
  }).join("");

  document.getElementById("garage-sub-luxury").innerHTML = `<div class="cards-2col">` + LUXURY.map(l => {
    const owned = !!state.legacyItems[l.id];
    return `
      <div class="arch-card">
        <div style="font-size:30px; margin:4px 0;">${l.icon}</div>
        <div class="t-main">${l.id.toUpperCase()}</div>
        <div class="t-gain">+${formatMoney(l.gain)}/${t.hour}</div>
        <button class="cta-gold ${owned ? 'done' : ''}" style="width:100%; margin-top:8px;" ${owned ? 'disabled' : ''} onclick="buyLegacy('${l.id}', ${l.cost})">
          ${owned ? t.inGarage : formatMoney(l.cost)}
        </button>
      </div>
    `;
  }).join("") + `</div>`;

  document.getElementById("trophyCountText").textContent = `${Object.keys(state.ownedVehicles).length + Object.keys(state.legacyItems).length} / ${VEHICLES.length + LUXURY.length}`;
}

function buyVehicle(id, cost) {
  if (state.balance < cost) return showToast(T().noMoney);
  state.balance -= cost; state.ownedVehicles[id] = true; renderGarage(); updateUI(); saveGame();
}
function buyLegacy(id, cost) {
  if (state.balance < cost) return showToast(T().noMoney);
  state.balance -= cost; state.legacyItems[id] = true; renderGarage(); updateUI(); saveGame();
}

function renderStocks() {
  const t = T();
  document.getElementById("stocksList").innerHTML = STOCKS.map(s => {
    const qty = state.stocksOwned[s.id] || 0;
    const up = s.change >= 0;
    return `
      <div class="glass-panel" style="margin-bottom:8px;">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div class="t-main">${s.name} (${s.ticker})</div>
            <div class="t-sub">${t.portfolio}: ${qty} (${formatMoney(qty * s.price)})</div>
          </div>
          <div style="text-align:right;">
            <div style="font-weight:900;">${formatMoney(s.price)}</div>
            <div style="font-size:11px; font-weight:800; color:${up ? '#10b981' : '#ef4444'};">${up ? '+' : ''}${s.change.toFixed(1)}%</div>
          </div>
        </div>
        <div style="display:flex; gap:6px; margin-top:8px;">
          <button class="cta-gold" style="flex:1; background:#10b981;" onclick="tradeStock('${s.id}', 10)">${t.buy10}</button>
          <button class="cta-gold" style="flex:1; background:rgba(239,68,68,0.25); color:#fca5a5;" onclick="tradeStock('${s.id}', -10)">${t.sell10}</button>
        </div>
      </div>
    `;
  }).join("");
}

function tradeStock(id, d) {
  const s = STOCKS.find(x => x.id === id);
  if (d > 0) {
    if (state.balance < s.price * d) return showToast(T().noMoney);
    state.balance -= s.price * d; state.stocksOwned[id] = (state.stocksOwned[id] || 0) + d;
  } else {
    const h = state.stocksOwned[id] || 0; if (!h) return;
    const q = Math.min(h, 10); state.stocksOwned[id] -= q; state.balance += q * s.price; state.turnover += q * s.price;
  }
  renderStocks(); updateUI(); saveGame();
}

function renderProfile() {
  const t = T();
  document.getElementById("prestigeBadge").textContent = `VIP: #${state.cardIndex + 1}`;
  document.getElementById("refCountText").textContent = `${state.referrals} • +${formatMoney(state.referrals * 5e7)}`;
  document.getElementById("statTurnover").textContent = formatMoney(state.turnover);
  document.getElementById("statCardName").textContent = t.cards[state.cardIndex];
  document.getElementById("statTapCount").textContent = state.taps.toLocaleString();

  const all = [...RIVALS, { name: document.getElementById("playerName").textContent, net: state.turnover, me: true }].sort((a, b) => b.net - a.net);
  document.getElementById("leaderboardList").innerHTML = all.map((p, i) => `
    <div class="list-item" style="${p.me ? 'border-color: var(--gold);' : ''}">
      <div class="item-l">
        <div class="ico-box" style="font-size:13px; font-weight:900;">#${i + 1}</div>
        <div>
          <div class="t-main">${p.name}</div>
          <div class="t-gain">${formatMoney(p.net)}</div>
        </div>
      </div>
      <span style="font-size:11px; color:#38bdf8; font-weight:800;">7D</span>
    </div>
  `).join("");
}

function inviteFriend() {
  state.referrals += 1; state.balance += 5e7; state.turnover += 5e7;
  if (tg && tg.openTelegramLink) tg.openTelegramLink("https://t.me/share/url?url=https://t.me/StroyMagnateGameBot&text=Stroy%20Magnate%207D");
  renderProfile(); updateUI(); saveGame();
}

function openDailyModal() {
  const rws = [1e7, 5e7, 2e8, 1e9, 5e9, 2e10, 1e11];
  document.getElementById("dailyDaysGrid").innerHTML = rws.map((r, i) => {
    const d = i + 1;
    return `<div class="d-cell ${d < state.dailyDay ? 'claimed' : d === state.dailyDay ? 'today' : ''}"><b>#${d}</b><div style="color:var(--gold-bright);">${formatMoney(r)}</div></div>`;
  }).join("");
  document.getElementById("dailyModal").classList.add("open");
}

function claimDailyBonus() {
  if (state.dailyClaimed) return closeModal("dailyModal");
  const rws = [1e7, 5e7, 2e8, 1e9, 5e9, 2e10, 1e11];
  const p = rws[(state.dailyDay - 1) % 7];
  state.balance += p; state.turnover += p; state.dailyClaimed = true; state.dailyDay = state.dailyDay >= 7 ? 1 : state.dailyDay + 1;
  document.getElementById("dailyDot").style.display = "none";
  showToast(`🎁 +${formatMoney(p)}`); closeModal("dailyModal"); updateUI(); saveGame();
}

function openWheelModal() { document.getElementById("wheelModal").classList.add("open"); }
function spinLuckyWheel() {
  playRewardedAd(() => {
    const w = getRates().hourly * 0.9;
    state.balance += w; state.turnover += w;
    showToast(`🎡 +${formatMoney(w)}`); closeModal("wheelModal");
  });
}
function closeModal(id) { document.getElementById(id).classList.remove("open"); }

function switchTab(tab) {
  document.querySelectorAll(".tab-page").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".dock-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("page-" + tab).classList.add("active");
  document.getElementById("nav-" + tab).classList.add("active");
  if (tab === "shahrim") renderTown();
  if (tab === "garaj") renderGarage();
  if (tab === "birja") renderStocks();
  if (tab === "profil") renderProfile();
}

function switchCitySub(sub, btn) {
  ["houses", "pudrat", "infra"].forEach(s => document.getElementById("city-sub-" + s).style.display = s === sub ? "block" : "none");
  btn.parentElement.querySelectorAll(".pill-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function switchGarageSub(sub, btn) {
  ["cards", "vehicles", "luxury"].forEach(s => document.getElementById("garage-sub-" + s).style.display = s === sub ? "block" : "none");
  btn.parentElement.querySelectorAll(".pill-tab").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

function setLang(l) {
  state.lang = l;
  document.getElementById("langSelect").value = l;
  const t = T();
  document.getElementById("lbl-profil").textContent = t.profil;
  document.getElementById("lbl-garaj").textContent = t.garaj;
  document.getElementById("lbl-dunyo").textContent = t.dunyo;
  document.getElementById("lbl-shahrim").textContent = t.shahrim;
  document.getElementById("lbl-birja").textContent = t.birja;
  document.getElementById("tapHintText").textContent = t.hint;
  document.getElementById("droneHudTitle").textContent = t.drone;
  document.getElementById("secTownTitle").textContent = t.townTitle;
  document.getElementById("sub-houses-btn").textContent = t.subHouses;
  document.getElementById("sub-pudrat-btn").textContent = t.subPudrat;
  document.getElementById("sub-infra-btn").textContent = t.subInfra;
  document.getElementById("secGarageTitle").textContent = t.garageTitle;
  document.getElementById("sub-cards-btn").textContent = t.subCards;
  document.getElementById("sub-veh-btn").textContent = t.subVeh;
  document.getElementById("sub-lux-btn").textContent = t.subLux;
  document.getElementById("secStockTitle").textContent = t.stockTitle;
  document.getElementById("secProfTitle").textContent = t.profTitle;
  document.getElementById("refTitle").textContent = t.inviteTitle;
  document.getElementById("refBtn").textContent = t.inviteBtn;
  document.getElementById("statHeader").textContent = t.statHeader;
  document.getElementById("statTurnLbl").textContent = t.statTurn;
  document.getElementById("statCardLbl").textContent = t.statCard;
  document.getElementById("statTapLbl").textContent = t.statTap;
  document.getElementById("dailyModalTitle").textContent = t.dailyTitle;
  document.getElementById("claimDailyBtn").textContent = t.claim;
  document.getElementById("closeDailyBtn").textContent = t.close;
  document.getElementById("wheelModalTitle").textContent = t.wheelTitle;
  document.getElementById("spinWheelBtn").textContent = t.spin;
  document.getElementById("closeWheelBtn").textContent = t.close;
  renderTown(); renderGarage(); renderStocks(); renderProfile(); updateUI(); saveGame();
}

function updateUI() {
  const t = T();
  const card = VIP_CARDS[state.cardIndex] || VIP_CARDS[0];
  const nextCard = VIP_CARDS[state.cardIndex + 1];
  const { clickPower, hourly } = getRates();

  document.getElementById("vipCard").style.background = card.bg;
  document.getElementById("roleBadge").textContent = t.roles[state.cardIndex];
  document.getElementById("balanceDisplay").innerHTML = formatMoney(state.balance, true);
  document.getElementById("clickRateText").textContent = `+${formatMoney(clickPower)} / ${t.click}`;
  document.getElementById("hourRateText").textContent = `+${formatMoney(hourly)} / ${t.hour}`;
  document.getElementById("cardTierName").textContent = t.cards[state.cardIndex];
  document.getElementById("cardLandmarkLbl").textContent = card.landmark;

  const rebirthBtn = document.getElementById("rebirthBtn");
  if (nextCard) {
    const pct = Math.min(100, (state.turnover / nextCard.req) * 100);
    document.getElementById("cardProgressFill").style.width = pct + "%";
    if (state.turnover >= nextCard.req) {
      rebirthBtn.style.display = "block";
      rebirthBtn.textContent = t.resetReady.replace("{m}", nextCard.mult);
    } else {
      rebirthBtn.style.display = "none";
    }
  } else {
    document.getElementById("cardProgressFill").style.width = "100%";
    rebirthBtn.style.display = "none";
  }

  document.getElementById("droneRewardText").textContent = `▶ +${formatMoney(Math.max(1e8, hourly * 0.65))}`;
  document.getElementById("arenaZoneBadge").textContent = t.zones[state.activeDistrict];

  const boostBtn = document.getElementById("boostBtn");
  if (Date.now() < state.boostUntil) {
    const rem = Math.ceil((state.boostUntil - Date.now()) / 1000);
    boostBtn.classList.add("active");
    document.getElementById("boostLabel").textContent = `${t.boostActive} (${rem}s)`;
  } else {
    boostBtn.classList.remove("active");
    document.getElementById("boostLabel").textContent = t.boost;
  }

  const dist = DISTRICTS[state.activeDistrict] || DISTRICTS[0];
  const b = dist.buildings[state.activeProjIdx % dist.buildings.length];
  const lvl = state.buildingLevels[b.id] || 0;
  const fCost = b.baseCost * Math.pow(3.2, lvl) * (1 + state.currentFloors * 0.4);

  document.getElementById("activeProjName").textContent = `${b.name} (L${lvl})`;
  document.getElementById("activeProjFloor").textContent = `${state.currentFloors} / 4 ${t.floorUnit}`;
  document.getElementById("activeProjFill").style.width = (state.currentFloors / 4 * 100) + "%";
  const bBtn = document.getElementById("buildFloorBtn");
  bBtn.textContent = `${t.buildFloor} — ${formatMoney(fCost)}`;
  bBtn.disabled = state.balance < fCost;
}

loadGame();
setLang(state.lang);
init7DLoop();

setInterval(() => {
  const { hourly } = getRates();
  const inc = (hourly / 3600) * 0.05;
  state.balance += inc; state.turnover += inc;
  updateUI();
}, 50);

setInterval(() => {
  STOCKS.forEach(s => {
    const d = (Math.random() - 0.47) * 45000;
    s.price = Math.max(50000, s.price + d);
    s.change = (d / s.price) * 100;
  });
  if (document.getElementById("page-birja").classList.contains("active")) renderStocks();
  saveGame();
}, 3000);
