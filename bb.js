/*
 * BigBall+  —  extension de gameplay (bb.js)
 * Remplace la logique "inline" de la scène Game et ajoute :
 *  - 15 bots intelligents (chasseur / peureux / collecteur / équilibré) avec pseudos
 *  - croissance par surface, vitesse dépendant de la taille, usure de masse
 *  - power-ups (turbo, bouclier, aimant, gel, x2), orbes dorés, virus piquants
 *  - dash (bouton / ESPACE), combos, score, pièces, record, 9 succès
 *  - événements (pluie d'orbes, ruée vers l'or, TYRAN le boss)
 *  - HUD complet (classement, minimap, flèche boss, kill-feed, alertes de bord)
 *  - sons synthétisés (WebAudio), vibrations, particules, tremblement d'écran
 *  - écran Game Over détaillé + stats sur le menu
 */
(function () {
  'use strict';

  var BB = (gdjs.bb = gdjs.bb || {});

  /* ------------------------------------------------------------------ */
  /* Constantes & utilitaires                                            */
  /* ------------------------------------------------------------------ */
  var RR = 0.37; // rayon visuel / taille du sprite (la bille occupe 74 % de l'image)
  var BASE_ZONE_W = 2800;
  var BASE_ZONE_H = 2600;
  var MAX_SIZE = 1500;
  var LEADERBOARD_ID = 'a71b9e55-8e52-4550-a990-4fad4f24ddc4';
  var SEND_ONLINE_SCORE = true;
  var SAVE_KEY = 'bigball_plus_save_v1';
  var BOT_NAMES_IN_SCENE = [
    'Boule2', 'Boule3', 'Boule4', 'Boule5', 'Boule6', 'Boule7', 'Boule8', 'Boule9',
    'Boule10', 'Boule11', 'Boule12', 'Boule13', 'Boule14', 'Boule15', 'Boule16'
  ];
  var PSEUDOS = [
    'Zébulon', 'Nova', 'Kiki', 'Pixel', 'Ghost', 'Turbo', 'Blob', 'Mamba', 'Luna', 'Cookie',
    'Ninja', 'Zeus', 'Choco', 'Panda', 'Rocket', 'Sushi', 'Boo', 'Vortex', 'Maya', 'Titan',
    'Yoyo', 'Snow', 'Alpha', 'Bubbles', 'Flash', 'Djo', 'Neo', 'Léo', 'Ruby', 'Max',
    'Sakura', 'Lynx', 'Cacahuète', 'Orion', 'Mochi', 'Fantôme'
  ];
  var TYPES = {
    hunter:   { vision: 1.25, aggr: 1.0,  fear: 0.85, orbs: 0.6, spd: 1.12 },
    coward:   { vision: 1.35, aggr: 0.45, fear: 1.4,  orbs: 1.0, spd: 1.0 },
    collector:{ vision: 1.0,  aggr: 0.35, fear: 1.0,  orbs: 1.6, spd: 1.0 },
    balanced: { vision: 1.1,  aggr: 0.75, fear: 1.0,  orbs: 1.0, spd: 1.05 }
  };
  var TYPE_KEYS = ['hunter', 'coward', 'collector', 'balanced', 'balanced'];

  var PU = {
    speed:  { icon: '⚡', color: 0xffd400, dur: 7,  label: 'TURBO' },
    shield: { icon: '🛡️', color: 0x3ec6ff, dur: 8,  label: 'BOUCLIER' },
    magnet: { icon: '🧲', color: 0xff4d6d, dur: 9,  label: 'AIMANT' },
    freeze: { icon: '❄️', color: 0x9be7ff, dur: 4,  label: 'GEL' },
    double: { icon: '💰', color: 0x5dff7a, dur: 10, label: 'x2' }
  };
  var PU_KEYS = ['speed', 'speed', 'speed', 'shield', 'shield', 'magnet', 'magnet', 'freeze', 'double', 'double'];

  var ACH = [
    { id: 'first',   name: 'Premier sang',      desc: 'Mange un bot',            coins: 10 },
    { id: 'hunter',  name: 'Chasseur',          desc: '10 bots mangés (total)',  coins: 50 },
    { id: 'giant',   name: 'Géant',             desc: 'Atteins la taille 400',   coins: 30 },
    { id: 'survive', name: 'Survivant',         desc: 'Survis 2 minutes',        coins: 30 },
    { id: 'combo',   name: 'Combo x5',          desc: 'Atteins un combo x5',     coins: 20 },
    { id: 'boss',    name: 'Tueur de Tyran',    desc: 'Mange le TYRAN',          coins: 100 },
    { id: 'powers',  name: 'Collectionneur',    desc: '5 power-ups en 1 partie', coins: 25 },
    { id: 'dasher',  name: 'Éclair',            desc: '20 dashs (total)',        coins: 15 },
    { id: 'king',    name: 'Roi de l\'arène',   desc: 'Reste n°1 pendant 30 s',  coins: 40 }
  ];

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function rint(a, b) { return Math.floor(rand(a, b + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function fmtTime(t) {
    t = Math.max(0, Math.floor(t));
    var m = Math.floor(t / 60), s = t % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  function addMass(size, area) { return Math.min(MAX_SIZE, Math.sqrt(size * size + area)); }
  function safe(fn) { try { fn(); } catch (e) { if (!safe.logged) { safe.logged = 1; console.error('[BB]', e); } } }

  /* ------------------------------------------------------------------ */
  /* Sauvegarde (localStorage)                                           */
  /* ------------------------------------------------------------------ */
  var save = null;
  function defSave() {
    return { best: 0, pieces: 0, kills: 0, games: 0, time: 0, maxSize: 0, dashes: 0, bossKills: 0, ach: {}, name: '' };
  }
  function loadSave() {
    if (save) return save;
    var o = null;
    try { o = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); } catch (e) { o = null; }
    save = Object.assign(defSave(), o || {});
    if (!save.ach || typeof save.ach !== 'object') save.ach = {};
    if (!save.name) save.name = 'Joueur' + rint(100, 999);
    return save;
  }
  function writeSave() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) { /* ignore */ }
  }
  function syncCoins(game) {
    safe(function () { game.getVariables().getFromIndex(2).setNumber(loadSave().pieces); });
  }
  BB.getSave = loadSave;

  /* ------------------------------------------------------------------ */
  /* Audio synthétisé                                                    */
  /* ------------------------------------------------------------------ */
  var ac = null;
  var sfxLast = {};
  var gameRef = null;
  function audioCtx() {
    if (ac) return ac;
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    try { ac = new C(); } catch (e) { ac = null; }
    return ac;
  }
  function masterVol() {
    var v = 1;
    try { v = gameRef.getSoundManager().getGlobalVolume() / 100; } catch (e) { v = 1; }
    return clamp(v, 0, 1);
  }
  function tone(freq, dur, type, vol, slideTo, delay) {
    var c = audioCtx();
    if (!c) return;
    var mv = masterVol();
    if (mv <= 0) return;
    try {
      if (c.state === 'suspended') c.resume();
      var t0 = c.currentTime + (delay || 0);
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol * mv), t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t0);
      o.stop(t0 + dur + 0.03);
    } catch (e) { /* ignore */ }
  }
  var SFX = {
    eat: function () { tone(480 + Math.random() * 160, 0.07, 'sine', 0.12, 820); },
    gold: function () { tone(880, 0.09, 'triangle', 0.16, 1320); tone(1320, 0.12, 'triangle', 0.12, 1760, 0.07); },
    kill: function () { tone(220, 0.16, 'square', 0.14, 440); tone(440, 0.2, 'square', 0.12, 880, 0.1); },
    power: function () { tone(520, 0.1, 'triangle', 0.16, 780); tone(780, 0.1, 'triangle', 0.16, 1040, 0.09); tone(1040, 0.16, 'triangle', 0.14, 1560, 0.18); },
    pop: function () { tone(180, 0.25, 'sawtooth', 0.16, 50); },
    dash: function () { tone(260, 0.28, 'sawtooth', 0.1, 90); },
    die: function () { tone(330, 0.5, 'sawtooth', 0.2, 40); tone(165, 0.6, 'square', 0.14, 30, 0.08); },
    ach: function () { tone(660, 0.1, 'triangle', 0.16); tone(880, 0.1, 'triangle', 0.16, 0, 0.1); tone(1320, 0.22, 'triangle', 0.16, 0, 0.2); },
    warn: function () { tone(140, 0.12, 'square', 0.1); },
    shield: function () { tone(300, 0.12, 'sine', 0.16, 900); },
    event: function () { tone(392, 0.14, 'triangle', 0.15); tone(523, 0.14, 'triangle', 0.15, 0, 0.14); tone(659, 0.24, 'triangle', 0.15, 0, 0.28); }
  };
  function sfx(name, minGap) {
    var now = Date.now();
    if (minGap && sfxLast[name] && now - sfxLast[name] < minGap) return;
    sfxLast[name] = now;
    safe(function () { SFX[name](); });
  }
  function vibrate(ms) { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* ignore */ } }

  /* ------------------------------------------------------------------ */
  /* Aides PIXI                                                          */
  /* ------------------------------------------------------------------ */
  function mkText(str, size, fill, opts) {
    opts = opts || {};
    var st = new PIXI.TextStyle({
      fontFamily: opts.font || 'Arial, Helvetica, sans-serif',
      fontSize: size,
      fontWeight: opts.weight || 'bold',
      fill: fill,
      stroke: opts.stroke === undefined ? '#000000' : opts.stroke,
      strokeThickness: opts.strokeThickness === undefined ? Math.max(2, Math.round(size / 7)) : opts.strokeThickness,
      lineJoin: 'round',
      align: opts.align || 'left'
    });
    var t = new PIXI.Text(str, st);
    t.anchor.set(opts.ax === undefined ? 0 : opts.ax, opts.ay === undefined ? 0 : opts.ay);
    return t;
  }
  function layerContainer(scene, name) {
    try { return scene.getLayer(name).getRenderer().getRendererObject(); } catch (e) { return null; }
  }
  function setTxt(t, s) { if (t.text !== s) t.text = s; }

  /* ------------------------------------------------------------------ */
  /* Création de l'état d'une partie                                     */
  /* ------------------------------------------------------------------ */
  function newBotEnt(i, o) {
    return {
      id: i + 1, isPlayer: false, o: o, x: 0, y: 0, size: 100, vx: 0, vy: 0,
      prot: 0, shield: false, frozen: false, name: '', type: 'balanced', t: TYPES.balanced,
      base: 170, tx: 0, ty: 0, timer: 0, ang: rand(0, 6.28), boss: false, bossT: 0,
      knock: 0, label: null, lastTxt: '', lastSize: 0, lx: 0, ly: 0, pvx: 0, pvy: 0
    };
  }

  function createState(scene) {
    var S = { broken: false, t: 0 };
    var player = scene.getObjects('Boule')[0];
    var zone = scene.getObjects('NewTiledSprite')[0];
    if (!player || !zone) { S.broken = true; return S; }
    gameRef = scene.getGame();
    loadSave();
    syncCoins(gameRef);

    S.player = player;
    S.zone = zone;
    S.zoneCX = zone.getX() + zone.getWidth() / 2;
    S.zoneCY = zone.getY() + zone.getHeight() / 2;
    S.zw = BASE_ZONE_W;
    S.zh = BASE_ZONE_H;
    S.baseSize = Math.max(64, player.getWidth());

    // le joueur
    var P = {
      id: 0, isPlayer: true, o: player, x: player.getCenterXInScene(), y: player.getCenterYInScene(),
      size: S.baseSize, vx: 0, vy: 0, prot: 4, shield: false, frozen: false, name: 'Toi', boss: false
    };
    S.P = P;
    S.ents = [P];
    S.bots = [];

    try { player.setZOrder(10); } catch (e) { /* ignore */ }
    safe(function () { player.getBehavior('SmoothCamera').activate(false); });
    S.td = null;
    try { S.td = player.getBehavior('TopDownMovement'); } catch (e) { S.td = null; }

    // les bots (les 15 : Boule2 … Boule16)
    var usedNames = {};
    for (var i = 0; i < BOT_NAMES_IN_SCENE.length; i++) {
      var arr = scene.getObjects(BOT_NAMES_IN_SCENE[i]);
      if (!arr || !arr.length) continue;
      var b = newBotEnt(i, arr[0]);
      safe(function () { b.o.getBehavior('TopDownMovement').activate(false); });
      try { b.o.setZOrder(5); } catch (e) { /* ignore */ }
      b.x = b.o.getCenterXInScene();
      b.y = b.o.getCenterYInScene();
      b.size = rand(60, 150);
      assignIdentity(b, usedNames, S);
      b.prot = 2;
      S.bots.push(b);
      S.ents.push(b);
    }

    // jeu
    S.score = 0; S.kills = 0; S.bossKills = 0; S.coins = 0;
    S.combo = 0; S.comboT = 0; S.comboMax = 0;
    S.fx = { speed: 0, shield: 0, magnet: 0, freeze: 0, double: 0 };
    S.powersTaken = 0;
    S.dashCd = 0; S.dashT = 0; S.dashDirX = 0; S.dashDirY = -1; S.dashes = 0;
    S.lastDirX = 0; S.lastDirY = -1;
    S.dead = false; S.deadT = 0; S.reason = '';
    S.maxSize = S.baseSize;
    S.kingT = 0;
    S.unlocked = [];
    S.shake = 0;
    S.camX = P.x; S.camY = P.y; S.zoom = 1; S.camReady = false;
    S.spawnT = 0;
    S.puT = rand(5, 8);
    S.eventT = rand(30, 40);
    S.goldRush = 0;
    S.boss = null;
    S.warnT = 0;
    S.rankT = 0; S.rank = 1;
    S.prevPressed = false;
    S.orbs = 0;
    S.golds = [];
    S.pickups = [];
    S.viruses = [];
    S.parts = [];
    S.rings = [];
    S.floats = [];
    S.feed = [];
    S.toasts = [];
    S.toast = null;

    // reset de la variable globale utilisée par l'ancien code
    safe(function () { gameRef.getVariables().get('px du jouer').setNumber(S.baseSize); });

    // zone
    resizeZone(S, true);
    // placement initial : on garde les positions d'éditeur mais on les cale dans l'arène
    for (var k = 0; k < S.bots.length; k++) {
      var bb = S.bots[k];
      clampToZone(S, bb);
      // pas trop près du joueur au départ
      var guard = 0;
      while (Math.hypot(bb.x - P.x, bb.y - P.y) < 420 && guard++ < 20) randomPos(S, bb, 300);
    }
    for (var v = 0; v < 9; v++) spawnVirus(S);
    var target = orbTarget(S);
    for (var q = 0; q < target * 0.75; q++) spawnOrb(scene, S, false);

    buildUi(scene, S);
    announce(S, 'GO !', '#ffffff');
    return S;
  }

  function assignIdentity(b, used, S) {
    var guard = 0, nm;
    do { nm = pick(PSEUDOS); guard++; } while (used[nm] && guard < 40);
    used[nm] = true;
    b.name = nm;
    b.type = pick(TYPE_KEYS);
    b.t = TYPES[b.type];
    b.base = rand(150, 205) * b.t.spd;
    try { b.o.setAnimation(rint(0, 3)); } catch (e) { /* ignore */ }
  }

  function usedNameMap(S) {
    var m = {};
    for (var i = 0; i < S.bots.length; i++) m[S.bots[i].name] = true;
    return m;
  }

  /* ------------------------------------------------------------------ */
  /* Zone / arène                                                        */
  /* ------------------------------------------------------------------ */
  function zoneBounds(S) {
    return {
      l: S.zoneCX - S.zw / 2, r: S.zoneCX + S.zw / 2,
      t: S.zoneCY - S.zh / 2, b: S.zoneCY + S.zh / 2
    };
  }
  function resizeZone(S, force) {
    var ratio = Math.max(1, S.P.size / S.baseSize);
    var k = Math.pow(ratio, 0.5);
    var w = BASE_ZONE_W * k, h = BASE_ZONE_H * k;
    if (!force && Math.abs(w - S.zw) < 0.5) return;
    S.zw = w; S.zh = h;
    S.zone.setWidth(w);
    S.zone.setHeight(h);
    S.zone.setPosition(S.zoneCX - w / 2, S.zoneCY - h / 2);
  }
  function clampToZone(S, e) {
    var z = zoneBounds(S);
    var m = 40 + e.size * RR;
    e.x = clamp(e.x, z.l + m, z.r - m);
    e.y = clamp(e.y, z.t + m, z.b - m);
  }
  function randomPos(S, e, margin) {
    var z = zoneBounds(S);
    margin = margin || 150;
    e.x = rand(z.l + margin, z.r - margin);
    e.y = rand(z.t + margin, z.b - margin);
  }
  function orbTarget(S) {
    return clamp(Math.round((S.zw * S.zh) / 52000), 90, 260);
  }

  /* ------------------------------------------------------------------ */
  /* Orbes, virus, power-ups                                             */
  /* ------------------------------------------------------------------ */
  function spawnOrb(scene, S, forceGold, px, py) {
    var z = zoneBounds(S);
    var x, y;
    if (px !== undefined) { x = px; y = py; }
    else { x = rand(z.l + 80, z.r - 80); y = rand(z.t + 80, z.b - 80); }
    x = clamp(x, z.l + 40, z.r - 40);
    y = clamp(y, z.t + 40, z.b - 40);
    var goldChance = S.goldRush > 0 ? 0.38 : 0.05;
    if (forceGold || Math.random() < goldChance) {
      S.golds.push({ x: x, y: y, r: 15, ph: rand(0, 6.28) });
      return;
    }
    var o = scene.createObject('Petite_sphère');
    if (!o) return;
    o.setWidth(26);
    o.setHeight(26);
    o.setCenterPositionInScene(x, y);
    try { o.setAnimation(Math.random() < 0.5 ? 0 : 1); } catch (e) { /* ignore */ }
    o.__orb = true;
  }
  function spawnVirus(S) {
    var z = zoneBounds(S);
    var tries = 0, x, y;
    do {
      x = rand(z.l + 200, z.r - 200);
      y = rand(z.t + 200, z.b - 200);
      tries++;
    } while (tries < 12 && Math.hypot(x - S.P.x, y - S.P.y) < 600);
    S.viruses.push({ x: x, y: y, size: 150, ph: rand(0, 6.28) });
  }
  function spawnPickup(S) {
    var z = zoneBounds(S);
    var type = pick(PU_KEYS);
    var x = rand(z.l + 200, z.r - 200), y = rand(z.t + 200, z.b - 200);
    var p = { x: x, y: y, type: type, life: 32, ph: rand(0, 6.28), txt: null };
    if (S.worldAbove) {
      p.txt = mkText(PU[type].icon, 34, '#ffffff', { ax: 0.5, ay: 0.5, strokeThickness: 0 });
      p.txt.zIndex = 20;
      S.worldAbove.addChild(p.txt);
    }
    S.pickups.push(p);
  }
  function removePickup(S, p) {
    if (p.txt) { try { p.txt.destroy(); } catch (e) { /* ignore */ } p.txt = null; }
    var i = S.pickups.indexOf(p);
    if (i >= 0) S.pickups.splice(i, 1);
  }

  /* ------------------------------------------------------------------ */
  /* Effets visuels                                                      */
  /* ------------------------------------------------------------------ */
  function burst(S, x, y, color, n, speed, size) {
    for (var i = 0; i < n && S.parts.length < 320; i++) {
      var a = rand(0, 6.283), sp = rand(0.3, 1) * speed;
      S.parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: rand(0.35, 0.8), max: 0.8, size: size * rand(0.6, 1.3), color: color });
    }
  }
  function ring(S, x, y, r0, r1, color, life) {
    if (S.rings.length > 30) return;
    S.rings.push({ x: x, y: y, r0: r0, r1: r1, life: life, max: life, color: color });
  }
  function floatText(S, x, y, str, color, size) {
    if (!S.worldAbove || S.floats.length > 9) return;
    var t = mkText(str, size || 30, color || '#ffffff', { ax: 0.5, ay: 0.5 });
    t.zIndex = 60;
    S.worldAbove.addChild(t);
    S.floats.push({ t: t, x: x, y: y, life: 1.0, max: 1.0 });
  }
  function announce(S, text, color) {
    S.toasts.push({ text: text, color: color || '#ffffff' });
  }
  function feedAdd(S, text) {
    S.feed.unshift({ text: text, t: 6 });
    if (S.feed.length > 4) S.feed.length = 4;
  }
  function shake(S, amt) { S.shake = Math.max(S.shake, amt); }

  /* ------------------------------------------------------------------ */
  /* Interface (créée une fois)                                          */
  /* ------------------------------------------------------------------ */
  function buildUi(scene, S) {
    var world = layerContainer(scene, '');
    var hud = layerContainer(scene, 'boutton');
    S.worldAbove = null;
    S.hud = null;
    if (!world) return;
    S.gBelow = new PIXI.Graphics(); S.gBelow.zIndex = 1; world.addChild(S.gBelow);
    S.gAbove = new PIXI.Graphics(); S.gAbove.zIndex = 55; world.addChild(S.gAbove);
    S.worldAbove = world;
    // étiquettes des bots
    for (var i = 0; i < S.bots.length; i++) {
      var lb = mkText(S.bots[i].name, 22, '#ffffff', { ax: 0.5, ay: 1, align: 'center' });
      lb.zIndex = 58;
      world.addChild(lb);
      S.bots[i].label = lb;
    }
    if (!hud) return;
    S.hud = hud;
    S.gHud = new PIXI.Graphics(); S.gHud.zIndex = 1000; hud.addChild(S.gHud);
    var tx = {};
    tx.score = mkText('0', 40, '#ffffff', { ax: 0.5, ay: 0 }); tx.score.position.set(410, 8);
    tx.sub = mkText('', 20, '#dfe9ff', { ax: 0.5, ay: 0 }); tx.sub.position.set(410, 54);
    tx.rank = mkText('', 20, '#ffe066', { ax: 0, ay: 0 }); tx.rank.position.set(14, 208);
    tx.toast = mkText('', 46, '#ffffff', { ax: 0.5, ay: 0.5, align: 'center' }); tx.toast.position.set(360, 330);
    tx.toast.alpha = 0;
    tx.dash = mkText('DASH', 15, '#ffffff', { ax: 0.5, ay: 0.5, strokeThickness: 3 }); tx.dash.position.set(86, 1252);
    tx.dashIcon = mkText('💨', 40, '#ffffff', { ax: 0.5, ay: 0.5, strokeThickness: 0 }); tx.dashIcon.position.set(86, 1180);
    tx.lb = [];
    for (var r = 0; r < 6; r++) {
      var t = mkText('', 19, '#ffffff', { ax: 0, ay: 0, strokeThickness: 3 });
      t.position.set(22, 18 + r * 26);
      tx.lb.push(t);
    }
    tx.feed = [];
    for (var f = 0; f < 4; f++) {
      var ft = mkText('', 18, '#ffffff', { ax: 1, ay: 0, strokeThickness: 3 });
      ft.position.set(708, 150 + f * 24);
      tx.feed.push(ft);
    }
    tx.chips = {};
    var idx = 0;
    for (var key in PU) {
      var ct = mkText(PU[key].icon, 30, '#ffffff', { ax: 0.5, ay: 0.5, strokeThickness: 0 });
      ct.visible = false;
      tx.chips[key] = ct;
      idx++;
    }
    var order = [tx.score, tx.sub, tx.rank, tx.toast, tx.dash, tx.dashIcon];
    for (var a = 0; a < order.length; a++) hud.addChild(order[a]);
    for (var b2 = 0; b2 < tx.lb.length; b2++) hud.addChild(tx.lb[b2]);
    for (var c2 = 0; c2 < tx.feed.length; c2++) hud.addChild(tx.feed[c2]);
    for (var k2 in tx.chips) hud.addChild(tx.chips[k2]);
    for (var z = 0; z < order.length; z++) order[z].zIndex = 1001;
    for (var z2 = 0; z2 < tx.lb.length; z2++) tx.lb[z2].zIndex = 1001;
    for (var z3 = 0; z3 < tx.feed.length; z3++) tx.feed[z3].zIndex = 1001;
    for (var z4 in tx.chips) tx.chips[z4].zIndex = 1001;
    S.tx = tx;
    S.lbRows = [];
  }

  /* ------------------------------------------------------------------ */
  /* Succès                                                              */
  /* ------------------------------------------------------------------ */
  function unlock(S, id) {
    var sv = loadSave();
    if (sv.ach[id]) return;
    sv.ach[id] = 1;
    var a = null;
    for (var i = 0; i < ACH.length; i++) if (ACH[i].id === id) a = ACH[i];
    if (!a) return;
    sv.pieces += a.coins;
    S.unlocked.push(a);
    announce(S, '🏆 ' + a.name + '  +' + a.coins + ' 🪙', '#ffd54a');
    sfx('ach');
    vibrate(40);
    writeSave();
    syncCoins(gameRef);
  }
  function checkAch(S) {
    var sv = loadSave();
    if (S.kills >= 1) unlock(S, 'first');
    if (sv.kills + S.kills >= 10) unlock(S, 'hunter');
    if (S.P.size >= 400) unlock(S, 'giant');
    if (S.t >= 120) unlock(S, 'survive');
    if (S.comboMax >= 5) unlock(S, 'combo');
    if (S.bossKills >= 1) unlock(S, 'boss');
    if (S.powersTaken >= 5) unlock(S, 'powers');
    if (sv.dashes + S.dashes >= 20) unlock(S, 'dasher');
    if (S.kingT >= 30) unlock(S, 'king');
  }

  /* ------------------------------------------------------------------ */
  /* Score / combo                                                       */
  /* ------------------------------------------------------------------ */
  function comboMult(S) { return Math.min(5, 1 + Math.floor(S.combo / 5)); }
  function gainScore(S, base, x, y) {
    var mult = comboMult(S) * (S.fx.double > 0 ? 2 : 1);
    var pts = Math.round(base * mult);
    S.score += pts;
    if (base >= 5) floatText(S, x, y - 30, '+' + pts + (mult > 1 ? '  x' + mult : ''), mult > 1 ? '#ffd54a' : '#ffffff', 28);
  }
  function bumpCombo(S) {
    S.combo++;
    S.comboT = 3.5;
    if (S.combo > S.comboMax) S.comboMax = S.combo;
    if (S.combo === 5 || S.combo === 10 || S.combo === 20) announce(S, 'COMBO x' + comboMult(S) + ' !', '#ffd54a');
  }

  /* ------------------------------------------------------------------ */
  /* Bots : réapparition                                                 */
  /* ------------------------------------------------------------------ */
  function respawnBot(S, b) {
    var tries = 0;
    do { randomPos(S, b, 200); tries++; } while (tries < 14 && Math.hypot(b.x - S.P.x, b.y - S.P.y) < 800);
    b.size = clamp(rand(55, 115) + S.P.size * 0.08, 50, 230);
    b.vx = 0; b.vy = 0;
    b.prot = 2.5;
    b.boss = false;
    b.knock = 0;
    var used = usedNameMap(S);
    delete used[b.name];
    assignIdentity(b, used, S);
    b.timer = 0;
  }

  /* ------------------------------------------------------------------ */
  /* IA des bots                                                         */
  /* ------------------------------------------------------------------ */
  function think(S, b) {
    var t = b.t;
    var vis = (380 + b.size * 1.7) * t.vision;
    var fx = 0, fy = 0, threat = 0;
    var prey = null, preyScore = 0;
    var ents = S.ents;
    for (var i = 0; i < ents.length; i++) {
      var e = ents[i];
      if (e === b) continue;
      var dx = e.x - b.x, dy = e.y - b.y;
      var d = Math.hypot(dx, dy) || 1;
      if (d > vis * 1.15) continue;
      var edge = d - (e.size + b.size) * RR;
      if (e.size > b.size * 1.06 && !(e.isPlayer && S.dead)) {
        var w = clamp(1 - edge / (vis * t.fear * 0.9), 0, 1);
        if (w > 0) {
          fx -= (dx / d) * w * w * 2.2;
          fy -= (dy / d) * w * w * 2.2;
          if (w > threat) threat = w;
        }
      } else if (b.size > e.size * 1.1 && !e.shield && !(e.isPlayer && (S.dead || e.prot > 0)) && e.prot <= 0) {
        var sc = (e.size / (edge + 120)) * t.aggr;
        if (e.isPlayer && S.fx.freeze <= 0 && b.type === 'hunter') sc *= 1.25;
        if (b.boss && e.isPlayer) sc *= 4;
        if (sc > preyScore) { preyScore = sc; prey = e; }
      }
    }
    // virus
    if (!b.boss && b.size > 160) {
      for (var v = 0; v < S.viruses.length; v++) {
        var vr = S.viruses[v];
        var vdx = vr.x - b.x, vdy = vr.y - b.y, vd = Math.hypot(vdx, vdy) || 1;
        var lim = b.size * RR + 150;
        if (vd < lim) { fx -= (vdx / vd) * 1.5; fy -= (vdy / vd) * 1.5; threat = Math.max(threat, 0.5); }
      }
    }
    var dirx = 0, diry = 0, mode = 'wander';
    if (threat > 0.18 && !b.boss) {
      var fl = Math.hypot(fx, fy) || 1;
      dirx = fx / fl; diry = fy / fl; mode = 'flee';
    } else if (prey && (preyScore > 0.14 || b.boss)) {
      var lead = 0.35;
      var tx = prey.x + (prey.vx || 0) * lead, ty = prey.y + (prey.vy || 0) * lead;
      var l2 = Math.hypot(tx - b.x, ty - b.y) || 1;
      dirx = (tx - b.x) / l2; diry = (ty - b.y) / l2; mode = 'chase';
    } else {
      // orbes les plus proches
      var best = null, bd = vis * 1.5 * t.orbs;
      var orbs = S.scene.getObjects('Petite_sphère');
      for (var k = 0; k < orbs.length; k += 1) {
        var o = orbs[k];
        if (o.__dead) continue;
        var od = Math.hypot(o.getCenterXInScene() - b.x, o.getCenterYInScene() - b.y);
        if (od < bd) { bd = od; best = { x: o.getCenterXInScene(), y: o.getCenterYInScene() }; }
      }
      for (var g = 0; g < S.golds.length; g++) {
        var gd = Math.hypot(S.golds[g].x - b.x, S.golds[g].y - b.y) * 0.6;
        if (gd < bd) { bd = gd; best = S.golds[g]; }
      }
      if (best) {
        var ol = Math.hypot(best.x - b.x, best.y - b.y) || 1;
        dirx = (best.x - b.x) / ol; diry = (best.y - b.y) / ol; mode = 'orb';
      } else {
        b.ang += rand(-0.9, 0.9);
        dirx = Math.cos(b.ang); diry = Math.sin(b.ang);
      }
    }
    // répulsion des murs
    var z = zoneBounds(S);
    var m = 160 + b.size * RR;
    var wx = 0, wy = 0;
    if (b.x - z.l < m) wx += 1 - (b.x - z.l) / m;
    if (z.r - b.x < m) wx -= 1 - (z.r - b.x) / m;
    if (b.y - z.t < m) wy += 1 - (b.y - z.t) / m;
    if (z.b - b.y < m) wy -= 1 - (z.b - b.y) / m;
    dirx += wx * 2.4; diry += wy * 2.4;
    var dl = Math.hypot(dirx, diry) || 1;
    b.tx = dirx / dl; b.ty = diry / dl;
    b.mode = mode;
    if (mode === 'wander') b.ang = Math.atan2(b.ty, b.tx);
    b.timer = rand(0.14, 0.3);
  }

  function updateBots(scene, S, dt) {
    var z = zoneBounds(S);
    var frozen = S.fx.freeze > 0;
    for (var i = 0; i < S.bots.length; i++) {
      var b = S.bots[i];
      b.frozen = frozen;
      if (b.prot > 0) b.prot -= dt;
      if (b.knock > 0) b.knock -= dt;
      b.timer -= dt;
      if (b.timer <= 0) think(S, b);
      var spd = b.base * clamp(Math.pow(128 / b.size, 0.28), 0.5, 1.1);
      if (b.boss) spd = b.bossSpeed || spd;
      if (frozen) spd = 0;
      var dvx = b.tx * spd, dvy = b.ty * spd;
      var k = 1 - Math.exp(-dt * (frozen ? 5 : 3.4));
      b.vx += (dvx - b.vx) * k;
      b.vy += (dvy - b.vy) * k;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      // masse qui fond doucement quand on est gros
      if (b.size > 170 && !b.boss) b.size = Math.max(140, b.size * (1 - 0.0012 * dt * (b.size / 170)));
      if (b.boss) {
        b.bossT -= dt;
        if (b.bossT <= 0) endBoss(S, b, false);
      }
      var m = 40 + b.size * RR;
      b.x = clamp(b.x, z.l + m, z.r - m);
      b.y = clamp(b.y, z.t + m, z.b - m);
    }
  }

  function startBoss(S) {
    if (S.boss || S.dead) return;
    // le bot le plus loin du joueur
    var far = null, fd = -1;
    for (var i = 0; i < S.bots.length; i++) {
      var b = S.bots[i];
      var d = Math.hypot(b.x - S.P.x, b.y - S.P.y);
      if (d > fd) { fd = d; far = b; }
    }
    if (!far) return;
    far.boss = true;
    far.bossT = 40;
    far.size = Math.max(300, S.P.size * 1.5);
    far.name = 'TYRAN';
    far.type = 'hunter';
    far.t = TYPES.hunter;
    far.bossSpeed = clamp(Math.pow(128 / far.size, 0.28), 0.5, 1) * 210 * 0.8;
    far.prot = 2;
    S.boss = far;
    announce(S, '⚠ LE TYRAN ARRIVE !', '#ff5470');
    feedAdd(S, '👑 Le TYRAN est apparu');
    sfx('event');
    shake(S, 8);
    vibrate([60, 40, 60]);
  }
  function endBoss(S, b, eaten) {
    b.boss = false;
    if (S.boss === b) S.boss = null;
    if (!eaten) { feedAdd(S, '👑 Le TYRAN a disparu'); burst(S, b.x, b.y, 0xffd54a, 20, 400, 6); }
    respawnBot(S, b);
  }

  function runEvent(scene, S) {
    var r = Math.random();
    if (S.t > 55 && !S.boss && r < 0.4) { startBoss(S); }
    else if (r < 0.7) {
      announce(S, '☄ PLUIE D\'ORBES !', '#7ee0ff');
      sfx('event');
      for (var i = 0; i < 48; i++) {
        var a = rand(0, 6.28), d = rand(80, 900);
        spawnOrb(scene, S, false, S.P.x + Math.cos(a) * d, S.P.y + Math.sin(a) * d);
      }
    } else {
      S.goldRush = 25;
      announce(S, '🌟 RUÉE VERS L\'OR !', '#ffd54a');
      sfx('event');
      for (var j = 0; j < 16; j++) spawnOrb(scene, S, true, S.P.x + rand(-800, 800), S.P.y + rand(-800, 800));
    }
    S.eventT = rand(40, 65);
  }

  /* ------------------------------------------------------------------ */
  /* Entrées (dash)                                                      */
  /* ------------------------------------------------------------------ */
  var DASH_BTN = { x: 86, y: 1180, r: 60 };
  function dashRequested(scene, S) {
    var im = scene.getGame().getInputManager();
    var want = false;
    if (im.wasKeyJustPressed(32) || im.wasKeyJustPressed(16)) want = true;
    var layer = null;
    try { layer = scene.getLayer('boutton'); } catch (e) { layer = null; }
    function hit(sx, sy) {
      var p = [0, 0];
      try { if (layer) p = layer.convertCoords(sx, sy, 0, p) || p; else p = [sx, sy]; } catch (e) { p = [sx, sy]; }
      return Math.hypot(p[0] - DASH_BTN.x, p[1] - DASH_BTN.y) <= DASH_BTN.r * 1.25;
    }
    try {
      var started = im.getStartedTouchIdentifiers();
      for (var i = 0; i < started.length; i++) {
        if (hit(im.getTouchX(started[i]), im.getTouchY(started[i]))) want = true;
      }
      var pressed = im.isMouseButtonPressed(0);
      if (pressed && !S.prevPressed && hit(im.getMouseX(), im.getMouseY())) want = true;
      S.prevPressed = pressed;
    } catch (e) { /* ignore */ }
    return want;
  }

  /* ------------------------------------------------------------------ */
  /* Mort du joueur                                                      */
  /* ------------------------------------------------------------------ */
  function killPlayer(S, reason, by) {
    if (S.dead) return;
    S.dead = true;
    S.deadT = 0;
    S.reason = reason;
    sfx('die');
    vibrate([120, 60, 200]);
    shake(S, 26);
    burst(S, S.P.x, S.P.y, 0xff5470, 50, 650, 9);
    burst(S, S.P.x, S.P.y, 0xffffff, 24, 400, 6);
    ring(S, S.P.x, S.P.y, S.P.size * RR, S.P.size * 1.4, 0xff5470, 0.6);
    safe(function () { S.player.hide(true); });
    if (by && by.name) feedAdd(S, '💀 ' + by.name + ' t\'a mangé');
  }

  function finishRun(scene, S) {
    var sv = loadSave();
    var coins = Math.floor(S.score / 30) + S.kills * 2 + S.bossKills * 40;
    S.coins = coins;
    var newBest = S.score > sv.best;
    var oldBest = sv.best;
    if (newBest) sv.best = S.score;
    sv.pieces += coins;
    sv.kills += S.kills;
    sv.games += 1;
    sv.time += S.t;
    sv.maxSize = Math.max(sv.maxSize, Math.round(S.maxSize));
    sv.dashes += S.dashes;
    sv.bossKills += S.bossKills;
    writeSave();
    syncCoins(gameRef);
    BB.run = {
      score: S.score, best: sv.best, newBest: newBest, oldBest: oldBest, kills: S.kills, time: S.t,
      coins: coins, maxSize: Math.round(S.maxSize), reason: S.reason, rank: S.rank,
      comboMax: S.comboMax, ach: S.unlocked.slice(), total: ACH.length, unlockedTotal: Object.keys(sv.ach).length
    };
    if (SEND_ONLINE_SCORE && S.score > 0) {
      safe(function () {
        if (gdjs.evtTools && gdjs.evtTools.leaderboards && gdjs.evtTools.leaderboards.savePlayerScore) {
          gdjs.evtTools.leaderboards.savePlayerScore(scene, LEADERBOARD_ID, S.score, sv.name);
        }
      });
    }
    gdjs.evtTools.runtimeScene.replaceScene(scene, 'GameOver');
  }

  /* ------------------------------------------------------------------ */
  /* Boucle principale                                                   */
  /* ------------------------------------------------------------------ */
  BB.updateGame = function (scene) {
    var S = scene.__bb;
    if (!S) {
      try { S = scene.__bb = createState(scene); } catch (e) { console.error('[BB] init', e); S = scene.__bb = { broken: true }; }
      if (S && !S.broken) S.scene = scene;
    }
    if (!S || S.broken) return;
    S.scene = scene;
    try { frame(scene, S); }
    catch (e) { if (!S.err) { S.err = 1; console.error('[BB] frame', e); } }
  };

  function frame(scene, S) {
    var P = S.P, td = S.td;
    var dt = Math.min(scene.getTimeManager().getElapsedTime() / 1000, 0.05);

    // pause (boîte « Quitter ? » affichée)
    if (scene.getObjects('Quitter_ou_pas').length > 0) {
      if (td) { td.setXVelocity(0); td.setYVelocity(0); }
      return;
    }

    S.t += dt;
    var player = S.player;

    // ---- entrées clavier supplémentaires (ZQSD / WASD) ----
    var im = scene.getGame().getInputManager();
    if (td && !S.dead) {
      if (im.isKeyPressed(65) || im.isKeyPressed(81)) td.simulateLeftKey();
      if (im.isKeyPressed(68)) td.simulateRightKey();
      if (im.isKeyPressed(87) || im.isKeyPressed(90)) td.simulateUpKey();
      if (im.isKeyPressed(83)) td.simulateDownKey();
    }

    // ---- position/vitesse du joueur ----
    P.x = player.getCenterXInScene();
    P.y = player.getCenterYInScene();
    if (td) { P.vx = td.getXVelocity(); P.vy = td.getYVelocity(); }
    var sp = Math.hypot(P.vx, P.vy);
    if (sp > 20) { S.lastDirX = P.vx / sp; S.lastDirY = P.vy / sp; }

    // ---- timers ----
    for (var key in S.fx) if (S.fx[key] > 0) S.fx[key] = Math.max(0, S.fx[key] - dt);
    if (S.goldRush > 0) S.goldRush -= dt;
    if (S.comboT > 0) { S.comboT -= dt; if (S.comboT <= 0) S.combo = 0; }
    if (P.prot > 0) P.prot -= dt;
    P.shield = S.fx.shield > 0 && !S.dead;
    S.dashCd = Math.max(0, S.dashCd - dt);

    if (!S.dead) {
      // ---- dash ----
      if (dashRequested(scene, S) && S.dashCd <= 0 && S.dashT <= 0 && td) {
        S.dashT = 0.55;
        S.dashCd = 4.5;
        S.dashes++;
        var dxv = S.lastDirX, dyv = S.lastDirY;
        S.dashDirX = dxv; S.dashDirY = dyv;
        sfx('dash');
        vibrate(25);
        shake(S, 4);
      }
      var maxSp = clamp(210 * Math.pow(S.baseSize / P.size, 0.28), 95, 210);
      if (S.fx.speed > 0) maxSp *= 1.5;
      if (S.dashT > 0) {
        S.dashT -= dt;
        if (td) {
          td.setMaxSpeed(maxSp * 2.4);
          td.setAcceleration(3200);
          td.setDeceleration(300);
          td.setXVelocity(S.dashDirX * maxSp * 2.4);
          td.setYVelocity(S.dashDirY * maxSp * 2.4);
        }
        if (Math.random() < 0.9) burst(S, P.x - S.dashDirX * P.size * 0.3, P.y - S.dashDirY * P.size * 0.3, 0x7ee0ff, 2, 120, 7);
      } else if (td) {
        td.setMaxSpeed(maxSp);
        td.setAcceleration(520);
        td.setDeceleration(900);
      }
    } else if (td) {
      td.setXVelocity(0); td.setYVelocity(0);
    }

    // ---- arène ----
    resizeZone(S, false);

    // ---- apparition d'orbes / virus / power-ups / événements ----
    S.spawnT += dt;
    var orbCount = 0;
    var orbsArr = scene.getObjects('Petite_sphère');
    for (var oi = 0; oi < orbsArr.length; oi++) if (!orbsArr[oi].__dead) orbCount++;
    S.orbs = orbCount + S.golds.length;
    var target = orbTarget(S);
    var rate = S.goldRush > 0 ? 0.12 : 0.22;
    while (S.spawnT >= rate) {
      S.spawnT -= rate;
      if (S.orbs < target) { spawnOrb(scene, S, false); S.orbs++; }
    }
    while (S.viruses.length < 9) spawnVirus(S);
    S.puT -= dt;
    if (S.puT <= 0) {
      S.puT = rand(9, 14);
      if (S.pickups.length < 3) spawnPickup(S);
    }
    if (!S.dead) {
      S.eventT -= dt;
      if (S.eventT <= 0) runEvent(scene, S);
    }

    // ---- bots ----
    updateBots(scene, S, dt);

    // ---- orbes : aimant + manger ----
    eatOrbs(scene, S, dt, orbsArr);

    // ---- power-ups, virus ----
    updatePickups(S, dt);
    updateViruses(S, dt);

    // ---- combats ----
    resolveFights(scene, S);

    // ---- usure du joueur ----
    if (!S.dead && P.size > 170) P.size = Math.max(150, P.size * (1 - 0.0012 * dt * (P.size / 170)));

    // ---- statistiques ----
    if (P.size > S.maxSize) S.maxSize = P.size;

    // ---- bords de l'arène ----
    var z = zoneBounds(S);
    var pr = P.size * RR;
    var edgeMin = Math.min(P.x - z.l, z.r - P.x, P.y - z.t, z.b - P.y) - pr;
    S.edgeMin = edgeMin;
    if (!S.dead) {
      if (edgeMin < -20) killPlayer(S, 'Mur électrique !', null);
      else if (edgeMin < 160) {
        S.warnT -= dt;
        if (S.warnT <= 0) { S.warnT = 0.5; sfx('warn'); }
      }
    }

    // ---- taille appliquée aux sprites ----
    applySize(P);
    for (var bi = 0; bi < S.bots.length; bi++) {
      var b = S.bots[bi];
      applySize(b);
      b.o.setCenterPositionInScene(b.x, b.y);
      var blink = b.prot > 0 && Math.floor(S.t * 10) % 2 === 0;
      try { b.o.setOpacity(blink ? 110 : 255); } catch (e) { /* ignore */ }
    }
    if (!S.dead) {
      try { player.setOpacity(P.prot > 0 && Math.floor(S.t * 10) % 2 === 0 ? 120 : 255); } catch (e) { /* ignore */ }
    }
    safe(function () { scene.getGame().getVariables().get('px du jouer').setNumber(P.size); });

    // ---- texte "Size" d'origine ----
    var tobj = scene.getObjects('NewText')[0];
    if (tobj) tobj.setString('Size: ' + Math.round(P.size) + ' px');

    // ---- classement ----
    S.rankT -= dt;
    if (S.rankT <= 0) { S.rankT = 0.3; computeRanking(S, dt); }
    if (S.rank === 1 && !S.dead) S.kingT += dt; else S.kingT = Math.max(0, S.kingT - dt * 2);

    // ---- succès ----
    S.achT = (S.achT || 0) - dt;
    if (S.achT <= 0) { S.achT = 0.5; checkAch(S); }

    // ---- caméra ----
    updateCamera(scene, S, dt);

    // ---- effets + HUD ----
    updateFx(S, dt);
    safe(function () { drawWorld(S, dt); });
    safe(function () { drawHud(scene, S, dt); });

    // ---- mort : attendre la fin de l'animation ----
    if (S.dead) {
      S.deadT += dt;
      if (S.deadT > 1.15 && !S.finished) { S.finished = true; finishRun(scene, S); }
    }
  }

  function applySize(e) {
    var o = e.o;
    if (Math.abs(o.getWidth() - e.size) > 0.05) {
      var cx = e.isPlayer ? o.getCenterXInScene() : e.x;
      var cy = e.isPlayer ? o.getCenterYInScene() : e.y;
      o.setWidth(e.size);
      o.setHeight(e.size);
      o.setCenterPositionInScene(cx, cy);
    }
  }

  function updateCamera(scene, S, dt) {
    var P = S.P;
    var cam = gdjs.evtTools.camera;
    if (!S.camReady) { S.camX = P.x; S.camY = P.y; S.camReady = true; }
    var k = 1 - Math.pow(0.001, dt);
    S.camX += (P.x - S.camX) * k;
    S.camY += (P.y - S.camY) * k;
    var ratio = P.size / S.baseSize;
    var zt = clamp(1 / Math.pow(Math.max(1, ratio), 0.55), 0.3, 1);
    if (S.dashT > 0) zt *= 0.94;
    var kz = 1 - Math.pow(0.0005, dt);
    S.zoom += (zt - S.zoom) * kz;
    var sx = 0, sy = 0;
    if (S.shake > 0.2) {
      sx = rand(-1, 1) * S.shake; sy = rand(-1, 1) * S.shake;
      S.shake *= Math.pow(0.02, dt);
    } else S.shake = 0;
    cam.setCameraX(scene, S.camX + sx, '', 0);
    cam.setCameraY(scene, S.camY + sy, '', 0);
    cam.setCameraZoom(scene, S.zoom, '', 0);
  }

  /* ------------------------------------------------------------------ */
  /* Orbes                                                               */
  /* ------------------------------------------------------------------ */
  function eatOrbs(scene, S, dt, orbsArr) {
    var P = S.P;
    var ents = S.ents;
    var magnet = S.fx.magnet > 0 && !S.dead;
    var mr = 460 + P.size * 0.6;
    for (var i = 0; i < orbsArr.length; i++) {
      var o = orbsArr[i];
      if (o.__dead) continue;
      var ox = o.getCenterXInScene(), oy = o.getCenterYInScene();
      if (magnet) {
        var md = Math.hypot(P.x - ox, P.y - oy);
        if (md < mr && md > 1) {
          var pull = (1 - md / mr) * 900 + 160;
          ox += ((P.x - ox) / md) * pull * dt;
          oy += ((P.y - oy) / md) * pull * dt;
          o.setCenterPositionInScene(ox, oy);
        }
      }
      for (var j = 0; j < ents.length; j++) {
        var e = ents[j];
        if (e.isPlayer && S.dead) continue;
        if (e.frozen) continue;
        var rr = e.size * RR;
        var dx = ox - e.x;
        if (dx > rr + 14 || dx < -rr - 14) continue;
        var dy = oy - e.y;
        if (dx * dx + dy * dy < (rr + 4) * (rr + 4)) {
          o.__dead = true;
          o.deleteFromScene();
          e.size = addMass(e.size, 1500);
          if (e.isPlayer) {
            gainScore(S, 1, ox, oy);
            sfx('eat', 45);
          }
          break;
        }
      }
    }
    // orbes dorés
    for (var g = S.golds.length - 1; g >= 0; g--) {
      var gd = S.golds[g];
      var done = false;
      if (magnet) {
        var gmd = Math.hypot(P.x - gd.x, P.y - gd.y);
        if (gmd < mr && gmd > 1) {
          var gp = (1 - gmd / mr) * 900 + 160;
          gd.x += ((P.x - gd.x) / gmd) * gp * dt;
          gd.y += ((P.y - gd.y) / gmd) * gp * dt;
        }
      }
      for (var k = 0; k < ents.length && !done; k++) {
        var en = ents[k];
        if (en.isPlayer && S.dead) continue;
        if (en.frozen) continue;
        var er = en.size * RR + gd.r;
        if ((gd.x - en.x) * (gd.x - en.x) + (gd.y - en.y) * (gd.y - en.y) < er * er) {
          en.size = addMass(en.size, 6500);
          if (en.isPlayer) {
            gainScore(S, 10, gd.x, gd.y);
            burst(S, gd.x, gd.y, 0xffd54a, 10, 260, 5);
            sfx('gold');
            vibrate(12);
          }
          S.golds.splice(g, 1);
          done = true;
        }
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Power-ups                                                           */
  /* ------------------------------------------------------------------ */
  function updatePickups(S, dt) {
    var P = S.P;
    for (var i = S.pickups.length - 1; i >= 0; i--) {
      var p = S.pickups[i];
      p.life -= dt;
      p.ph += dt * 3;
      if (p.life <= 0) { removePickup(S, p); continue; }
      if (S.dead) continue;
      var d = Math.hypot(p.x - P.x, p.y - P.y);
      if (d < P.size * RR + 42) {
        takePower(S, p.type, p.x, p.y);
        removePickup(S, p);
      }
    }
  }
  function takePower(S, type, x, y) {
    var def = PU[type];
    S.fx[type] = def.dur;
    S.powersTaken++;
    sfx('power');
    vibrate(20);
    burst(S, x, y, def.color, 22, 420, 6);
    ring(S, x, y, 20, 160, def.color, 0.5);
    announce(S, def.icon + ' ' + def.label, '#ffffff');
    if (type === 'freeze') {
      for (var i = 0; i < S.bots.length; i++) { S.bots[i].vx = 0; S.bots[i].vy = 0; }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Virus                                                               */
  /* ------------------------------------------------------------------ */
  function updateViruses(S, dt) {
    for (var v = S.viruses.length - 1; v >= 0; v--) {
      var vr = S.viruses[v];
      vr.ph += dt * 2;
      var popped = false;
      for (var i = 0; i < S.ents.length && !popped; i++) {
        var e = S.ents[i];
        if (e.isPlayer && S.dead) continue;
        if (e.prot > 0) continue;
        if (e.isPlayer && e.shield) continue;
        if (e.size < vr.size * 1.12) continue;
        var d = Math.hypot(vr.x - e.x, vr.y - e.y);
        if (d < e.size * RR - vr.size * RR * 0.15) {
          popped = true;
          var lost = e.size * (e.boss ? 0.3 : 0.26);
          e.size = Math.max(S.baseSize * 0.8, e.size - lost);
          var n = 8;
          for (var k = 0; k < n; k++) {
            var a = (k / n) * 6.283;
            spawnOrb(S.scene, S, false, e.x + Math.cos(a) * (e.size * RR + 60), e.y + Math.sin(a) * (e.size * RR + 60));
          }
          burst(S, vr.x, vr.y, 0x7dff6a, 24, 500, 7);
          ring(S, vr.x, vr.y, 20, 220, 0x7dff6a, 0.45);
          if (e.isPlayer) {
            sfx('pop');
            vibrate(60);
            shake(S, 12);
            S.combo = 0; S.comboT = 0;
            announce(S, '💥 PIQUÉ !', '#9dff7a');
          } else sfx('pop', 200);
          S.viruses.splice(v, 1);
        }
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Combats                                                             */
  /* ------------------------------------------------------------------ */
  function canEat(a, b) {
    if (a.frozen) return false;
    if (a.prot > 0 || b.prot > 0) return false;
    if (a.size < b.size * 1.08) return false;
    var d = Math.hypot(a.x - b.x, a.y - b.y);
    return d < a.size * RR - b.size * RR * 0.3;
  }

  function resolveFights(scene, S) {
    var P = S.P, ents = S.ents;
    for (var i = 0; i < ents.length; i++) {
      for (var j = i + 1; j < ents.length; j++) {
        var A = ents[i], B = ents[j];
        if ((A.isPlayer || B.isPlayer) && S.dead) continue;
        var big = null, small = null;
        if (A.size > B.size) { big = A; small = B; } else { big = B; small = A; }
        if (!canEat(big, small)) continue;
        // bouclier du joueur
        if (small.isPlayer && small.shield) {
          if (big.knock <= 0) {
            var kdx = big.x - small.x, kdy = big.y - small.y, kd = Math.hypot(kdx, kdy) || 1;
            big.vx = (kdx / kd) * 650; big.vy = (kdy / kd) * 650;
            big.tx = kdx / kd; big.ty = kdy / kd;
            big.timer = 0.7;
            big.knock = 0.5;
            ring(S, small.x, small.y, small.size * RR, small.size * RR + 90, 0x3ec6ff, 0.35);
            sfx('shield', 120);
            shake(S, 5);
          }
          continue;
        }
        if (small.shield) continue;
        // manger
        big.size = addMass(big.size, small.size * small.size * 0.85);
        if (small.isPlayer) {
          killPlayer(S, 'Mangé par ' + big.name, big);
        } else {
          var wasBoss = small.boss;
          if (big.isPlayer) {
            S.kills++;
            bumpCombo(S);
            var pts = 50 + Math.floor(small.size / 5) + (wasBoss ? 600 : 0);
            gainScore(S, pts, small.x, small.y);
            sfx('kill');
            vibrate(30);
            shake(S, wasBoss ? 14 : 6);
            burst(S, small.x, small.y, 0xffffff, 26, 520, 7);
            burst(S, small.x, small.y, wasBoss ? 0xffd54a : 0x7ee0ff, 18, 380, 6);
            ring(S, small.x, small.y, small.size * RR, small.size * 1.1, 0xffffff, 0.45);
            feedAdd(S, '⚔ Toi → ' + small.name);
            if (wasBoss) {
              S.bossKills++;
              announce(S, '👑 TYRAN VAINCU !', '#ffd54a');
            } else if (S.combo === 2) announce(S, 'Double kill !', '#ffffff');
            else if (S.combo === 3) announce(S, 'Triple kill !', '#ffe066');
            else if (S.combo >= 4 && S.combo % 2 === 0) announce(S, 'RAMPAGE !', '#ff9d5c');
          } else {
            feedAdd(S, big.name + ' → ' + small.name);
            burst(S, small.x, small.y, 0xffffff, 10, 300, 5);
          }
          if (wasBoss) endBoss(S, small, true); else respawnBot(S, small);
        }
      }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Classement                                                          */
  /* ------------------------------------------------------------------ */
  function computeRanking(S) {
    var arr = S.ents.slice().sort(function (a, b) { return b.size - a.size; });
    S.sorted = arr;
    S.rank = arr.indexOf(S.P) + 1;
  }

  /* ------------------------------------------------------------------ */
  /* Particules et effets                                                */
  /* ------------------------------------------------------------------ */
  function updateFx(S, dt) {
    for (var i = S.parts.length - 1; i >= 0; i--) {
      var p = S.parts[i];
      p.life -= dt;
      if (p.life <= 0) { S.parts.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.vx *= Math.pow(0.04, dt); p.vy *= Math.pow(0.04, dt);
    }
    for (var r = S.rings.length - 1; r >= 0; r--) {
      S.rings[r].life -= dt;
      if (S.rings[r].life <= 0) S.rings.splice(r, 1);
    }
    for (var f = S.floats.length - 1; f >= 0; f--) {
      var ft = S.floats[f];
      ft.life -= dt;
      ft.y -= 70 * dt;
      var a = clamp(ft.life / ft.max, 0, 1);
      ft.t.alpha = Math.min(1, a * 2);
      ft.t.position.set(ft.x, ft.y);
      ft.t.scale.set(clamp(1 / Math.max(0.3, S.zoom), 1, 2.6));
      if (ft.life <= 0) {
        try { ft.t.destroy(); } catch (e) { /* ignore */ }
        S.floats.splice(f, 1);
      }
    }
    for (var d = S.feed.length - 1; d >= 0; d--) {
      S.feed[d].t -= dt;
      if (S.feed[d].t <= 0) S.feed.splice(d, 1);
    }
  }

  /* ------------------------------------------------------------------ */
  /* Rendu du monde                                                      */
  /* ------------------------------------------------------------------ */
  var STAR = null;
  function virusPoly(cx, cy, r, ph) {
    var pts = [];
    var n = 36;
    for (var i = 0; i < n; i++) {
      var a = (i / n) * 6.2832 + ph * 0.15;
      var rr = i % 2 === 0 ? r * 1.12 : r * 0.86;
      pts.push(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    return pts;
  }

  function drawWorld(S, dt) {
    if (!S.gBelow) return;
    var g = S.gBelow, a = S.gAbove, P = S.P;
    g.clear(); a.clear();
    var z = zoneBounds(S);
    // bord de l'arène
    var danger = clamp(1 - (S.edgeMin || 999) / 300, 0, 1);
    var pulse = 0.55 + 0.45 * Math.sin(S.t * 6);
    g.lineStyle(26, 0xff2a4d, 0.18 + 0.3 * danger * pulse);
    g.drawRect(z.l - 8, z.t - 8, z.r - z.l + 16, z.b - z.t + 16);
    g.lineStyle(10, 0xff5470, 0.85);
    g.drawRect(z.l, z.t, z.r - z.l, z.b - z.t);
    g.lineStyle(0);
    // champ de l'aimant
    if (S.fx.magnet > 0 && !S.dead) {
      g.lineStyle(4, 0xff4d6d, 0.35 + 0.2 * Math.sin(S.t * 8));
      g.drawCircle(P.x, P.y, 460 + P.size * 0.6);
      g.lineStyle(0);
    }
    // virus
    for (var v = 0; v < S.viruses.length; v++) {
      var vr = S.viruses[v];
      var vp = 1 + Math.sin(vr.ph) * 0.04;
      var r = vr.size * RR * vp;
      g.beginFill(0x2d7a2a, 0.35); g.drawCircle(vr.x, vr.y, r * 1.55); g.endFill();
      g.lineStyle(3, 0x0b3b0f, 0.9);
      g.beginFill(0x4cd137, 1); g.drawPolygon(virusPoly(vr.x, vr.y, r, vr.ph)); g.endFill();
      g.lineStyle(0);
      g.beginFill(0x8cff6a, 0.9); g.drawCircle(vr.x, vr.y, r * 0.55); g.endFill();
    }
    // orbes dorés
    for (var i = 0; i < S.golds.length; i++) {
      var gd = S.golds[i];
      var gp = 1 + Math.sin(S.t * 5 + gd.ph) * 0.12;
      g.beginFill(0xffd54a, 0.22); g.drawCircle(gd.x, gd.y, gd.r * 2.2 * gp); g.endFill();
      g.lineStyle(3, 0xb8860b, 1);
      g.beginFill(0xffd54a, 1); g.drawCircle(gd.x, gd.y, gd.r * gp); g.endFill();
      g.lineStyle(0);
      g.beginFill(0xfff2a8, 0.9); g.drawCircle(gd.x - gd.r * 0.25, gd.y - gd.r * 0.25, gd.r * 0.35); g.endFill();
    }
    // power-ups
    for (var k = 0; k < S.pickups.length; k++) {
      var p = S.pickups[k];
      var def = PU[p.type];
      var bob = Math.sin(p.ph) * 5;
      var fade = p.life < 5 ? (Math.floor(S.t * 6) % 2 ? 0.4 : 1) : 1;
      g.beginFill(def.color, 0.22 * fade); g.drawCircle(p.x, p.y, 58 + Math.sin(p.ph * 1.3) * 5); g.endFill();
      g.lineStyle(4, def.color, 0.95 * fade);
      g.beginFill(0x10131c, 0.75 * fade); g.drawCircle(p.x, p.y + bob, 36); g.endFill();
      g.lineStyle(0);
      if (p.txt) { p.txt.position.set(p.x, p.y + bob); p.txt.alpha = fade; }
    }

    // ---------- au-dessus ----------
    // bots : auras / givre / couronne du boss
    var scl = clamp(1 / Math.max(0.3, S.zoom), 1, 2.4);
    for (var b = 0; b < S.bots.length; b++) {
      var bt = S.bots[b];
      var br = bt.size * RR;
      if (bt.boss) {
        a.lineStyle(6, 0xff3355, 0.55 + 0.3 * Math.sin(S.t * 8));
        a.drawCircle(bt.x, bt.y, br + 14);
        a.lineStyle(0);
        var cy0 = bt.y - br - 6;
        a.beginFill(0xffd54a, 1);
        a.drawPolygon([bt.x - 34, cy0, bt.x - 34, cy0 - 30, bt.x - 16, cy0 - 14, bt.x, cy0 - 38, bt.x + 16, cy0 - 14, bt.x + 34, cy0 - 30, bt.x + 34, cy0]);
        a.endFill();
      }
      if (bt.frozen) {
        a.beginFill(0x9be7ff, 0.35); a.drawCircle(bt.x, bt.y, br); a.endFill();
        a.lineStyle(4, 0xe8fbff, 0.8); a.drawCircle(bt.x, bt.y, br); a.lineStyle(0);
      }
      if (bt.prot > 0) {
        a.lineStyle(3, 0xffffff, 0.4); a.drawCircle(bt.x, bt.y, br + 8); a.lineStyle(0);
      }
      // étiquette
      if (bt.label) {
        var tx = bt.name + (bt.boss ? '' : '\n' + Math.round(bt.size));
        if (bt.lastTxt !== tx) { bt.label.text = tx; bt.lastTxt = tx; }
        bt.label.style.fill = bt.boss ? '#ffd54a' : (bt.size > P.size * 1.08 ? '#ff8f9f' : (bt.size * 1.08 < P.size ? '#9dffb0' : '#ffffff'));
        bt.label.scale.set(scl * 0.85);
        bt.label.position.set(bt.x, bt.y - br - (bt.boss ? 44 : 8));
      }
    }
    // joueur : bouclier / glow
    if (!S.dead) {
      var pr = P.size * RR;
      if (P.shield) {
        a.beginFill(0x3ec6ff, 0.16 + 0.06 * Math.sin(S.t * 6)); a.drawCircle(P.x, P.y, pr + 14); a.endFill();
        a.lineStyle(5, 0x7fdcff, 0.9); a.drawCircle(P.x, P.y, pr + 14); a.lineStyle(0);
      }
      if (S.fx.speed > 0) {
        a.lineStyle(4, 0xffd400, 0.6); a.drawCircle(P.x, P.y, pr + 8); a.lineStyle(0);
      }
      if (S.fx.double > 0) {
        a.lineStyle(3, 0x5dff7a, 0.6); a.drawCircle(P.x, P.y, pr + 20); a.lineStyle(0);
      }
    }
    // anneaux
    for (var r2 = 0; r2 < S.rings.length; r2++) {
      var rg = S.rings[r2];
      var t = 1 - rg.life / rg.max;
      a.lineStyle(6 * (1 - t) + 1, rg.color, 1 - t);
      a.drawCircle(rg.x, rg.y, rg.r0 + (rg.r1 - rg.r0) * t);
    }
    a.lineStyle(0);
    // particules
    for (var q = 0; q < S.parts.length; q++) {
      var pt = S.parts[q];
      a.beginFill(pt.color, clamp(pt.life / pt.max, 0, 1));
      a.drawCircle(pt.x, pt.y, pt.size * clamp(0.4 + pt.life / pt.max, 0.4, 1.2));
      a.endFill();
    }
  }

  /* ------------------------------------------------------------------ */
  /* HUD                                                                 */
  /* ------------------------------------------------------------------ */
  function drawHud(scene, S, dt) {
    if (!S.gHud || !S.tx) return;
    var g = S.gHud, tx = S.tx, P = S.P;
    g.clear();

    // --- bandeaux rouges quand on approche du bord ---
    var z = zoneBounds(S);
    var pr = P.size * RR;
    var dists = [
      { d: P.x - z.l - pr, side: 'l' }, { d: z.r - P.x - pr, side: 'r' },
      { d: P.y - z.t - pr, side: 't' }, { d: z.b - P.y - pr, side: 'b' }
    ];
    for (var i = 0; i < dists.length; i++) {
      var al = clamp(1 - dists[i].d / 320, 0, 1);
      if (al <= 0) continue;
      var pulse = 0.7 + 0.3 * Math.sin(S.t * 9);
      for (var k = 0; k < 6; k++) {
        var wdt = (6 - k) * 16;
        g.beginFill(0xff1744, al * pulse * 0.1 * (1 + k * 0.1));
        if (dists[i].side === 'l') g.drawRect(0, 0, wdt, 1280);
        else if (dists[i].side === 'r') g.drawRect(720 - wdt, 0, wdt, 1280);
        else if (dists[i].side === 't') g.drawRect(0, 0, 720, wdt);
        else g.drawRect(0, 1280 - wdt, 720, wdt);
        g.endFill();
      }
    }

    // --- classement ---
    g.beginFill(0x000000, 0.42); g.drawRoundedRect(12, 10, 250, 190, 16); g.endFill();
    var sorted = S.sorted || [];
    var rows = [];
    for (var r = 0; r < Math.min(5, sorted.length); r++) rows.push({ e: sorted[r], n: r + 1 });
    if (S.rank > 5) rows[4] = { e: P, n: S.rank };
    for (var rr = 0; rr < tx.lb.length; rr++) {
      var row = rows[rr];
      var tt = tx.lb[rr];
      if (!row) { tt.visible = false; continue; }
      tt.visible = true;
      var nm = row.e.isPlayer ? 'Toi' : row.e.name;
      if (nm.length > 9) nm = nm.slice(0, 9) + '…';
      setTxt(tt, row.n + '. ' + nm + '  ' + Math.round(row.e.size));
      tt.style.fill = row.e.isPlayer ? '#ffe066' : (row.e.boss ? '#ff8095' : '#ffffff');
    }
    tx.lb[5].visible = false;

    // --- score ---
    setTxt(tx.score, String(S.score));
    var mult = comboMult(S) * (S.fx.double > 0 ? 2 : 1);
    var sub = '⏱ ' + fmtTime(S.t) + '   🏅 #' + S.rank + '/' + S.ents.length;
    setTxt(tx.sub, sub);
    var best = loadSave().best;
    setTxt(tx.rank, S.score > best ? '🎉 NOUVEAU RECORD' : 'Record ' + best);
    tx.rank.position.set(14, 208);
    // combo
    if (S.combo > 1) {
      var cw = 220;
      g.beginFill(0x000000, 0.4); g.drawRoundedRect(300, 82, cw, 14, 7); g.endFill();
      g.beginFill(0xffd54a, 1); g.drawRoundedRect(300, 82, cw * clamp(S.comboT / 3.5, 0, 1), 14, 7); g.endFill();
    }
    if (mult > 1) setTxt(tx.sub, sub + '   x' + mult);

    // --- puces de power-ups ---
    var active = [];
    for (var key in PU) if (S.fx[key] > 0) active.push(key);
    var startX = 410 - (active.length - 1) * 31;
    for (var ck in tx.chips) tx.chips[ck].visible = false;
    for (var c = 0; c < active.length; c++) {
      var kx = active[c], def = PU[kx];
      var cx = startX + c * 62, cy = 122;
      g.beginFill(0x000000, 0.5); g.drawCircle(cx, cy, 27); g.endFill();
      var frac = clamp(S.fx[kx] / def.dur, 0, 1);
      g.lineStyle(5, def.color, 1);
      g.arc(cx, cy, 27, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac);
      g.lineStyle(0);
      var ch = tx.chips[kx];
      ch.visible = true; ch.position.set(cx, cy);
    }

    // --- minimap ---
    var mx = 14, my = 960, ms = 150;
    var sc = ms / Math.max(z.r - z.l, z.b - z.t);
    var mw = (z.r - z.l) * sc, mh = (z.b - z.t) * sc;
    g.beginFill(0x0b1020, 0.55); g.drawRoundedRect(mx - 4, my - 4, mw + 8, mh + 8, 8); g.endFill();
    g.lineStyle(2, 0xff5470, 0.9); g.drawRect(mx, my, mw, mh); g.lineStyle(0);
    for (var v = 0; v < S.viruses.length; v++) {
      g.beginFill(0x4cd137, 0.9); g.drawCircle(mx + (S.viruses[v].x - z.l) * sc, my + (S.viruses[v].y - z.t) * sc, 2.5); g.endFill();
    }
    for (var pk = 0; pk < S.pickups.length; pk++) {
      g.beginFill(PU[S.pickups[pk].type].color, 1); g.drawCircle(mx + (S.pickups[pk].x - z.l) * sc, my + (S.pickups[pk].y - z.t) * sc, 3.5); g.endFill();
    }
    for (var b = 0; b < S.bots.length; b++) {
      var bt = S.bots[b];
      var col = bt.boss ? 0xffd54a : (bt.size > P.size * 1.08 ? 0xff5470 : (bt.size * 1.08 < P.size ? 0x5dff7a : 0xffffff));
      g.beginFill(col, 1); g.drawCircle(mx + (bt.x - z.l) * sc, my + (bt.y - z.t) * sc, bt.boss ? 6 : clamp(bt.size * 0.02 * 1.4, 2, 5)); g.endFill();
    }
    g.lineStyle(2, 0xffffff, 1);
    g.beginFill(0x3ec6ff, 1); g.drawCircle(mx + (P.x - z.l) * sc, my + (P.y - z.t) * sc, 5); g.endFill();
    g.lineStyle(0);

    // --- flèche vers le TYRAN ---
    if (S.boss && !S.dead) {
      var bx = S.boss.x - P.x, by = S.boss.y - P.y, bd = Math.hypot(bx, by) || 1;
      var ang = Math.atan2(by, bx);
      var ax = 360 + Math.cos(ang) * 250, ay = 640 + Math.sin(ang) * 250;
      var onScreen = bd * S.zoom < 330;
      if (!onScreen) {
        g.beginFill(0xff3355, 0.9 + 0.1 * Math.sin(S.t * 10));
        g.drawPolygon([
          ax + Math.cos(ang) * 26, ay + Math.sin(ang) * 26,
          ax + Math.cos(ang + 2.5) * 22, ay + Math.sin(ang + 2.5) * 22,
          ax + Math.cos(ang - 2.5) * 22, ay + Math.sin(ang - 2.5) * 22
        ]);
        g.endFill();
      }
    }

    // --- bouton DASH ---
    var ready = S.dashCd <= 0 && S.dashT <= 0;
    g.beginFill(0x000000, 0.45); g.drawCircle(DASH_BTN.x, DASH_BTN.y, DASH_BTN.r); g.endFill();
    g.lineStyle(5, ready ? 0x7ee0ff : 0x69707d, 1); g.drawCircle(DASH_BTN.x, DASH_BTN.y, DASH_BTN.r); g.lineStyle(0);
    if (!ready) {
      var frac2 = 1 - clamp(S.dashCd / 4.5, 0, 1);
      g.lineStyle(7, 0xffd54a, 1);
      g.arc(DASH_BTN.x, DASH_BTN.y, DASH_BTN.r - 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * frac2);
      g.lineStyle(0);
    }
    tx.dashIcon.alpha = ready ? 1 : 0.45;
    setTxt(tx.dash, ready ? 'DASH' : Math.ceil(S.dashCd) + 's');

    // --- kill feed ---
    for (var f = 0; f < tx.feed.length; f++) {
      var fe = S.feed[f];
      if (!fe) { tx.feed[f].visible = false; continue; }
      tx.feed[f].visible = true;
      setTxt(tx.feed[f], fe.text);
      tx.feed[f].alpha = clamp(fe.t / 1.2, 0, 1);
    }

    // --- toasts ---
    if (!S.toast && S.toasts.length) {
      var nt = S.toasts.shift();
      S.toast = { text: nt.text, color: nt.color, t: 0, dur: 2.0 };
      setTxt(tx.toast, nt.text);
      tx.toast.style.fill = nt.color;
    }
    if (S.toast) {
      S.toast.t += dt;
      var u = S.toast.t / S.toast.dur;
      var a = u < 0.1 ? u / 0.1 : (u > 0.75 ? 1 - (u - 0.75) / 0.25 : 1);
      tx.toast.alpha = clamp(a, 0, 1);
      tx.toast.scale.set(1 + (u < 0.15 ? (0.15 - u) * 2.2 : 0));
      if (u >= 1) { S.toast = null; tx.toast.alpha = 0; }
    }
  }

  /* ------------------------------------------------------------------ */
  /* Menu                                                                */
  /* ------------------------------------------------------------------ */
  BB.onMenu = function (scene) {
    if (scene.__bbMenu) return;
    scene.__bbMenu = true;
    var sv = loadSave();
    syncCoins(scene.getGame());
    safe(function () {
      var c = layerContainer(scene, '');
      if (!c) return;
      var g = new PIXI.Graphics();
      g.beginFill(0x10131c, 0.9); g.drawRoundedRect(40, 330, 640, 96, 18); g.endFill();
      g.zIndex = 900; c.addChild(g);
      var t1 = mkText('🏆 Record  ' + sv.best, 30, '#ffe066', { ax: 0, ay: 0, strokeThickness: 3 });
      t1.position.set(62, 342); t1.zIndex = 901; c.addChild(t1);
      var t2 = mkText('⚔ ' + sv.kills + ' bots   🎮 ' + sv.games + ' parties   ⏱ ' + fmtTime(sv.time), 20, '#dfe9ff', { ax: 0, ay: 0, strokeThickness: 2 });
      t2.position.set(62, 384); t2.zIndex = 901; c.addChild(t2);
      var n = Object.keys(sv.ach).length;
      var t3 = mkText('Succès ' + n + '/' + ACH.length, 22, '#ffffff', { ax: 1, ay: 0, strokeThickness: 3 });
      t3.position.set(660, 344); t3.zIndex = 901; c.addChild(t3);
    });
  };

  /* ------------------------------------------------------------------ */
  /* Game Over                                                           */
  /* ------------------------------------------------------------------ */
  BB.onGameOver = function (scene) {
    if (scene.__bbOver) return;
    scene.__bbOver = true;
    var run = BB.run;
    if (!run) return;
    syncCoins(scene.getGame());
    safe(function () {
      var c = layerContainer(scene, '');
      if (!c) return;
      var g = new PIXI.Graphics();
      g.beginFill(0x10131c, 0.94); g.drawRoundedRect(30, 680, 660, 560, 24); g.endFill();
      g.zIndex = 900; c.addChild(g);
      function T(str, size, col, x, y, ax) {
        var t = mkText(str, size, col, { ax: ax || 0, ay: 0, strokeThickness: Math.max(2, size / 9) });
        t.position.set(x, y); t.zIndex = 901; c.addChild(t); return t;
      }
      T(run.reason || 'Fin de partie', 28, '#ff8095', 360, 696, 0.5);
      T(String(run.score), 84, '#ffffff', 360, 734, 0.5);
      T(run.newBest ? '🎉 NOUVEAU RECORD !' : 'Record : ' + run.best, 28, run.newBest ? '#ffe066' : '#9fb0d0', 360, 836, 0.5);
      T('⚔ ' + run.kills + ' bots mangés', 26, '#ffffff', 60, 896);
      T('⏱ ' + fmtTime(run.time) + ' de survie', 26, '#ffffff', 60, 936);
      T('📏 Taille max ' + run.maxSize, 26, '#ffffff', 60, 976);
      T('🔥 Combo max x' + Math.max(1, Math.min(5, 1 + Math.floor(run.comboMax / 5))) + ' (' + run.comboMax + ')', 26, '#ffffff', 60, 1016);
      T('🏅 Rang final #' + run.rank, 26, '#ffffff', 60, 1056);
      T('+' + run.coins + ' 🪙', 54, '#ffd54a', 660, 900, 1);
      T('Total : ' + loadSave().pieces + ' 🪙', 24, '#ffe9a6', 660, 968, 1);
      var y = 1104;
      if (run.ach.length) {
        T('Succès débloqués :', 22, '#9fb0d0', 60, y); y += 32;
        for (var i = 0; i < Math.min(3, run.ach.length); i++) {
          T('🏆 ' + run.ach[i].name + '  +' + run.ach[i].coins + ' 🪙', 24, '#ffd54a', 60, y); y += 32;
        }
      } else {
        T('Succès : ' + run.unlockedTotal + '/' + run.total, 22, '#9fb0d0', 60, y);
      }
    });
  };

  /* Dernière partie accessible aux autres scènes */
  BB.run = null;
})();
