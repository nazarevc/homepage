/* Powder Run. An original snowboard game for nazare.io. One designed course, tricks, rails, boost.
   Coordinates: s is metres down the course (world z = -s), x is across, y is up. */
(function () {
  'use strict';
  function el(id) { return document.getElementById(id); }
  var T = window.THREE;
  if (!T) { el('load').textContent = 'The 3D library did not load. Reload the page.'; return; }
  var coarse = window.matchMedia && matchMedia('(pointer:coarse)').matches;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var R = rng(2026);                                          // fixed seed: the course is the same for every player
  function rr(a, b) { return a + R() * (b - a); }

  // ================= Scoreboard (same store and same player name as Sleigh Surf) =================
  var API = '/api/scores/', GAME = 'powder' + (/preview/.test(location.pathname) || /[?&]manual/.test(location.search) ? 'pv' : '');   // the 'pv' board is for tests
  var state = 'ready';
  var uid = ''; try { uid = localStorage.getItem('nz-sleigh-id') || ''; } catch (e) {}
  if (!uid) { uid = Math.random().toString(36).slice(2, 8); try { localStorage.setItem('nz-sleigh-id', uid); } catch (e) {} }
  function clean(n) { return String(n || '').replace(/[^\w .\-']/g, '').trim().slice(0, 24) || 'Santa'; }
  function valid(rows) {
    if (!Array.isArray(rows)) return [];
    return rows.filter(function (r) { return r && typeof r.n === 'string' && r.s === Math.floor(r.s) && r.s >= 0 && r.s < 20000000; })
      .map(function (r) { return { n: clean(r.n), s: r.s, d: +r.d || 0, u: /^[a-z0-9]{1,8}$/.test(r.u) ? r.u : '' }; });
  }
  function merge(a, b) {
    var bestOf = {};
    a.concat(b).forEach(function (r) { var id = r.u || 'n:' + r.n, old = bestOf[id]; if (!old || r.s > old.s || (r.s === old.s && r.d < old.d)) bestOf[id] = r; });
    return Object.keys(bestOf).map(function (k) { return bestOf[k]; }).sort(function (x, y) { return y.s - x.s || x.d - y.d; }).slice(0, 20);
  }
  // The scores live in a small store on nazare.io itself (a Cloudflare Worker, source in _scores-worker/).
  // The store only adds: a post can add a player or raise a score, never remove one. The fetch calls stay plain
  // (no cache option, no custom headers), so that iPhone Safari sends them without a preflight.
  var LIVE = true;
  function pull() {
    if (!LIVE) return Promise.reject();
    return fetch(API + GAME + '?t=' + Date.now()).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(valid);
  }
  // Post rows to the store. It answers with the new list. Each row is sent at most once per page load.
  // After three failed posts the page stops posting, so a store that refuses does not get a request every few seconds.
  var sent = {}, fails = 0;
  function tag(r) { return r.u + '|' + r.n + '|' + r.s; }
  function push(rows) {
    rows = rows.filter(function (r) { return !sent[tag(r)]; }).slice(0, 20);
    if (!LIVE || !rows.length || fails >= 3) return Promise.resolve(null);
    var lean = rows.map(function (r) { var o = { n: r.n, s: r.s, d: r.d }; if (r.u) o.u = r.u; return o; });
    return fetch(API + GAME, { method: 'POST', body: JSON.stringify({ rows: lean }) })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (list) { fails = 0; rows.forEach(function (r) { sent[tag(r)] = 1; }); return valid(list); }, function (e) { fails++; return Promise.reject(e); });
  }
  var board = []; try { board = JSON.parse(localStorage.getItem('nz-powder2-board')) || []; } catch (e) {}
  var FIRST = ['Jolly', 'Frosty', 'Merry', 'Snowy', 'Cozy', 'Twinkly', 'Minty', 'Starry', 'Sparkly', 'Tipsy', 'Nippy', 'Glittery', 'Toasty', 'Sleepy', 'Speedy', 'Fearless'];
  var SECOND = ['Reindeer', 'Elf', 'Snowflake', 'Mistletoe', 'Gingerbread', 'Sugarplum', 'Chimney', 'Stocking', 'Sleighbell', 'Nutcracker', 'Eggnog', 'Icicle', 'Pudding', 'Candy Cane', 'Snowball', 'Tinsel', 'Nutmeg', 'Penguin', 'Mince Pie', 'Yule Log'];
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  var who = ''; try { who = localStorage.getItem('nz-sleigh-name') || ''; } catch (e) {}
  function rename() { who = pick(FIRST) + ' ' + pick(SECOND); try { localStorage.setItem('nz-sleigh-name', who); } catch (e) {} el('name').textContent = who; }
  if (who) el('name').textContent = who; else rename();
  function isMe(r) { return r.u ? r.u === uid : false; }
  function showBoard(rows) {
    var ol = el('board'); ol.textContent = '';
    var top = rows.slice(0, 5).map(function (r, i) { return { r: r, rank: i + 1 }; }), at = -1;
    rows.forEach(function (r, i) { if (at < 0 && isMe(r)) at = i; });
    if (at >= 5) top[4] = { r: rows[at], rank: at + 1 };
    top.forEach(function (o) {
      var li = document.createElement('li'), k = document.createElement('i'), a = document.createElement('span'), b = document.createElement('span');
      k.textContent = o.rank; a.textContent = clean(o.r.n); b.textContent = fmt(o.r.s); li.appendChild(k); li.appendChild(a); li.appendChild(b);
      if (isMe(o.r)) li.className = 'me'; ol.appendChild(li);
    });
  }
  var shared = [];
  function mineRows() { return board.map(function (r) { return { n: who, s: r.s, d: r.d, u: uid }; }); }
  function view() { showBoard(merge(shared, mineRows())); }
  function sync() {
    return pull().then(function (rows) {
      // Each browser keeps the last list it saw. Rows the store does not have (from the days of the old store) are posted once.
      var kept = []; try { kept = valid(JSON.parse(localStorage.getItem('nz-powder-rows') || '[]')); } catch (e) {}
      function covered(r) { return rows.some(function (f) { return f.s >= r.s && (r.u ? f.u === r.u : f.n === r.n); }); }
      var send = kept.filter(function (r) { return !covered(r); });
      var mine = mineRows().sort(function (a, b) { return b.s - a.s; })[0];
      if (mine && !rows.some(function (r) { return r.u === uid && r.s >= mine.s && r.n === who; })) send.unshift(mine);
      function keep(list) { shared = list; try { localStorage.setItem('nz-powder-rows', JSON.stringify(list)); } catch (e) {} if (state !== 'play') view(); }
      shared = rows; if (state !== 'play') view();
      send = send.filter(function (r) { return !sent[tag(r)]; });
      if (!send.length) { keep(rows); return; }
      return push(send).then(function (list) { if (list) keep(list); }, function () {});
    }).catch(function () {
      // The live store did not answer here. Show the copy saved on nazare.io, so the list is not empty.
      if (shared.length) return;
      return fetch('/scores/snapshot.json?t=' + Date.now()).then(function (r) { return r.json(); }).then(function (j) { shared = valid(j.powder); if (state !== 'play') view(); }).catch(function () {});
    });
  }
  function record(s) {
    board.push({ s: s, d: Date.now() }); board.sort(function (a, b) { return b.s - a.s; }); board = board.slice(0, 10);
    try { localStorage.setItem('nz-powder2-board', JSON.stringify(board)); } catch (e) {}
    view(); sync().then(function () { setTimeout(sync, 2500); });
  }
  setInterval(function () { if (state !== 'play' && !document.hidden) sync(); }, 6000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && state !== 'play') sync(); });
  el('reroll').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); rename(); view(); sync(); });

  // Share your score: the phone's share sheet where there is one, the clipboard elsewhere.
  // A shared link carries the name and score, and the start screen shows them as a dare.
  var shareBtn = el('share'), shareScore = 0;
  function shareUrl() { return 'https://nazare.io/powder/?by=' + encodeURIComponent(who) + '&score=' + shareScore; }
  function offerShare(sc) { shareScore = sc; shareBtn.textContent = 'Share your score'; shareBtn.hidden = false; }
  shareBtn.addEventListener('click', function (e) {
    e.stopPropagation(); this.blur();
    var text = 'I scored ' + fmtShare(shareScore) + ' in Powder Run as ' + who + '. Beat it.', url = shareUrl();
    function copied(ok) { shareBtn.textContent = ok ? 'Link copied' : url; }
    if (navigator.share) { navigator.share({ title: 'Powder Run', text: text, url: url }).catch(function () {}); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text + ' ' + url).then(function () { copied(true); }, function () { copied(false); }); else copied(false);
  });
  ['pointerdown', 'pointerup'].forEach(function (n) { shareBtn.addEventListener(n, function (e) { e.stopPropagation(); }); });
  function fmtShare(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  (function () {
    var m = /[?&]by=([^&]*)/.exec(location.search), sc = /[?&]score=(\d{1,8})(?:&|$)/.exec(location.search); if (!m || !sc) return;
    var by = ''; try { by = decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { return; }
    by = by.replace(/[^\w .\-']/g, '').trim().slice(0, 24); if (!by) return;
    var d = el('dare'); d.textContent = by + ' scored ' + fmtShare(+sc[1]) + '. Beat it.'; d.hidden = false;
  })();

  // ================= The course =================
  var LEN = 3040, FINISH = 2900, STEP = 2, N = LEN / STEP + 1, PAR = 120;
  // [from, slope]: how steep the hill is from this point on (drop per metre).
  var SLOPES = [[0, 0.17], [150, 0.25], [396, 0.44], [520, 0.2], [800, 0.42], [900, 0.22], [1296, 0.48], [1410, 0.2], [1800, 0.42], [1900, 0.24], [2296, 0.5], [2420, 0.2], [2780, 0.1], [2900, -0.02], [2960, -0.12]];
  // [from, half width of the piste]
  var WIDTHS = [[0, 15], [150, 17], [520, 24], [800, 16], [900, 10], [1290, 20], [1410, 22], [1800, 16], [1900, 19], [2420, 21], [2850, 26]];
  var SECTIONS = [[0, 'Drop In'], [520, 'Candy Cane Park'], [900, 'Icicle Canyon'], [1410, 'Reindeer Glades'], [1900, 'The Rollers'], [2420, 'Lantern Village']];
  function stepAt(list, s) { var v = list[0][1]; for (var i = 0; i < list.length; i++) if (s >= list[i][0]) v = list[i][1]; return v; }
  var Hs = new Float32Array(N), Cx = new Float32Array(N), Wd = new Float32Array(N), Sl = new Float32Array(N);
  (function () {
    var raw = new Float32Array(N), rawW = new Float32Array(N), i, j;
    for (i = 0; i < N; i++) { raw[i] = stepAt(SLOPES, i * STEP); rawW[i] = stepAt(WIDTHS, i * STEP); }
    for (i = 0; i < N; i++) {                                 // soften the joins
      var a = 0, b = 0, n = 0;
      for (j = -9; j <= 9; j++) { var k = clamp(i + j, 0, N - 1); a += raw[k]; b += rawW[clamp(i + j * 2, 0, N - 1)]; n++; }
      Sl[i] = a / n; Wd[i] = b / n;
    }
    var h = 0;
    for (i = 0; i < N; i++) {
      var s = i * STEP; Hs[i] = h; h -= Sl[i] * STEP;
      var amp = smooth((s - 120) / 200) * (1 - smooth((s - 2700) / 150));
      Cx[i] = amp * (20 * Math.sin(s / 235) + 9 * Math.sin(s / 97 + 1.3)) + (s > 900 && s < 1290 ? 9 * Math.sin((s - 900) / 62 * Math.PI) * smooth((s - 900) / 40) * smooth((1290 - s) / 40) : 0);
    }
  })();
  function samp(arr, s) { var f = clamp(s / STEP, 0, N - 1.001), i = f | 0; return arr[i] + (arr[i + 1] - arr[i]) * (f - i); }
  function cx(s) { return samp(Cx, s); }
  function slopeAt(s) { return samp(Sl, s); }
  // Features. Kickers launch; rollers are smooth bumps; all are measured from the piste center line.
  var kickers = [], rollers = [], rails = [], solids = [], gifts = [], gaps = [];
  function kicker(s1, off, w, len, h, name) { var k = { s0: s1 - len, s1: s1, off: off, w: w, len: len, h: h, name: name || '' }; kickers.push(k); return k; }
  function rail(s0, s1, off0, off1, lift) { rails.push({ s0: s0, s1: s1, off0: off0, off1: off1, lift: lift || 0 }); }
  function giftLine(s0, n, off, gapS, up) { for (var i = 0; i < n; i++) gifts.push({ s: s0 + i * gapS, off: typeof off === 'function' ? off(i) : off, up: typeof up === 'function' ? up(i) : (up || 1.1), hit: false }); }
  function solid(kind, s, off, r) { solids.push({ kind: kind, s: s, off: off, r: r || 1, x: 0, y: 0 }); }
  (function () {
    // The three big ones. Each sits where the hill falls away, so the landing is long and steep.
    kicker(396, 0, 60, 16, 3.4, 'First Light'); kicker(1296, 0, 60, 18, 4.2, 'Reindeer Leap'); kicker(2296, 0, 60, 20, 5, 'North Pole Drop');
    gaps.push({ s: 396, far: 440, name: 'First Light' }, { s: 1296, far: 1350, name: 'Reindeer Leap' }, { s: 2296, far: 2360, name: 'North Pole Drop' });
    kicker(800, 0, 60, 12, 2.4, 'Park Exit'); kicker(1800, 0, 60, 12, 2.6, 'Glade Drop');
    // Drop In: a warm up.
    kicker(190, -6, 9, 8, 1.5); kicker(270, 7, 9, 8, 1.7); kicker(330, -2, 10, 9, 1.9);
    giftLine(196, 3, -6, 6, function (i) { return 3.2 - (i - 1) * (i - 1) * 0.8; }); giftLine(276, 3, 7, 6, function (i) { return 3.4 - (i - 1) * (i - 1) * 0.8; });
    solid('rock', 232, 4, 1.3); solid('snowman', 300, -9, 1); solid('rock', 352, 9, 1.2); solid('tree', 245, -11, 1); solid('tree', 310, 12, 1);
    giftLine(404, 6, 0, 8, function (i) { return 7.5 - (i - 2.5) * (i - 2.5) * 0.7; });
    // Candy Cane Park: rails and kickers side by side.
    rail(560, 618, -14, -14); rail(566, 640, 0, 0, 1.6); rail(560, 610, 14, 12);
    kicker(596, -7, 7, 8, 1.8); kicker(600, 7, 7, 8, 1.8);
    rail(668, 740, -9, -5, 2); rail(676, 730, 10, 10); kicker(700, 0, 9, 9, 2.1); kicker(760, -15, 8, 8, 1.8); kicker(764, 15, 8, 8, 1.8);
    giftLine(570, 8, 0, 9, 3.2); giftLine(672, 7, function (i) { return -9 + i * 0.57; }, 10, 3.4); giftLine(566, 5, -14, 10, 2.6); giftLine(680, 5, 10, 10, 2.6);
    solid('snowman', 648, -18, 1); solid('snowman', 650, 18, 1); solid('gifts', 745, 3, 1.3);
    giftLine(808, 5, 0, 8, function (i) { return 6 - (i - 2) * (i - 2) * 0.8; });
    // Icicle Canyon: narrow, fast, weaving.
    for (var s = 930; s < 1270; s += 34) { var side = (Math.round(s / 34) % 2 ? 1 : -1); solid(R() < 0.5 ? 'rock' : 'ice', s, side * rr(4.5, 7.5), 1.3); if (R() < 0.6) gifts.push({ s: s + 4, off: -side * 4, up: 1.1, hit: false }); }
    kicker(1010, 0, 8, 8, 1.6); kicker(1120, 0, 8, 8, 1.8); kicker(1220, 0, 9, 9, 2); rail(1056, 1100, 0, 0, 1.2); rail(1160, 1200, 0, 0, 1.2);
    giftLine(1060, 5, 0, 9, 3); giftLine(1164, 4, 0, 9, 3);
    giftLine(1306, 7, 0, 9, function (i) { return 9.5 - (i - 3) * (i - 3) * 0.75; });
    // Reindeer Glades: tree islands, a high rail line through the middle as the short way.
    [[1450, 1520, -9, 5], [1470, 1560, 11, 5], [1590, 1680, 0, 6], [1620, 1700, -16, 3.5], [1700, 1770, 12, 5], [1710, 1770, -6, 4]].forEach(function (g) {
      for (var s = g[0]; s < g[1]; s += rr(6, 10)) solid(R() < 0.8 ? 'tree' : 'rock', s, g[2] + rr(-g[3], g[3]), 1);
    });
    rail(1450, 1530, 1, 1, 2.4); rail(1548, 1590, 1, 0, 1.4); rail(1600, 1690, 0, 0, 3.2); kicker(1440, 1, 6, 8, 1.9);
    giftLine(1454, 8, 1, 10, 3.9); giftLine(1604, 9, 0, 10, 4.6);
    kicker(1500, -17, 7, 8, 1.8); kicker(1560, 18, 7, 8, 1.8); kicker(1660, 16, 7, 8, 2); kicker(1740, 3, 7, 8, 2);
    giftLine(1480, 4, -17, 9, 1.1); giftLine(1640, 4, 16, 9, 1.1);
    giftLine(1808, 5, 0, 8, function (i) { return 6.4 - (i - 2) * (i - 2) * 0.8; });
    // The Rollers: rhythm. Pump, pop, chain.
    for (s = 1930; s < 2240; s += 44) { rollers.push({ s0: s, len: 26, h: 2.3 }); giftLine(s + 16, 3, (Math.round(s / 44) % 3 - 1) * 7, 6, function (i) { return 3.4 - (i - 1) * (i - 1); }); }
    rail(1946, 1990, -13, -13, 1.5); rail(2034, 2078, 13, 13, 1.5); rail(2122, 2166, -13, -13, 1.5); rail(2200, 2250, 12, 8, 1.5);
    solid('snowman', 2010, 0, 1); solid('gifts', 2098, -3, 1.3); solid('snowman', 2186, 4, 1);
    giftLine(2308, 9, 0, 9, function (i) { return 12.5 - (i - 4) * (i - 4) * 0.7; });
    // Lantern Village: rails down main street, last kickers, the finish.
    rail(2470, 2540, -8, -8, 1.8); rail(2470, 2540, 8, 8, 1.8); kicker(2520, 0, 7, 8, 2); rail(2580, 2670, 0, 0, 2.6);
    kicker(2610, -13, 8, 9, 2.2); kicker(2610, 13, 8, 9, 2.2); rail(2700, 2760, -10, -4, 1.6); rail(2700, 2760, 10, 4, 1.6); kicker(2800, 0, 60, 12, 2.6, 'Last Call');
    giftLine(2474, 7, -8, 10, 3.3); giftLine(2474, 7, 8, 10, 3.3); giftLine(2584, 9, 0, 10, 4); giftLine(2808, 5, 0, 8, function (i) { return 5.5 - (i - 2) * (i - 2) * 0.8; });
    solid('gifts', 2560, -4, 1.3); solid('gifts', 2562, 5, 1.3); solid('snowman', 2690, 0, 1); solid('snowman', 2775, -9, 1); solid('snowman', 2775, 9, 1);
  })();
  function berm(d) { return d > 0 ? Math.min(0.07 * d * d, 4 + d * 0.9) : 0; }
  // Snow height without ramps: the piste, its banks and the rollers.
  function base(x, s) {
    var h = samp(Hs, s) + berm(Math.abs(x - cx(s)) - samp(Wd, s));
    for (var i = 0; i < rollers.length; i++) { var r = rollers[i]; if (s > r.s0 && s < r.s0 + r.len) { var t = (s - r.s0) / r.len; h += r.h * Math.sin(Math.PI * t) * Math.sin(Math.PI * t); } }
    return h;
  }
  function kick(x, s) {
    var h = 0;
    for (var i = 0; i < kickers.length; i++) {
      var k = kickers[i]; if (s < k.s0 || s > k.s1) continue;
      var d = Math.abs(x - cx(s) - k.off) - k.w / 2; if (d > 0) continue;
      var t = (s - k.s0) / k.len, v = k.h * t * t * smooth(-d / 1.2); if (v > h) h = v;
    }
    return h;
  }
  function ground(x, s) { return base(x, s) + kick(x, s); }
  rails.forEach(function (r) {                                // a rail runs straight between its ends, so it bridges dips
    r.x0 = cx(r.s0) + r.off0; r.x1 = cx(r.s1) + r.off1; r.y0 = base(r.x0, r.s0) + 0.1; r.y1 = base(r.x1, r.s1) + 1.0;
  });
  function railX(r, s) { return lerp(r.x0, r.x1, (s - r.s0) / (r.s1 - r.s0)); }
  function railY(r, s) { var t = (s - r.s0) / (r.s1 - r.s0), x = railX(r, s); return Math.max(base(x, s) + 0.1 + 0.9 * smooth((s - r.s0) / 9), lerp(r.y0, r.y1, t) + r.lift * Math.sin(Math.PI * t)); }   // the first metres rise from the snow, so you can ride straight on
  solids.forEach(function (o) { o.x = cx(o.s) + o.off; o.y = base(o.x, o.s); });
  gifts.forEach(function (g) { g.x = cx(g.s) + g.off; g.y = base(g.x, g.s) + g.up; });

  // ================= The world =================
  var canvas = el('c');
  var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' });
  var FOG = 0x10213c;
  var scene = new T.Scene(); scene.background = new T.Color(0x050a14); scene.fog = new T.Fog(FOG, 90, 430);
  var camera = new T.PerspectiveCamera(64, 1, 0.3, 4000);
  scene.add(new T.HemisphereLight(0xb4ceff, 0x22324e, 0.66));
  var moonLight = new T.DirectionalLight(0xdfeaff, 0.5); scene.add(moonLight); scene.add(moonLight.target);
  function lam(c, o) { o = o || {}; o.color = c; return new T.MeshLambertMaterial(o); }
  function bas(c, o) { o = o || {}; o.color = c; return new T.MeshBasicMaterial(o); }
  function tex(w, h, draw, rx, ry) { var c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); var t = new T.CanvasTexture(c); if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); } t.anisotropy = 4; return t; }
  var chunks = [];                                            // things shown only near the rider: {a, b, o}
  function near(o, a, b) { chunks.push({ a: a, b: b, o: o }); scene.add(o); return o; }

  // Sky: gradient dome, stars, moon, aurora, far mountains. It follows the camera.
  var back = new T.Group(); scene.add(back);
  var auroras = [];
  (function () {
    var g = new T.SphereGeometry(2400, 24, 16), col = [], p = g.attributes.position, top = new T.Color(0x040812), mid = new T.Color(0x0b1830), low = new T.Color(FOG), c = new T.Color();
    for (var i = 0; i < p.count; i++) { var t = p.getY(i) / 2400; if (t > 0.12) c.copy(mid).lerp(top, smooth((t - 0.12) / 0.6)); else c.copy(low).lerp(mid, smooth((t + 0.1) / 0.22)); col.push(c.r, c.g, c.b); }
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    back.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide, fog: false, depthWrite: false })));
    var sp = []; for (i = 0; i < 900; i++) { var a = Math.random() * 6.283, e = Math.random() * 1.3 + 0.08, r = 2200; sp.push(r * Math.cos(e) * Math.cos(a), r * Math.sin(e), r * Math.cos(e) * Math.sin(a)); }
    var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
    back.add(new T.Points(sg, new T.PointsMaterial({ color: 0xd6e4ff, size: 1.7, sizeAttenuation: false, fog: false, depthWrite: false })));
    var moon = new T.Mesh(new T.CircleGeometry(70, 40), bas(0xf3f5e8, { fog: false })); moon.position.set(-620, 900, -1900); moon.lookAt(0, 0, 0); back.add(moon);
    var halo = new T.Mesh(new T.CircleGeometry(190, 40), bas(0x9fc0ff, { fog: false, transparent: true, opacity: 0.1, depthWrite: false })); halo.position.set(-615, 893, -1880); halo.lookAt(0, 0, 0); back.add(halo);
    // Aurora: three curtains of light.
    [[0x4dffb4, 1500, 0.2, 560], [0x58c8ff, 1750, -0.5, 700], [0xb07bff, 1650, 0.9, 480]].forEach(function (a, n) {
      var t = tex(256, 128, function (g, w, h) {
        for (var x = 0; x < w; x++) { var k = 0.35 + 0.65 * Math.pow(Math.abs(Math.sin(x * 0.06 + n) * Math.sin(x * 0.023 + n * 2)), 0.7); var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.55, 'rgba(255,255,255,' + 0.5 * k + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x, 0, 1, h); }
      }, 1, 1); t.wrapS = T.RepeatWrapping;
      var m = new T.Mesh(new T.CylinderGeometry(a[1], a[1], a[3], 40, 1, true, Math.PI * 0.62 + a[2], Math.PI * 0.75), new T.MeshBasicMaterial({ map: t, color: a[0], transparent: true, opacity: 0.5, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false, depthWrite: false }));
      m.position.y = 560 + n * 90; back.add(m); auroras.push(m);
    });
    var far = bas(0x0c1a30, { fog: false }), cap = bas(0x5f7fa8, { fog: false });
    for (i = 0; i < 26; i++) {
      var ang = i / 26 * 6.283 + Math.random() * 0.1, h = 380 + Math.random() * 520, rad = 1500 + Math.random() * 300, w = 320 + Math.random() * 260;
      var m = new T.Mesh(new T.ConeGeometry(w, h, 5), far); m.position.set(Math.cos(ang) * rad, h / 2 - 420, Math.sin(ang) * rad); m.rotation.y = Math.random() * 3; back.add(m);
      var c2 = new T.Mesh(new T.ConeGeometry(w * 0.34, h * 0.3, 5), cap); c2.position.set(m.position.x, h * 0.85 - 415, m.position.z); c2.rotation.y = m.rotation.y; back.add(c2);
    }
  })();

  // Snow surface, in pieces.
  var snowTex = tex(256, 256, function (g) {
    g.fillStyle = '#e9f0f8'; g.fillRect(0, 0, 256, 256);
    for (var i = 0; i < 64; i++) { g.fillStyle = i % 2 ? 'rgba(150,175,210,0.16)' : 'rgba(255,255,255,0.3)'; g.fillRect(i * 4, 0, 2, 256); }      // corduroy
    for (i = 0; i < 160; i++) { g.fillStyle = 'rgba(110,140,185,' + (0.04 + Math.random() * 0.1) + ')'; g.beginPath(); g.ellipse(Math.random() * 256, Math.random() * 256, 3 + Math.random() * 8, 8 + Math.random() * 30, 0, 0, 7); g.fill(); }
  }, 1, 1);
  snowTex.wrapS = snowTex.wrapT = T.RepeatWrapping; snowTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  var snowMat = new T.MeshLambertMaterial({ map: snowTex, vertexColors: true });
  (function () {
    var RS = 3, COLS = 34, U = 54, ROWS = 60, e = 0.6;
    for (var s0 = 0; s0 < LEN; s0 += ROWS * RS) {
      var pos = [], nor = [], col = [], uv = [], idx = [], rows = Math.min(ROWS, Math.ceil((LEN - s0) / RS));
      for (var r = 0; r <= rows; r++) for (var c = 0; c <= COLS; c++) {
        var s = s0 + r * RS, u = -U + 2 * U * c / COLS, x = cx(s) + u, y = base(x, s);
        var gx = (base(x + e, s) - base(x - e, s)) / (2 * e), gs = (base(x, s + e) - base(x, s - e)) / (2 * e), l = Math.sqrt(gx * gx + 1 + gs * gs);
        pos.push(x, y, -s); nor.push(-gx / l, 1 / l, gs / l); uv.push(x / 9, s / 9);
        var d = Math.abs(u) - samp(Wd, s), k = d > 0 ? Math.max(0.62, 1 - d * 0.02) : 1, n = 0.95 + 0.05 * Math.sin(x * 0.7 + s * 0.31);
        col.push(0.86 * k * n, 0.91 * k * n, 1.0 * (0.4 + 0.6 * k) * n);
      }
      for (r = 0; r < rows; r++) for (c = 0; c < COLS; c++) { var a = r * (COLS + 1) + c, b = a + 1, d2 = a + COLS + 1, f = d2 + 1; idx.push(a, b, d2, b, f, d2); }
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      var m = new T.Mesh(g, snowMat); m.frustumCulled = false; near(m, s0, s0 + rows * RS);
    }
  })();

  // Ramps: blue ice with chevrons, so they read at speed.
  var rampMat = new T.MeshLambertMaterial({ map: tex(64, 64, function (g) { g.fillStyle = '#5aa6ea'; g.fillRect(0, 0, 64, 64); g.strokeStyle = '#eaf5ff'; g.lineWidth = 7; g.beginPath(); g.moveTo(6, 50); g.lineTo(32, 22); g.lineTo(58, 50); g.stroke(); }, 1, 1), emissive: 0x0c2a4a });
  rampMat.map.wrapS = rampMat.map.wrapT = T.RepeatWrapping;
  var lipMat = lam(0x2b5f95, { side: T.DoubleSide });
  kickers.forEach(function (k) {
    var w = Math.min(k.w, 2 * stepAt(WIDTHS, k.s1) + 8), cols = Math.max(4, Math.round(w / 2.5)), rows = Math.max(5, Math.round(k.len / 1.6)), pos = [], uv = [], idx = [], lp = [], li = [];
    for (var r = 0; r <= rows; r++) for (var c = 0; c <= cols; c++) {
      var s = k.s0 + k.len * r / rows - (r === rows ? 0.001 : 0), x = cx(s) + k.off - w / 2 + w * c / cols;
      pos.push(x, ground(x, s) + 0.05, -s); uv.push((c / cols) * Math.max(1, Math.round(w / 3)), (r / rows) * Math.max(1, Math.round(k.len / 3)));
      if (r === rows) { lp.push(x, ground(x, s) + 0.05, -s, x, base(x, s + 0.3) - 0.3, -s - 0.3); }
    }
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) { var a = r * (cols + 1) + c, b = a + 1, d = a + cols + 1, f = d + 1; idx.push(a, b, d, b, f, d); }
    for (c = 0; c < cols; c++) { var q = c * 2; li.push(q, q + 1, q + 2, q + 2, q + 1, q + 3); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    var m = new T.Mesh(g, rampMat); m.frustumCulled = false; near(m, k.s0 - 2, k.s1 + 2);
    var g2 = new T.BufferGeometry(); g2.setAttribute('position', new T.Float32BufferAttribute(lp, 3)); g2.setIndex(li); g2.computeVertexNormals();
    var m2 = new T.Mesh(g2, lipMat); m2.frustumCulled = false; near(m2, k.s0 - 2, k.s1 + 2);
  });

  // Rails: candy canes.
  var caneTex = tex(64, 64, function (g) { g.fillStyle = '#f6f6f6'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#d6453d'; for (var i = -64; i < 128; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 16, 0); g.lineTo(i + 80, 64); g.lineTo(i + 64, 64); g.fill(); } }, 1, 1);
  caneTex.wrapS = caneTex.wrapT = T.RepeatWrapping;
  var postGeo = new T.CylinderGeometry(0.07, 0.07, 1, 6), postMat = lam(0xe9eef5);
  rails.forEach(function (r) {
    var pts = [], n = Math.max(2, Math.round((r.s1 - r.s0) / 4)), grp = new T.Group();
    for (var i = 0; i <= n; i++) { var s = lerp(r.s0, r.s1, i / n), x = railX(r, s), y = railY(r, s); pts.push(new T.Vector3(x, y - 0.12, -s));
      if (i % 2 === 0) { var gy = base(x, s), p = new T.Mesh(postGeo, postMat); p.scale.y = Math.max(0.3, y - gy); p.position.set(x, (y + gy) / 2 - 0.1, -s); grp.add(p); } }
    var t = caneTex.clone(); t.needsUpdate = true; t.repeat.set((r.s1 - r.s0) / 1.2, 1);
    var tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), n * 3, 0.15, 7, false), new T.MeshLambertMaterial({ map: t, emissive: 0x331512 })); tube.frustumCulled = false; grp.add(tube);
    near(grp, r.s0 - 4, r.s1 + 4);
  });

  // Trees, in batches. Trees inside the piste are also obstacles.
  var dummy = new T.Object3D();
  function batch(geo, mat, list, a, b, colors) {
    if (!list.length) return null;
    var m = new T.InstancedMesh(geo, mat, list.length);
    list.forEach(function (o, i) { dummy.position.set(o.x, o.y, o.z); dummy.rotation.set(o.rx || 0, o.ry || 0, 0); dummy.scale.set(o.sx || o.k || 1, o.sy || o.k || 1, o.sz || o.k || 1); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); if (colors) m.setColorAt(i, o.c); });
    m.frustumCulled = false; return near(m, a, b);
  }
  var treeGeo = new T.ConeGeometry(1.6, 5.4, 7), capGeo = new T.ConeGeometry(1.0, 2.5, 7), rockGeo = new T.DodecahedronGeometry(1, 0);
  var pineMat = lam(0x1d5a44), capMat = lam(0xdde8f4), rockMat = lam(0x4b586e);
  (function () {
    for (var a = 0; a < LEN; a += 240) {
      var trees = [], caps = [], rocks = [];
      for (var s = a; s < a + 240 && s < LEN; s += 5) for (var side = -1; side <= 1; side += 2) {
        var w = samp(Wd, s), ds = [w + rr(3.5, 8), w + rr(9, 22), w + rr(22, 46)];
        ds.forEach(function (d, j) { if (j === 0 && R() < 0.45) return; var x = cx(s) + side * d, ss = s + rr(-2, 2), k = rr(0.9, 1.3) + j * 0.35, y = base(x, ss);
          trees.push({ x: x, y: y + 3.1 * k, z: -ss, k: k, ry: R() * 6 }); caps.push({ x: x, y: y + 5.0 * k, z: -ss, k: k, ry: R() * 6 }); });
      }
      solids.forEach(function (o) {
        if (o.s < a || o.s >= a + 240) return;
        if (o.kind === 'tree') { var k = 1; trees.push({ x: o.x, y: o.y + 3.1, z: -o.s, k: k }); caps.push({ x: o.x, y: o.y + 5.0, z: -o.s, k: k }); o.r = 1.0; }
        if (o.kind === 'rock') { rocks.push({ x: o.x, y: o.y + 0.5, z: -o.s, sx: o.r * 1.2, sy: o.r * 0.85, sz: o.r, ry: R() * 6 }); }
      });
      batch(treeGeo, pineMat, trees, a - 60, a + 300); batch(capGeo, capMat, caps, a - 60, a + 300); batch(rockGeo, rockMat, rocks, a - 60, a + 300);
    }
  })();
  // Other obstacles.
  var ballGeo = new T.SphereGeometry(1, 14, 10), boxGeo = new T.BoxGeometry(1, 1, 1);
  var M = { snow: lam(0xf2f6fb), dark: lam(0x1b2230), carrot: lam(0xf08a2c), red: lam(0xd6453d), green: lam(0x2f9e6b), blue: lam(0x3b9eda), gold: lam(0xf2c14e), white: lam(0xf4f6f8), skin: lam(0xe9b999), wood: lam(0x6b4a34), ice: new T.MeshLambertMaterial({ color: 0x9fdcff, emissive: 0x1d4c70, transparent: true, opacity: 0.9 }) };
  function part(geo, m, x, y, z, parent) { var o = new T.Mesh(geo, m); o.position.set(x, y, z); parent.add(o); return o; }
  solids.forEach(function (o) {
    var g = new T.Group(); g.position.set(o.x, o.y, -o.s);
    if (o.kind === 'snowman') {
      part(ballGeo, M.snow, 0, 0.7, 0, g).scale.setScalar(0.8); part(ballGeo, M.snow, 0, 1.75, 0, g).scale.setScalar(0.58); part(ballGeo, M.snow, 0, 2.5, 0, g).scale.setScalar(0.4);
      var c = part(new T.ConeGeometry(0.08, 0.5, 6), M.carrot, 0, 2.5, 0.55, g); c.rotation.x = Math.PI / 2;
      part(new T.CylinderGeometry(0.3, 0.3, 0.4, 10), M.dark, 0, 3.0, 0, g); part(new T.CylinderGeometry(0.45, 0.45, 0.05, 10), M.dark, 0, 2.82, 0, g);
      part(new T.TorusGeometry(0.42, 0.1, 6, 12), M.red, 0, 2.15, 0, g).rotation.x = Math.PI / 2; o.r = 0.95;
    } else if (o.kind === 'gifts') {
      part(boxGeo, M.red, -0.5, 0.6, 0, g).scale.setScalar(1.2); part(boxGeo, M.green, 0.7, 0.5, 0.2, g); part(boxGeo, M.gold, 0.1, 1.5, 0.1, g).scale.setScalar(0.8); o.r = 1.4;
    } else if (o.kind === 'ice') {
      part(new T.ConeGeometry(0.75, 3.0, 5), M.ice, 0, 1.5, 0, g); part(new T.ConeGeometry(0.45, 1.9, 5), M.ice, 0.7, 0.95, 0.3, g).rotation.z = -0.3; o.r = 1.1;
    } else return;
    near(g, o.s - 80, o.s + 420);
  });
  // Presents to collect.
  var giftTex = tex(64, 64, function (g) { g.fillStyle = '#b9b9b9'; g.fillRect(0, 0, 64, 64); g.fillStyle = '#fff'; g.fillRect(26, 0, 12, 64); g.fillRect(0, 26, 64, 12); });
  var giftCols = [0xe2504a, 0x3b9eda, 0x35b27a, 0xf2c14e].map(function (c) { return new T.Color(c); });
  var giftMesh = new T.InstancedMesh(new T.BoxGeometry(1.1, 1.1, 1.1), new T.MeshLambertMaterial({ map: giftTex, emissive: 0x222222 }), gifts.length); giftMesh.frustumCulled = false; scene.add(giftMesh);
  gifts.forEach(function (g, i) { giftMesh.setColorAt(i, giftCols[i % 4]); });
  function placeGift(i, t) { var g = gifts[i]; dummy.position.set(g.x, g.y + Math.sin(t * 2 + i) * 0.15, -g.s); dummy.rotation.set(0, t * 1.6 + i, 0); var k = g.hit ? 0.0001 : 1; dummy.scale.set(k, k, k); dummy.updateMatrix(); giftMesh.setMatrixAt(i, dummy.matrix); }

  // Lamps, edge poles, gates, cabins, crowd, the finish.
  var crowd = [];
  (function () {
    var poles = [], lampPosts = [], bulbs = [], glow = [];
    for (var s = 20; s < FINISH + 60; s += 12) {
      var side = Math.round(s / 12) % 2 ? 1 : -1, w = samp(Wd, s), x = cx(s) + side * (w + 0.8), y = base(x, s);
      poles.push({ x: x, y: y + 0.6, z: -s, c: new T.Color(side > 0 ? 0xd6453d : 0x2f9e6b) });
      if (Math.round(s / 12) % 3 === 0) { var lx = cx(s) + side * (w + 2.2), ly = base(lx, s); lampPosts.push({ x: lx, y: ly + 2.2, z: -s }); bulbs.push({ x: lx, y: ly + 4.5, z: -s }); glow.push({ x: lx, y: ly + 4.5, z: -s }); }
    }
    for (var a = 0; a < LEN; a += 300) {
      var f = function (o) { return -o.z >= a && -o.z < a + 300; };
      batch(new T.CylinderGeometry(0.09, 0.09, 1.2, 6), new T.MeshLambertMaterial({ color: 0xffffff }), poles.filter(f), a - 40, a + 340, true);
      batch(new T.CylinderGeometry(0.08, 0.1, 4.4, 6), M.dark, lampPosts.filter(f), a - 40, a + 340);
      batch(new T.SphereGeometry(0.28, 8, 6), bas(0xffe2a0), bulbs.filter(f), a - 40, a + 340);
      batch(new T.SphereGeometry(0.9, 8, 6), bas(0xffc060, { transparent: true, opacity: 0.16, depthWrite: false }), glow.filter(f), a - 40, a + 340);
    }
    function banner(text, w, h, bg, fg) { return new T.MeshBasicMaterial({ map: tex(512, 96, function (g) { g.fillStyle = bg; g.fillRect(0, 0, 512, 96); g.fillStyle = fg; g.font = '600 54px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 50); }), side: T.DoubleSide }); }
    function gate(s, text, bg) {
      var w = samp(Wd, s) + 1.5, g = new T.Group(), c = cx(s), hgt = 8.5;
      [-1, 1].forEach(function (sd) { var x = c + sd * w, y = base(x, s); var t = caneTex.clone(); t.needsUpdate = true; t.repeat.set(1, 6); var p = new T.Mesh(new T.CylinderGeometry(0.35, 0.35, hgt + 2, 10), new T.MeshLambertMaterial({ map: t, emissive: 0x2a1210 })); p.position.set(x, y + hgt / 2, -s); g.add(p); });
      var b = new T.Mesh(new T.PlaneGeometry(w * 2, 2.6), banner(text, 0, 0, bg || '#173a6b', '#f2c14e')); b.position.set(c, base(c, s) + hgt, -s); g.add(b);
      near(g, s - 420, s + 30);
    }
    SECTIONS.forEach(function (sec) { gate(sec[0] + (sec[0] ? 12 : 60), sec[1]); });
    gate(FINISH, 'F I N I S H', '#d6453d');
    // Cabins with lit windows in the village and at the start.
    var winMat = bas(0xffd27a), roofMat = lam(0xe6eef7), wallMat = lam(0x5a3d2b);
    function cabin(s, side, d) {
      var x = cx(s) + side * (samp(Wd, s) + d), y = base(x, s), g = new T.Group(), k = rr(0.9, 1.3); g.position.set(x, y - 0.6, -s); g.rotation.y = side * -0.5 + rr(-0.3, 0.3); g.scale.setScalar(k);
      part(new T.BoxGeometry(7, 4.4, 6), wallMat, 0, 2.2, 0, g); var roof = part(new T.ConeGeometry(6.2, 3.4, 4), roofMat, 0, 6, 0, g); roof.rotation.y = Math.PI / 4;
      part(new T.BoxGeometry(1.2, 1.2, 0.1), winMat, -1.8, 2.5, 3.03, g); part(new T.BoxGeometry(1.2, 1.2, 0.1), winMat, 1.8, 2.5, 3.03, g); part(new T.BoxGeometry(0.1, 1.2, 1.2), winMat, -3.53 * -side, 2.5, 0, g);
      part(new T.BoxGeometry(0.9, 2.2, 0.9), wallMat, 2, 7.2, -1, g);
      near(g, s - 420, s + 60);
    }
    cabin(40, -1, 9); cabin(70, 1, 11);
    for (s = 2440; s < 2900; s += 46) { cabin(s, 1, rr(7, 10)); cabin(s + 20, -1, rr(7, 10)); if (R() < 0.6) cabin(s + 10, R() < 0.5 ? 1 : -1, rr(22, 30)); }
    // Crowd: elves along the big landings and the finish. They bob.
    var elfBody = new T.ConeGeometry(0.42, 1.3, 7), elfHead = new T.SphereGeometry(0.24, 8, 6), elfHat = new T.ConeGeometry(0.22, 0.5, 6);
    [[400, 470], [1300, 1380], [2300, 2390], [2840, 2930]].forEach(function (z) {
      var bodies = [], heads = [], hats = [];
      for (var s = z[0]; s < z[1]; s += 2.2) for (var side = -1; side <= 1; side += 2) { if (R() < 0.3) continue; var x = cx(s) + side * (samp(Wd, s) + rr(1.6, 5)), y = base(x, s), c = new T.Color(R() < 0.5 ? 0x2f9e6b : 0xd6453d);
        bodies.push({ x: x, y: y + 0.65, z: -s, c: c }); heads.push({ x: x, y: y + 1.45, z: -s, c: new T.Color(0xe9b999) }); hats.push({ x: x, y: y + 1.85, z: -s, c: c }); }
      var grp = new T.Group(); scene.add(grp);
      [[elfBody, bodies], [elfHead, heads], [elfHat, hats]].forEach(function (p) { var m = batch(p[0], new T.MeshLambertMaterial({ color: 0xffffff }), p[1], z[0] - 420, z[1] + 40, true); if (m) crowd.push(m); });
    });
    // The village tree at the finish.
    var tg = new T.Group(), tx = cx(FINISH + 70), ty = base(tx, FINISH + 70); tg.position.set(tx, ty, -(FINISH + 70));
    [[7, 9, 5], [5.4, 8, 10.5], [3.8, 7, 15.5], [2.2, 5, 19.5]].forEach(function (c) { part(new T.ConeGeometry(c[0], c[1], 10), pineMat, 0, c[2], 0, tg); });
    part(new T.OctahedronGeometry(1.1), bas(0xffe27a), 0, 23, 0, tg);
    var lp = [], lc = [], cc = [new T.Color(0xff5a4f), new T.Color(0xffd166), new T.Color(0x5ad1ff), new T.Color(0x7dffb0)];
    for (var i = 0; i < 160; i++) { var hh = 1.5 + R() * 19, rad = 7.2 * (1 - hh / 22) + 0.3, an = R() * 6.283; lp.push(Math.cos(an) * rad, hh, Math.sin(an) * rad); var c3 = cc[i % 4]; lc.push(c3.r, c3.g, c3.b); }
    var lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(lp, 3)); lg.setAttribute('color', new T.Float32BufferAttribute(lc, 3));
    tg.add(new T.Points(lg, new T.PointsMaterial({ size: 0.55, vertexColors: true, fog: false }))); near(tg, FINISH - 500, LEN + 100);
  })();

  // The rider: Santa on a snowboard.
  var rider = new T.Group(), spin = new T.Group(), body = new T.Group(), deckG = new T.Group(); scene.add(rider); rider.add(spin); spin.add(body); spin.add(deckG);
  spin.rotation.order = 'YXZ';
  var deckTex = tex(32, 128, function (g) { g.fillStyle = '#3b9eda'; g.fillRect(0, 0, 32, 128); g.fillStyle = '#f2c14e'; g.fillRect(13, 0, 6, 128); g.fillStyle = '#fff'; g.fillRect(0, 58, 32, 12); });
  var deckMat = new T.MeshLambertMaterial({ map: deckTex });
  part(new T.BoxGeometry(0.48, 0.07, 1.9), deckMat, 0, 0.05, 0, deckG);
  part(new T.CylinderGeometry(0.24, 0.24, 0.07, 14), M.blue, 0, 0.05, -0.95, deckG); part(new T.CylinderGeometry(0.24, 0.24, 0.07, 14), M.blue, 0, 0.05, 0.95, deckG);
  part(new T.BoxGeometry(0.24, 0.5, 0.26), M.dark, 0, 0.36, -0.38, body); part(new T.BoxGeometry(0.24, 0.5, 0.26), M.dark, 0, 0.36, 0.38, body);
  part(new T.BoxGeometry(0.52, 0.18, 0.95), M.white, 0, 0.66, 0, body);
  part(new T.SphereGeometry(0.46, 16, 12), M.red, 0, 1.08, 0, body).scale.set(1, 1.1, 1);
  part(new T.CylinderGeometry(0.47, 0.47, 0.12, 16), M.dark, 0, 0.94, 0, body); part(new T.BoxGeometry(0.16, 0.16, 0.16), M.gold, 0.45, 0.94, 0, body);
  var armL = part(new T.BoxGeometry(0.17, 0.17, 0.64), M.red, 0, 1.24, -0.62, body), armR = part(new T.BoxGeometry(0.17, 0.17, 0.64), M.red, 0, 1.24, 0.62, body);
  var handL = part(new T.SphereGeometry(0.12, 8, 8), M.white, 0, 1.24, -0.98, body), handR = part(new T.SphereGeometry(0.12, 8, 8), M.white, 0, 1.24, 0.98, body);
  part(new T.SphereGeometry(0.26, 14, 12), M.skin, 0, 1.74, 0, body);
  part(new T.SphereGeometry(0.23, 12, 10), M.white, 0.1, 1.61, 0, body).scale.set(1, 1.15, 1);
  part(new T.BoxGeometry(0.1, 0.12, 0.4), M.dark, 0.23, 1.8, 0, body);                     // goggles
  part(new T.CylinderGeometry(0.28, 0.28, 0.1, 14), M.white, 0, 1.9, 0, body);
  var hat = part(new T.ConeGeometry(0.26, 0.6, 12), M.red, -0.07, 2.22, 0, body); hat.rotation.z = 0.4; part(new T.SphereGeometry(0.1, 8, 8), M.white, -0.24, 2.47, 0, body);
  var sack = part(new T.SphereGeometry(0.3, 10, 8), M.wood, -0.42, 1.25, 0, body); sack.scale.set(1, 1.2, 1);
  body.rotation.y = -Math.PI / 2 + 0.45;
  var shadow = new T.Mesh(new T.CircleGeometry(1, 20), bas(0x061020, { transparent: true, opacity: 0.4, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; scene.add(shadow);
  var trail = new T.Mesh(new T.PlaneGeometry(0.9, 7), new T.MeshBasicMaterial({ map: tex(8, 64, function (g) { var gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 8, 64); }), color: 0x8fd0ff, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
  scene.add(trail);
  // Particles: falling snow near the camera, spray from the board, fireworks.
  var dotTex = tex(32, 32, function (g) { var gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); });
  function points(n, size, color, add) { var p = new Float32Array(n * 3), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); var m = new T.Points(g, new T.PointsMaterial({ color: color, size: size, map: dotTex, transparent: true, opacity: 0.9, depthWrite: false, blending: add ? T.AdditiveBlending : T.NormalBlending })); m.frustumCulled = false; scene.add(m); return { p: p, g: g, m: m, n: n }; }
  var flakes = points(500, 0.22, 0xffffff); for (var i = 0; i < flakes.n; i++) { flakes.p[i * 3] = (Math.random() - 0.5) * 70; flakes.p[i * 3 + 1] = Math.random() * 26 - 6; flakes.p[i * 3 + 2] = -Math.random() * 90 + 6; }
  var spray = points(140, 0.4, 0xffffff), sprayV = new Float32Array(140 * 4), sprayI = 0;
  var fire = points(360, 2.6, 0xffd98a, true), fireV = new Float32Array(360 * 4), fireI = 0; fire.m.material.fog = false; fire.m.material.vertexColors = false;
  function puff(x, y, z, n, pow) { for (var i = 0; i < n; i++) { var j = sprayI = (sprayI + 1) % spray.n; spray.p[j * 3] = x; spray.p[j * 3 + 1] = y; spray.p[j * 3 + 2] = z; sprayV[j * 4] = (Math.random() - 0.5) * pow; sprayV[j * 4 + 1] = Math.random() * pow * 0.7; sprayV[j * 4 + 2] = (Math.random() - 0.2) * pow; sprayV[j * 4 + 3] = 0.5 + Math.random() * 0.4; } }
  function burst(x, y, z) { for (var i = 0; i < 60; i++) { var j = fireI = (fireI + 1) % fire.n, a = Math.random() * 6.283, e = Math.random() * 3.14 - 1.57, v = 14 + Math.random() * 8; fire.p[j * 3] = x; fire.p[j * 3 + 1] = y; fire.p[j * 3 + 2] = z; fireV[j * 4] = Math.cos(a) * Math.cos(e) * v; fireV[j * 4 + 1] = Math.sin(e) * v; fireV[j * 4 + 2] = Math.sin(a) * Math.cos(e) * v; fireV[j * 4 + 3] = 1.4 + Math.random() * 0.6; } }
  for (i = 0; i < spray.n; i++) spray.p[i * 3 + 1] = -9999; for (i = 0; i < fire.n; i++) fire.p[i * 3 + 1] = -9999;

  // ================= Sound =================
  var AC = null, out = null, musicBus = null, sfx = {}, muted = false; try { muted = localStorage.getItem('nz-powder-mute') === '1'; } catch (e) {}
  function setMute() { el('mute').textContent = muted ? 'Sound off' : 'Sound on'; if (out) out.gain.value = muted ? 0 : 0.9; }
  setMute();
  el('mute').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); muted = !muted; try { localStorage.setItem('nz-powder-mute', muted ? '1' : '0'); } catch (err) {} audio(); setMute(); });
  function audio() {
    if (AC) { if (AC.state === 'suspended') AC.resume(); return; }
    var Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
    try { AC = new Ctx(); } catch (e) { AC = null; return; }
    out = AC.createGain(); out.connect(AC.destination); setMute();
    var len = AC.sampleRate * 2, buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0); for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; sfx.noise = buf;
    function loop(type, freq, q) { var src = AC.createBufferSource(); src.buffer = buf; src.loop = true; var f = AC.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q || 1; var g = AC.createGain(); g.gain.value = 0; src.connect(f); f.connect(g); g.connect(out); src.start(); return { f: f, g: g }; }
    sfx.wind = loop('bandpass', 500, 0.6); sfx.carve = loop('highpass', 2600, 0.7); sfx.grind = loop('bandpass', 3400, 7);
    var o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 62; var lf = AC.createBiquadFilter(); lf.type = 'lowpass'; lf.frequency.value = 260; var bg = AC.createGain(); bg.gain.value = 0; o.connect(lf); lf.connect(bg); bg.connect(out); o.start(); sfx.boost = { g: bg, o: o };
    musicBus = AC.createGain(); musicBus.gain.value = 0.5; sfx.mf = AC.createBiquadFilter(); sfx.mf.type = 'lowpass'; sfx.mf.frequency.value = 900; musicBus.connect(sfx.mf); sfx.mf.connect(out);
    nextNote = AC.currentTime + 0.1;
  }
  function tone(freq, dur, type, vol, to, when, bus) {
    if (!AC) return; var t = when || AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.type = type || 'sine'; o.frequency.setValueAtTime(freq, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(bus || out); o.start(t); o.stop(t + dur + 0.02);
  }
  function hiss(dur, freq, vol, when, bus, type) {
    if (!AC) return; var t = when || AC.currentTime, src = AC.createBufferSource(); src.buffer = sfx.noise; var f = AC.createBiquadFilter(); f.type = type || 'highpass'; f.frequency.value = freq; var g = AC.createGain();
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); src.connect(f); f.connect(g); g.connect(bus || out); src.start(t, Math.random()); src.stop(t + dur + 0.02);
  }
  var S = {
    jump: function () { tone(220, 0.16, 'triangle', 0.18, 520); hiss(0.14, 1800, 0.12); },
    land: function (hard) { tone(120, 0.2, 'sine', 0.3 + hard * 0.2, 45); hiss(0.25, 900, 0.16 + hard * 0.1); },
    trick: function (n) { var f = 523 * Math.pow(2, Math.min(n, 12) / 12); tone(f, 0.12, 'square', 0.07); tone(f * 1.5, 0.2, 'square', 0.06, 0, AC && AC.currentTime + 0.07); },
    bank: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.22, 'triangle', 0.14, 0, AC && AC.currentTime + i * 0.06); }); },
    gift: function () { tone(1320, 0.09, 'sine', 0.12, 1760); },
    crash: function () { hiss(0.5, 300, 0.4, 0, null, 'lowpass'); tone(160, 0.4, 'sawtooth', 0.16, 40); },
    santa: function () { [392, 523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0.3, 'square', 0.08, 0, AC && AC.currentTime + i * 0.07); }); },
    rail: function () { tone(1900, 0.12, 'square', 0.05, 1500); },
    finish: function () { [523, 659, 784, 1047, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0.35, 'triangle', 0.16, 0, AC && AC.currentTime + i * 0.12); }); }
  };
  // Music: an original loop, built from notes at run time. 138 beats a minute, eight bars.
  var nextNote = 0, stepN = 0, SPB = 60 / 138 / 4;
  var CH = [[57, 60, 64, 69], [57, 60, 64, 69], [53, 57, 60, 65], [53, 57, 60, 65], [48, 55, 60, 64], [48, 55, 60, 64], [55, 59, 62, 67], [52, 56, 59, 64]];
  var ARP = [0, 2, 1, 3, 2, 1, 3, 2, 0, 3, 1, 2, 3, 1, 2, 3], BASS = [1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0, 1];
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function music() {
    if (!AC || muted) return;
    if (nextNote < AC.currentTime - 0.3) nextNote = AC.currentTime + 0.05;
    while (nextNote < AC.currentTime + 0.14) {
      var st = stepN % 16, bar = Math.floor(stepN / 16) % 8, ch = CH[bar], t = nextNote, hot = state === 'play';
      if (st % 4 === 0) tone(150, 0.14, 'sine', 0.5, 42, t, musicBus);
      if (st % 8 === 4) { hiss(0.13, 1500, 0.3, t, musicBus); tone(190, 0.08, 'triangle', 0.16, 120, t, musicBus); }
      if (st % 2 === 0) hiss(0.03, 7000, st % 4 === 2 ? 0.13 : 0.06, t, musicBus);
      if (st % 4 === 2 || st === 15) hiss(0.06, 9000, 0.07, t, musicBus, 'bandpass');                                   // sleigh bells
      if (BASS[st]) tone(hz(ch[0] - 24 + (st === 13 ? 12 : 0)), SPB * 1.7, 'sawtooth', 0.2, 0, t, musicBus);
      if (hot || st % 2 === 0) tone(hz(ch[ARP[st]] + 12), SPB * 0.95, 'square', 0.06, 0, t, musicBus);
      if (hot && st % 8 === 0) { tone(hz(ch[2] + 12), SPB * 7, 'triangle', 0.07, 0, t, musicBus); tone(hz(ch[3] + 12), SPB * 7, 'triangle', 0.05, 0, t, musicBus); }
      nextNote += SPB; stepN++;
    }
  }

  // ================= The game =================
  var GR = 22;
  var x, s, y, v, vx, vy, grounded, rail, steer, yaw, pitch, airT, airH, tumble, safe, meter, santa, score, time, chain, chainT, airTricks, stale, wipes, bestCombo, giftsGot, tricksDone;
  var charge, charging, grab, grabT, grabKind, grindT, grindEntry, gap, camY, camX, fov, shake, doneT, hinted, clock = 0, lastBank = 0;
  var inp = { sx: 0, sy: 0, jump: false, grab: false, boost: false }, keys = {}, pad = { sx: 0, sy: 0, jump: false, grab: false, boost: false }, bot = null;
  function reset() {
    x = cx(8); s = 8; y = ground(x, s); v = 0; vx = 0; vy = 0; grounded = true; rail = null; steer = 0; yaw = 0; pitch = 0; airT = 0; airH = 0; tumble = 0; safe = 0;
    meter = 0.25; santa = 0; score = 0; time = 0; chain = []; chainT = 0; airTricks = []; stale = {}; wipes = 0; bestCombo = 0; giftsGot = 0; tricksDone = 0;
    charge = 0; charging = false; grab = false; grabT = 0; grabKind = ''; grindT = 0; gap = null; camY = y; camX = x; fov = 64; shake = 0; doneT = 0; hinted = {};
    gifts.forEach(function (g) { g.hit = false; }); showChain(); hud();
  }
  function toast(big, small, cls) { var t = el('toast'); t.textContent = big; if (small) { var sm = document.createElement('small'); sm.textContent = small; t.appendChild(sm); } t.className = 'toast show ' + (cls || ''); toastT = cls === 'hint' ? 3.2 : 1.6; }
  var toastT = 0;
  function hint(key, at, big, small) { if (!hinted[key] && s > at) { hinted[key] = 1; if (!seen) toast(big, small, 'hint'); } }
  var seen = false; try { seen = localStorage.getItem('nz-powder-seen') === '1'; } catch (e) {}
  function mmss(t) { var m = Math.floor(t / 60), sec = t - m * 60; return m + ':' + (sec < 10 ? '0' : '') + sec.toFixed(1); }
  function hud() {
    el('score').textContent = fmt(score); el('time').textContent = mmss(time); el('kmh').textContent = Math.round(v * 3.6);
    el('meter').firstChild.style.width = Math.round((santa > 0 ? santa / 9 : meter) * 100) + '%'; el('meter').className = 'meter' + (santa > 0 ? ' on' : '');
    el('prog').style.width = clamp(s / FINISH * 100, 0, 100) + '%'; el('bBoost').className = (pad.boost ? 'down ' : '') + (meter > 0.05 || santa > 0 ? 'ready' : '');
  }
  function chainSum() { var t = 0; chain.concat(airTricks).forEach(function (c) { t += c.pts; }); return t; }
  function showChain(cls, text) {
    var all = chain.concat(airTricks), c = el('chain');
    if (text) { el('cnames').textContent = ''; el('csum').textContent = text; c.className = 'chain ' + cls; return; }
    c.className = 'chain';
    if (!all.length) { el('cnames').textContent = ''; el('csum').textContent = ''; return; }
    el('cnames').textContent = all.slice(-6).map(function (t) { return t.name; }).join('  +  ');
    el('csum').innerHTML = fmt(chainSum()) + (all.length > 1 ? ' <em>x' + Math.min(all.length, 12) + '</em>' : '');
  }
  function addTrick(list, key, name, pts) {
    var n = stale[key] || 0; stale[key] = n + 1; pts = Math.round(pts * Math.max(0.35, Math.pow(0.82, n)));
    list.push({ key: key, name: name, pts: pts }); meter = Math.min(1, meter + pts / 16000); tricksDone++; S.trick(chain.length + airTricks.length); showChain();
  }
  function bank() {
    if (!chain.length) return;
    var mult = Math.min(chain.length, 12), total = Math.round(chainSum() * mult * (santa > 0 ? 2 : 1)); score += total; bestCombo = Math.max(bestCombo, total);
    meter = Math.min(1, meter + total / 22000); chain = []; S.bank(); showChain('bank', '+' + fmt(total)); lastBank = clock;
    if (meter >= 1 && santa <= 0) { santa = 9; S.santa(); toast('Santa Mode', 'Free boost and double points for 9 seconds', 'gold'); }
    hud();
  }
  function wipeout(msg) {
    var lost = chainSum(); chain = []; airTricks = []; showChain(lost ? 'lost' : '', lost ? fmt(lost) : ''); lastBank = clock;
    tumble = 1.1; safe = 2.4; v *= 0.4; yaw = 0; pitch = 0; grab = false; rail = null; charging = false; wipes++; meter = Math.max(0, meter - 0.12); shake = 0.8; S.crash(); toast(msg || 'Wipeout', '', 'bad');
  }
  var GRABS = { '': ['Mitten Grab', 250], l: ['Tinsel Grab', 300], r: ['Mistletoe Grab', 300], u: ['Star Topper', 350], d: ['Stocking Stuffer', 350] };
  var UBERS = { '': ['Sleigh Ride', 1600], l: ['Reindeer Games', 1800], r: ['Reindeer Games', 1800], u: ['Chimney Dive', 2000], d: ['Chimney Dive', 2000] };
  function endGrab() {
    if (!grab) return; grab = false;
    if (grabT >= 0.25) { var uber = grabKind.charAt(0) === 'U', k = grabKind.slice(1), d = (uber ? UBERS : GRABS)[k]; addTrick(airTricks, grabKind, d[0], d[1] + grabT * (uber ? 1400 : 600)); }
  }
  function rotTricks() {                                      // spins and flips of this air, counted at the end
    var spins = Math.round(Math.abs(yaw) / 180), flips = Math.round(Math.abs(pitch) / 360);
    if (flips) addTrick(airTricks, (pitch > 0 ? 'B' : 'F') + flips, ['', '', 'Double ', 'Triple ', 'Quad '][Math.min(flips, 4)] + (pitch > 0 ? 'Backflip' : 'Frontflip'), 500 * flips * (flips + 1) / 2);
    if (spins) addTrick(airTricks, 'S' + spins, String(spins * 180), 100 * spins * (spins + 1) / 2);
    yaw = 0; pitch = 0;
  }
  function aligned() { return Math.abs(yaw - Math.round(yaw / 180) * 180) < 58 && Math.abs(pitch - Math.round(pitch / 360) * 360) < 78; }
  function takeoff() { grounded = false; airT = 0; airH = 0; yaw = 0; pitch = 0; gap = null; for (var i = 0; i < gaps.length; i++) if (Math.abs(s - gaps[i].s) < 6) gap = gaps[i]; }
  function closeAir() {                                       // a clean end to an air: move its tricks into the chain
    endGrab(); rotTricks();
    if (airT > 2.4) addTrick(airTricks, 'air', 'Big Air', Math.round(airT * 150));
    if (gap && s > gap.far) addTrick(airTricks, 'gap' + gap.s, gap.name + ' Gap', 700);
    gap = null; chain = chain.concat(airTricks); airTricks = []; chainT = 1.5; showChain();
  }
  function land() {
    var hard = clamp(-(vy - (ground(x, s + 0.5) - ground(x, s - 0.5)) * v) / 30, 0, 1);
    grounded = true; y = ground(x, s);
    if (airT > 0.25 && !aligned()) { wipeout('Wipeout'); return; }
    if (airT > 0.25) { S.land(hard); shake = Math.max(shake, hard * 0.6); puff(x, y + 0.2, -s, 10 + hard * 16, 5); }
    closeAir();
  }
  function jump() {
    if (state !== 'play' || tumble > 0) return;
    var pow = 6.5 + 6 * clamp(charge / 0.5, 0, 1); charge = 0; charging = false;
    if (rail) { rail = null; vy += 7.5; vx = inp.sx * 5; takeoff(); addGrind(); S.jump(); return; }
    if (grounded || airT < 0.12) { vy += pow; takeoff(); S.jump(); }
  }
  function addGrind() { if (grindT > 0.2) addTrick(chain, 'G' + grindEntry, grindEntry === 2 ? 'Candy Cane Boardslide' : 'Candy Cane Grind', 100 + grindT * 300); grindT = 0; chainT = 1.5; }
  function readInput() {
    if (bot) { var b = bot(); inp.sx = b.sx || 0; inp.sy = b.sy || 0; inp.jump = !!b.jump; inp.grab = !!b.grab; inp.boost = !!b.boost; return; }
    var L = keys.ArrowLeft || keys.a, Rk = keys.ArrowRight || keys.d, U = keys.ArrowUp || keys.w, D = keys.ArrowDown || keys.s;
    inp.sx = (L ? -1 : 0) + (Rk ? 1 : 0) || pad.sx || tilt.sx; inp.sy = (U ? -1 : 0) + (D ? 1 : 0) || pad.sy;
    inp.jump = !!keys[' '] || pad.jump; inp.grab = !!(keys.z || keys.j || keys.e) || pad.grab; inp.boost = !!(keys.Shift || keys.x || keys.k) || pad.boost;
  }
  function play(dt) {
    time += dt; readInput();
    var live = tumble <= 0; if (tumble > 0) tumble -= dt; if (safe > 0) safe -= dt; if (santa > 0) santa -= dt;
    steer += ((live ? inp.sx : 0) - steer) * Math.min(1, dt * 10);
    var boosting = live && inp.boost && (meter > 0 || santa > 0); if (boosting && santa <= 0) meter = Math.max(0, meter - 0.22 * dt);
    var sl = slopeAt(s), vt = clamp(15 + sl * 88, 12, 48) + (boosting ? 13 : 0) + (charging ? 1.5 : 0); if (!live) vt = 9;
    v += (vt - v) * (boosting ? 1.7 : 0.6) * dt; boostNow = boosting;
    // jump: hold to charge, release to pop
    if (inp.jump && live) { if (!charging) { charging = true; charge = 0; } charge += dt; } else if (charging) jump();
    var dcx = (cx(s + 1) - cx(s - 1)) / 2, high = !grounded && (airT > 0.14 || y - ground(x, s) > 0.5);
    if (rail) {
      var s2 = s + Math.max(v, 18) * dt;
      if (s2 >= rail.s1) { s = s2; rail = null; vy += 2; takeoff(); addGrind(); }
      else { var ry = railY(rail, s2); vy = (ry - y) / dt; y = ry; s = s2; x += (railX(rail, s) - x) * Math.min(1, dt * 14); grindT += dt; meter = Math.min(1, meter + dt * 0.04);
        if (Math.random() < 0.6) puff(x, y, -s, 1, 4); }
    } else if (grounded) {
      var gx = (base(x + 0.7, s) - base(x - 0.7, s)) / 1.4, tvx = (live ? steer * 14 * (0.55 + v / 70) : 0) - gx * 22 + dcx * v * 0.75;
      vx += (tvx - vx) * Math.min(1, dt * 9); x += vx * dt;
      var sN = s + v * dt, gN = ground(x, sN), yF = y + vy * dt - 0.5 * GR * dt * dt;
      if (yF > gN + 0.004 && vy > -60) { y = yF; vy -= GR * dt; s = sN; takeoff(); }
      else { vy = clamp((gN - y) / dt, -60, 60); y = gN; s = sN; }
      if (Math.abs(steer) > 0.35 && live && Math.random() < 0.7) puff(x - steer * 0.5, y + 0.1, -s + 1, 1, 4 + v * 0.1);
      if (grounded && live) for (var ri = 0; ri < rails.length; ri++) { var r0 = rails[ri]; if (s >= r0.s0 && s <= r0.s0 + 9 && Math.abs(x - railX(r0, s)) < 1.5) { rail = r0; grounded = false; grindEntry = 1; grindT = 0; airT = 0; yaw = 0; pitch = 0; S.rail(); break; } }
      if (chain.length && !rail) { chainT -= dt; if (chainT <= 0) bank(); }
    } else {
      airT += dt; vx += (dcx * v * 0.75 + (high ? 0 : steer * 8) - vx) * Math.min(1, dt * 1.2); x += vx * dt; s += v * dt; vy -= GR * dt; y += vy * dt;
      var gh = ground(x, s); airH = Math.max(airH, y - gh);
      if (high && live) {
        if (Math.abs(inp.sx) > 0.2) yaw += inp.sx * (santa > 0 ? 540 : 470) * dt; else { var ty = Math.round(yaw / 180) * 180; yaw += clamp(ty - yaw, -260 * dt, 260 * dt); }
        if (Math.abs(inp.sy) > 0.45) pitch += (inp.sy > 0 ? 1 : -1) * (santa > 0 ? 470 : 420) * dt; else { var tp = Math.round(pitch / 360) * 360; if (Math.abs(pitch - tp) > 150) tp = pitch > tp ? tp + 360 : tp - 360; pitch += clamp(tp - pitch, -420 * dt, 420 * dt); }
        if (inp.grab && !grab) { grab = true; grabT = 0; var k = Math.abs(inp.sy) > 0.5 ? (inp.sy < 0 ? 'u' : 'd') : Math.abs(inp.sx) > 0.5 ? (inp.sx < 0 ? 'l' : 'r') : ''; grabKind = (santa > 0 ? 'U' : 'N') + k; }
        if (grab) { if (inp.grab) grabT += dt; else endGrab(); }
      }
      // onto a rail?
      if (vy < 14 && live) for (var i = 0; i < rails.length; i++) {
        var r = rails[i]; if (s < r.s0 || s > r.s1 - 3) continue;
        var ry2 = railY(r, s), rdx = railX(r, s) - x; if (Math.abs(rdx) < 3.2 && y > ry2 - 1 && y < ry2 + 6) x += clamp(rdx, -7 * dt, 7 * dt);   // a rail pulls you in a little
        if (Math.abs(x - railX(r, s)) < 1.5 && y <= ry2 + 0.5 && y >= ry2 - 1.0 && vy * dt <= (railY(r, s + v * dt) - ry2) + 0.6) {
          if (airT > 0.25 && Math.abs(pitch - Math.round(pitch / 360) * 360) > 78) { wipeout('Wipeout'); break; }
          var q = Math.round(yaw / 90); grindEntry = Math.abs(q) % 2 ? 2 : 1; yaw = Math.round(yaw / 180) * 180; closeAir(); rail = r; grindT = 0; y = ry2; grounded = false; S.rail(); break;
        }
      }
      if (!rail && !grounded && y <= gh) { if (tumble <= 0) land(); else { y = gh; grounded = true; airTricks = []; yaw = 0; pitch = 0; } }
    }
    // stay on the mountain
    var off = x - cx(s), lim = samp(Wd, s) + 15; if (Math.abs(off) > lim) { x = cx(s) + (off > 0 ? lim : -lim); vx = 0; }
    // obstacles and presents
    if (safe <= 0) for (i = 0; i < solids.length; i++) { var o = solids[i]; if (Math.abs(o.s - s) < v * dt + o.r * 0.8 && Math.abs(o.x - x) < o.r + 0.35 && y - o.y < 2.3) { wipeout(o.kind === 'snowman' ? 'Sorry, snowman' : 'Wipeout'); break; } }
    for (i = 0; i < gifts.length; i++) { var g = gifts[i]; if (!g.hit && Math.abs(g.s - s) < v * dt + 1.5 && Math.abs(g.x - x) < 1.9 && Math.abs(g.y - y - 1) < 2.4) { g.hit = true; giftsGot++; score += santa > 0 ? 200 : 100; meter = Math.min(1, meter + 0.025); S.gift(); } }
    if (!seen) { hint('a', 20, coarse ? 'Left thumb steers' : 'Arrows steer', coarse ? 'Hold Jump, let go at the lip' : 'Hold Space, let go at the lip'); hint('b', 150, 'In the air', coarse ? 'Stick spins and flips. Hold Grab.' : 'Arrows spin and flip. Hold Z to grab.'); hint('c', 420, 'Chain tricks', 'Land, then jump again fast. The chain multiplies.'); hint('d', 535, 'Candy canes', 'Land on a rail to grind it'); hint('e', 830, 'Boost', coarse ? 'Hold Boost when the bar has charge' : 'Hold Shift when the bar has charge'); }
    if (s >= FINISH) finish();
  }
  var boostNow = false;
  function finish() {
    if (!grounded && !rail) { endGrab(); if (aligned()) { rotTricks(); chain = chain.concat(airTricks); } airTricks = []; }
    if (rail) { addGrind(); rail = null; } bank();
    state = 'done'; doneT = 0; S.finish(); seen = true; try { localStorage.setItem('nz-powder-seen', '1'); } catch (e) {}
    el('pads').className = 'pads'; toast('Finish', mmss(time), 'gold');
  }
  function coast(dt) {                                        // after the line: slow down, fireworks, then the score sheet
    doneT += dt; v += (0 - v) * Math.min(1, dt * 1.2); steer *= 0.9; boostNow = false;
    if (grounded) { var sN = s + v * dt, gN = ground(x, sN); y = gN; s = sN; vy = 0; } else { s += v * dt; vy -= GR * dt; y += vy * dt; if (y <= ground(x, s)) { y = ground(x, s); grounded = true; yaw = 0; pitch = 0; } }
    if (Math.floor(doneT * 2.5) !== Math.floor((doneT - dt) * 2.5) && doneT < 9) { burst(cx(FINISH + 60) + (Math.random() - 0.5) * 90, y + 30 + Math.random() * 30, -(s + 40 + Math.random() * 80)); hiss(0.5, 500, 0.12, 0, null, 'lowpass'); }
    if (doneT > 2.4 && el('panel').hidden) sheet();
  }
  function sheet() {
    var bonus = Math.max(0, Math.round((PAR - time) * 250)), total = score + bonus;
    el('title').textContent = time < 82 ? 'Sleigh fast' : 'Run complete'; el('intro').hidden = true;
    var rows = [['Tricks and presents', fmt(score)], ['Time', mmss(time)], ['Time bonus', '+' + fmt(bonus)], ['Best combo', fmt(bestCombo)], ['Presents', giftsGot + ' of ' + gifts.length], ['Wipeouts', wipes], ['Total', fmt(total)]];
    var sh = el('sheet'); sh.textContent = ''; rows.forEach(function (r) { var d = document.createElement('div'), a = document.createElement('span'), b = document.createElement('span'); a.textContent = r[0]; b.textContent = r[1]; d.appendChild(a); d.appendChild(b); sh.appendChild(d); });
    sh.hidden = false; el('go').textContent = 'Ride again'; el('panel').hidden = false; el('dare').hidden = true; offerShare(total); record(total);
  }
  function start() {
    audio(); reset(); state = 'play'; el('panel').hidden = true; if (coarse) el('pads').className = 'pads on'; v = 10; toast('Drop in', SECTIONS[0][1] === 'Drop In' ? 'Lantern Village is 2.9 km down' : '', 'gold'); secI = 0;
  }
  var secI = 0;

  // ---------- drawing the frame ----------
  var look = new T.Vector3();
  function pose(dt) {
    clock += dt;
    var gy = ground(x, s), sl = (ground(x, s + 0.6) - ground(x, s - 0.6)) / 1.2;
    rider.position.set(x, y, -s);
    var crouch = charging ? 0.8 : 1, bx = 0, by = 0, dz = 0, dy = 0, dx2 = 0, dpy = 0, arms = 0;
    if (tumble > 0 && state === 'play') spin.rotation.set(tumble * 13, tumble * 8, 0);
    else {
      var lean = grounded ? -steer * 0.5 : 0;
      spin.rotation.set((grounded || rail ? Math.atan(sl) : Math.atan(sl) * 0.3) + pitch * Math.PI / 180, -yaw * Math.PI / 180 - (grounded ? steer * 0.4 : 0) + (rail ? (grindEntry === 2 ? Math.PI / 2 : 0.25) : 0), lean);
    }
    if (grab && !grounded) {
      crouch = 0.74; arms = 1; var k = grabKind.slice(1);
      if (grabKind.charAt(0) === 'U') { crouch = 1; dpy = 2.75; dy = clock * 14; arms = -1; if (k === 'u' || k === 'd') { dx2 = 1.2; } }
      else if (k === 'l') dy = 0.7; else if (k === 'r') dy = -0.7; else if (k === 'u') dx2 = -0.55; else if (k === 'd') dz = 0.55; else dx2 = 0.3;
    }
    body.scale.y += (crouch - body.scale.y) * Math.min(1, dt * 18);
    deckG.rotation.set(dx2, dy, dz); deckG.position.y += (dpy - deckG.position.y) * Math.min(1, dt * 14);
    var ay = arms > 0 ? 0.7 : arms < 0 ? 1.9 : 1.24; armL.position.y = armR.position.y = ay; handL.position.y = handR.position.y = arms < 0 ? 2.25 : ay - (arms > 0 ? 0.25 : 0);
    rider.visible = !(safe > 0 && safe <= 2 && tumble <= 0 && Math.floor(safe * 12) % 2);
    var hgt = Math.max(0, y - gy), k2 = Math.max(0.25, 1 - hgt * 0.06); shadow.position.set(x, gy + 0.06, -s); shadow.scale.setScalar(k2 * 1.1); shadow.material.opacity = 0.42 * k2; shadow.rotation.x = -Math.PI / 2 + Math.atan(sl);
    trail.visible = boostNow || santa > 0; if (trail.visible) { trail.position.set(x, y + 0.5, -s + 4); trail.rotation.set(-Math.PI / 2 + Math.atan(sl), 0, 0); trail.material.color.setHex(santa > 0 ? 0xffd77a : 0x8fd0ff); trail.scale.x = 1 + Math.sin(clock * 30) * 0.2; }
    // camera
    var tall = camera.aspect < 0.8, D = (tall ? 9.6 : 8.2) + Math.min(5, hgt * 0.35) + (boostNow ? 1.2 : 0);
    camX += (x - camX) * Math.min(1, dt * 7); camY += (y - camY) * Math.min(1, dt * (grounded ? 12 : 7));
    var csl = slopeAt(s), cyy = camY + (tall ? 3.9 : 3.3) + hgt * 0.22 + csl * D * 0.55, cz = -s + D;
    cyy = Math.max(cyy, ground(camX, s - D) + 1.6);
    if (state === 'ready') { var a = Math.sin(clock * 0.3) * 0.9; camera.position.set(x + Math.sin(a) * 8, y + 3.4, -s + Math.cos(a) * 8); look.set(x, y - 1.5, -s - 18); }
    else if (state === 'done') { var a2 = Math.min(1, doneT / 2.5) * 2.6; camera.position.set(x + Math.sin(a2) * 9, camY + 3.4, -s + Math.cos(a2) * 9); look.set(x, y + 1.4, -s); }
    else { camera.position.set(camX + (Math.random() - 0.5) * shake, cyy + (Math.random() - 0.5) * shake, cz); look.set(camX * 0.5 + x * 0.5, camY + 1.3 - csl * 9 + hgt * 0.1, -s - 12); }
    camera.lookAt(look); if (state === 'play') camera.rotation.z += -steer * 0.05;
    shake *= Math.pow(0.02, dt);
    var tf = (tall ? 76 : 64) + clamp((v - 22) * 0.45, 0, 12) + (boostNow ? 9 : 0); fov += (tf - fov) * Math.min(1, dt * 3); if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = fov; camera.updateProjectionMatrix(); }
    back.position.copy(camera.position); moonLight.position.set(x - 60, y + 120, -s - 80); moonLight.target.position.set(x, y, -s);
    auroras.forEach(function (m, i) { m.material.map.offset.x = clock * 0.008 * (i + 1); m.material.opacity = (santa > 0 ? 0.8 : 0.42) + 0.12 * Math.sin(clock * 0.5 + i * 2); });
    for (var i = 0; i < chunks.length; i++) { var c = chunks[i]; c.o.visible = c.b > s - 50 && c.a < s + 450; }
    crowd.forEach(function (m, i) { if (m.visible) m.position.y = Math.abs(Math.sin(clock * 7 + i)) * 0.22; });
    for (i = 0; i < gifts.length; i++) { var g = gifts[i]; if (g.s > s - 20 && g.s < s + 420) placeGift(i, clock); } giftMesh.instanceMatrix.needsUpdate = true;
    // particles
    var f = flakes.p, sp = state === 'play' ? v : 4;
    for (i = 0; i < flakes.n; i++) { var j = i * 3; f[j + 1] -= (2.4 + (i % 5) * 0.6) * dt; f[j + 2] += sp * 0.8 * dt; f[j] += Math.sin(i + clock) * dt; if (f[j + 1] < -8) f[j + 1] += 30; if (f[j + 2] > 6) f[j + 2] -= 96; }
    flakes.g.attributes.position.needsUpdate = true; flakes.m.position.set(camera.position.x, camera.position.y - 6, camera.position.z - 4);
    for (i = 0; i < spray.n; i++) { if (sprayV[i * 4 + 3] <= 0) continue; j = i * 3; sprayV[i * 4 + 3] -= dt; sprayV[i * 4 + 1] -= 12 * dt; spray.p[j] += sprayV[i * 4] * dt; spray.p[j + 1] += sprayV[i * 4 + 1] * dt; spray.p[j + 2] += sprayV[i * 4 + 2] * dt; if (sprayV[i * 4 + 3] <= 0) spray.p[j + 1] = -9999; }
    spray.g.attributes.position.needsUpdate = true;
    for (i = 0; i < fire.n; i++) { if (fireV[i * 4 + 3] <= 0) continue; j = i * 3; fireV[i * 4 + 3] -= dt; fireV[i * 4 + 1] -= 7 * dt; fire.p[j] += fireV[i * 4] * dt; fire.p[j + 1] += fireV[i * 4 + 1] * dt; fire.p[j + 2] += fireV[i * 4 + 2] * dt; if (fireV[i * 4 + 3] <= 0) fire.p[j + 1] = -9999; }
    fire.g.attributes.position.needsUpdate = true; fire.m.material.color.setHSL((clock * 0.2) % 1, 0.9, 0.7);
    // sound follows the ride
    if (AC && sfx.wind) {
      var on = state === 'play' ? 1 : 0.25, t = AC.currentTime;
      sfx.wind.g.gain.setTargetAtTime(on * clamp(v / 48, 0, 1) * (grounded ? 0.16 : 0.26), t, 0.1); sfx.wind.f.frequency.setTargetAtTime(350 + v * 14, t, 0.1);
      sfx.carve.g.gain.setTargetAtTime(state === 'play' && grounded && tumble <= 0 ? 0.03 + Math.abs(steer) * 0.13 : 0, t, 0.05);
      sfx.grind.g.gain.setTargetAtTime(rail ? 0.22 : 0, t, 0.03); sfx.boost.g.gain.setTargetAtTime(boostNow ? 0.16 : 0, t, 0.08); sfx.boost.o.frequency.setTargetAtTime(boostNow ? 80 + v : 60, t, 0.2);
      sfx.mf.frequency.setTargetAtTime(state === 'play' ? 9000 : 1100, t, 0.4); music();
    }
  }
  var hudT = 0;
  function tick(dt) {
    if (state === 'play') { play(dt); if (state === 'play') { while (secI + 1 < SECTIONS.length && s > SECTIONS[secI + 1][0]) { secI++; toast(SECTIONS[secI][1], '', 'gold'); } } }
    else if (state === 'done') coast(dt);
    else { x = cx(8); s = 8; y = ground(x, s); steer = Math.sin(clock) * 0.2; }
    if (toastT > 0) { toastT -= dt; if (toastT <= 0) el('toast').className = 'toast'; }
    if (lastBank && clock - lastBank > 1.6 && !chain.length && !airTricks.length) { lastBank = 0; showChain(); }
    hudT += dt; if (hudT > 0.1) { hudT = 0; hud(); }
    pose(dt);
  }
  function draw() { renderer.render(scene, camera); }
  function resize() {
    var w = window.innerWidth, h = window.innerHeight; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2)); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  // ================= Input =================
  function go() { if (state === 'play') return; if (state === 'done' && doneT < 3.2) return; if (tilt.on) { tilt.zero = null; tiltAsk().then(function (ok) { if (!ok) { tilt.on = false; tiltLabel('motion access was refused'); } }); } start(); }
  el('go').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); go(); });
  window.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if ((k === ' ' || k === 'Enter') && state !== 'play') { e.preventDefault(); go(); return; }
    if (k === ' ' || /^Arrow/.test(k)) e.preventDefault();
    if (k === 'r' && state === 'play' && time > 2) { start(); return; }
    keys[k] = true;
  });
  window.addEventListener('keyup', function (e) { keys[e.key.length === 1 ? e.key.toLowerCase() : e.key] = false; });
  window.addEventListener('blur', function () { keys = {}; });
  var stickId = null, sx0 = 0, sy0 = 0, knob = el('knob'), stickEl = el('stick');
  function stickMove(e) { var dx = clamp((e.clientX - sx0) / 46, -1, 1), dy = clamp((e.clientY - sy0) / 46, -1, 1); pad.sx = Math.abs(dx) < 0.12 ? 0 : dx; pad.sy = Math.abs(dy) < 0.3 ? 0 : dy; knob.style.transform = 'translate(' + dx * 34 + 'px,' + dy * 34 + 'px)'; }
  canvas.addEventListener('pointerdown', function (e) {
    if (state !== 'play' || e.pointerType === 'mouse') return;
    if (e.clientX < window.innerWidth * 0.55 && stickId === null) { stickId = e.pointerId; sx0 = e.clientX; sy0 = e.clientY; stickEl.style.left = (sx0 - 60) + 'px'; stickEl.style.top = (sy0 - 60) + 'px'; stickEl.style.bottom = 'auto'; try { canvas.setPointerCapture(e.pointerId); } catch (err) {} stickMove(e); }
  });
  canvas.addEventListener('pointermove', function (e) { if (e.pointerId === stickId) stickMove(e); });
  function stickUp(e) { if (e.pointerId !== stickId) return; stickId = null; pad.sx = 0; pad.sy = 0; knob.style.transform = ''; }
  canvas.addEventListener('pointerup', stickUp); canvas.addEventListener('pointercancel', stickUp);
  function button(id, name) {
    var b = el(id);
    b.addEventListener('pointerdown', function (e) { e.preventDefault(); pad[name] = true; b.classList.add('down'); try { b.setPointerCapture(e.pointerId); } catch (err) {} });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { b.addEventListener(n, function () { pad[name] = false; b.classList.remove('down'); }); });
  }
  button('bJump', 'jump'); button('bGrab', 'grab'); button('bBoost', 'boost');
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  el('keys').innerHTML = coarse
    ? '<b>Left thumb</b><span>Steer. In the air: spin and flip</span><b>Tilt</b><span>Or lean the phone to steer and spin</span><b>Jump</b><span>Hold to wind up, let go at the lip</span><b>Grab</b><span>Hold in the air. Push the stick for other grabs</span><b>Boost</b><span>Spend the bar. Tricks fill it</span><b>Rails</b><span>Land on a candy cane to grind</span>'
    : '<b>Arrows</b><span>Steer. In the air: spin and flip</span><b>Space</b><span>Hold to wind up, let go at the lip</span><b>Z</b><span>Grab. Hold an arrow for other grabs</span><b>Shift</b><span>Boost. Tricks fill the bar</span><b>Rails</b><span>Land on a candy cane to grind</span>';

  // Tilt steering: lean the phone left and right. The stick still works and wins while it is held.
  // iPhone asks for leave to read motion, and only inside a tap, so the switch and the start button both ask.
  var tilt = { on: false, sx: 0, zero: null, seen: false };
  try { tilt.on = localStorage.getItem('nz-powder-tilt') === '1'; } catch (e) {}
  var tiltBtn = el('tilt'), DOE = window.DeviceOrientationEvent;
  function tiltLabel(note) { tiltBtn.textContent = 'Tilt to steer: ' + (tilt.on ? 'on' : 'off') + (note ? ' (' + note + ')' : ''); }
  function tiltAsk() {
    if (!DOE) return Promise.resolve(false);
    if (typeof DOE.requestPermission !== 'function') return Promise.resolve(true);
    return DOE.requestPermission().then(function (r) { return r !== 'denied'; }).catch(function () { return false; });
  }
  function onTilt(e) {
    if (e.gamma === null || e.beta === null) return;
    var a = (screen.orientation && typeof screen.orientation.angle === 'number') ? screen.orientation.angle : (window.orientation || 0);
    var lr = a === 90 ? e.beta : (a === 270 || a === -90) ? -e.beta : a === 180 ? -e.gamma : e.gamma;
    tilt.seen = true;
    if (!tilt.on || state !== 'play') { tilt.sx = 0; tilt.zero = null; return; }
    if (tilt.zero === null) tilt.zero = clamp(lr, -25, 25);                // how the phone is held at the start is straight ahead
    var d = lr - tilt.zero; tilt.sx = Math.abs(d) < 2 ? 0 : clamp((d - (d > 0 ? 2 : -2)) / 20, -1, 1);
  }
  if (coarse && DOE) {
    tiltBtn.hidden = false; tiltLabel(); window.addEventListener('deviceorientation', onTilt);
    tiltBtn.addEventListener('click', function (e) {
      e.stopPropagation(); this.blur();
      if (tilt.on) { tilt.on = false; tilt.sx = 0; try { localStorage.setItem('nz-powder-tilt', '0'); } catch (err) {} tiltLabel(); return; }
      tiltAsk().then(function (ok) { tilt.on = ok; try { localStorage.setItem('nz-powder-tilt', ok ? '1' : '0'); } catch (err) {} tiltLabel(ok ? '' : 'motion access was refused'); });
    });
  }

  // ================= Go =================
  resize(); reset(); state = 'ready'; el('load').style.display = 'none'; el('panel').hidden = false; view(); sync();
  var manual = /[?&]manual/.test(location.search), last = 0;
  function frame(now) { var dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; tick(dt); draw(); requestAnimationFrame(frame); }
  if (manual) { tick(0.016); draw(); } else requestAnimationFrame(frame);
  window.__game = {
    state: function () { return state; }, start: start, draw: draw, tick: function (dt, n) { for (var i = 0; i < (n || 1); i++) tick(dt); },
    info: function () { return { x: x, s: s, y: y, v: v, vy: vy, grounded: grounded, rail: !!rail, yaw: yaw, pitch: pitch, airT: airT, airH: airH, h: y - ground(x, s), score: score, time: time, meter: meter, santa: santa, chain: chain.length, wipes: wipes, off: x - cx(s), tumble: tumble, tricks: tricksDone, gifts: giftsGot, best: bestCombo }; },
    bot: function (f) { bot = f; }, tilt: tilt, course: { cx: cx, ground: ground, rails: rails, kickers: kickers, solids: solids, gifts: gifts, width: function (q) { return samp(Wd, q); }, railX: railX, FINISH: FINISH },
    goto: function (q, vel) { if (vel) v = vel; s = q; x = cx(q); y = ground(x, q); vy = 0; grounded = true; rail = null; camY = y; camX = x; }
  };
})();
