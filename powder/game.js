/* Powder Run. An original snowboard game for nazare.io. One designed course, tricks, rails, boost.
   Coordinates: s is metres down the course (world z = -s), x is across, y is up. */
(function () {
  'use strict';
  function el(id) { return document.getElementById(id); }
  var T = window.THREE;
  if (!T) { el('load').textContent = 'The 3D library did not load. Reload the page.'; return; }
  var VERSION = 89;                                            // shown above the title; keep equal to the ?v= number in index.html
  // The music tracks. All are released under CC0 (public domain): 1 to 3 from opengameart.org, 4 from Bandcamp, 5 to 7 from freemusicarchive.org. `bars` is the loop length where the file loops with no gap.
  var TRACKS = [{ f: 'music3.mp3?v=1', n: 'Night Prowler', by: 'Section 31' }, { f: 'music4.mp3?v=1', n: 'Technovillain', by: 'Joth' }, { f: 'music5.mp3?v=1', n: 'Winning the Race', by: 'Section 31' }, { f: 'music6.mp3?v=1', n: 'Techno Try', by: 'Twelvety9' }, { f: 'music7.mp3?v=1', n: 'Play Techno', by: 'Play House' }, { f: 'music8.mp3?v=1', n: 'Night Goodbye Scene', by: 'Pablo Perez' }, { f: 'music9.mp3?v=1', n: 'Magnificat (Vivaldi)', by: 'Timo Versemann' }], trackI = 0, trackPick = -1;   // trackPick: the track the player chose, or -1 for a random track at each event start (the default)
  try { var tp0 = parseInt(localStorage.getItem('nz-powder-pick'), 10); if (tp0 >= 0 && tp0 < TRACKS.length) trackPick = tp0; } catch (e) {}
  trackI = trackPick >= 0 ? trackPick : Math.floor(Math.random() * TRACKS.length);
  function trackLabel() { var k = TRACKS[trackI]; if (el('ver')) el('ver').textContent = 'Version ' + VERSION + ' \u00b7 Music: ' + k.n + ' by ' + k.by + ' (CC0)'; if (el('tune')) el('tune').textContent = trackPick < 0 ? 'Music: random (now ' + k.n + ')' : 'Music ' + (trackI + 1) + ' of ' + TRACKS.length + ': ' + k.n; }
  trackLabel();
  var coarse = window.matchMedia && matchMedia('(pointer:coarse)').matches;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function smooth(t) { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var R = rng(2026);                                          // fixed seed: the course is the same for every player
  function rr(a, b) { return a + R() * (b - a); }

  // ================= Scoreboard (same store and same player name as Sleigh Surf) =================
  // Three boards. Presents: points (the first table of the game). Big Air: points. Solo race: the fastest time, one table per mountain;
  // the store keeps the highest number, so a time is stored as 1,000,000 minus hundredths of a second. A live race with friends posts nothing.
  var MT0 = (function () { var m = /[?&]mt=([0123])/.exec(location.search); if (m) return +m[1]; try { return +localStorage.getItem('nz-powder-mt') || 0; } catch (e) { return 0; } })(); if (MT0 > 3) MT0 = 0;
  var EV0 = (/[?&]ev=(race|air|gifts|pipe|slope)/.exec(location.search) || [])[1] || ''; if (!EV0) try { EV0 = localStorage.getItem('nz-powder-mode') || ''; } catch (e) {}
  var BX = MT0 === 1 && !/^(air|gifts|pipe|slope)$/.test(EV0);   // the race at Aspen is a boardercross: a short banked track, four riders, first over the line
  var DAY = ['', 'day', 'canyon', 'tokyo'][MT0], REG = MT0, REGN = ['Verbier', 'Aspen', 'Snowbird', 'Sapporo'], RB = BX ? 'bx' : ['', 'aspen', 'snowbird', 'sapporo'][MT0];   // RB: the race board and the ghost of each place. Each place has its own run, so times from the old shared run do not carry over.      // the name the boards and saved bests carry for this mountain
  var API = '/api/scores/', PV = /preview/.test(location.pathname) || /[?&]manual/.test(location.search) ? 'pv' : '';   // the 'pv' boards are for tests
  // Daily run: one setup a day (mountain and weather from the date, UTC), Presents rules, and a board of its own for that day.
  var DSTR = new Date().toISOString().slice(0, 10).replace(/-/g, ''), DH = (function () { var h = 7; for (var i = 0; i < DSTR.length; i++) h = (h * 31 + DSTR.charCodeAt(i)) % 100003; return h; })(), DMT = DH % 2, DWX = (DH >> 1) % 3;
  var SCHOOL = /[?&]school=1/.test(location.search); if (SCHOOL && (location.search.indexOf('mt=0') < 0 || location.search.indexOf('ev=gifts') < 0)) { location.replace(location.pathname + '?school=1&mt=0&ev=gifts'); return; }
  var DAILY = !SCHOOL && /[?&]daily=1/.test(location.search), DURL = location.pathname + '?daily=1&mt=' + DMT + '&ev=gifts' + (PV ? '&manual' : '');
  if (DAILY && (location.search.indexOf('mt=' + DMT) < 0 || location.search.indexOf('ev=gifts') < 0)) { location.replace(DURL); return; }
  if (DAILY) try { if (localStorage.getItem('nz-powder-daily-date') !== DSTR) { localStorage.removeItem('nz-powder-daily-rows'); localStorage.removeItem('nz-powder-daily-board'); localStorage.setItem('nz-powder-daily-date', DSTR); } } catch (e) {}
  var BOARDS = { run: DAILY ? { game: 'powderd' + PV + DSTR, rows: 'nz-powder-daily-rows', key: 'nz-powder-daily-board', snap: '-', shared: [] } : { game: 'powder' + PV, rows: 'nz-powder-rows' + (PV ? '-pv' : ''), key: 'nz-powder2-board', snap: 'powder', shared: [] }, race: { game: 'powderrace' + RB + PV, rows: 'nz-powder-race-rows' + (RB ? '-' + RB : '') + (PV ? '-pv' : ''), key: 'nz-powder-race-board' + (RB ? '-' + RB : ''), snap: 'powderrace' + RB, shared: [], time: true }, air: { game: 'powderair' + PV, rows: 'nz-powder-air-rows' + (PV ? '-pv' : ''), key: 'nz-powder-air-board', snap: 'powderair', shared: [] }, pipe: { game: 'powderpipe' + PV, rows: 'nz-powder-pipe-rows' + (PV ? '-pv' : ''), key: 'nz-powder-pipe-board', snap: 'powderpipe', shared: [], judge: true }, slope: { game: 'powderslope' + PV, rows: 'nz-powder-slope-rows' + (PV ? '-pv' : ''), key: 'nz-powder-slope-board', snap: 'powderslope', shared: [], judge: true } };
  Object.keys(BOARDS).forEach(function (k) { var b = BOARDS[k]; b.board = []; try { b.board = JSON.parse(localStorage.getItem(b.key)) || []; } catch (e) {} });
  // a Big Air best from before this board existed counts as a run
  try { var ab0 = +localStorage.getItem('nz-powder-air-best') || 0, ab1 = +localStorage.getItem('nz-powder-air-best-day') || 0; if (!BOARDS.air.board.length && Math.max(ab0, ab1) > 0) { BOARDS.air.board = [{ s: Math.floor(Math.max(ab0, ab1)), d: Date.now() }]; localStorage.setItem(BOARDS.air.key, JSON.stringify(BOARDS.air.board)); } } catch (e) {}
  // the fastest race saved on this phone before the time board existed counts as a run
  try { var g0 = JSON.parse(localStorage.getItem('nz-powder-ghost' + (RB ? '-' + RB : '')) || 'null'); if (!BOARDS.race.board.length && g0 && g0.t > 30 && g0.t < 3600) { BOARDS.race.board = [{ s: Math.round(1000000 - g0.t * 100), d: Date.now() }]; localStorage.setItem(BOARDS.race.key, JSON.stringify(BOARDS.race.board)); } } catch (e) {}
  var BD = BOARDS.run, GAME = BD.game, ROWS = BD.rows;
  function useBoard(m) { var b = BOARDS[m === 'gifts' ? 'run' : m] || BOARDS.run; if (b === BD) return; BD.shared = shared; BD.board = board; BD = b; GAME = b.game; ROWS = b.rows; shared = b.shared; board = b.board; view(); sync(); }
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
    var g = GAME; return fetch(API + g + '?t=' + Date.now()).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(function (l) { return g === GAME ? valid(l) : Promise.reject('moved'); });
  }
  // Post rows to the store. It answers with the new list. Each row is sent at most once per page load.
  // After three failed posts the page stops posting, so a store that refuses does not get a request every few seconds.
  var sent = {}, fails = 0;
  function tag(r) { return GAME + '|' + r.u + '|' + r.n + '|' + r.s; }
  function push(rows) {
    rows = rows.filter(function (r) { return !sent[tag(r)]; }).slice(0, 20);
    if (!LIVE || !rows.length || fails >= 3) return Promise.resolve(null);
    var lean = rows.map(function (r) { var o = { n: r.n, s: r.s, d: r.d }; if (r.u) o.u = r.u; return o; });
    var g = GAME; return fetch(API + g, { method: 'POST', body: JSON.stringify({ rows: lean }) })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (list) { fails = 0; rows.forEach(function (r) { sent[g + '|' + r.u + '|' + r.n + '|' + r.s] = 1; }); return g === GAME ? valid(list) : null; }, function (e) { fails++; return Promise.reject(e); });
  }
  var board = BD.board;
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
      k.textContent = o.rank; a.textContent = clean(o.r.n); b.textContent = BD.time ? mmss((1000000 - o.r.s) / 100) : BD.judge ? (o.r.s / 100).toFixed(2) : fmt(o.r.s); li.appendChild(k); li.appendChild(a); li.appendChild(b);
      if (isMe(o.r)) li.className = 'me'; ol.appendChild(li);
    });
  }
  var shared = [];
  function mineRows() { return board.map(function (r) { return { n: who, s: r.s, d: r.d, u: uid }; }); }
  function view() { showBoard(merge(shared, mineRows())); }
  function sync() {
    return pull().then(function (rows) {
      // Each browser keeps the last list it saw. Rows the store does not have (from the days of the old store) are posted once.
      var kept = []; try { kept = valid(JSON.parse(localStorage.getItem(ROWS) || '[]')); } catch (e) {}
      function covered(r) { return rows.some(function (f) { return f.s >= r.s && (r.u ? f.u === r.u : f.n === r.n); }); }
      var send = kept.filter(function (r) { return !covered(r); });
      var mine = mineRows().sort(function (a, b) { return b.s - a.s; })[0];
      if (mine && !rows.some(function (r) { return r.u === uid && r.s >= mine.s && r.n === who; })) send.unshift(mine);
      function keep(list) { shared = list; try { localStorage.setItem(ROWS, JSON.stringify(list)); } catch (e) {} if (state !== 'play') view(); }
      shared = rows; if (state !== 'play') view();
      send = send.filter(function (r) { return !sent[tag(r)]; });
      if (!send.length) { keep(rows); return; }
      return push(send).then(function (list) { if (list) keep(list); }, function () {});
    }).catch(function (why) {
      if (why === 'moved') return;
      // The live store did not answer here. Show the copy saved on nazare.io, so the list is not empty.
      if (shared.length) return;
      return fetch('/scores/snapshot.json?t=' + Date.now()).then(function (r) { return r.json(); }).then(function (j) { shared = valid(j[BD.snap] || []); if (state !== 'play') view(); }).catch(function () {});
    });
  }
  function record(s) {
    board.push({ s: s, d: Date.now() }); board.sort(function (a, b) { return b.s - a.s; }); board = board.slice(0, 10);
    try { localStorage.setItem(BD.key, JSON.stringify(board)); } catch (e) {}
    view(); sync().then(function () { setTimeout(sync, 2500); });
  }
  setInterval(function () { if (state !== 'play' && !document.hidden) sync(); }, 6000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && state !== 'play') sync(); });
  if (el('gear')) [].forEach.call(el('gear').children, function (b, j) { b.addEventListener('click', function (e) { e.stopPropagation(); this.blur(); if (state !== 'play') setGear(j === 1); }); });
  if (el('riders')) [].forEach.call(el('riders').children, function (b, j) { b.addEventListener('click', function (e) { e.stopPropagation(); this.blur(); if (state !== 'play') setRider(j); }); });
  // Exit: leave the run, the lesson or the room at any moment and go back to the start panel. Nothing is scored.
  function exitRun() {
    if (state !== 'play') return; if (rp) rpEnd(); if (state !== 'play') return;
    if (net) netLeave(); state = 'ready'; reset(); RIV.forEach(function (r) { r.g.visible = false; }); if (mapC) mapC.hidden = true; ghostFig.visible = false;
    ['sheet', 'replay', 'clip', 'lesson', 'feed'].forEach(function (id) { if (el(id)) el(id).hidden = true; }); el('pads').className = 'pads'; el('toast').className = 'toast'; showChain();
    el('go').textContent = 'Drop in'; el('panel').hidden = false; netUI(); hud(); view();
  }
  if (el('exit')) el('exit').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); exitRun(); });
  window.addEventListener('keydown', function (e) { if (e.code === 'Escape' && state === 'play') { e.preventDefault(); exitRun(); } });
  if (el('again')) el('again').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); if (state === 'play' && time > 1 && !netRace()) start(); });
  if (el('replay')) el('replay').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); if (state === 'done' && !rp && rpStart(true)) el('panel').hidden = true; });
  el('reroll').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); rename(); view(); sync(); });
  // A name of the player's own. It is kept on this device with the hidden player id, so the same row on the board changes name.
  (function () {
    var p = el('name').parentNode, b = document.createElement('button'), inp = document.createElement('input'); b.type = 'button'; b.textContent = 'Type a name';
    inp.type = 'text'; inp.maxLength = 16; inp.hidden = true; inp.autocomplete = 'off'; inp.setAttribute('aria-label', 'Your name'); inp.style.cssText = 'pointer-events:auto;margin-left:.5em;padding:.3em .6em;border-radius:8px;border:1px solid currentColor;background:rgba(255,255,255,.92);color:#111;font:inherit;font-size:16px;width:11em';
    b.style.pointerEvents = 'auto'; p.appendChild(b); p.appendChild(inp);
    var BAD = /f+u+c+k|s+h+i+t|c+u+n+t|n+i+g+g|b+i+t+c+h|a+s+s+h+o+l+e|w+h+o+r+e|f+a+g|r+a+p+e|n+a+z+i|h+i+t+l+e+r|p+e+n+i+s|d+i+c+k|p+u+s+s+y|c+o+c+k/i;
    function tidy(t) { return String(t || '').replace(/[^\w .\-']/g, '').replace(/\s+/g, ' ').trim().slice(0, 16); }
    function done(keep) { if (inp.hidden) return; var t = tidy(inp.value); inp.hidden = true; b.hidden = false; if (!keep || !t || t === who) return; if (BAD.test(t.replace(/1/g, 'i').replace(/3/g, 'e').replace(/0/g, 'o').replace(/4/g, 'a').replace(/5/g, 's').replace(/[^a-z]/gi, ''))) { b.textContent = 'Try another name'; return; }
      b.textContent = 'Type a name'; who = t; try { localStorage.setItem('nz-sleigh-name', who); } catch (e) {} el('name').textContent = who; view(); sync(); }
    ['click', 'pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'keydown', 'keyup', 'keypress'].forEach(function (ev) { inp.addEventListener(ev, function (e) { e.stopPropagation(); }); b.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    b.addEventListener('click', function () { inp.value = who; b.hidden = true; inp.hidden = false; inp.focus(); inp.select(); });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') done(true); else if (e.key === 'Escape') done(false); });
    inp.addEventListener('blur', function () { done(true); });
  })();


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
  // Two mountains. 0: Lantern Village, at night. 1: Bluebird Ridge, by day: steeper between the drops, wider, and the bends run the other way.
  // The world is built once, so a change of mountain loads the page again.
  var TOKYO = MT0 === 3, MT = TOKYO ? 0 : MT0, CANYON = MT === 2;   // four places: 0 Verbier by night, 1 Aspen by day, 2 Snowbird at sunset, 3 Tokyo by night (REG). Tokyo is laid out on the night plan, so MT is 0 there.
                              // 0 Lantern Village by night, 1 Bluebird Ridge by day, 2 Ember Canyon at sunset
  // Medals: bronze 1, silver 2, gold 3, the best per event and mountain, kept on this phone. Golds unlock two more riders.
  var MEDALS = {}; try { MEDALS = JSON.parse(localStorage.getItem('nz-powder-medals') || '{}') || {}; } catch (e) { MEDALS = {}; }
  var MEDN = ['', 'Bronze', 'Silver', 'Gold'], baking = false;
  function golds() { var n = 0; Object.keys(MEDALS).forEach(function (k) { if (MEDALS[k] >= 3) n++; }); return n; }
  function unlocked() { var g = golds(); return 4; }                                  // Krampus is open to all (his model came 29 Dec 2026); Frostwick at three golds
  // Big Air has its own bare hill: the three big kickers and nothing else. No rocks, trees, rails, rollers or small ramps.
  // Like the mountain, this is fixed when the world is built, so a change to or from Big Air loads the page again.
  var AIRW = EV0 === 'air', PIPEW = EV0 === 'pipe', SLOPEW = EV0 === 'slope', JUDGED = PIPEW || SLOPEW, BARE = AIRW || JUDGED;   // Big Air, Half Pipe and Slopestyle each have a hill of their own
  function hillOf(m) { return m === 'air' || m === 'pipe' || m === 'slope' ? m : m === 'race' && REG === 1 ? 'bx' : ''; }
  var LEN = 3040, FINISH = PIPEW ? 345 : SLOPEW ? 1130 : BX ? 1500 : 2900, STEP = 2, N = LEN / STEP + 1, PAR = BX ? 68 : [130, 135, 128, 128][MT0];
  // [from, slope]: how steep the hill is from this point on (drop per metre).
  // Each place has its own run: how steep it is and where it drops, how wide, how it bends, where the sections start, the side routes, the pipe and the three big jumps.
  function sn(a) { return Math.sin(a); }
  function wig(s, a, b, A, L) { return s > a && s < b ? A * sn((s - a) / L * Math.PI) * smooth((s - a) / 40) * smooth((b - s) / 40) : 0; }
  var CO = [{                                                  // Verbier: the first run. Park, a narrow couloir, glades, the pipe, the village.
    slopes: [[0, 0.34], [150, 0.41], [396, 0.71], [520, 0.35], [800, 0.69], [900, 0.37], [1296, 0.76], [1410, 0.35], [1800, 0.69], [1900, 0.39], [2296, 0.78], [2420, 0.33]],
    widths: [[0, 15], [150, 17], [520, 24], [800, 16], [900, 10], [1290, 20], [1410, 22], [1800, 16], [1900, 19], [2420, 21], [2850, 26]],
    cx: function (s) { return 20 * sn(s / 235) + 9 * sn(s / 97 + 1.3); }, extra: function (s) { return wig(s, 900, 1290, 9, 62); },
    hd: [[0, 0], [90, 0], [160, -26], [270, -26], [345, 0], [530, 0], [610, 28], [720, 28], [785, 0], [890, 0], [960, -20], [1180, -20], [1250, 0], [1420, 0], [1465, 34], [1525, -34], [1585, 34], [1645, -34], [1705, 30], [1750, 0], [1785, 0], [2430, 0], [2500, -32], [2570, -32], [2650, 26], [2700, 26], [2760, 0]], walls: [[905, 1280]], mog: [[130, 375, 0.7]], trun: [[1425, 1780]],   // Mont Fort: left of the lift, then over to the right of the face; the Tortin couloir between rock walls
    secs: [[0, 'Mont Fort'], [520, 'Col des Gentianes'], [900, 'Tortin Couloir'], [1410, 'Bruson Glades'], [1900, 'Verbier Pipe'], [2420, 'Medran']],
    lanes: [{ name: 'Frost Chute', tip: 'Fast and clean', s0: 905, s1: 1262, D: 32, w: 7 }, { name: 'Icefall', tip: 'One long rail', s0: 925, s1: 1250, D: -31, w: 6 }, { name: 'Sleigh Road', tip: 'Rails all the way', s0: 1425, s1: 1775, D: -44, w: 7 }, { name: 'Bobsled Run', tip: 'Round the pipe. Flat out', s0: 1915, s1: 2262, D: 40, w: 6.5 }],
    pipe: [1950, 2240], bigs: [[396, 16, 3.4, 'First Light'], [1296, 18, 4.2, 'Reindeer Leap'], [2296, 20, 5, 'North Pole Drop']]
  }, {                                                         // Aspen: wide and open. A bowl, the pipe early, a banked gulch, a line of three table jumps, glades, the town.
    slopes: [[0, 0.46], [330, 0.74], [450, 0.40], [820, 0.50], [1100, 0.20], [1140, 0.15], [1330, 0.40], [1400, 0.62], [1450, 0.42], [1560, 0.64], [1610, 0.42], [1740, 0.80], [1850, 0.40], [2300, 0.76], [2420, 0.33]],
    widths: [[0, 27], [330, 24], [450, 19], [820, 12], [1110, 7], [1335, 23], [1850, 16], [2270, 20], [2420, 21], [2850, 26]],
    cx: function (s) { return -(30 * sn(s / 340 + 0.7) + 6 * sn(s / 120 + 2.1)); }, extra: function (s) { return wig(s, 820, 1240, 12, 70); },
    hd: [[0, 0], [60, 20], [200, 20], [290, 0], [800, 0], [860, -18], [1100, -18], [1145, 50], [1180, 50], [1235, -52], [1285, -52], [1335, 0], [1850, 0], [1895, 30], [1955, -30], [2015, 30], [2075, -30], [2135, 30], [2195, -30], [2245, 0], [2420, 0], [2470, 30], [2560, 30], [2640, -28], [2720, -28], [2770, 0]], walls: [], mog: [[40, 300, 0.7]], trun: [[1860, 2255]],   // Spar Gulch runs out flat into Kleenex Corner, a sharp left on a narrow track, then Little Nell into town
    secs: [[0, 'Copper Bowl'], [450, 'The Pipe'], [820, 'Spar Gulch'], [1110, 'Kleenex Corner'], [1345, "Ruthie's Run"], [1850, 'Aspen Glades'], [2400, 'Little Nell']],
    lanes: [{ name: 'Gulch Bypass', tip: 'One long rail round the gulch', s0: 830, s1: 1230, D: 30, w: 7 }, { name: 'Glade Road', tip: 'Rails all the way', s0: 1870, s1: 2260, D: -46, w: 7 }],
    pipe: [470, 770], bigs: [[330, 16, 3.6, 'Bowl Drop'], [1740, 19, 4.6, 'Table Three'], [2300, 20, 5, 'Silver Queen']]
  }, {                                                         // Snowbird: steep and narrow. A headwall, a mogul field, a chute with two cliff bands, a basin, a gulch. No pipe.
    slopes: [[0, 0.46], [110, 0.20], [340, 0.62], [380, 0.95], [480, 0.60], [900, 0.58], [1000, 1.0], [1040, 0.56], [1160, 1.0], [1200, 0.56], [1350, 0.92], [1450, 0.50], [1950, 0.92], [2050, 0.26], [2450, 0.38]],
    widths: [[0, 13], [110, 7], [350, 15], [480, 14], [900, 8.5], [1350, 13], [1450, 18], [1950, 12], [2060, 8], [2450, 16], [2850, 24]],
    cx: function (s) { return 15 * sn(s / 150 + 2) + 6 * sn(s / 68 + 0.4); }, extra: function () { return 0; },
    hd: [[0, 0], [70, 0], [125, 54], [190, 54], [245, -46], [300, -46], [350, 0], [520, 0], [600, -22], [700, -22], [790, 18], [850, 18], [900, 0], [960, -15], [1100, -15], [1160, 12], [1290, 12], [1320, 0], [2065, 0], [2115, 52], [2155, 52], [2215, -52], [2255, -52], [2315, 52], [2350, 52], [2405, -30], [2445, 0], [2700, 0], [2740, -20], [2770, 0]], walls: [[100, 2840]], mog: [[490, 885, 1.0]], trun: [],   // the traverse along the Cirque, the drop into Great Scott, the switchbacks of Chip's Run
    secs: [[0, 'Hidden Peak'], [115, 'Cirque Cat Walk'], [480, 'Upper Cirque'], [900, 'Great Scott'], [1450, 'Peruvian Gulch'], [2060, "Chip's Run"], [2450, 'Snowbird Center']],
    lanes: [{ name: 'Tram Line', tip: 'A rail under the tram', s0: 1470, s1: 1900, D: -30, w: 6 }],
    pipe: null, bigs: [[380, 16, 3.6, 'Cirque Drop'], [1350, 18, 4.4, 'Great Scott'], [1950, 20, 5, 'Peruvian Leap']]
  }, {                                                         // Sapporo: birch glades first, one huge ski jump, the snow festival, the pipe late, powder pillows, the park in town.
    slopes: [[0, 0.38], [330, 0.42], [720, 0.86], [900, 0.36], [1100, 0.42], [1540, 0.74], [1650, 0.40], [2050, 0.46], [2440, 0.80], [2550, 0.18]],
    widths: [[0, 16], [330, 14], [720, 15], [900, 20], [1100, 22], [1540, 17], [1650, 19], [2050, 21], [2440, 20], [2560, 8], [2790, 26]],
    cx: function (s) { return 18 * sn(s / 200 + 3) + 8 * sn(s / 83 + 1); }, extra: function () { return 0; },
    hd: [[0, 0], [100, 0], [170, 24], [260, 24], [330, 0], [340, 0], [385, 30], [440, -30], [495, 30], [550, -30], [605, 30], [655, -20], [695, 0], [850, 0], [910, -28], [1000, -28], [1070, 0], [1110, 0], [1150, 22], [1190, -22], [1250, 22], [1310, -22], [1370, 22], [1430, -22], [1480, 0], [2040, 0], [2110, -30], [2200, -30], [2290, 28], [2370, 28], [2425, 0], [2555, 0], [2600, 50], [2640, 50], [2695, -50], [2735, -50], [2778, 0]], walls: [[735, 900]], mog: [[905, 1090, 0.8]], trun: [[345, 695]],   // Sapporo Teine: the summit, the Nature Zone trees, the North Wall, the 1972 giant slalom hill, the long Rainbow Course, Olympia
    secs: [[0, 'Teine Summit'], [330, 'Nature Zone'], [720, 'North Wall'], [905, 'Mogul Field'], [1100, 'Olympic Giant Slalom'], [1620, 'Teine Pipe'], [2050, 'Rainbow Course'], [2550, 'Olympia Cat Walk']],
    lanes: [{ name: 'Birch Line', tip: 'Rails through the Nature Zone', s0: 345, s1: 700, D: -40, w: 7 }, { name: 'Lantern Road', tip: 'Round the pillows. Flat out', s0: 2060, s1: 2420, D: 38, w: 6.5 }],
    pipe: [1650, 1950], bigs: [[720, 20, 5.4, 'North Wall'], [1540, 18, 4.2, 'Olympic Drop'], [2440, 20, 5, 'Fuji View']]
  }][REG];
  // Half Pipe: one long pipe down an even pitch. Slopestyle: three sets of rails, then three jumps, each with a steep landing.
  if (PIPEW) { CO.slopes = [[0, 0.32], [300, 0.2], [350, 0.04], [460, 0.2]]; CO.widths = [[0, 16]]; CO.secs = [[0, 'Drop In'], [70, 'The Pipe']]; CO.pipe = [14, 306]; CO.bigs = []; }
  if (SLOPEW) { CO.slopes = [[0, 0.34], [100, 0.24], [430, 0.44], [500, 0.1], [546, 0.45], [640, 0.44], [700, 0.1], [746, 0.45], [840, 0.44], [900, 0.1], [946, 0.48], [1060, 0.2], [1140, 0.04], [1250, 0.2]]; CO.widths = [[0, 20]]; CO.secs = [[0, 'Drop In'], [110, 'Rail Garden'], [470, 'Jump Line']]; CO.pipe = null; CO.bigs = [[540, 28, 16.7, 'First Kicker'], [740, 30, 18.6, 'Second Kicker'], [940, 32, 20.6, 'Money Booter']]; }
  if (BX) {                                                   // start rollers, three banked turns, step jumps, the esses, a roller straight, the finish jump
    CO.slopes = [[0, 0.42], [50, 0.26], [530, 0.3], [700, 0.25], [970, 0.3], [1290, 0.3], [1385, 0.5], [1470, 0.22], [1510, 0.04], [1620, 0.2]];
    CO.widths = [[0, 15], [150, 8], [530, 12], [700, 8], [970, 12]]; CO.cx = function () { return 0; }; CO.extra = function () { return 0; };
    CO.hd = [[0, 0], [150, 0], [195, 36], [250, 36], [305, -36], [370, -36], [425, 36], [480, 36], [530, 0], [700, 0], [745, -40], [800, -40], [855, 40], [920, 40], [970, 0], [1150, 0], [1190, 28], [1240, -28], [1290, 0], [3000, 0]];
    CO.secs = [[0, 'Start Gate'], [150, 'Turn One'], [530, 'Step Jumps'], [700, 'The Esses'], [970, 'Roller Straight'], [1290, 'Finish Jump']];
    CO.pipe = null; CO.bigs = [[1385, 16, 3.2, 'Finish Jump']];
  }
  if (JUDGED || BX) { CO.lanes = []; CO.walls = []; CO.mog = []; CO.trun = []; }
  var SLOPES = CO.slopes.concat([[2780, 0.15], [2900, -0.02], [2960, -0.12]]), WIDTHS = CO.widths, SECTIONS = CO.secs;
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
      Cx[i] = JUDGED ? 0 : (AIRW ? 1 : 0.4) * amp * CO.cx(s) + (AIRW ? 0 : CO.extra(s));
    }
  })();
  if (!BARE) (function () {                                   // bends: each place gives the heading of its run in degrees (0 is straight down, + is to the right) at points along it
    var H = new Float32Array(N), i, j, k = 0, hd = CO.hd, acc = 0;
    for (i = 0; i < N; i++) { var q = i * STEP; while (k < hd.length - 2 && q > hd[k + 1][0]) k++; H[i] = q <= hd[0][0] ? hd[0][1] : q >= hd[hd.length - 1][0] ? hd[hd.length - 1][1] : lerp(hd[k][1], hd[k + 1][1], clamp((q - hd[k][0]) / (hd[k + 1][0] - hd[k][0]), 0, 1)); }
    for (i = 0; i < N; i++) { var a = 0, n = 0; for (j = -8; j <= 8; j++) { a += H[clamp(i + j, 0, N - 1)]; n++; } Cx[i] += acc; acc += Math.tan(a / n * Math.PI / 180) * STEP; }
  })();
  var Bk = new Float32Array(N); if (BX) (function () {          // banked turns: the outside of each bend stands higher
    var raw = new Float32Array(N), i, j; for (i = 4; i < N - 4; i++) raw[i] = clamp((Cx[i + 4] - 2 * Cx[i] + Cx[i - 4]) / 64 * 20, -0.32, 0.32);
    for (i = 0; i < N; i++) { var a = 0; for (j = -5; j <= 5; j++) a += raw[clamp(i + j, 0, N - 1)]; Bk[i] = a / 11; }
  })();
  function samp(arr, s) { var f = clamp(s / STEP, 0, N - 1.001), i = f | 0; return arr[i] + (arr[i + 1] - arr[i]) * (f - i); }
  function cx(s) { return samp(Cx, s); }
  function slopeAt(s) { return samp(Sl, s); }
  // Side routes. Each one leaves the main piste, runs beside it behind a ridge of snow, and comes back.
  // D: how far to the side it runs (right is +). w: its half width.
  var LANES = CO.lanes;
  function LO(i, s) { var L = LANES[i]; return s <= L.s0 || s >= L.s1 ? 0 : L.D * smooth((s - L.s0) / 125) * smooth((L.s1 - s) / 125); }
  var NC = 0, NI = -1;                                        // set by edge(): the center of the nearest route, and which one it is (-1 is the main piste)
  function edge(x, s) {                                       // metres outside the nearest route; under 0 is on a piste
    var c = cx(s), d = Math.abs(x - c) - samp(Wd, s); NC = c; NI = -1;
    for (var i = 0; i < LANES.length; i++) { var L = LANES[i]; if (s > L.s0 && s < L.s1) { var o = LO(i, s), d2 = Math.abs(x - c - o) - L.w; if (d2 < d) { d = d2; NC = c + o; NI = i; } } }
    return d;
  }
  function bendAt(x, s) { edge(x, s); var b = (cx(s + 1) - cx(s - 1)) / 2; return NI < 0 ? b : b + (LO(NI, s + 1) - LO(NI, s - 1)) / 2; }   // how the route he is on bends, sideways metres per metre
  // Features. Kickers launch; rollers are smooth bumps; all are measured from the piste center line.
  var kickers = [], rollers = [], rails = [], solids = [], gifts = [], gaps = [], arcs = [], KH = 0.63;   // KH: ramps are sized for real gravity
  // The half pipe: a U cut along the piste, flat in the middle, with a wall that curves up on each side to a flat deck.
  var PIPE = AIRW || !CO.pipe ? null : { s0: CO.pipe[0], s1: CO.pipe[1], H: 5.2 };
  function pipeW(s) { return Math.min(12.5, samp(Wd, s) - 1.5); }                                  // from the center line to the lip
  function pipeK(s) { return PIPE && s > PIPE.s0 && s < PIPE.s1 ? smooth((s - PIPE.s0) / 35) * smooth((PIPE.s1 - s) / 35) : 0; }
  function pipeH(x, s) { var k = pipeK(s); if (!k) return 0; var W = pipeW(s), fw = W * 0.34, d = Math.abs(x - cx(s)); if (d <= fw) return 0; if (d < W) return PIPE.H * k * (1 - Math.cos((d - fw) / (W - fw) * Math.PI / 2)); if (d < W + 3.5) return PIPE.H * k; return PIPE.H * k * smooth(1 - (d - W - 3.5) / 8); }
  function pipeSink(x, s) { var k = pipeK(s); return k ? 1.8 * Math.min(1, k * 4) * smooth((pipeW(s) + 10 - Math.abs(x - cx(s))) / 4) : 0; }      // the coarse snow mesh sits under the pipe's own fine mesh
  var MF = 1, pads = [];              // the canyon pulls every feature in toward the center line                             // MF: Bluebird Ridge carries every feature on the other side
  function pad(s, off) { pads.push({ s: s, off: off * MF, hit: 0 }); }                            // a hidden boost strip: ride over it
  function kicker(s1, off, w, len, h, name) { off *= MF; var k = { s0: s1 - len, s1: s1, off: off, w: w, len: len, h: h * KH, name: name || '' }; kickers.push(k); return k; }
  function arc(s1, off, n, f) { arcs.push({ s1: s1, off: off * MF, n: n, f: f || 0.93 }); }   // presents along the flight from a ramp; placed below, once the snow is known
  function rail(s0, s1, off0, off1, lift, fast) { rails.push({ s0: s0, s1: s1, off0: off0 * MF, off1: off1 * MF, lift: lift || 0, fast: !!fast }); }
  function giftLine(s0, n, off, gapS, up) { for (var i = 0; i < n; i++) gifts.push({ s: s0 + i * gapS, off: (typeof off === 'function' ? off(i) : off) * MF, up: typeof up === 'function' ? up(i) : (up || 1.1), hit: false }); }
  function solid(kind, s, off, r) { off *= MF; solids.push({ kind: kind, s: s, off: off, r: r || 1, x: 0, y: 0 }); }
  (function () {
    // The three big ones. Each sits where the hill falls away, so the landing is long and steep.
    CO.bigs.forEach(function (b) { kicker(b[0], 0, 60, b[1], b[2], b[3]); gaps.push({ s: b[0], far: b[0] + 50, name: b[3] }); });
    if (SLOPEW) {                                             // the rail garden: three sets, a choice of line in each
      rail(128, 176, -5, -5, 0.9); rail(128, 176, 5, 5, 0.9); rail(134, 170, -12, -12, 1.4); rail(134, 170, 12, 12, 1.4);
      rail(232, 292, -8, -3, 1.8); rail(232, 292, 8, 3, 1.8);
      rail(345, 425, -5, 5, 2.6, true); rail(350, 410, -12, -12, 1.5); rail(350, 410, 12, 12, 1.5);
    }
    if (BX) {
      for (q = 36; q < 130; q += 22) rollers.push({ s0: q, len: 16, h: 1.3 });
      kicker(585, 0, 30, 9, 1.9, 'Step One'); kicker(650, 0, 30, 10, 2.2, 'Step Two'); pad(690, 0);
      for (q = 990; q < 1090; q += 26) rollers.push({ s0: q, len: 18, h: 1.5 }); kicker(1125, 0, 30, 10, 2.1, 'Step Down'); pad(1270, 0);
    }
    if (BARE || BX) return;
    var q, sd;
    function grove(list) { list.forEach(function (g) { for (var q = g[0]; q < g[1]; q += rr(6, 10)) solid(R() < 0.8 ? 'tree' : 'rock', q, g[2] + rr(-g[3], g[3]), 1); }); }
    function slalom(a, b, gap, lo, hi, kinds) { for (var q = a; q < b; q += gap) { var sd = Math.round(q / gap) % 2 ? 1 : -1; solid(kinds[R() < 0.5 ? 0 : 1], q, sd * rr(lo, hi), 1.3); if (R() < 0.7) gifts.push({ s: q + 4, off: -sd * lo * 0.8, up: 1.1, hit: false }); } }
    if (REG === 1) {
      // Highland Bowl: wide open. A fan of small ramps, then the bowl falls away.
      kicker(150, -13, 9, 8, 1.6); kicker(150, 13, 9, 8, 1.6); kicker(230, 0, 10, 9, 1.9); kicker(290, -15, 9, 8, 1.7); kicker(290, 15, 9, 8, 1.7);
      arc(150, -13, 3); arc(150, 13, 3); arc(230, 0, 3); giftLine(50, 8, function (i) { return Math.sin(i * 0.9) * 10; }, 9, 1.1);
      solid('rock', 190, -4, 1.2); solid('snowman', 255, -8, 1); solid('snowman', 255, 8, 1); needle(200, 21); arc(330, 0, 6);
      // Spar Gulch: narrow, banked, fast. Presents on the racing line, a rock at each apex.
      for (q = 860; q < 1220; q += 35) { sd = Math.round((q - 820) / 70) % 2 ? 1 : -1; gifts.push({ s: q, off: sd * 4, up: 1.1, hit: false }); }
      kicker(1000, 0, 8, 8, 1.6); arc(1000, 0, 3); solid('rock', 930, 8, 1.2); solid('rock', 1070, -8, 1.2); pad(1090, 0);
      lg(0, 880, 960, 11); lk(0, 972, 7, 8, 1.8); lr(0, 985, 1100, 2.4); lg(0, 1115, 1190, 11);
      // The Jump Line: three tables, each bigger than the last, rails down both sides between them.
      kicker(1400, 0, 60, 14, 3.0, 'Table One'); kicker(1560, 0, 60, 15, 3.5, 'Table Two'); arc(1400, 0, 5); arc(1560, 0, 5); arc(1740, 0, 8, 0.85);
      rail(1470, 1538, -14, -10, 2); rail(1470, 1538, 14, 10, 2); rail(1640, 1712, -13, -13, 2); rail(1640, 1712, 13, 13, 2);
      giftLine(1250, 8, 0, 11, 1.1); giftLine(1645, 6, -13, 10, 3.1); giftLine(1645, 6, 13, 10, 3.1);
      // Aspen Glades: tree islands, a high rail through the middle.
      grove([[1900, 1990, -10, 5], [1930, 2030, 9, 5], [2050, 2140, 0, 6], [2090, 2180, -17, 4], [2160, 2250, 14, 5]]);
      kicker(1895, 0, 6, 8, 1.9); rail(1905, 1990, 0, 0, 2.6); rail(2050, 2140, 0, 0, 3.2); giftLine(1909, 8, 0, 10, 4.1); giftLine(2054, 9, 0, 10, 4.6);
      kicker(2010, -18, 7, 8, 1.8); kicker(2120, 18, 7, 8, 2); kicker(2230, 3, 7, 8, 2); needle(2200, -20);
      kicker(1884, 22, 4, 7, 2.2); rail(1890, 2020, 22, 22, 4, true); pad(2038, 22);
      lg(1, 1920, 1960, 10); lk(1, 1972, 7, 8, 1.8); lr(1, 1985, 2060, 2); lr(1, 2075, 2135, 2.6); lk(1, 2160, 7, 8, 2); lg(1, 2172, 2215, 10);
      arc(2300, 0, 9, 0.68);
      // Aspen Town: one long rail down main street, a diagonal rail, the last ramps.
      rail(2460, 2550, 0, 0, 2.4); rail(2470, 2540, -12, -12, 1.6); rail(2470, 2540, 12, 12, 1.6); kicker(2600, -9, 8, 9, 2.2); kicker(2600, 9, 8, 9, 2.2); rail(2640, 2740, -6, 6, 2);
      kicker(2800, 0, 60, 12, 2.6, 'Last Call'); arc(2800, 0, 5, 0.85); giftLine(2464, 9, 0, 10, 3.8); giftLine(2644, 9, function (i) { return -6 + i * 1.2; }, 10, 3.2);
      solid('snowman', 2775, -9, 1); solid('snowman', 2775, 9, 1); solid('gifts', 2570, 0, 1.3);
      return;
    }
    if (REG === 2) {
      // Hidden Peak, then the traverse along the top of the Cirque: narrow, across the hill, rocks to weave through.
      giftLine(120, 11, 0, 20, 1.1); solid('rock', 60, 6, 1.2); solid('rock', 90, -6, 1.2); arc(380, 0, 6);
      // The Cirque: a field of moguls under the headwall.
      giftLine(507, 14, function (i) { return (i % 2 ? 1 : -1) * 5; }, 24, 1.5); solid('rock', 600, -10, 1.2); solid('rock', 720, 10, 1.2); needle(790, 6);
      // Great Scott: a chute 17 m wide with two cliff bands. No ramps: the hill throws you.
      for (q = 925; q < 1330; q += 45) { sd = Math.round(q / 45) % 2 ? 1 : -1; solid('rock', q, sd * 5.4, 1.1); }
      giftLine(1008, 5, 0, 8, 2.4); giftLine(1168, 5, 0, 8, 2.4); giftLine(1060, 8, function (i) { return Math.sin(i) * 3; }, 11, 1.1); pad(1300, 0); arc(1350, 0, 7, 0.9);
      // Peruvian Gulch: the one wide place. Ramps side by side, a high rail, the tram overhead.
      kicker(1540, -9, 8, 9, 2.1); kicker(1540, 9, 8, 9, 2.1); arc(1540, -9, 3); arc(1540, 9, 3); rail(1580, 1660, 0, 0, 2.6); giftLine(1584, 8, 0, 10, 3.9);
      kicker(1700, 0, 10, 10, 2.4); arc(1700, 0, 4); rail(1740, 1800, -10, -10, 1.6); rail(1740, 1800, 10, 10, 1.6); kicker(1860, -8, 8, 9, 2); kicker(1860, 8, 8, 9, 2);
      solid('snowman', 1620, -12, 1); solid('ice', 1822, 0, 1.2); kicker(1474, 14.5, 4, 7, 2.2); rail(1480, 1590, 14.5, 14.5, 4, true); pad(1606, 14.5);
      lg(0, 1520, 1600, 11); lk(0, 1612, 6, 8, 1.8); lr(0, 1625, 1740, 2.4); lg(0, 1755, 1850, 11);
      arc(1950, 0, 9, 0.7);
      // Chip's Run: switchbacks. No ramps here: hold the line.
      giftLine(2085, 17, 0, 20, 1.1); pad(2425, 0);
      // Snowbird Center.
      kicker(2560, 0, 8, 9, 2.2); rail(2600, 2690, 0, 0, 2.6); rail(2610, 2680, -9, -9, 1.6); rail(2610, 2680, 9, 9, 1.6); kicker(2800, 0, 60, 12, 2.6, 'Last Call'); arc(2800, 0, 5, 0.85); giftLine(2604, 9, 0, 10, 4);
      return;
    }
    if (REG === 3) {
      // Mount Moiwa: a warm up.
      kicker(170, 5, 9, 8, 1.5); kicker(250, -6, 9, 8, 1.7); arc(170, 5, 3); arc(250, -6, 3); solid('snowman', 210, -8, 1); solid('rock', 292, 7, 1.2); giftLine(60, 6, 0, 10, 1.1);
      // Birch Glades: tree islands and a high rail line, straight away.
      grove([[370, 450, -10, 5], [395, 480, 10, 5], [500, 590, 0, 6], [530, 610, -16, 4], [600, 680, 13, 5]]);
      kicker(362, 1, 6, 8, 1.9); rail(372, 450, 1, 1, 2.4); rail(505, 592, 0, 0, 3.2); giftLine(376, 8, 1, 10, 3.9); giftLine(509, 9, 0, 10, 4.6); kicker(470, -17, 7, 8, 1.8); kicker(560, 17, 7, 8, 2); needle(640, 19);
      lg(0, 395, 430, 10); lk(0, 442, 7, 8, 1.8); lr(0, 455, 530, 2); lr(0, 545, 605, 2.6); lg(0, 620, 660, 10);
      arc(720, 0, 9, 0.75);
      // Under Okurayama: the long landing, rails that fan in, one ramp.
      giftLine(915, 9, function (i) { return Math.sin(i * 1.3) * 6; }, 18, 1.6); pad(1085, 0);
      // The giant slalom hill of the 1972 Games: bend after bend, with snow statues from the festival beside it.
      slalom(1130, 1500, 38, 7.5, 11, ['ice', 'ice']);
      kicker(1200, -13, 8, 8, 1.8); kicker(1200, 13, 8, 8, 1.8); rail(1240, 1320, 0, 0, 2.2); giftLine(1244, 8, 0, 10, 3.6); kicker(1380, 0, 9, 9, 2.1); rail(1420, 1490, -12, -12, 1.6); rail(1420, 1490, 12, 12, 1.6);
      solid('snowman', 1340, -15, 1); solid('snowman', 1340, 15, 1); solid('gifts', 1462, 0, 1.3); kicker(1104, -19, 4, 7, 2.2); rail(1110, 1230, -19, -19, 4, true); pad(1248, -19);
      arc(1540, 0, 7, 0.9);
      // Powder Pillows: big soft waves. Pump, pop, chain.
      for (q = 2070; q < 2400; q += 42) { rollers.push({ s0: q, len: 24, h: 2.4 }); giftLine(q + 15, 3, (Math.round(q / 42) % 3 - 1) * 7, 6, function (i) { return 2.3 - (i - 1) * (i - 1) * 0.7; }); }
      rail(2090, 2134, -13, -13, 1.5); rail(2174, 2218, 13, 13, 1.5); rail(2258, 2302, -13, -13, 1.5); needle(2362, 12); lg(1, 2110, 2370, 9);
      arc(2440, 0, 9, 0.68);
      // Odori Park.
      rail(2600, 2690, 0, 0, 1.8); kicker(2800, 0, 60, 12, 2.6, 'Last Call'); arc(2800, 0, 5, 0.85);
      giftLine(2604, 9, 0, 10, 3.3);
      return;
    }
    kicker(800, 0, 60, 12, 2.4, 'Park Exit'); kicker(1800, 0, 60, 12, 2.6, 'Glade Drop');
    // Drop In: a warm up.
    kicker(190, -6, 9, 8, 1.5); kicker(270, 7, 9, 8, 1.7); kicker(330, -2, 10, 9, 1.9);
    arc(190, -6, 3); arc(270, 7, 3);
    solid('rock', 232, 4, 1.3); solid('snowman', 300, -9, 1); solid('rock', 352, 9, 1.2); solid('tree', 245, -11, 1); solid('tree', 310, 12, 1);
    arc(396, 0, 6);
    // Candy Cane Park: rails and kickers side by side.
    if (MT) { kicker(585, 0, 16, 11, 2.9); kicker(640, -12, 9, 9, 2.3); kicker(640, 12, 9, 9, 2.3); }                                  // Sugar Bowl: big kickers in place of the first rails
    else { rail(560, 618, -14, -14); rail(566, 640, 0, 0, 1.6); rail(560, 610, 14, 12); kicker(596, -7, 7, 8, 1.8); kicker(600, 7, 7, 8, 1.8); }
    rail(668, 740, -9, -5, 2); rail(676, 730, 10, 10); kicker(700, 0, 9, 9, 2.1); kicker(760, -15, 8, 8, 1.8); kicker(764, 15, 8, 8, 1.8);
    giftLine(570, 8, 0, 9, 3.2); giftLine(672, 7, function (i) { return -9 + i * 0.57; }, 10, 3.4); giftLine(566, 5, -14, 10, 2.6); giftLine(680, 5, 10, 10, 2.6);
    solid('snowman', 648, -18, 1); solid('snowman', 650, 18, 1); solid('gifts', 745, 6, 1.3);
    arc(800, 0, 5);
    // Icicle Canyon: narrow, fast, weaving.
    for (var s = 1032; s < 1270; s += 34) { var side = (Math.round(s / 34) % 2 ? 1 : -1); solid(R() < 0.5 ? 'rock' : 'ice', s, side * rr(4.5, 7.5), 1.3); if (R() < 0.6) gifts.push({ s: s + 4, off: -side * 4 * MF, up: 1.1, hit: false }); }
    kicker(1010, 0, 8, 8, 1.6); kicker(1120, 0, 8, 8, 1.8); kicker(1196, 0, 9, 9, 1.5); rail(1056, 1100, 0, 0, 1.2); rail(1160, 1200, 0, 0, 1.2);
    giftLine(1060, 5, 0, 9, 3); giftLine(1164, 4, 0, 9, 3);
    arc(1296, 0, 7, 0.9);
    // Reindeer Glades: tree islands, a high rail line through the middle as the short way.
    [[1450, 1520, -9, 5], [1470, 1560, 11, 5], [1590, 1680, 0, 6], [1620, 1700, -16, 3.5], [1700, 1770, 12, 5], [1710, 1770, -6, 4]].forEach(function (g) {
      for (var s = g[0]; s < g[1]; s += rr(6, 10)) solid(R() < 0.8 ? 'tree' : 'rock', s, g[2] + rr(-g[3], g[3]), 1);
    });
    rail(1450, 1530, 1, 1, 2.4); rail(1548, 1590, 1, 0, 1.4); rail(1600, 1690, 0, 0, 3.2); kicker(1440, 1, 6, 8, 1.9);
    giftLine(1454, 8, 1, 10, 3.9); giftLine(1604, 9, 0, 10, 4.6);
    kicker(1500, -17, 7, 8, 1.8); kicker(1560, 18, 7, 8, 1.8); kicker(1660, 16, 7, 8, 2); kicker(1740, 3, 7, 8, 2);
    giftLine(1480, 4, -17, 9, 1.1); giftLine(1640, 4, 16, 9, 1.1);
    arc(1800, 0, 5);
    // The Rollers: rhythm. Pump, pop, chain.
    if (MT) { for (s = 1940; s < 2230; s += 66) rollers.push({ s0: s, len: 38, h: 3.3 }); rail(1975, 2130, 0, 0, 3.4); }            // Whoop Alley: fewer, bigger waves and one long rail over them
    else for (s = 1930; s < 2240; s += 44) { rollers.push({ s0: s, len: 26, h: 2.3 }); giftLine(s + 16, 3, (Math.round(s / 44) % 3 - 1) * 7, 6, function (i) { return 2.3 - (i - 1) * (i - 1) * 0.7; }); }
    if (!MT) { rail(1946, 1990, -13, -13, 1.5); rail(2034, 2078, 13, 13, 1.5); rail(2122, 2166, -13, -13, 1.5); } rail(2200, 2250, 12, 8, 1.5);
    solid('snowman', 2010, 10.5, 1); solid('gifts', 2098, -11, 1.3); solid('snowman', 2186, 11, 1);
    arc(2296, 0, 9, 0.68);
    // Hidden lines. Two express rails: high, at the very edge, each with its own small ramp; the grind gains speed and ends on a boost strip.
    // Two needles: a boost strip between two rocks with 3 m of clear snow.
    kicker(624, 22, 4, 7, 2.2); rail(630, 760, 22, 22, 4, true); pad(778, 22);
    kicker(2439, -17, 4, 7, 2.2); rail(2445, 2575, -17, -17, 4, true); pad(2592, -17);
    needle(226, 11);
    needle(1530, 19);
    function needle(q, off) { var L = samp(Wd, q) - 4.9, c = clamp(off * MF, -L, L); off = c / MF; [-2.7, 2.7].forEach(function (d) { solids.push({ kind: 'rock', s: q, off: c + d, r: 1, x: 0, y: 0, keep: 1 }); }); pad(q + 8, off); }
    // The side routes. Offsets are taken from the route itself, so each thing sits on its center line.
    function lk(i, s1, w, len, h) { kicker(s1, LO(i, s1) / MF, w, len, h); }
    function lr(i, a, b, lift) { rail(a, b, LO(i, a) / MF, LO(i, b) / MF, lift); giftLine(a + 5, Math.floor((b - a - 6) / 10), function (n) { return LO(i, a + 5 + n * 10) / MF; }, 10, 2.4 + (lift || 0) * 0.8); }
    function lg(i, a, b, gap) { for (var q = a; q < b; q += gap) gifts.push({ s: q, off: LO(i, q), up: 1.1, hit: false }); }
    lg(0, 950, 1050, 11); lk(0, 1062, 7, 8, 1.7); lg(0, 1090, 1125, 11); lk(0, 1136, 7, 8, 1.9); lg(0, 1165, 1235, 11);                    // Frost Chute
    lg(1, 965, 1020, 11); lk(1, 1030, 6, 8, 1.6); lr(1, 1042, 1150, 2.4); lg(1, 1170, 1225, 11);                                            // Icefall
    lg(2, 1465, 1500, 10); lk(2, 1512, 7, 8, 1.8); lr(2, 1524, 1596, 2); lr(2, 1612, 1672, 2.6); lk(2, 1700, 7, 8, 2); lg(2, 1712, 1750, 10);  // Sleigh Road
    lg(3, 1960, 2225, 9);                                                                                                                 // Bobsled Run
    // Lantern Village: rails down main street, last kickers, the finish.
    rail(2470, 2540, -8, -8, 1.8); rail(2470, 2540, 8, 8, 1.8); kicker(2520, 0, 7, 8, 2); rail(2580, 2670, 0, 0, 2.6);
    kicker(2610, -13, 8, 9, 2.2); kicker(2610, 13, 8, 9, 2.2); rail(2700, 2760, -10, -4, 1.6); rail(2700, 2760, 10, 4, 1.6); kicker(2800, 0, 60, 12, 2.6, 'Last Call');
    giftLine(2474, 7, -8, 10, 3.3); giftLine(2474, 7, 8, 10, 3.3); giftLine(2584, 9, 0, 10, 4); arc(2800, 0, 5, 0.85);
    solid('gifts', 2560, -4, 1.3); solid('gifts', 2562, 5, 1.3); solid('snowman', 2718, 0, 1); solid('snowman', 2775, -9, 1); solid('snowman', 2775, 9, 1);
  })();
  // Fit check. Each mountain mirrors or pulls in the same plan, so things can end up in each other. Put that right here, once, for every mountain:
  // ramps and rails stay on the piste, a rail does not run through a ramp, and nothing solid stands in a ramp, in its landing, or under a rail.
  (function () {
    function main(k) { return Math.abs(k.off) < samp(Wd, k.s1) + 8; }                                // on the main piste, not on a side route
    function lim(off, q, m) { var L = samp(Wd, q) - m; return clamp(off, -L, L); }
    kickers.forEach(function (k) { if (k.w < 30 && main(k)) k.off = lim(k.off, k.s1, k.w / 2 + 1.2); });
    rails.forEach(function (r) { if (Math.abs(r.off0) < samp(Wd, r.s0) + 8) { r.off0 = lim(r.off0, r.s0, 2); r.off1 = lim(r.off1, r.s1, 2); } });
    pads.forEach(function (q) { if (Math.abs(q.off) < samp(Wd, q.s) + 8) q.off = lim(q.off, q.s, 2); });
    function rOff(r, q) { return lerp(r.off0, r.off1, (q - r.s0) / (r.s1 - r.s0)); }
    function hitK(r, k) { var n = 0; for (var q = Math.max(r.s0, k.s0 + 1); q <= Math.min(r.s1, k.s1); q++) if (Math.abs(rOff(r, q) - k.off) < k.w / 2 + 0.6) n++; return n; }
    rails.forEach(function (r) { kickers.forEach(function (k) {
      if (k.w >= 30 || k.dead || !hitK(r, k)) return;
      if (k.s1 <= r.s0 + 8 && Math.abs(k.off - r.off0) < 1.5) return;                                 // the rail's own ramp
      if (k.s0 > r.s1 - 16 && r.s1 - r.s0 >= 36) r.s1 = k.s0 - 4; else if (k.s1 < r.s0 + 12 && r.s1 - r.s0 >= 36) r.s0 = k.s1 + 3; else k.dead = 1;
    }); });
    kickers = kickers.filter(function (k) { return !k.dead; });
    for (var i = 0; i < kickers.length; i++) for (var j = i + 1; j < kickers.length; j++) { var a = kickers[i], b = kickers[j];      // two small ramps in each other: the later one goes
      if (!a.dead && !b.dead && a.w < 30 && b.w < 30 && a.s0 < b.s1 && b.s0 < a.s1 && Math.abs(a.off - b.off) < (a.w + b.w) / 2 - 0.5) b.dead = 1; }
    kickers = kickers.filter(function (k) { return !k.dead; });
    function clash(o, off) {
      var W = samp(Wd, o.s), i, k, r;
      if (Math.abs(off) > W - o.r - 0.8) return 1;                                                    // in the bank
      for (i = 0; i < kickers.length; i++) { k = kickers[i]; var far = k.s1 + (k.w >= 30 ? 30 + k.h * 14 : 14 + k.h * 12), dd = Math.abs(off - k.off) - o.r - 0.8;
        if (o.s > k.s0 - o.r - 2 && o.s < k.s1 + 1 && dd < k.w / 2) return 1;
        if (o.s >= k.s1 + 1 && o.s < far && dd < (k.w >= 30 ? W : k.w / 2)) return 1; }
      for (i = 0; i < rails.length; i++) { r = rails[i]; if (o.s > r.s0 - 6 && o.s < r.s1 + 10 && Math.abs(off - rOff(r, clamp(o.s, r.s0, r.s1))) < o.r + 2.2) return 1; }
      for (i = 0; i < pads.length; i++) if (Math.abs(o.s - pads[i].s) < 12 && Math.abs(off - pads[i].off) < o.r + 1.4) return 1;
      return 0;
    }
    solids = solids.filter(function (o) {
      if (o.keep || Math.abs(o.off) > samp(Wd, o.s) + 8) return true;
      var sd = o.off >= 0 ? 1 : -1, tries = [0, 1.5, -1.5, 3, -3, 4.5, -4.5, 6, -6];
      for (var i = 0; i < tries.length; i++) { var off = o.off + sd * tries[i]; if (!clash(o, off)) { o.off = off; return true; } }
      return false;
    });
  })();
  if (PIPE) (function () {                                    // the pipe takes the place of what stood there: clear it, then hang presents over both lips
    function inP(q, off) { return q > PIPE.s0 - 14 && q < PIPE.s1 + 14 && Math.abs(off) < 26; }
    rollers = rollers.filter(function (r) { return !(r.s0 + r.len > PIPE.s0 - 14 && r.s0 < PIPE.s1 + 14); }); kickers = kickers.filter(function (k) { return !inP(k.s1, k.off); });
    rails = rails.filter(function (r) { return !(inP(r.s0, r.off0) || inP(r.s1, r.off1)); }); solids = solids.filter(function (o) { return !inP(o.s, o.off); }); gifts = gifts.filter(function (g) { return !inP(g.s, g.off); }); pads = pads.filter(function (q) { return !inP(q.s, q.off); });
    var n = 0; for (var q = PIPE.s0 + 52; q < PIPE.s1 - 40; q += 27, n++) { var sd = n % 2 ? 1 : -1, W = pipeW(q); gifts.push({ s: q, off: sd * (W - 0.8), up: 1.8, hit: false }, { s: q, off: sd * (W - 0.8), up: 3.9, hit: false }); gifts.push({ s: q + 13, off: 0, up: 1.1, hit: false }); }
  })();
  function inR(list, q) { for (var i = 0; i < list.length; i++) if (q > list[i][0] && q < list[i][1]) return list[i]; return null; }
  var MOG = BARE ? [] : CO.mog, TRUN = BARE ? [] : CO.trun;
  function mogH(x, s) {                                       // a mogul field: rows of bumps 11 m apart, each row set half a bump to the side of the last
    var r = inR(MOG, s); if (!r) return 0; var d = x - cx(s), k = smooth((s - r[0]) / 30) * smooth((r[1] - s) / 30) * smooth((samp(Wd, s) - Math.abs(d)) / 3); if (k <= 0) return 0;
    var row = Math.floor(s / 11), a = Math.sin(Math.PI * (s / 11 - row)), b = Math.sin(Math.PI * (d / 8 + (row % 2) * 0.5)); return r[2] * k * a * a * b * b;
  }
  function berm(d) { return d > 0 ? Math.min(0.07 * d * d, 4 + d * 0.9) : 0; }
  // Snow height without ramps: the piste, its banks and the rollers.
  function base(x, s) {
    var h = samp(Hs, s) + berm(edge(x, s)) + pipeH(x, s) + (MOG.length ? mogH(x, s) : 0); if (BX) { var bw = samp(Wd, s) + 4; h -= samp(Bk, s) * clamp(x - cx(s), -bw, bw); }
    for (var i = 0; i < rollers.length; i++) { var r = rollers[i]; if (s > r.s0 && s < r.s0 + r.len) { var t = (s - r.s0) / r.len; h += r.h * Math.sin(Math.PI * t) * Math.sin(Math.PI * t) * smooth((samp(Wd, s) + 5 - Math.abs(x - cx(s))) / 4); } }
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
  function railX(r, s) { return cx(s) + lerp(r.off0, r.off1, (s - r.s0) / (r.s1 - r.s0)); }   // a rail follows the bend of the piste
  function railY(r, s) { var t = (s - r.s0) / (r.s1 - r.s0), x = railX(r, s); return Math.max(base(x, s) + 0.1 + 0.9 * smooth((s - r.s0) / 9), lerp(r.y0, r.y1, t) + r.lift * Math.sin(Math.PI * t)); }   // the first metres rise from the snow, so you can ride straight on
  solids.forEach(function (o) { o.x = cx(o.s) + o.off; o.y = base(o.x, o.s); });
  // The speed a rider has at each point if he just rides: the same forces as in play(), down the center line.
  var Vn = new Float32Array(N);
  (function () { var u = 5; for (var i = 0; i < N; i++) { Vn[i] = u; var sl = Sl[i], a = 9.81 * sl / Math.sqrt(1 + sl * sl) - 0.045 * 9.81 - 0.0030 * u * u; u = Math.max(4, u + a * STEP / u); } })();
  arcs.forEach(function (a) {                                 // fly it once, with a middling pop, and hang the presents on that line
    var u = samp(Vn, a.s1) * a.f, x = cx(a.s1) + a.off, s = a.s1 - 0.01, y = ground(x, s), vy = (y - ground(x, s - 0.5)) / 0.5 * u + 2.6, pts = [], dt = 0.02;
    for (var i = 0; i < 400; i++) { s += u * dt; vy -= 9.81 * dt; y += vy * dt; if (y < base(x, s) + 0.3 && i > 5) break; pts.push([s, y]); }
    for (i = 0; i < a.n; i++) { var q = pts[Math.round((i + 0.7) / (a.n + 0.4) * (pts.length - 1))]; var gw = samp(Wd, q[0]) - 2; gifts.push({ s: q[0], off: clamp(x - cx(q[0]), -gw, gw), ay: q[1] - 0.6, hit: false }); }
    a.len = s - a.s1;
  });
  gaps.forEach(function (g) { arcs.forEach(function (a) { if (a.s1 === g.s && a.off === 0) g.far = g.s + a.len * 0.94; }); });   // a gap is cleared by a flight a little short of that one
  gifts.forEach(function (g) { g.x = cx(g.s) + g.off; g.y = g.ay !== undefined ? g.ay : (g.up < 2 ? ground(g.x, g.s) : base(g.x, g.s)) + g.up; });
  gifts = gifts.filter(function (g) { for (var i = 0; i < solids.length; i++) { var o = solids[i]; if (Math.abs(o.s - g.s) < o.r + 1 && Math.abs(o.x - g.x) < o.r + 1 && g.y - o.y < 3.5) return false; } return true; });   // no present inside a rock or a tree

  // ================= The world =================
  var canvas = el('c');
  var renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' });
  var FOG = CANYON ? 0xd9a184 : MT ? 0xb9d3ec : 0x10213c;
  var scene = new T.Scene(); scene.background = new T.Color(CANYON ? 0xe39a6c : MT ? 0x8fbbe8 : 0x050a14); scene.fog = new T.Fog(FOG, 90, 430);
  var camera = new T.PerspectiveCamera(64, 1, 0.3, 4000); scene.add(camera);
  // Speed streaks: thin lines round the edge of the picture that come in with speed and with boost.
  var streaks = (function () { var P = [], n = 64; for (var i = 0; i < n; i++) { var a = i / n * 6.283 + Math.sin(i * 12.9) * 0.2, r0 = 0.5 + ((i * 7919) % 100) / 100 * 0.55, r1 = r0 * (1.12 + ((i * 104729) % 100) / 100 * 0.3); P.push(Math.cos(a) * r0, Math.sin(a) * r0, -1, Math.cos(a) * r1, Math.sin(a) * r1, -1); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); var m = new T.LineSegments(g, new T.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, depthTest: false, depthWrite: false, fog: false })); m.frustumCulled = false; m.renderOrder = 9; m.visible = false; camera.add(m); return m; })();
  scene.add(CANYON ? new T.HemisphereLight(0xffd2b0, 0x6a5a80, 0.58) : MT ? new T.HemisphereLight(0xcfe2ff, 0x7f93b0, 0.6) : new T.HemisphereLight(0xa9c4ff, 0x1c2a44, 0.46));
  // The moon is the one hard light. It throws shadows over the ground near the rider.
  var moonLight = new T.DirectionalLight(CANYON ? 0xffb37a : MT ? 0xfff1d8 : 0xe6eeff, MT ? 0.78 : 0.92); scene.add(moonLight); scene.add(moonLight.target);
  var MOON = new T.Vector3(-0.56, 0.6, -0.5).normalize(), SHADOWS = !/[?&]noshadow/.test(location.search);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap; moonLight.castShadow = SHADOWS;
  (function (sh) { var m = coarse ? 1024 : 2048; sh.mapSize.set(m, m); sh.camera.left = -58; sh.camera.right = 58; sh.camera.top = 58; sh.camera.bottom = -58; sh.camera.near = 20; sh.camera.far = 420; sh.bias = -0.0012; sh.normalBias = 0.35; sh.camera.updateProjectionMatrix(); })(moonLight.shadow);
  function casts(o) { o.traverse(function (c) { if (c.isMesh && !c.material.transparent && c.material.type !== 'MeshBasicMaterial') c.castShadow = true; }); return o; }
  function lam(c, o) { o = o || {}; o.color = c; return new T.MeshLambertMaterial(o); }
  function bas(c, o) { o = o || {}; o.color = c; return new T.MeshBasicMaterial(o); }
  function tex(w, h, draw, rx, ry) { var c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); var t = new T.CanvasTexture(c); if (rx) { t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rx, ry); } t.anisotropy = 4; return t; }
  var chunks = [];                                            // things shown only near the rider: {a, b, o}
  function near(o, a, b) { chunks.push({ a: a, b: b, o: o }); scene.add(o); return o; }

  // Sky: gradient dome, stars, moon, aurora, far mountains. It follows the camera.
  var back = new T.Group(); scene.add(back);
  var auroras = [];
  (function () {
    var g = new T.SphereGeometry(2400, 24, 16), col = [], p = g.attributes.position, top = new T.Color(CANYON ? 0x2a2f72 : MT ? 0x1f5fb8 : 0x040812), mid = new T.Color(CANYON ? 0xe07f58 : MT ? 0x6fa8e2 : 0x0b1830), low = new T.Color(FOG), c = new T.Color();
    for (var i = 0; i < p.count; i++) { var t = p.getY(i) / 2400; if (t > 0.12) c.copy(mid).lerp(top, smooth((t - 0.12) / 0.6)); else c.copy(low).lerp(mid, smooth((t + 0.1) / 0.22)); col.push(c.r, c.g, c.b); }
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
    back.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.BackSide, fog: false, depthWrite: false })));
    var sp = []; for (i = 0; i < 900; i++) { var a = Math.random() * 6.283, e = Math.random() * 1.3 + 0.08, r = 2200; sp.push(r * Math.cos(e) * Math.cos(a), r * Math.sin(e), r * Math.cos(e) * Math.sin(a)); }
    var sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
    if (!MT) back.add(new T.Points(sg, new T.PointsMaterial({ color: 0xd6e4ff, size: 1.7, sizeAttenuation: false, fog: false, depthWrite: false })));
    var moon = new T.Mesh(new T.CircleGeometry(MT ? 52 : 70, 40), bas(MT ? 0xfffdf0 : 0xf3f5e8, { fog: false })); moon.position.set(-620, 900, -1900); moon.lookAt(0, 0, 0); back.add(moon);
    var halo = new T.Mesh(new T.CircleGeometry(190, 40), bas(MT ? 0xfff3c8 : 0x9fc0ff, { fog: false, transparent: true, opacity: MT ? 0.32 : 0.1, depthWrite: false })); halo.position.set(-615, 893, -1880); halo.lookAt(0, 0, 0); back.add(halo);
    // Aurora: three curtains of light.
    [[0x4dffb4, 1500, 0.2, 560], [0x58c8ff, 1750, -0.5, 700], [0xb07bff, 1650, 0.9, 480]].forEach(function (a, n) {
      var t = tex(256, 128, function (g, w, h) {
        for (var x = 0; x < w; x++) { var k = 0.35 + 0.65 * Math.pow(Math.abs(Math.sin(x * 0.06 + n) * Math.sin(x * 0.023 + n * 2)), 0.7); var gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.55, 'rgba(255,255,255,' + 0.5 * k + ')'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(x, 0, 1, h); }
      }, 1, 1); t.wrapS = T.RepeatWrapping;
      var m = new T.Mesh(new T.CylinderGeometry(a[1], a[1], a[3], 40, 1, true, Math.PI * 0.62 + a[2], Math.PI * 0.75), new T.MeshBasicMaterial({ map: t, color: a[0], transparent: true, opacity: 0.5, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false, depthWrite: false }));
      m.position.y = 560 + n * 90; m.visible = !MT; back.add(m); auroras.push(m);
    });
    // Far ranges: jagged ridgelines, moonlit snow up high, dark forest below.
    function ridge(rad, low, high, seed, snowC, rockC, baseC) {
      var n = 220, pos = [], col = [], idx = [], q = rng(seed), ph = [q() * 9, q() * 9, q() * 9, q() * 9], sc = new T.Color(snowC), rc = new T.Color(rockC), bc = new T.Color(baseC), c = new T.Color();
      for (var i = 0; i <= n; i++) {
        var u = i / n * 6.2832, k = i % n / n * 6.2832;
        var h = 0.5 * (1 - Math.abs(Math.sin(k * 3.5 + ph[0]))) + 0.3 * (1 - Math.abs(Math.sin(k * 8.5 + ph[1]))) + 0.14 * (1 - Math.abs(Math.sin(k * 21 + ph[2]))) + 0.06 * (1 - Math.abs(Math.sin(k * 47 + ph[3])));
        var top = low + (high - low) * h * h * 1.25, lit = 0.72 + 0.28 * Math.sin(k * 21 + ph[2] + 1.2), x = Math.cos(u) * rad, z = Math.sin(u) * rad;
        var mid = low * 0.35 + top * 0.5;
        pos.push(x, -460, z, x, mid, z, x, top, z);
        c.copy(bc); col.push(c.r, c.g, c.b); c.copy(rc).lerp(bc, 0.6).multiplyScalar(0.94 + 0.06 * lit); col.push(c.r, c.g, c.b); c.copy(rc).lerp(sc, smooth((top - low) / (high - low) * 1.5)).multiplyScalar(lit); col.push(c.r, c.g, c.b);
        if (i < n) { var a = i * 3; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a + 1, a + 4, a + 2, a + 2, a + 4, a + 5); }
      }
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setIndex(idx);
      back.add(new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, fog: false })));
    }
    if (CANYON) { ridge(2050, 100, 620, 43, 0xffe6d2, 0xa98a96, 0xd3a48e); ridge(1650, 10, 400, 57, 0xffd9c0, 0x8f7f8e, 0xc4988c); ridge(1250, -80, 190, 71, 0xf2c4a8, 0x7c6f7c, 0xb08a80); }   // the Wasatch in evening light
    else if (MT) { ridge(2050, 100, 560, 43, 0xffffff, 0x8fa5c4, 0xa9c2e0); ridge(1650, 10, 330, 57, 0xf2f7ff, 0x6f87a8, 0x8ea9c8); ridge(1250, -80, 150, 71, 0xe6eef6, 0x6d8a8c, 0x93adc2); }   // the near range is forest seen through haze
    else if (TOKYO) { ridge(1900, -40, 120, 7, 0x16233c, 0x0c1526, 0x0a1220); (function () { var g = new T.CylinderGeometry(70, 980, 560, 32, 6, true), P = g.attributes.position, col = [], c = new T.Color(); for (var i = 0; i < P.count; i++) { var t = (P.getY(i) + 280) / 560, a = Math.atan2(P.getZ(i), P.getX(i)); c.set(t > 0.62 + 0.06 * Math.sin(a * 9) ? 0xb9c6e0 : 0x1a2844).lerp(new T.Color(0x0e1830), t > 0.62 ? 0 : 1 - t / 0.62); col.push(c.r, c.g, c.b); } g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); var m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, fog: false })); m.position.set(-520, 110, -1850); back.add(m); })(); }   // Fuji on the skyline
    else { ridge(2050, 100, 560, 7, 0x8fa9cf, 0x1a2c4c, 0x0b1830); ridge(1650, 10, 330, 19, 0x53709c, 0x0f2038, 0x0a1628); ridge(1250, -80, 150, 31, 0x1a2f4c, 0x0b1a2e, 0x091424); }
  })();

  // Snow surface, in pieces.
  var snowTex = tex(256, 256, function (g, w, h) {
    var im = g.createImageData(w, h), d = im.data, q = rng(11);
    for (var yy = 0; yy < h; yy++) for (var xx = 0; xx < w; xx++) {
      var cord = 0.5 + 0.5 * Math.sin(xx / w * 6.2832 * 20), soft = Math.sin(xx / w * 6.2832 * 2 + Math.sin(yy / h * 6.2832) * 1.3) * Math.sin(yy / h * 6.2832 * 3 + 1), n = q();
      var v = 232 + cord * 6 + soft * 5 + (n - 0.5) * 14 + (n > 0.985 ? 22 : 0), o = (yy * w + xx) * 4;
      d[o] = clamp(v - 6, 0, 255); d[o + 1] = clamp(v - 1, 0, 255); d[o + 2] = clamp(v + 6, 0, 255); d[o + 3] = 255;
    }
    g.putImageData(im, 0, 0);
  }, 1, 1);
  snowTex.wrapS = snowTex.wrapT = T.RepeatWrapping; snowTex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  var snowMat = new T.MeshPhongMaterial({ map: snowTex, vertexColors: true, specular: 0x2a3a52, shininess: 26 });
  (function () {
    var RS = 3, COLS = 46, U = 69, ROWS = 60, e = 0.6;
    for (var s0 = 0; s0 < LEN; s0 += ROWS * RS) {
      var pos = [], nor = [], col = [], uv = [], idx = [], rows = Math.min(ROWS, Math.ceil((LEN - s0) / RS));
      for (var r = 0; r <= rows; r++) for (var c = 0; c <= COLS; c++) {
        var s = s0 + r * RS, u = -U + 2 * U * c / COLS, x = cx(s) + u, y = base(x, s) - pipeSink(x, s);
        var gx = (base(x + e, s) - base(x - e, s)) / (2 * e), gs = (base(x, s + e) - base(x, s - e)) / (2 * e), l = Math.sqrt(gx * gx + 1 + gs * gs);
        pos.push(x, y, -s); nor.push(-gx / l, 1 / l, gs / l); uv.push(x / 7, s / 7);
        var d = edge(x, s), k = d > 0 ? Math.max(0.7, 1 - d * 0.012) : 1, n = 0.94 + 0.04 * Math.sin(x * 0.23 + s * 0.11) + 0.03 * Math.sin(x * 0.61 - s * 0.37);
        col.push(0.86 * k * n, 0.91 * k * n, 1.0 * (0.4 + 0.6 * k) * n);
      }
      for (r = 0; r < rows; r++) for (c = 0; c < COLS; c++) { var a = r * (COLS + 1) + c, b = a + 1, d2 = a + COLS + 1, f = d2 + 1; idx.push(a, b, d2, b, f, d2); }
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      var m = new T.Mesh(g, snowMat); m.frustumCulled = false; m.receiveShadow = true; near(m, s0, s0 + rows * RS);
    }
    if (PIPE) {                                               // the pipe's own snow: a fine mesh, 1 m across by 2 m along, so the walls are round
      var P = [], Nn = [], Cc = [], Uu = [], Ii = [], LP = [[], []], CN = 52, rws = Math.round((PIPE.s1 - PIPE.s0) / 2);
      for (r = 0; r <= rws; r++) { var sq = PIPE.s0 + r * 2, hw = pipeW(sq) + 10.5;
        for (c = 0; c <= CN; c++) { var xq = cx(sq) + (c / CN * 2 - 1) * hw, yq = base(xq, sq), gx2 = (base(xq + 0.3, sq) - base(xq - 0.3, sq)) / 0.6, gs2 = (base(xq, sq + 0.6) - base(xq, sq - 0.6)) / 1.2, l2 = Math.sqrt(gx2 * gx2 + 1 + gs2 * gs2);
          P.push(xq, yq + 0.05, -sq); Nn.push(-gx2 / l2, 1 / l2, gs2 / l2); Uu.push(xq / 7, sq / 7); var n2 = 0.94 + 0.04 * Math.sin(xq * 0.23 + sq * 0.11) + 0.03 * Math.sin(xq * 0.61 - sq * 0.37); Cc.push(0.86 * n2, 0.91 * n2, n2); }
        [-1, 1].forEach(function (sd, j) { var w = pipeW(sq), k = pipeK(sq); if (k < 0.15) return; var xa = cx(sq) + sd * (w - 0.45), xb = cx(sq) + sd * w; LP[j].push(xa, base(xa, sq) + 0.09, -sq, xb, base(xb, sq) + 0.09, -sq); }); }
      for (r = 0; r < rws; r++) for (c = 0; c < CN; c++) { var a2 = r * (CN + 1) + c, b2 = a2 + 1, d3 = a2 + CN + 1, f2 = d3 + 1; Ii.push(a2, b2, d3, b2, f2, d3); }
      var pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); pg.setAttribute('normal', new T.Float32BufferAttribute(Nn, 3)); pg.setAttribute('color', new T.Float32BufferAttribute(Cc, 3)); pg.setAttribute('uv', new T.Float32BufferAttribute(Uu, 2)); pg.setIndex(Ii);
      var pm = new T.Mesh(pg, snowMat); pm.frustumCulled = false; pm.receiveShadow = true; near(pm, PIPE.s0 - 10, PIPE.s1 + 10);
      LP.forEach(function (L) { var lg2 = new T.BufferGeometry(), li = [], nL = L.length / 6; for (var q = 0; q < nL - 1; q++) { var o = q * 2; li.push(o, o + 1, o + 2, o + 1, o + 3, o + 2); } lg2.setAttribute('position', new T.Float32BufferAttribute(L, 3)); lg2.setIndex(li); var lm = new T.Mesh(lg2, new T.MeshBasicMaterial({ color: 0x2f7fd0, side: T.DoubleSide })); lm.frustumCulled = false; near(lm, PIPE.s0 - 10, PIPE.s1 + 10); });      // a blue line along each lip
    }
  })();

  // Ramps: blue ice with chevrons, so they read at speed.
  var rampMat = new T.MeshPhongMaterial({ specular: 0x2a3a52, shininess: 26, map: tex(128, 128, function (g) {
    g.fillStyle = '#dfe8f4'; g.fillRect(0, 0, 128, 128);
    g.fillStyle = '#2f7fd0'; g.fillRect(0, 0, 128, 7); g.fillRect(0, 0, 5, 128); g.fillRect(123, 0, 5, 128);                // dye on the lip and down both sides
    g.fillStyle = 'rgba(47,127,208,0.75)'; for (var i = 0; i < 4; i++) g.fillRect(61, 26 + i * 26, 6, 14);                   // and a dashed center line
  }) });
  var lipMat = lam(0xb9c8dc, { side: T.DoubleSide });
  kickers.forEach(function (k) {
    var w = Math.min(k.w, 2 * stepAt(WIDTHS, k.s1) + 8), cols = Math.max(4, Math.round(w / 2.5)), rows = Math.max(5, Math.round(k.len / 1.6)), pos = [], uv = [], idx = [], lp = [], li = [];
    for (var r = 0; r <= rows; r++) for (var c = 0; c <= cols; c++) {
      var s = k.s0 + k.len * r / rows - (r === rows ? 0.001 : 0), x = cx(s) + k.off - w / 2 + w * c / cols;
      pos.push(x, ground(x, s) + 0.05, -s); uv.push(c / cols, r / rows);
      if (r === rows) { lp.push(x, ground(x, s) + 0.05, -s, x, base(x, s + 0.3) - 0.3, -s - 0.3); }
    }
    for (r = 0; r < rows; r++) for (c = 0; c < cols; c++) { var a = r * (cols + 1) + c, b = a + 1, d = a + cols + 1, f = d + 1; idx.push(a, b, d, b, f, d); }
    for (c = 0; c < cols; c++) { var q = c * 2; li.push(q, q + 1, q + 2, q + 2, q + 1, q + 3); }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    var m = new T.Mesh(g, rampMat); m.frustumCulled = false; m.receiveShadow = true; near(m, k.s0 - 2, k.s1 + 2);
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
    near(casts(grp), r.s0 - 4, r.s1 + 4);
  });

  // Trees, in batches. Trees inside the piste are also obstacles.
  var dummy = new T.Object3D();
  function batch(geo, mat, list, a, b, colors) {
    if (!list.length) return null;
    var m = new T.InstancedMesh(geo, mat, list.length);
    list.forEach(function (o, i) { dummy.position.set(o.x, o.y, o.z); dummy.rotation.set(o.rx || 0, o.ry || 0, 0); dummy.scale.set(o.sx || o.k || 1, o.sy || o.k || 1, o.sz || o.k || 1); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); if (colors) m.setColorAt(i, o.c); });
    m.frustumCulled = false; if (geo === treeGeo || geo === rockGeo) { m.castShadow = true; m.receiveShadow = geo === rockGeo; } return near(m, a, b);
  }
  function fuse(parts) {                                      // parts: [geometry, color, y]; one shape with a color on each corner
    var pos = [], nor = [], col = [], c = new T.Color();
    parts.forEach(function (p) { var g = p[0].toNonIndexed(), P = g.attributes.position, Nn = g.attributes.normal; c.set(p[1]);
      for (var i = 0; i < P.count; i++) { pos.push(P.getX(i), P.getY(i) + p[2], P.getZ(i)); nor.push(Nn.getX(i), Nn.getY(i), Nn.getZ(i)); col.push(c.r, c.g, c.b); } });
    var o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); o.setAttribute('color', new T.Float32BufferAttribute(col, 3)); return o;
  }
  // A fir, base at 0, about 6.6 high: a trunk and five drooping tiers. Snow lies on the top of each tier and thins toward the tips.
  function fir(SEG, tiers, under) {
    var pos = [], nor = [], col = [], q = rng(5), snow = [0.86, 0.91, 0.98], dark = [0.05, 0.17, 0.13], mid = [0.09, 0.27, 0.2];
    function v(r, a, y, nx, ny, c) { pos.push(Math.cos(a) * r, y, Math.sin(a) * r); var l = Math.sqrt(nx * nx + ny * ny) || 1; nor.push(Math.cos(a) * nx / l, ny / l, Math.sin(a) * nx / l); col.push(c[0], c[1], c[2]); }
    function mix(a, b, k) { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; }
    function ring(r0, y0, c0, r1, y1, c1, jit) {              // a band between two rings; jit is the uneven tips
      var nx = y0 - y1, ny = r1 - r0, per = Array.isArray(c1[0]); function cc(i) { return per ? c1[i % SEG] : c1; }
      for (var i = 0; i < SEG; i++) {
        var a0 = i / SEG * 6.2832, a1 = (i + 1) / SEG * 6.2832, j0 = jit ? jit[i] : 1, j1 = jit ? jit[(i + 1) % SEG] : 1;
        v(r0, a0, y0, nx, ny, c0); v(r1 * j1, a1, y1 - (j1 - 1) * 0.5, nx, ny, cc(i + 1)); v(r1 * j0, a0, y1 - (j0 - 1) * 0.5, nx, ny, cc(i));
        v(r0, a0, y0, nx, ny, c0); v(r0, a1, y0, nx, ny, c0); v(r1 * j1, a1, y1 - (j1 - 1) * 0.5, nx, ny, cc(i + 1));
      }
    }
    ring(0.15, 1.7, [0.2, 0.14, 0.1], 0.24, 0, [0.16, 0.11, 0.08]);
    tiers.forEach(function (tr, n) {
      var jit = [], tips = [], r = tr[0], y0 = tr[1], y1 = tr[2];
      for (var i = 0; i < SEG; i++) { jit.push(0.82 + q() * 0.36); tips.push(mix(mix(dark, mid, q()), snow, q() * 0.45)); }
      var sn = snow, edge = mix(snow, mid, 0.1 + n * 0.04);
      ring(0.04, y1, sn, r * 0.5, y1 - (y1 - y0) * 0.55, edge);                                         // the snow cap
      ring(r * 0.5, y1 - (y1 - y0) * 0.55, edge, r, y0, tips, jit);                                      // down to the green tips
      if (n < under) ring(r * 0.2, y0 + 0.25, dark, r, y0, tips, jit);                                   // the dark underside, where it can be seen
    });
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); return g;
  }
  var treeGeo = fir(7, [[1.85, 1.0, 2.9], [1.55, 2.0, 3.8], [1.22, 3.0, 4.7], [0.9, 4.0, 5.6], [0.55, 5.0, 6.6]], 2);
  var treeFar = fir(6, [[1.8, 1.0, 3.3], [1.3, 2.6, 5.0], [0.75, 4.3, 6.6]], 0);        // the rows further back: fewer corners
  var rockGeo = (function () {
    var g = new T.IcosahedronGeometry(1, 1).toNonIndexed(), P = g.attributes.position, q = rng(9), seen = {}, col = [];
    for (var i = 0; i < P.count; i++) { var key = P.getX(i).toFixed(2) + P.getY(i).toFixed(2) + P.getZ(i).toFixed(2), k = seen[key] || (seen[key] = 0.78 + q() * 0.4); P.setXYZ(i, P.getX(i) * k, P.getY(i) * k, P.getZ(i) * k); }
    g.computeVertexNormals(); var Nn = g.attributes.normal;
    for (i = 0; i < P.count; i++) { var up = smooth((Nn.getY(i) - 0.35) / 0.3), sh = 0.8 + q() * 0.25; col.push(lerp(0.25 * sh, 0.88, up), lerp(0.28 * sh, 0.92, up), lerp(0.34 * sh, 0.98, up)); }
    g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); return g;
  })();
  var aspenGeo = fuse([[new T.CylinderGeometry(0.09, 0.15, 5.4, 6), 0xece8dc, 2.7], [new T.IcosahedronGeometry(1.5, 0), 0xe0ae36, 5.6], [new T.IcosahedronGeometry(1.05, 0), 0xf0c84e, 7.1], [new T.IcosahedronGeometry(0.9, 0), 0xd89a2c, 4.6]]);   // an aspen: white trunk, gold crown
  var birchGeo = fuse([[new T.CylinderGeometry(0.1, 0.17, 6.2, 6), 0xf1efe8, 3.1], [new T.CylinderGeometry(0.12, 0.18, 0.35, 6), 0x3a3a3a, 1.6], [new T.CylinderGeometry(0.11, 0.16, 0.3, 6), 0x3a3a3a, 3.4], [new T.IcosahedronGeometry(1.5, 0), 0xe6eef8, 6.4], [new T.IcosahedronGeometry(1.0, 0), 0xf6faff, 7.7], [new T.IcosahedronGeometry(0.9, 0), 0xd4e0f0, 5.3]]);   // a birch under snow: white trunk with dark bands
  var pineMat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }), rockMat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
  (function () {
    for (var a = 0; a < LEN; a += 120) {
      var trees = [], back2 = [], rocks = [], asp = [];
      for (var s = a; s < a + 120 && s < LEN; s += 5) for (var side = -1; side <= 1; side += 2) {
        var w = samp(Wd, s), ds = [w + rr(3.5, 8), w + rr(9, 22), w + rr(22, 46), w + rr(46, 62)];
        var tr = inR(TRUN, s); if (tr) { ds[0] = w + rr(1.4, 3); ds.push(w + rr(2.4, 5), w + rr(4, 8)); }
        LANES.forEach(function (L, i) { var o = LO(i, s); if (Math.abs(o) > 8) ds.push(side * o + L.w + rr(3.5, 7), side * o + L.w + rr(8, 20)); });
        ds.forEach(function (d, j) { if (j === 0 && !tr && R() < 0.45) return;  var x = cx(s) + side * d, ss = s + rr(-2, 2), k = rr(0.9, 1.3) + Math.min(j, 2) * 0.35; if (edge(x, ss) < (NI < 0 ? (tr ? 1.2 : 3.2) : 5.5)) return; var y = base(x, ss);
          ((REG === 1 || REG === 3) && (j === 0 || j === 4) ? asp : j ? back2 : trees).push({ x: x, y: y - 0.3, z: -ss, k: k * 0.9, sy: k * rr(0.8, 1.1), ry: R() * 6, rx: rr(-0.04, 0.04) }); });
      }
      solids.forEach(function (o) {
        if (o.s < a || o.s >= a + 120) return;
        if (o.kind === 'tree') { trees.push({ x: o.x, y: o.y - 0.2, z: -o.s, k: 0.9 }); o.r = 1.0; }
        if (o.kind === 'rock') { rocks.push({ x: o.x, y: o.y + 0.5, z: -o.s, sx: o.r * 1.2, sy: o.r * 0.85, sz: o.r, ry: R() * 6 }); }
      });
      batch(treeGeo, pineMat, trees, a - 30, a + 150); batch(REG === 3 ? birchGeo : aspenGeo, pineMat, asp, a - 30, a + 150); batch(treeFar, pineMat, back2, a - 30, a + 150); batch(rockGeo, rockMat, rocks, a - 30, a + 150);
    }
  })();
  // Other obstacles.
  var ballGeo = new T.SphereGeometry(1, 14, 10), boxGeo = new T.BoxGeometry(1, 1, 1);
  var M = { snow: lam(0xf2f6fb), dark: lam(0x1b2230), carrot: lam(0xf08a2c), red: lam(0xd6453d), green: lam(0x2f9e6b), blue: lam(0x3b9eda), gold: lam(0xf2c14e), white: lam(0xf4f6f8), skin: lam(0xe9b999), rosy: lam(0xdf8f84), lens: lam(0x6fb6e6), wood: lam(0x6b4a34), pine: lam(0x1d5a44), ice: new T.MeshLambertMaterial({ color: 0x9fdcff, emissive: 0x1d4c70, transparent: true, opacity: 0.9 }) };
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
    near(casts(g), o.s - 80, o.s + 420);
  });
  // Boost strips of the hidden lines: a glowing chevron on the snow.
  var padTex = tex(64, 128, function (g) { g.clearRect(0, 0, 64, 128); g.strokeStyle = '#9fe0ff'; g.lineWidth = 9; g.lineJoin = 'round'; for (var i = 0; i < 3; i++) { g.beginPath(); g.moveTo(8, 34 + i * 38); g.lineTo(32, 10 + i * 38); g.lineTo(56, 34 + i * 38); g.stroke(); } });
  pads.forEach(function (p) { p.x = cx(p.s) + p.off; p.y = base(p.x, p.s); var m = new T.Mesh(new T.PlaneGeometry(3, 7), new T.MeshBasicMaterial({ map: padTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending })); m.rotation.x = -Math.PI / 2 + Math.atan(slopeAt(p.s)); m.position.set(p.x, p.y + 0.12, -p.s); near(m, p.s - 420, p.s + 30); });
  var padFound = false, rush = 0, zipSeen = false;
  // Speed boosts: blue rings on the piste, in sight. Ride through one for a kick of speed and a few seconds of free push.
  var zips = []; (function () {
    if (BARE || SCHOOL) return; var n = 0;
    function clear(q, off) { var i; if (PIPE && q > PIPE.s0 - 30 && q < PIPE.s1 + 30) return false; if (Math.abs(off) > samp(Wd, q) - 2.5) return false;
      for (i = 0; i < gaps.length; i++) if (q > gaps[i].s - 70 && q < gaps[i].s + 90) return false;
      for (i = 0; i < kickers.length; i++) { var k = kickers[i]; if (q > k.s0 - 12 && q < k.s1 + 45 && Math.abs(off - k.off) < k.w / 2 + 2.5) return false; }
      for (i = 0; i < solids.length; i++) if (Math.abs(solids[i].s - q) < 16 && Math.abs(solids[i].off - off) < solids[i].r + 2.2) return false;
      for (i = 0; i < rails.length; i++) if (q > rails[i].s0 - 10 && q < rails[i].s1 + 10 && Math.abs(off - rails[i].off0) < 2.5) return false;
      return true; }
    for (var q = 240; q < FINISH - 160; q += 170, n++) { var W = samp(Wd, q), tries = [(n % 2 ? 1 : -1) * W * 0.38, 0, (n % 2 ? -1 : 1) * W * 0.38];
      tries.push(W * 0.2, -W * 0.2, W * 0.55, -W * 0.55); var put = false;
      for (var dq = 0; dq < 121 && !put; dq += 40) for (var j = 0; j < tries.length && !put; j++) if (clear(q + dq, tries[j])) { zips.push({ s: q + dq, off: tries[j], hit: 0 }); put = true; } }
  })();
  var zipMat = new T.MeshBasicMaterial({ color: 0x7fd8ff, transparent: true, opacity: 0.95, blending: T.AdditiveBlending, depthWrite: false }), zipIn = new T.MeshBasicMaterial({ map: padTex, transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide });
  zips.forEach(function (z) { z.x = cx(z.s) + z.off; z.y = base(z.x, z.s) + 1.15; var g = new T.Group(); g.add(new T.Mesh(new T.TorusGeometry(1.05, 0.09, 8, 28), zipMat)); var a = new T.Mesh(new T.PlaneGeometry(1.1, 1.5), zipIn); g.add(a); g.position.set(z.x, z.y, -z.s); z.g = g; near(g, z.s - 420, z.s + 30); });
  function zipStep(dt) {
    if (rush > 0) rush -= dt;
    for (var i = 0; i < zips.length; i++) { var z = zips[i], on = z.hit !== runN; z.g.scale.setScalar(on ? 1 + Math.sin(clock * 5 + i) * 0.06 : 0.0001);
      if (on && tumble <= 0 && Math.abs(z.s - s) < v * dt + 1.2 && Math.abs(z.x - x) < 1.9 && Math.abs(z.y - y - 0.6) < 2.6) { z.hit = runN; rush = 2.6; if (sp < 50) { sp += 6; v += 6; } meter = Math.min(1, meter + 0.08); shake = Math.max(shake, 0.35); S.boost(); puff(x, y + 0.3, -s + 1, 22, 7, 0, 5); if (!zipSeen) { zipSeen = true; toast('Speed boost', 'Blue rings make you faster', 'gold'); } } }
  }
  function padStep() { if (!(grounded && tumble <= 0)) return; for (var i = 0; i < pads.length; i++) { var p = pads[i]; if (p.hit !== runN && Math.abs(p.s - s) < 4 && Math.abs(p.x - x) < 1.8) { p.hit = runN; sp += 9; v = sp; score += 400; meter = Math.min(1, meter + 0.15); S.santa(); toast('Hidden line', padFound ? '+400 and a kick of speed' : 'A boost strip. There are four on each mountain', 'gold'); padFound = true; } } }
  var runN = 1;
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
      if (edge(x, s) > 0.3) poles.push({ x: x, y: y + 0.6, z: -s, c: new T.Color(side > 0 ? 0xd6453d : 0x2f9e6b) });
      LANES.forEach(function (L, i) { if (s <= L.s0 || s >= L.s1) return; var px = cx(s) + LO(i, s) + side * (L.w + 0.8); if (edge(px, s) > 0.3) poles.push({ x: px, y: base(px, s) + 0.6, z: -s, c: new T.Color(0x3b9eda) }); });
      if (Math.round(s / 12) % 3 === 0 && edge(cx(s) + side * (w + 2.2), s) > 1) { var lx = cx(s) + side * (w + 2.2), ly = base(lx, s); lampPosts.push({ x: lx, y: ly + 2.2, z: -s }); bulbs.push({ x: lx, y: ly + 4.5, z: -s }); glow.push({ x: lx, y: ly + 4.5, z: -s }); }
    }
    for (var a = 0; a < LEN; a += 300) {
      var f = function (o) { return -o.z >= a && -o.z < a + 300; };
      batch(new T.CylinderGeometry(0.09, 0.09, 1.2, 6), new T.MeshLambertMaterial({ color: 0xffffff }), poles.filter(f), a - 40, a + 340, true);
      batch(new T.CylinderGeometry(0.08, 0.1, 4.4, 6), M.dark, lampPosts.filter(f), a - 40, a + 340);
      batch(TOKYO ? new T.CylinderGeometry(0.34, 0.34, 0.8, 8) : new T.SphereGeometry(0.28, 8, 6), bas(TOKYO ? 0xff5a36 : 0xffe2a0), bulbs.filter(f), a - 40, a + 340);
      batch(new T.SphereGeometry(0.9, 8, 6), bas(TOKYO ? 0xff4428 : 0xffc060, { transparent: true, opacity: 0.16, depthWrite: false }), glow.filter(f), a - 40, a + 340);
    }
    var toriiMat = lam(0xd23a2a, { emissive: 0x3a0c08 });
    var flagMat = new T.MeshBasicMaterial({ side: T.DoubleSide, map: tex(96, 64, function (g) {                // the flag of the place flies at every gate
      if (TOKYO) { g.fillStyle = '#fff'; g.fillRect(0, 0, 96, 64); g.fillStyle = '#c8102e'; g.beginPath(); g.arc(48, 32, 19, 0, 6.3); g.fill(); }
      else if (MT) { for (var i = 0; i < 13; i++) { g.fillStyle = i % 2 ? '#fff' : '#b22234'; g.fillRect(0, i * 64 / 13, 96, 64 / 13 + 1); } g.fillStyle = '#3c3b6e'; g.fillRect(0, 0, 40, 35); g.fillStyle = '#fff'; for (var a = 0; a < 5; a++) for (var b = 0; b < 4; b++) g.fillRect(4 + a * 7.4, 4 + b * 8, 2, 2); }
      else { g.fillStyle = '#da291c'; g.fillRect(0, 0, 96, 64); g.fillStyle = '#fff'; g.fillRect(40, 12, 16, 40); g.fillRect(28, 24, 40, 16); }
    }) });
    function banner(text, w, h, bg, fg) { return new T.MeshBasicMaterial({ map: tex(512, 96, function (g) { g.fillStyle = bg; g.fillRect(0, 0, 512, 96); g.fillStyle = fg; g.font = '600 54px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, 256, 50); }), side: T.DoubleSide }); }
    function gate(s, text, bg) {
      var w = samp(Wd, s) + 1.5, g = new T.Group(), c = cx(s), hgt = 8.5;
      [-1, 1].forEach(function (sd) { var x = c + sd * w, y = base(x, s); var t = caneTex.clone(); t.needsUpdate = true; t.repeat.set(1, 6); var p = new T.Mesh(new T.CylinderGeometry(0.35, TOKYO ? 0.45 : 0.35, hgt + 2, 10), TOKYO ? toriiMat : new T.MeshLambertMaterial({ map: t, emissive: 0x2a1210 })); p.position.set(x, y + hgt / 2, -s); g.add(p); });
      var b = new T.Mesh(new T.PlaneGeometry(w * 2, 2.6), banner(text, 0, 0, bg || '#173a6b', '#f2c14e')); b.position.set(c, base(c, s) + hgt, -s); g.add(b);
      if (TOKYO) { var k1 = new T.Mesh(new T.BoxGeometry(w * 2 + 5, 0.8, 1.1), toriiMat); k1.position.set(c, base(c, s) + hgt + 2.1, -s); g.add(k1); var k2 = new T.Mesh(new T.BoxGeometry(w * 2 + 6.4, 0.35, 1.5), M.dark); k2.position.set(c, base(c, s) + hgt + 2.65, -s); g.add(k2); }   // a torii
      var fl = new T.Mesh(new T.PlaneGeometry(3, 2), flagMat); fl.position.set(c + w + 2.2, base(c + w, s) + hgt + 0.4, -s); g.add(fl); var fp = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, hgt + 2, 6), M.dark); fp.position.set(c + w + 0.6, base(c + w, s) + hgt / 2 + 0.4, -s); g.add(fp);
      near(g, s - 420, s + 30);
    }
    SECTIONS.forEach(function (sec) { gate(sec[0] + (sec[0] ? 12 : 60), sec[1]); });
    LANES.forEach(function (L, i) {                           // a name board over the mouth of each side route
      var s = L.s0 + 92, c = cx(s) + LO(i, s), w = L.w + 1, g = new T.Group(), hgt = 6.5;
      [-1, 1].forEach(function (sd) { var x = c + sd * w, p = new T.Mesh(new T.CylinderGeometry(0.22, 0.22, hgt + 2, 8), M.dark); p.position.set(x, base(x, s) + hgt / 2, -s); g.add(p); });
      var b = new T.Mesh(new T.PlaneGeometry(w * 2, 2.2), banner(L.name, 0, 0, '#0f2a4a', '#8fd0ff')); b.position.set(c, base(c, s) + hgt, -s); g.add(b); near(g, s - 420, s + 30);
    });
    gate(FINISH, 'F I N I S H', '#d6453d');
    // Cabins with lit windows in the village and at the start.
    var winMat = bas(0xffd27a), roofMat = lam(0xe6eef7), wallMat = lam(0x5a3d2b);
    function cabin(s, side, d) {
      var x = cx(s) + side * (samp(Wd, s) + d), y = Math.min(base(x - 3.5, s - 3), base(x + 3.5, s - 3), base(x - 3.5, s + 3), base(x + 3.5, s + 3)), g = new T.Group(), k = rr(0.9, 1.3); g.position.set(x, y - 0.3, -s);   // dug into the bank: no corner hangs in the air g.rotation.y = side * -0.5 + rr(-0.3, 0.3); g.scale.setScalar(k);
      part(new T.BoxGeometry(7, 4.4, 6), wallMat, 0, 2.2, 0, g); var roof = part(new T.ConeGeometry(6.2, 3.4, 4), roofMat, 0, 6, 0, g); roof.rotation.y = Math.PI / 4;
      part(new T.BoxGeometry(1.2, 1.2, 0.1), winMat, -1.8, 2.5, 3.03, g); part(new T.BoxGeometry(1.2, 1.2, 0.1), winMat, 1.8, 2.5, 3.03, g); part(new T.BoxGeometry(0.1, 1.2, 1.2), winMat, -3.53 * -side, 2.5, 0, g);
      part(new T.BoxGeometry(0.9, 2.2, 0.9), wallMat, 2, 7.2, -1, g);
      near(casts(g), s - 420, s + 60);
    }
    cabin(40, -1, 9); cabin(70, 1, 11);
    for (s = 2440; s < 2900; s += 46) { cabin(s, 1, rr(7, 10)); cabin(s + 20, -1, rr(7, 10)); if (R() < 0.6) cabin(s + 10, R() < 0.5 ? 1 : -1, rr(22, 30)); }
    // Crowd: elves along the big landings and the finish. They bob.
    var big = BARE || BX, elfBody = new T.ConeGeometry(0.42, 1.3, big ? 5 : 7), elfHead = new T.SphereGeometry(0.24, big ? 5 : 8, big ? 3 : 6), elfHat = new T.ConeGeometry(0.22, 0.5, big ? 4 : 6);
    var EVT = BARE || BX, PAL = [0x2f9e6b, 0xd6453d, 0x3a78c9, 0xe8c56a, 0x8a4fc9, 0xf08a3c, 0xeef2f6];   // the events draw a real crowd: four rows deep, along the landings, the pipe, the rails and the finish
    gaps.map(function (g) { return [g.s + 4, g.s + 84]; }).concat([[FINISH - 60, FINISH + 30]]).concat(PIPEW ? [[20, 285]] : SLOPEW ? [[120, 430]] : BX ? [[0, 140], [560, 700], [1100, 1300]] : []).forEach(function (z) {
      var bodies = [], heads = [], hats = [];
      for (var s = z[0]; s < z[1]; s += EVT ? 1.25 : 2.2) for (var side = -1; side <= 1; side += 2) for (var row = 0; row < (EVT ? 4 : 1); row++) { if (R() < 0.3) continue; var x = cx(s) + side * (PIPEW && s < 300 ? 13.5 + row * 0.75 + rr(0, 0.3) : samp(Wd, s) + (EVT ? 2 + row * 1.5 + rr(0, 0.9) : rr(1.6, 5))), y = base(x, s), c = new T.Color(EVT ? PAL[Math.floor(R() * PAL.length)] : R() < 0.5 ? 0x2f9e6b : 0xd6453d);
        bodies.push({ x: x, y: y + 0.65, z: -s, c: c }); heads.push({ x: x, y: y + 1.45, z: -s, c: new T.Color(0xe9b999) }); hats.push({ x: x, y: y + 1.85, z: -s, c: c }); }
      var grp = new T.Group(); scene.add(grp);
      [[elfBody, bodies], [elfHead, heads], [elfHat, hats]].forEach(function (p) { var m = batch(p[0], new T.MeshLambertMaterial({ color: 0xffffff }), p[1], z[0] - 420, z[1] + 40, true); if (m) crowd.push(m); });
    });
    // The village tree at the finish.
    var tg = new T.Group(), tx = cx(FINISH + 70), ty = base(tx, FINISH + 70); tg.position.set(tx, ty, -(FINISH + 70));
    [[7, 9, 5], [5.4, 8, 10.5], [3.8, 7, 15.5], [2.2, 5, 19.5]].forEach(function (c) { part(new T.ConeGeometry(c[0], c[1], 10), M.pine, 0, c[2], 0, tg); });
    part(new T.OctahedronGeometry(1.1), bas(0xffe27a), 0, 23, 0, tg);
    var lp = [], lc = [], cc = [new T.Color(0xff5a4f), new T.Color(0xffd166), new T.Color(0x5ad1ff), new T.Color(0x7dffb0)];
    for (var i = 0; i < 160; i++) { var hh = 1.5 + R() * 19, rad = 7.2 * (1 - hh / 22) + 0.3, an = R() * 6.283; lp.push(Math.cos(an) * rad, hh, Math.sin(an) * rad); var c3 = cc[i % 4]; lc.push(c3.r, c3.g, c3.b); }
    var lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(lp, 3)); lg.setAttribute('color', new T.Float32BufferAttribute(lc, 3));
    tg.add(new T.Points(lg, new T.PointsMaterial({ size: 0.55, vertexColors: true, fog: false }))); near(tg, FINISH - 500, LEN + 100);
  })();

  // The things a real ski hill has. A chairlift up the left side, over the trees: masts, two cables, chairs that go up and come down.
  // Orange safety nets on the outside of the tight bends.
  var liftStep = function () {};
  (function () {
    var nets = [], cv = [], q, i;
    for (q = 60; q < FINISH - 40; q += 12) cv.push(Math.abs(cx(q + 18) - 2 * cx(q + 6) + cx(q - 6)));
    var lim = cv.slice().sort(function (a, b) { return a - b; })[Math.floor(cv.length * 0.72)];
    for (q = 60, i = 0; q < FINISH - 40; q += 12, i++) {
      if (cv[i] < lim || cv[i] < 0.25) continue;
      var sd = cx(q + 18) - 2 * cx(q + 6) + cx(q - 6) > 0 ? -1 : 1, x0 = cx(q) + sd * (samp(Wd, q) + 1.6), x1 = cx(q + 12) + sd * (samp(Wd, q + 12) + 1.6);
      if (edge(x0, q) < 0.3 || edge(x1, q + 12) < 0.3) continue;                                      // a side route leaves here
      var y0 = base(x0, q), y1 = base(x1, q + 12);
      nets.push({ x: (x0 + x1) / 2, y: (y0 + y1) / 2 + 0.75, z: -q - 6, rx: Math.atan((y1 - y0) / 12), ry: -Math.atan((x1 - x0) / 12) });
    }
    var ng = new T.PlaneGeometry(12.2, 1.3); ng.rotateY(Math.PI / 2);
    var nm = new T.MeshLambertMaterial({ map: tex(128, 32, function (g) { g.clearRect(0, 0, 128, 32); g.fillStyle = 'rgba(240,110,30,0.32)'; g.fillRect(0, 0, 128, 32); g.strokeStyle = '#f26a1b'; g.lineWidth = 1.6; for (var a = -32; a < 160; a += 8) { g.beginPath(); g.moveTo(a, 0); g.lineTo(a + 32, 32); g.moveTo(a + 32, 0); g.lineTo(a, 32); g.stroke(); } g.fillStyle = '#f26a1b'; g.fillRect(0, 0, 128, 3); g.fillRect(0, 29, 128, 3); }), transparent: true, side: T.DoubleSide, emissive: MT ? 0x000000 : 0x3a1a08, depthWrite: false });
    for (var a = 0; a < LEN; a += 300) batch(ng, nm, nets.filter(function (o) { return -o.z >= a && -o.z < a + 300; }), a - 40, a + 340);
    // What runs overhead. Verbier: a chairlift. Aspen: a gondola with silver cabins. Snowbird: the big tram, one red car and one blue, high over the canyon. Tokyo: none.
    var OFF = CANYON ? 27 : -66, GAP = CANYON ? 480 : 90, HT = 14, CS = CANYON ? 720 : 32, SPD = CANYON ? 9 : 2.4, ROD = CANYON ? 3.4 : REG === 1 ? 1.8 : 2.6, tops = [], masts = [], arms = [], steel = lam(MT ? 0x6f7a86 : 0x3a4658);
    for (i = 0; i * GAP <= LEN + GAP; i++) { q = Math.min(i * GAP, LEN - 4); var tx = cx(q) + OFF, ty = base(tx, q), top = CANYON ? samp(Hs, q) + 46 : ty + HT; tops.push(top); masts.push({ x: tx, y: (ty + top) / 2 - 1, z: -q, sy: top - ty + 2, sx: CANYON ? 2.6 : 1, sz: CANYON ? 2.6 : 1 }); arms.push({ x: tx, y: top, z: -q, sx: CANYON ? 9 : 5.6, sy: 0.35, sz: 0.5 }); }
    function cableY(q) { var u = clamp(q / GAP, 0, tops.length - 1.001), k = Math.floor(u), t = u - k; return lerp(tops[k], tops[k + 1], t) - (CANYON ? 9 : 1.6) * 4 * t * (1 - t); }   // it sags between the masts
    var W2 = CANYON ? 3.6 : 2.4;
    batch(new T.CylinderGeometry(0.32, 0.42, 1, 8), steel, masts, -1e9, 1e9); batch(boxGeo, steel, arms, -1e9, 1e9);
    [-W2, W2].forEach(function (d) { var pts = []; for (q = 0; q <= LEN - 10; q += 10) pts.push(new T.Vector3(cx(q) + OFF + d, cableY(q), -q)); var l = new T.Line(new T.BufferGeometry().setFromPoints(pts), new T.LineBasicMaterial({ color: MT ? 0x3c4650 : 0x8a98ac })); l.frustumCulled = false; scene.add(l); });
    var NH = CANYON ? 5 : 20, carGeo = CANYON ? new T.BoxGeometry(3.2, 3, 5) : REG === 1 ? new T.BoxGeometry(1.7, 1.9, 1.7) : new T.BoxGeometry(2.1, 0.9, 0.7), rodGeo = new T.CylinderGeometry(CANYON ? 0.12 : 0.05, CANYON ? 0.12 : 0.05, ROD, 5);
    var cars = [CANYON ? 0xc8302a : REG === 1 ? 0xc9d2dc : MT ? 0xc23b34 : 0x8a2f2a, CANYON ? 0x2a5fc0 : REG === 1 ? 0xc9d2dc : MT ? 0xc23b34 : 0x8a2f2a].map(function (c) { var m = new T.InstancedMesh(carGeo, lam(c), NH); m.frustumCulled = false; scene.add(m); return m; });
    var rod = new T.InstancedMesh(rodGeo, steel, NH * 2); rod.frustumCulled = false; scene.add(rod);
    liftStep = function () {
      var n = 0, from = CANYON ? 0 : Math.floor((s - 150) / CS) * CS;
      for (var side = 0; side < 2; side++) { var dir = side ? 1 : -1, mv = (clock * SPD) % CS;
        for (var k = 0; k < NH; k++, n++) { var q = clamp(from + k * CS + dir * mv, 0, LEN - 12), px = cx(q) + OFF + dir * W2, py = cableY(q);
          dummy.rotation.set(0, 0, 0); dummy.scale.set(1, 1, 1); dummy.position.set(px, py - ROD / 2, -q); dummy.updateMatrix(); rod.setMatrixAt(n, dummy.matrix);
          dummy.position.set(px, py - ROD - (CANYON ? 1.5 : REG === 1 ? 0.9 : 0.3), -q); dummy.updateMatrix(); cars[side].setMatrixAt(k, dummy.matrix); } cars[side].instanceMatrix.needsUpdate = true; }
      rod.instanceMatrix.needsUpdate = true;
    };
  })();
  // Verbier: a village church with a steeple, below the last pitch.
  if (!MT && !TOKYO && !BARE) (function () { var q = 2500, x = cx(q) - samp(Wd, q) - 30, y = base(x, q) - 1, g = new T.Group(), wall = lam(0xd9d2c4), roof = lam(0x4a3428); g.position.set(x, y, -q);
    part(new T.BoxGeometry(8, 7, 14), wall, 0, 3.5, 0, g); var r = part(new T.CylinderGeometry(0.1, 5.8, 4, 4), roof, 0, 9, 0, g); r.rotation.y = Math.PI / 4; r.scale.z = 1.8; part(new T.BoxGeometry(4, 16, 4), wall, 0, 8, -9, g); var sp = part(new T.ConeGeometry(3.2, 9, 4), roof, 0, 20.5, -9, g); sp.rotation.y = Math.PI / 4;
    part(new T.BoxGeometry(1.2, 2.4, 0.2), bas(0xffd27a), 0, 12, -6.95, g); part(new T.BoxGeometry(0.2, 2.2, 1.2), bas(0xffd27a), 4.05, 4, 2, g); part(new T.BoxGeometry(0.2, 2.2, 1.2), bas(0xffd27a), 4.05, 4, -2, g); near(casts(g), q - 500, q + 80); })();
  // Sapporo: snow statues at the festival, as tall as houses and lit in color; the red tower with the clock at Odori Park; a pagoda at the finish. Fuji is in the sky.
  if (TOKYO && !BARE) (function () {
    var q, i, n = 0;
    for (q = 1125; q < 1520; q += 56, n++) { var sd = n % 2 ? 1 : -1, x = cx(q) + sd * (samp(Wd, q) + 7), y = base(x, q) - 0.8, g = new T.Group(), col = [0x6fd0ff, 0xff8ad0, 0x9dff9a, 0xffd36a][n % 4]; g.position.set(x, y, -q);
      if (n % 3 === 0) { part(new T.BoxGeometry(9, 6, 6), M.snow, 0, 3, 0, g); part(new T.BoxGeometry(3, 10, 3), M.snow, -3.4, 5, 0, g); part(new T.BoxGeometry(3, 10, 3), M.snow, 3.4, 5, 0, g); part(new T.ConeGeometry(2.3, 3, 4), M.snow, -3.4, 11.5, 0, g).rotation.y = 0.785; part(new T.ConeGeometry(2.3, 3, 4), M.snow, 3.4, 11.5, 0, g).rotation.y = 0.785; part(new T.BoxGeometry(2.2, 3.4, 0.3), bas(col), 0, 1.7, 3.05, g); }   // a snow castle
      else if (n % 3 === 1) { part(ballGeo, M.snow, 0, 3, 0, g).scale.setScalar(3.4); part(ballGeo, M.snow, 0, 7.6, 0, g).scale.setScalar(2.4); part(ballGeo, M.snow, 0, 10.9, 0, g).scale.setScalar(1.6); part(new T.ConeGeometry(0.3, 1.8, 6), M.carrot, 0, 10.9, 1.9, g).rotation.x = Math.PI / 2; part(new T.CylinderGeometry(1.2, 1.2, 1.5, 10), M.dark, 0, 12.7, 0, g); }   // a snowman three floors high
      else { part(new T.SphereGeometry(5, 14, 8, 0, 6.3, 0, 1.57), M.snow, 0, 0, 0, g); part(new T.BoxGeometry(2.4, 2.6, 0.4), bas(col), 0, 1.3, 4.7, g); part(new T.ConeGeometry(1.1, 5, 5), M.ice, -5.5, 2.5, 1, g); part(new T.ConeGeometry(0.8, 3.6, 5), M.ice, 5.3, 1.8, 1.5, g); }   // a snow dome with ice spires
      part(new T.SphereGeometry(7, 10, 8), bas(col, { transparent: true, opacity: 0.1, depthWrite: false }), 0, 5, 0, g); near(g, q - 430, q + 60); }
    var liftWas = liftStep; liftStep = function () { liftWas(); };
    // The tower: red and white bands of open lattice, lit from inside.
    (function () { var q = 2930, tw = new T.Mesh(new T.CylinderGeometry(1.5, 16, 120, 4, 1, true), new T.MeshBasicMaterial({ fog: false, transparent: true, side: T.DoubleSide, alphaTest: 0.4, map: tex(128, 512, function (g) { g.clearRect(0, 0, 128, 512); for (var b = 0; b < 8; b++) { g.strokeStyle = b % 2 ? '#fff4e6' : '#ff5a2a'; g.lineWidth = 5; var y0 = b * 64; g.strokeRect(2, y0 + 2, 124, 60); g.beginPath(); g.moveTo(0, y0); g.lineTo(128, y0 + 64); g.moveTo(128, y0); g.lineTo(0, y0 + 64); g.moveTo(64, y0); g.lineTo(64, y0 + 64); g.stroke(); } g.fillStyle = '#ffe9c0'; g.fillRect(0, 196, 128, 22); }) }));
      tw.rotation.y = Math.PI / 4; tw.position.set(cx(2900) + 58, samp(Hs, q) + 54, -q - 70); tw.frustumCulled = false; scene.add(tw); })();
    // A pagoda by the finish.
    (function () { var q = 2850, x = cx(q) - samp(Wd, q) - 13, y = base(x, q) - 1, g = new T.Group(), red = lam(0xb8322a, { emissive: 0x2a0806 }), rf = lam(0x23303c); g.position.set(x, y, -q);
      for (var t = 0; t < 5; t++) { var ww = 7 - t * 1.05; part(new T.BoxGeometry(ww, 3, ww), red, 0, 1.5 + t * 4.2, 0, g); var r = part(new T.ConeGeometry(ww * 1.05, 1.6, 4), rf, 0, 3.8 + t * 4.2, 0, g); r.rotation.y = Math.PI / 4; part(new T.BoxGeometry(ww * 0.5, 1, ww + 0.1), bas(0xffc870), 0, 1.6 + t * 4.2, 0, g); }
      part(new T.CylinderGeometry(0.08, 0.08, 4, 5), bas(0xf2c14e), 0, 23.5, 0, g); near(casts(g), q - 500, q + 80); })();
  })();
  // ================= Surprises =================
  // Nothing here is needed to finish a run. Each one is there to be found.
  var egg = { got: {}, pen: null, surf: false };
  try { egg.surf = localStorage.getItem('nz-powder-surf') === '1'; } catch (e) {}
  // A yeti in the deep snow beside the glades. Ride past his hand.
  var yeti = new T.Group(), yetiArm = new T.Group(), YS = 1612, YX = cx(YS) + samp(Wd, YS) + 5;
  (function () {
    var fur = lam(0xdfe7f1), face = lam(0x6d86a8);
    part(ballGeo, fur, 0, 1.5, 0, yeti).scale.set(1.0, 1.5, 0.9); part(ballGeo, fur, 0, 3.25, 0, yeti).scale.setScalar(0.62); part(ballGeo, face, 0, 3.2, 0.42, yeti).scale.set(0.36, 0.3, 0.25);
    part(ballGeo, M.dark, -0.14, 3.3, 0.6, yeti).scale.setScalar(0.06); part(ballGeo, M.dark, 0.14, 3.3, 0.6, yeti).scale.setScalar(0.06);
    part(ballGeo, fur, -0.5, 0.35, 0.1, yeti).scale.set(0.42, 0.4, 0.55); part(ballGeo, fur, 0.5, 0.35, 0.1, yeti).scale.set(0.42, 0.4, 0.55);
    part(ballGeo, fur, 1.05, 1.9, 0, yeti).scale.set(0.3, 0.95, 0.3);
    yetiArm.position.set(-1.0, 2.6, 0); part(ballGeo, fur, 0, 0.8, 0, yetiArm).scale.set(0.3, 0.95, 0.3); part(ballGeo, face, 0, 1.75, 0, yetiArm).scale.setScalar(0.28); yeti.add(yetiArm);
    yeti.position.set(YX, base(YX, YS) - 0.2, -YS); yeti.rotation.y = -0.9; yeti.scale.setScalar(1.25); near(casts(yeti), YS - 300, YS + 40);
  })();
  // One golden present, in the deep snow on the right, just past the second cabin.
  var GS = 96, GX = cx(GS) + samp(Wd, GS) + 3.5, gold = new T.Group();
  part(boxGeo, new T.MeshLambertMaterial({ color: 0xf2c14e, emissive: 0x7a5a10 }), 0, 0, 0, gold).scale.setScalar(1.5); part(boxGeo, M.red, 0, 0, 0, gold).scale.set(1.56, 1.56, 0.3); part(boxGeo, M.red, 0, 0, 0, gold).scale.set(0.3, 1.56, 1.56);
  part(ballGeo, bas(0xffd766, { transparent: true, opacity: 0.16, depthWrite: false }), 0, 0, 0, gold).scale.setScalar(2.4);
  gold.position.set(GX, base(GX, GS) + 1.7, -GS); near(gold, GS - 120, GS + 30);
  // A penguin on his belly. He races you down the rollers.
  var penguin = new T.Group();
  part(ballGeo, M.dark, 0, 0.32, 0, penguin).scale.set(0.34, 0.3, 0.62); part(ballGeo, M.white, 0, 0.24, 0, penguin).scale.set(0.3, 0.24, 0.56); part(ballGeo, M.dark, 0, 0.5, -0.6, penguin).scale.setScalar(0.22);
  part(new T.ConeGeometry(0.07, 0.24, 6), M.carrot, 0, 0.47, -0.86, penguin).rotation.x = -Math.PI / 2;
  part(ballGeo, M.dark, -0.4, 0.3, 0, penguin).scale.set(0.2, 0.05, 0.34); part(ballGeo, M.dark, 0.4, 0.3, 0, penguin).scale.set(0.2, 0.05, 0.34); part(ballGeo, M.carrot, 0, 0.2, 0.62, penguin).scale.set(0.22, 0.05, 0.16);
  penguin.scale.setScalar(1.5); penguin.visible = false; scene.add(casts(penguin));
  // A sleigh that crosses the moon now and then, and the odd shooting star.
  var skySleigh = new T.Group(), star = new T.Mesh(new T.PlaneGeometry(150, 2.5), bas(0xffffff, { fog: false, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide }));
  (function () {
    var ink = bas(0x060b16, { fog: false });
    part(boxGeo, ink, 0, 0, 0, skySleigh).scale.set(26, 9, 1); part(boxGeo, ink, -9, 8, 0, skySleigh).scale.set(7, 9, 1); part(boxGeo, ink, 2, -6, 0, skySleigh).scale.set(34, 1.6, 1);
    for (var i = 0; i < 4; i++) { var rx = 30 + i * 17, ry = 3 + i * 2.5; part(boxGeo, ink, rx, ry, 0, skySleigh).scale.set(10, 5, 1); part(boxGeo, ink, rx + 6, ry + 5, 0, skySleigh).scale.set(4, 5, 1); part(boxGeo, ink, rx - 3, ry - 5, 0, skySleigh).scale.set(1.3, 6, 1); part(boxGeo, ink, rx + 3, ry - 5, 0, skySleigh).scale.set(1.3, 6, 1); }
    skySleigh.rotation.z = 0.1; back.add(skySleigh); star.rotation.z = -0.5; back.add(star);
  })();
  function surfLook() { deckG.scale.set(egg.surf ? 1.35 : 1, 1, egg.surf ? 1.5 : 1); deckMat.color.setHex(egg.surf ? 0xffe9a8 : 0xffffff); }
  function eggOnce(key, pts, big, small, fire) {              // each surprise pays once a run
    if (egg.got[key]) return false; egg.got[key] = 1; score += pts * (santa > 0 ? 2 : 1); toast(big, small, 'gold'); S.santa(); if (fire) for (var i = 0; i < 3; i++) burst(x + (i - 1) * 9, y + 12 + i * 3, -s - 30); return true;
  }
  function eggs(dt) {
    var kmh = sp * 3.6;
    if (grounded && kmh > 125) eggOnce('fast', 500, 'Faster than Rudolph', Math.round(kmh) + ' km/h');
    if (Math.abs(s - GS) < 3 && Math.abs(x - GX) < 3 && !egg.got.gold) { eggOnce('gold', 5000, 'The golden present', '+5,000', true); gold.visible = false; }
    if (Math.abs(s - YS) < 4 && Math.abs(x - YX) < 5 && tumble <= 0) eggOnce('yeti', 2500, 'Yeti high five', '+2,500', true);
    if (!grounded && !rail && tumble <= 0) for (var i = 0; i < solids.length; i++) { var o = solids[i]; if (o.kind === 'snowman' && !o.hop && Math.abs(o.s - s) < v * dt + 0.6 && Math.abs(o.x - x) < 1.4 && y - o.y > 2.6) { o.hop = 1; addTrick(airTricks, 'hop', 'Snowman Hop', 800); } }
    // the penguin: he sets off when you reach the rollers, and the first to the big drop wins
    var P = egg.pen;
    if (!P && !egg.got.pen && PIPE && s > PIPE.s0 - 45 && s < PIPE.s0 - 10) { P = egg.pen = { s: s + 10, v: Math.min(22, sp), off: -(samp(Wd, s) - 2.5) }; penguin.visible = true; toast('A penguin wants a race', 'First to the end of the pipe', 'hint'); }
    if (P) {
      P.v += (20.3 - P.v) * Math.min(1, dt * 0.6); P.s += P.v * dt; var px = cx(P.s) + P.off; penguin.position.set(px, base(px, P.s), -P.s); penguin.rotation.x = Math.atan((base(px, P.s + 0.6) - base(px, P.s - 0.6)) / 1.2); penguin.rotation.z = Math.sin(clock * 9) * 0.12;
      if (Math.max(s, P.s) >= PIPE.s1 + 40) { egg.got.pen = 1; egg.pen = null; if (s >= P.s) { score += 2000; toast('You beat the penguin', '+2,000', 'gold'); S.bank(); } else toast('The penguin wins', 'He has done this before', 'bad'); }
    } else if (penguin.visible && (penguin.position.z < -s - 300 || -penguin.position.z < s - 40 || state !== 'play')) penguin.visible = false;
    else if (penguin.visible) { var ps = -penguin.position.z + 21 * dt, px2 = penguin.position.x; penguin.position.set(px2, base(px2, ps), -ps); }
  }
  // The rider: Santa on a snowboard. He is built from joints, so knees and arms bend with the ride.
  var rider = new T.Group(), spin = new T.Group(), body = new T.Group(), deckG = new T.Group(); scene.add(rider); rider.add(spin); spin.add(body); spin.add(deckG);
  spin.rotation.order = 'YXZ';
  var deckTex = tex(32, 128, function (g) { g.fillStyle = '#3b9eda'; g.fillRect(0, 0, 32, 128); g.fillStyle = '#f2c14e'; g.fillRect(13, 0, 6, 128); g.fillStyle = '#fff'; g.fillRect(0, 58, 32, 12); });
  var deckMat = new T.MeshLambertMaterial({ map: deckTex });
  part(new T.BoxGeometry(0.3, 0.035, 1.3), deckMat, 0, 0.03, 0, deckG);
  part(new T.CylinderGeometry(0.15, 0.15, 0.035, 14), M.blue, 0, 0.045, -0.66, deckG).rotation.x = 0.2; part(new T.CylinderGeometry(0.15, 0.15, 0.035, 14), M.blue, 0, 0.045, 0.66, deckG).rotation.x = -0.2;
  part(new T.BoxGeometry(0.27, 0.06, 0.15), M.dark, 0, 0.07, -0.27, deckG); part(new T.BoxGeometry(0.27, 0.06, 0.15), M.dark, 0, 0.07, 0.27, deckG);
  // Skis in place of the board: the rider's choice, kept on the device. On skis the body turns to face down the hill.
  var SKI = false; try { SKI = /[?&]ski=1/.test(location.search) || (!/[?&]ski=0/.test(location.search) && localStorage.getItem('nz-powder-ski') === '1'); } catch (e) {}
  var boardParts = deckG.children.slice(), skiParts = [], skiG = [], splitK = 0, splitWas = 'u', skiMat = new T.MeshLambertMaterial({ color: 0xf2c14e, emissive: 0x3a2c10 });
  [-1, 1].forEach(function (sd) {
    var sg = new T.Group(); deckG.add(sg); skiG.push(sg);       // each ski in its own group, so the two can part in a Spread Eagle or a Daffy
    skiParts.push(part(new T.BoxGeometry(0.09, 0.022, 1.7), skiMat, sd * 0.13, 0.025, 0.05, sg));
    var tip = part(new T.BoxGeometry(0.09, 0.022, 0.22), skiMat, sd * 0.13, 0.062, -0.9, sg); tip.rotation.x = 0.42; skiParts.push(tip);
    skiParts.push(part(new T.BoxGeometry(0.11, 0.06, 0.3), M.dark, sd * 0.13, 0.06, 0, sg));
  });
  function toB(v) { var a = v.x; v.x = -v.z; v.z = a; return v; }       // a point in the board's frame, as the turned body sees it
  var BQ = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), Math.PI / 2), BQi = BQ.clone().inverse ? BQ.clone().inverse() : BQ.clone().conjugate(), _qs = new T.Quaternion();
  function gearLook() { boardParts.forEach(function (o) { o.visible = !SKI; }); skiParts.forEach(function (o) { o.visible = SKI; }); body.rotation.y = SKI ? Math.PI / 2 : 0; if (typeof arms !== 'undefined') arms.forEach(function (A) { A.pole.visible = A.bask.visible = SKI; }); if (typeof trkMesh !== 'undefined') { trkMesh.material.map = SKI ? trkTexS : null; trkMesh.material.needsUpdate = true; } }
  function setGear(b) { SKI = !!b; try { localStorage.setItem('nz-powder-ski', SKI ? '1' : '0'); } catch (e) {} gearLook(); wheel(); if (typeof netSend === 'function') netSend({ t: 'me', r: riderI, k: SKI ? 1 : 0 }); var bs = el('gear'); if (bs) [].forEach.call(bs.children, function (x, j) { x.className = j === (SKI ? 1 : 0) ? 'on' : ''; }); }
  // He faces +x (the toe edge); the nose of the board is -z, down the hill.
  var UP = new T.Vector3(0, 1, 0);
  function bone(m, r, geo) { var o = new T.Mesh(geo || limbGeo, m); o.scale.set(r, 1, r); body.add(o); return o; }
  function ball(m, r, sx, sy, sz) { var o = new T.Mesh(jointGeo, m); o.scale.set(r * (sx || 1), r * (sy || 1), r * (sz || 1)); body.add(o); return o; }
  var limbGeo = new T.CylinderGeometry(1, 1, 1, 12), jointGeo = new T.SphereGeometry(1, 22, 16);
  var thighGeo = new T.CylinderGeometry(0.82, 1.12, 1, 12), shinGeo = new T.CylinderGeometry(0.8, 1.05, 1, 12), upGeo = new T.CylinderGeometry(0.86, 1.08, 1, 12), foreGeo = new T.CylinderGeometry(0.82, 1, 1, 12);   // limbs taper toward knee, ankle, elbow, wrist
  // The riders carry a little light of their own, so faces and colors read at night with the moon behind them.
  function rm(c, k) { var m = lam(c); m.emissive = new T.Color(c).multiplyScalar(k === undefined ? 0.24 : k); return m; }
  var Q = { red: rm(0xd6453d), white: rm(0xf4f6f8, 0.3), dark: rm(0x1b2230, 0.1), gold: rm(0xf2c14e), skin: rm(0xf0c3a4, 0.3), wood: rm(0x6b4a34), rosy: rm(0xe59a8c, 0.3), lens: rm(0x6fb6e6), green: rm(0x2f9e6b), snow: rm(0xf2f6fb, 0.3), carrot: rm(0xf08a2c, 0.3) };
  function lathe(par, m, pts, x, sx, sz) { var o = part(new T.LatheGeometry(pts.map(function (q) { return new T.Vector2(q[0], q[1]); }), 22), m, x || 0, 0, 0, par); o.scale.set(sx || 1, 1, sz || 1); return o; }
  var legs = [-1, 1].map(function (sd) { return { sd: sd, thigh: bone(Q.red, 0.085, thighGeo), shin: bone(Q.red, 0.075, shinGeo), knee: ball(Q.red, 0.085), boot: ball(Q.dark, 0.09, 1.25, 0.95, 1.1), fur: ball(Q.white, 0.092, 1, 0.5, 1), foot: new T.Vector3(), hip: new T.Vector3(), k: new T.Vector3(), e: new T.Vector3() }; });
  var arms = [-1, 1].map(function (sd) { return { sd: sd, up: bone(Q.red, 0.065, upGeo), fore: bone(Q.red, 0.058, foreGeo), cuff: ball(Q.white, 0.07), sho: ball(Q.red, 0.08), hand: ball(Q.dark, 0.075), sh: new T.Vector3(), to: new T.Vector3(), now: new T.Vector3(0.1, 1, sd * 0.4), k: new T.Vector3(), e: new T.Vector3(), pole: bone(Q.dark, 0.011), bask: ball(Q.dark, 0.05, 1, 0.12, 1), pd: new T.Vector3(-0.5, -0.8, 0), pt: new T.Vector3() }; });
  var torso = new T.Group(); body.add(torso);
  var head = new T.Group(); head.position.set(0.03, 0.72, 0); head.rotation.order = 'YZX'; torso.add(head);
  function skin() { var t = new T.Group(), h = new T.Group(); torso.add(t); head.add(h); return [t, h]; }
  var sk = skin(), tS = sk[0], hS = sk[1];                    // Santa
  lathe(tS, Q.red, [[0.2, -0.05], [0.265, 0], [0.275, 0.1], [0.285, 0.2], [0.28, 0.3], [0.262, 0.4], [0.225, 0.48], [0.17, 0.55], [0.1, 0.6], [0.05, 0.63]], 0.02, 0.95, 1.04);   // the coat, in one smooth piece
  part(jointGeo, Q.white, 0.085, 0.3, 0, tS).scale.set(0.2, 0.3, 0.04);                       // fur down the front of the coat
  part(new T.CylinderGeometry(0.287, 0.289, 0.07, 22), Q.dark, 0.02, 0.17, 0, tS).scale.set(0.95, 1, 1.04); part(new T.BoxGeometry(0.05, 0.1, 0.11), Q.gold, 0.28, 0.17, 0, tS); part(new T.BoxGeometry(0.055, 0.05, 0.06), Q.dark, 0.283, 0.17, 0, tS);
  part(new T.CylinderGeometry(0.272, 0.276, 0.055, 22), Q.white, 0.02, -0.01, 0, tS).scale.set(0.95, 1, 1.04);
  part(new T.CylinderGeometry(0.125, 0.15, 0.07, 14), Q.white, 0.03, 0.6, 0, tS);                  // fur collar
  part(jointGeo, Q.wood, -0.28, 0.36, 0.03, tS).scale.set(0.17, 0.22, 0.19);                       // the sack
  part(new T.CylinderGeometry(0.02, 0.02, 0.3, 6), Q.wood, -0.1, 0.52, 0.03, tS).rotation.z = 1.1;
  part(jointGeo, Q.skin, 0, 0, 0, hS).scale.set(0.15, 0.16, 0.15);
  part(jointGeo, Q.white, -0.04, -0.02, 0, hS).scale.set(0.14, 0.14, 0.158);                        // hair
  [-1, 1].forEach(function (sd) {
    part(jointGeo, Q.skin, 0, 0, sd * 0.15, hS).scale.set(0.03, 0.04, 0.02);                        // ears
    part(jointGeo, Q.dark, 0.135, 0.035, sd * 0.052, hS).scale.set(0.016, 0.02, 0.018);             // eyes
    part(jointGeo, Q.white, 0.138, 0.072, sd * 0.055, hS).scale.set(0.02, 0.014, 0.04);             // brows
    part(jointGeo, Q.rosy, 0.118, -0.02, sd * 0.078, hS).scale.set(0.04, 0.036, 0.04);              // cheeks
    var mo = part(jointGeo, Q.white, 0.15, -0.062, sd * 0.045, hS); mo.scale.set(0.03, 0.026, 0.058); mo.rotation.x = sd * 0.35;   // mustache
    part(jointGeo, Q.white, 0.05, -0.07, sd * 0.11, hS).scale.set(0.07, 0.11, 0.055);               // beard, at the sides
  });
  part(jointGeo, Q.rosy, 0.153, -0.012, 0, hS).scale.set(0.034, 0.032, 0.034);                      // nose
  part(jointGeo, Q.white, 0.085, -0.12, 0, hS).scale.set(0.085, 0.1, 0.125);                        // beard
  part(jointGeo, Q.white, 0.11, -0.21, 0, hS).scale.set(0.075, 0.1, 0.095);
  part(jointGeo, Q.white, 0.125, -0.29, 0, hS).scale.set(0.05, 0.07, 0.06);
  part(new T.CylinderGeometry(0.16, 0.168, 0.075, 16), Q.white, 0, 0.105, 0, hS);                   // hat: fur band, a cone that flops over, a bobble
  part(new T.CylinderGeometry(0.085, 0.155, 0.2, 14), Q.red, -0.01, 0.24, 0, hS).rotation.z = 0.15;
  part(new T.ConeGeometry(0.086, 0.26, 12), Q.red, -0.12, 0.36, 0, hS).rotation.z = 1.25;
  part(jointGeo, Q.white, -0.25, 0.39, 0, hS).scale.setScalar(0.06);
  part(new T.CylinderGeometry(0.172, 0.172, 0.035, 16), Q.dark, 0, 0.125, 0, hS);                   // goggles, pushed up on the hat
  part(new T.BoxGeometry(0.05, 0.075, 0.23), Q.dark, 0.15, 0.135, 0, hS); part(new T.BoxGeometry(0.02, 0.055, 0.2), Q.lens, 0.172, 0.135, 0, hS);
  // The other riders use the same joints with their own coats, heads and limbs.
  function P(par, m, x, y, z, sx, sy, sz) { var o = part(jointGeo, m, x, y, z, par); o.scale.set(sx, sy === undefined ? sx : sy, sz === undefined ? sx : sz); return o; }
  function C(par, m, rt, rb, h, x, y, z, n) { return part(new T.CylinderGeometry(rt, rb, h, n || 14), m, x, y, z, par); }
  var X = { fur: rm(0x7a583f), fur2: rm(0xa5825f), hide: rm(0xb7a595), bone: rm(0xe6dcc4), hair: rm(0xa8501f), glow: bas(0xffd23a), lip: rm(0xc2273a),
    stripe: new T.MeshLambertMaterial({ map: tex(8, 32, function (g) { g.fillStyle = '#f4f6f8'; g.fillRect(0, 0, 8, 32); g.fillStyle = '#d6453d'; for (var i = 0; i < 4; i++) g.fillRect(0, i * 8, 8, 4); }) }) }; X.stripe.emissive = new T.Color(0x3a3a3a); X.stripe.emissiveMap = X.stripe.map;
  // Holly, an elf from the workshop
  sk = skin(); var tE = sk[0], hE = sk[1];
  lathe(tE, Q.skin, [[0.13, -0.02], [0.16, 0.05], [0.15, 0.13], [0.125, 0.2], [0.122, 0.26], [0.14, 0.33], [0.16, 0.41], [0.155, 0.48], [0.12, 0.54], [0.06, 0.59]], 0.01, 0.82, 1);   // Holly: a short festive two-piece, bare at the waist
  P(tE, Q.green, 0.01, 0, 0, 0.14, 0.1, 0.17);
  lathe(tE, Q.green, [[0.255, -0.1], [0.245, -0.07], [0.2, 0.03], [0.168, 0.13]], 0.01, 0.84, 1.02); part(new T.CylinderGeometry(0.256, 0.262, 0.04, 22), Q.white, 0.01, -0.105, 0, tE).scale.set(0.84, 1, 1.02);
  part(new T.CylinderGeometry(0.168, 0.172, 0.04, 20), Q.red, 0.01, 0.13, 0, tE).scale.x = 0.84; part(new T.BoxGeometry(0.025, 0.055, 0.065), Q.gold, 0.152, 0.13, 0, tE);
  lathe(tE, Q.green, [[0.15, 0.32], [0.17, 0.4], [0.166, 0.46], [0.158, 0.49]], 0.012, 0.86, 1.02); part(new T.CylinderGeometry(0.152, 0.148, 0.035, 20), Q.white, 0.012, 0.315, 0, tE).scale.x = 0.86; part(new T.CylinderGeometry(0.16, 0.162, 0.035, 20), Q.white, 0.012, 0.495, 0, tE).scale.x = 0.86;
  C(tE, Q.skin, 0.045, 0.05, 0.12, 0.03, 0.62, 0, 12); C(tE, Q.red, 0.05, 0.052, 0.025, 0.03, 0.615, 0, 12); P(tE, Q.gold, 0.08, 0.6, 0, 0.018);
  P(hE, Q.skin, 0, 0, 0, 0.135, 0.15, 0.135); P(hE, X.hair, -0.03, 0.01, 0, 0.14, 0.155, 0.15); P(hE, Q.skin, 0.137, -0.012, 0, 0.018); P(hE, X.lip, 0.124, -0.066, 0, 0.02, 0.014, 0.036);
  P(hE, X.hair, -0.16, -0.04, 0, 0.07); P(hE, X.hair, -0.2, -0.16, 0, 0.06, 0.1, 0.06); P(hE, X.hair, -0.21, -0.3, 0, 0.045, 0.09, 0.045); P(hE, Q.red, -0.13, 0, 0, 0.045);
  [-1, 1].forEach(function (sd) {
    P(hE, Q.dark, 0.122, 0.03, sd * 0.05, 0.016, 0.025, 0.018); P(hE, Q.dark, 0.122, 0.06, sd * 0.054, 0.012, 0.008, 0.03); P(hE, Q.rosy, 0.105, -0.025, sd * 0.072, 0.032);
    P(hE, X.hair, 0.03, -0.03, sd * 0.125, 0.06, 0.13, 0.04);
    var ear = part(new T.ConeGeometry(0.03, 0.13, 6), Q.skin, -0.01, 0.045, sd * 0.165, hE); ear.rotation.x = sd * 1.05;
  });
  C(hE, Q.red, 0.142, 0.148, 0.05, 0, 0.1, 0); C(hE, Q.green, 0.07, 0.138, 0.17, -0.01, 0.2, 0).rotation.z = 0.15; part(new T.ConeGeometry(0.071, 0.24, 12), Q.green, -0.1, 0.31, 0, hE).rotation.z = 1.25; P(hE, Q.gold, -0.22, 0.335, 0, 0.04);
  // Krampus, the old grouch of the Alps
  sk = skin(); var tK = sk[0], hK = sk[1];
  lathe(tK, X.fur, [[0.19, -0.05], [0.235, 0.02], [0.25, 0.15], [0.265, 0.3], [0.27, 0.42], [0.24, 0.5], [0.17, 0.57], [0.08, 0.62]], 0.02, 0.92, 1.06); P(tK, X.fur2, 0.13, 0.33, 0, 0.14, 0.2, 0.16);
  part(new T.CylinderGeometry(0.262, 0.255, 0.06, 22), Q.red, 0.02, 0.13, 0, tK).scale.set(0.93, 1, 1.07); P(tK, Q.gold, 0.26, 0.07, 0.09, 0.05); P(tK, Q.dark, 0.26, 0.025, 0.09, 0.018);
  C(tK, Q.wood, 0.14, 0.11, 0.32, -0.3, 0.42, 0, 14); C(tK, Q.dark, 0.145, 0.145, 0.03, -0.3, 0.57, 0, 14);
  P(hK, X.fur, 0, 0, 0, 0.155, 0.16, 0.15); P(hK, X.hide, 0.06, -0.01, 0, 0.11, 0.125, 0.115); P(hK, Q.dark, 0.165, -0.025, 0, 0.03, 0.024, 0.036); P(hK, X.lip, 0.165, -0.125, 0.01, 0.02, 0.065, 0.026);
  part(new T.ConeGeometry(0.06, 0.2, 6), X.fur, 0.1, -0.2, 0, hK).rotation.z = Math.PI;
  [-1, 1].forEach(function (sd) {
    P(hK, X.glow, 0.152, 0.032, sd * 0.055, 0.022); P(hK, Q.dark, 0.171, 0.032, sd * 0.055, 0.006, 0.018, 0.006);
    var br = part(new T.BoxGeometry(0.03, 0.022, 0.085), Q.dark, 0.155, 0.072, sd * 0.055, hK); br.rotation.x = -sd * 0.55;
    part(new T.ConeGeometry(0.012, 0.055, 5), Q.white, 0.15, -0.065, sd * 0.04, hK);
    var e2 = part(new T.ConeGeometry(0.035, 0.13, 5), X.fur, -0.02, 0.02, sd * 0.17, hK); e2.rotation.x = sd * 1.4;
    var h1 = C(hK, X.bone, 0.024, 0.042, 0.17, -0.02, 0.2, sd * 0.1, 8); h1.rotation.x = sd * 0.5;
    var h2 = part(new T.ConeGeometry(0.025, 0.2, 8), X.bone, -0.075, 0.335, sd * 0.165, hK); h2.rotation.set(sd * 0.35, 0, 0.95);
  });
  // Frostwick, a snowman who came down from the garden
  sk = skin(); var tW = sk[0], hW = sk[1];
  P(tW, Q.snow, 0, 0.3, 0, 0.24, 0.23, 0.25); P(tW, Q.dark, 0.235, 0.36, 0, 0.026); P(tW, Q.dark, 0.24, 0.26, 0, 0.026);
  C(tW, Q.red, 0.13, 0.16, 0.075, 0.01, 0.535, 0); part(new T.BoxGeometry(0.04, 0.22, 0.085), Q.red, 0.13, 0.42, 0.12, tW).rotation.x = 0.15; part(new T.BoxGeometry(0.042, 0.04, 0.087), Q.green, 0.13, 0.34, 0.132, tW).rotation.x = 0.15;
  P(hW, Q.snow, 0, 0, 0, 0.165); part(new T.ConeGeometry(0.032, 0.17, 8), Q.carrot, 0.22, -0.005, 0, hW).rotation.z = -Math.PI / 2;
  P(hW, Q.dark, 0.142, 0.055, 0.058, 0.023); P(hW, Q.dark, 0.142, 0.055, -0.058, 0.023);
  for (i = -2; i <= 2; i++) P(hW, Q.dark, 0.148 - Math.abs(i) * 0.006, -0.08 + i * i * 0.008, i * 0.033, 0.013);
  C(hW, Q.dark, 0.175, 0.175, 0.022, 0, 0.13, 0, 16); C(hW, Q.dark, 0.11, 0.118, 0.2, 0, 0.24, 0, 16); C(hW, Q.red, 0.121, 0.122, 0.045, 0, 0.165, 0, 16);
  var blob = part(jointGeo, Q.snow, 0, 0.3, 0, body);            // his lower ball: it squashes when he crouches
  var RIDERS = [
    { n: 'Santa', model: { file: 'santa', B: [[-0.0307, 0.6861, -0.0], [-0.0307, 1.2598, -0.0], [-0.0307, 0.6861, -0.1093], [-0.0307, 0.4061, -0.1093], [-0.0307, 0.1534, -0.1093], [-0.0307, 0.6861, 0.1093], [-0.0307, 0.4061, 0.1093], [-0.0307, 0.1534, 0.1093], [-0.0307, 1.1983, -0.28], [-0.0307, 1.1983, -0.3893], [-0.0307, 1.1983, -0.6147], [-0.0307, 1.1983, 0.28], [-0.0307, 1.1983, 0.3893], [-0.0307, 1.1983, 0.6147], [-0.0307, 0.9661, -0.0], [-0.0307, 0.6861, -0.0], [-0.0307, 1.1983, -0.7649], [-0.0307, 1.1983, 0.7649]] }, t: tS, h: hS, k: 1.15, leg: Q.red, lr: 1, boot: Q.dark, fur: Q.white, arm: Q.red, ar: 1, cuff: Q.white, hand: Q.dark, shW: 0.21 },
    { n: 'Holly', model: { file: 'holly', k: 1.05, B: [[0.0269, 0.9608, -0.0], [0.0269, 1.3639, -0.0], [0.0269, 0.9608, -0.0974], [0.0269, 0.5375, -0.0974], [0.0269, 0.1008, -0.0974], [0.0269, 0.9608, 0.0974], [0.0269, 0.5375, 0.0974], [0.0269, 0.1008, 0.0974], [0.0269, 1.3236, -0.1512], [0.0269, 1.3236, -0.3762], [0.0269, 1.3236, -0.6383], [0.0269, 1.3236, 0.1512], [0.0269, 1.3236, 0.3762], [0.0269, 1.3236, 0.6383], [0.0269, 1.1556, -0.0], [0.0269, 0.9608, -0.0], [0.0269, 1.3236, -0.7323], [0.0269, 1.3236, 0.7323]] }, t: tE, h: hE, k: 1.1, leg: Q.skin, leg2: X.stripe, lr: 0.78, boot: Q.green, fur: Q.white, arm: Q.skin, arm2: Q.red, ar: 0.74, cuff: Q.white, hand: Q.red, shW: 0.19 },
    { n: 'Krampus', model: { file: 'krampus', k: 1.0, B: [[0.2128, 0.7828, -0.0], [0.2128, 1.3073, -0.0], [0.2128, 0.7828, -0.1216], [0.2128, 0.4483, -0.1216], [0.2128, 0.1671, -0.1216], [0.2128, 0.7828, 0.1216], [0.2128, 0.4483, 0.1216], [0.2128, 0.1671, 0.1216], [0.2128, 1.2312, -0.2128], [0.2128, 1.2312, -0.4637], [0.2128, 1.2312, -0.7449], [0.2128, 1.2312, 0.2128], [0.2128, 1.2312, 0.4637], [0.2128, 1.2312, 0.7449], [0.2128, 1.1172, -0.0], [0.2128, 0.7828, -0.0], [0.2128, 1.2312, -0.8437], [0.2128, 1.2312, 0.8437]] }, t: tK, h: hK, k: 1.22, leg: X.fur, lr: 1.1, boot: Q.dark, fur: X.fur2, arm: X.fur, ar: 1.12, cuff: X.fur2, hand: Q.dark, shW: 0.25 },
    { n: 'Frostwick', model: { file: 'frostwick', k: 1.0, B: [[-0.0703, 0.4532, -0.0], [-0.0703, 1.0789, -0.0], [-0.0703, 0.4532, -0.1125], [-0.0703, 0.2775, -0.1125], [-0.0703, 0.172, -0.1125], [-0.0703, 0.4532, 0.1125], [-0.0703, 0.2775, 0.1125], [-0.0703, 0.172, 0.1125], [-0.0703, 1.0367, -0.2953], [-0.0703, 1.0367, -0.4288], [-0.0703, 1.0367, -0.6186], [-0.0703, 1.0367, 0.2953], [-0.0703, 1.0367, 0.4288], [-0.0703, 1.0367, 0.6186], [-0.0703, 0.7625, -0.0], [-0.0703, 0.4532, -0.0], [-0.0703, 1.0367, -0.7452], [-0.0703, 1.0367, 0.7452]] }, t: tW, h: hW, k: 1.12, leg: Q.snow, lr: 1, boot: Q.dark, fur: Q.snow, arm: Q.wood, ar: 0.36, cuff: null, hand: Q.red, shW: 0.22, blob: 1 }
  ], riderI = 0, RD = RIDERS[0], DIM0 = { l1: 0.44, l2: 0.44, hipW: 0.1, shX: 0.02, shY: 0.5, shW: 0.21, a1: 0.3, a2: 0.29, nX: 0.03, nY: 0.72, legK: 0.76 }, DM = DIM0, PICK = 2;   // PICK: how many riders the start screen offers
  try { riderI = clamp(parseInt(localStorage.getItem('nz-powder-rider'), 10) || 0, 0, unlocked() - 1); } catch (e) {}
  function setRider(i) {
    riderI = i; RD = RIDERS[i]; var md = !!RD.mesh; RIDERS.forEach(function (r) { r.t.visible = r.h.visible = r === RD && !md; if (r.mesh) r.mesh.visible = r === RD; });
    DM = md ? RD.dim : DIM0; if (!md) DM.shW = RD.shW; head.position.set(DM.nX, DM.nY, 0); spin.scale.setScalar(md && RD.model.k || RD.k); blob.visible = !!RD.blob;
    legs.forEach(function (L) { L.thigh.material = RD.leg; L.shin.material = L.knee.material = RD.leg2 || RD.leg; L.boot.material = RD.boot; L.fur.material = RD.fur; L.thigh.scale.x = L.thigh.scale.z = 0.085 * RD.lr; L.shin.scale.x = L.shin.scale.z = 0.075 * RD.lr; L.knee.scale.setScalar(0.085 * RD.lr); L.thigh.visible = L.shin.visible = L.knee.visible = L.fur.visible = L.boot.visible = !RD.blob; });
    arms.forEach(function (A) { A.up.material = RD.arm; A.fore.material = RD.arm2 || RD.arm; A.cuff.visible = !!RD.cuff; if (RD.cuff) A.cuff.material = RD.cuff; A.hand.material = RD.hand; A.sho.material = RD.arm; A.sho.scale.setScalar(Math.max(0.03, 0.082 * RD.ar)); A.up.scale.x = A.up.scale.z = 0.065 * RD.ar; A.fore.scale.x = A.fore.scale.z = 0.058 * RD.ar; A.cuff.scale.setScalar(0.07 * Math.max(0.8, RD.ar)); });
    if (md) { legs.forEach(function (L) { L.thigh.visible = L.shin.visible = L.knee.visible = L.fur.visible = L.boot.visible = false; }); blob.visible = false; }
    arms.forEach(function (A) { A.up.visible = A.fore.visible = A.hand.visible = A.sho.visible = !md; if (md) A.cuff.visible = false; });
    try { localStorage.setItem('nz-powder-rider', String(i)); } catch (e) {}
    if (typeof netSend === 'function' && !baking) netSend({ t: 'me', r: i, k: SKI ? 1 : 0 });
    var bs = el('riders'); if (bs) [].forEach.call(bs.children, function (b, j) { b.className = j === i ? 'on' : ''; });
  }
  var _u = new T.Vector3(), _p = new T.Vector3(), _e = new T.Vector3(), _m = new T.Vector3(), KNEE = new T.Vector3(1, 0.25, 0), ELBOW = new T.Vector3(-0.5, -1, 0);
  function stretch(o, a, b) { _m.subVectors(b, a); var l = _m.length() || 0.001; o.position.addVectors(a, b).multiplyScalar(0.5); o.scale.y = l; o.quaternion.setFromUnitVectors(UP, _m.multiplyScalar(1 / l)); }
  function limb(s1, s2, A, B, l1, l2, bend, K) {              // two bones from A toward B, bent to the side "bend"
    _u.subVectors(B, A); var d = Math.max(0.05, _u.length()), m = l1 + l2 - 0.004; _u.multiplyScalar(1 / d); if (d > m) d = m;
    var a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
    _p.copy(bend).addScaledVector(_u, -bend.dot(_u)).normalize(); K.copy(A).addScaledVector(_u, a).addScaledVector(_p, h); _e.copy(A).addScaledVector(_u, d);
    stretch(s1, A, K); stretch(s2, K, _e); return _e;
  }
  // A modeled rider: one skinned mesh, made from a 3D file, bound to the same joints the built riders use.
  // riders/<name>.bin holds positions, normals, uvs, four joint numbers and weights per point, then the triangles.
  var DOWN = new T.Vector3(0, -1, 0), ONE = new T.Vector3(1, 1, 1), _q = new T.Quaternion(), _d = new T.Vector3(), _s = new T.Vector3();
  function loadModel(r) {
    var m = r.model, B = m.B;
    Promise.all([
      fetch('riders/' + m.file + '.bin?v=' + VERSION).then(function (x) { if (!x.ok) throw new Error('no model'); return x.arrayBuffer(); }),
      new Promise(function (ok, no) { new T.TextureLoader().load('riders/' + m.file + '.jpg?v=' + VERSION, ok, undefined, no); })
    ]).then(function (a) {
      var buf = a[0], dv = new DataView(buf), n = dv.getUint32(0, true), ni = dv.getUint32(4, true), o = 8, g = new T.BufferGeometry(), i;
      g.setAttribute('position', new T.BufferAttribute(new Float32Array(buf, o, n * 3), 3)); o += n * 12;
      var n4 = new Int8Array(buf, o, n * 4), n3 = new Int8Array(n * 3); for (i = 0; i < n; i++) { n3[i * 3] = n4[i * 4]; n3[i * 3 + 1] = n4[i * 4 + 1]; n3[i * 3 + 2] = n4[i * 4 + 2]; } o += n * 4;
      g.setAttribute('normal', new T.BufferAttribute(n3, 3, true));
      g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(buf, o, n * 2), 2, true)); o += n * 4;
      g.setAttribute('skinIndex', new T.BufferAttribute(new Uint16Array(new Uint8Array(buf, o, n * 4)), 4)); o += n * 4;
      g.setAttribute('skinWeight', new T.BufferAttribute(new Float32Array(new Uint8Array(buf, o, n * 4)).map(function (v) { return v / 255; }), 4)); o += n * 4;
      g.setIndex(new T.BufferAttribute(new Uint16Array(buf, o, ni), 1));
      var tx = a[1]; tx.flipY = false; tx.anisotropy = 4;
      var mat = new T.MeshLambertMaterial({ map: tx, skinning: true, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.3 });
      var bones = B.map(function () { var b = new T.Bone(); b.matrixAutoUpdate = false; body.add(b); return b; }), inv = B.map(function (p) { return new T.Matrix4().makeTranslation(-p[0], -p[1], -p[2]); });
      var mesh = new T.SkinnedMesh(g, mat); body.add(mesh); mesh.bind(new T.Skeleton(bones, inv), new T.Matrix4()); mesh.frustumCulled = false; mesh.castShadow = true; mesh.visible = false;
      var l1 = B[2][1] - B[3][1], l2 = B[3][1] - B[4][1];
      r.dim = { l1: l1, l2: l2, hipW: Math.abs(B[2][2]), shX: B[8][0] - B[0][0], shY: B[8][1] - B[0][1], shW: Math.abs(B[8][2]), a1: Math.abs(B[9][2] - B[8][2]), a2: Math.abs(B[10][2] - B[9][2]), nX: B[1][0] - B[0][0], nY: B[1][1] - B[0][1], legK: (l1 + l2) * 0.864 };
      fetch('riders/' + m.file + '.dance.bin?v=' + VERSION).then(function (x) { if (!x.ok) throw 0; return x.arrayBuffer(); }).then(function (b) { var h = new Uint32Array(b, 0, 2); r.clip = { n: h[0], fps: h[1], d: new Float32Array(b, 8) }; }).catch(function () {});   // his finish dance, when there is one
      r.mesh = mesh; r.bones = bones; if (RD === r) setRider(riderI);
    }).catch(function () {});                                  // no file, or an old phone: the built rider stays
  }
  var _qp = new T.Quaternion(), _qm = new T.Quaternion(), _v1 = new T.Vector3(), _v2 = new T.Vector3(), XAX = new T.Vector3(1, 0, 0), handCurl = 0.4, CURL = /[?&]curl=-1/.test(location.search) ? -1 : 1;
  function setBone(b, at, q) { b.matrix.compose(at, q, ONE); b.matrixWorldNeedsUpdate = true; }
  function aim(from, to, rest) { _d.subVectors(to, from); var l = _d.length(); if (l < 1e-5) return _q.identity(); return _q.setFromUnitVectors(rest, _d.multiplyScalar(1 / l)); }
  var _c0 = new T.Quaternion(), _c1 = new T.Quaternion();
  function clipPose(r, t) {                                    // plays the dance clip: each joint gets its move from the rest place
    var c = r.clip, B = r.model.B, f = (t * c.fps) % (c.n - 1), i0 = Math.floor(f), u = f - i0, d = c.d, g, a, b;
    for (g = 0; g < 18; g++) { a = (i0 * 18 + g) * 7; b = a + 126; _c0.set(d[a], d[a + 1], d[a + 2], d[a + 3]); _c1.set(d[b], d[b + 1], d[b + 2], d[b + 3]); _c0.slerp(_c1, u);
      _v1.set(B[g][0], B[g][1], B[g][2]).applyQuaternion(_c0); _v1.x += lerp(d[a + 4], d[b + 4], u); _v1.y += lerp(d[a + 5], d[b + 5], u); _v1.z += lerp(d[a + 6], d[b + 6], u); setBone(r.bones[g], _v1, _c0); }
  }
  function rig(r) {
    var b = r.bones, i, ext = b.length > 17, B = r.model.B;
    if (ext) {                                                  // a rigged model: the bend, twist and lean are spread over pelvis, mid spine and chest
      _qp.set(0, 0, 0, 1).slerp(torso.quaternion, 0.3); setBone(b[0], torso.position, _qp);
      _v1.set(B[14][0] - B[0][0], B[14][1] - B[0][1], B[14][2] - B[0][2]); _v2.copy(_v1).applyQuaternion(_qp); _v1.applyQuaternion(torso.quaternion).add(_v2).multiplyScalar(0.5).add(torso.position);
      _qm.set(0, 0, 0, 1).slerp(torso.quaternion, 0.68); setBone(b[14], _v1, _qm); setBone(b[15], torso.position, torso.quaternion);
    } else setBone(b[0], torso.position, torso.quaternion);
    _s.copy(head.position).applyQuaternion(torso.quaternion).add(torso.position); _q.multiplyQuaternions(torso.quaternion, head.quaternion); setBone(b[1], _s, _q);
    for (i = 0; i < 2; i++) {
      var L = legs[i], A = arms[i], o = 2 + i * 3, o2 = 8 + i * 3; _s.set(0, 0, A.sd);
      setBone(b[o], L.hip, aim(L.hip, L.k, DOWN)); setBone(b[o + 1], L.k, aim(L.k, L.e, DOWN)); setBone(b[o + 2], L.e, SKI ? _qs.copy(BQi).multiply(deckG.quaternion).multiply(BQ) : deckG.quaternion);
      var rest = _s.clone(); setBone(b[o2], A.sh, aim(A.sh, A.k, rest)); aim(A.k, A.e, rest); setBone(b[o2 + 1], A.k, _q); setBone(b[o2 + 2], A.e, _q);
      if (ext) { var Wr = B[10 + i * 3], Kn = B[16 + i]; _v1.set(Kn[0] - Wr[0], Kn[1] - Wr[1], Kn[2] - Wr[2]).applyQuaternion(_q).add(A.e); _qp.copy(_q).multiply(_qm.setFromAxisAngle(XAX, A.sd * CURL * handCurl)); setBone(b[16 + i], _v1, _qp); }   // the fingers close on a pole or on the board
    }
  }
  RIDERS.forEach(function (r) { if (r.model) loadModel(r); });
  gearLook();
  casts(rider); setRider(riderI);
  var airZ = 0, slowK = 1, slowLeft = 1.4;
  var VIEWS = [{ n: 'Cam: far', z: 1.4 }, { n: 'Cam: normal', z: 1 }, { n: 'Cam: close', z: 0.36 }, { n: 'Cam: eye', z: 0.55, pov: 1 }], camV = 1, zoomS = 1;
  try { camV = clamp(parseInt(localStorage.getItem('nz-powder-view'), 10), 0, 3); if (isNaN(camV)) camV = 1; } catch (e) { camV = 1; }
  function setView(i) { camV = (i + VIEWS.length) % VIEWS.length; try { localStorage.setItem('nz-powder-view', String(camV)); } catch (e) {} if (el('view')) el('view').textContent = VIEWS[camV].n; }
  setView(camV);
  if (el('view')) el('view').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); setView(camV + 1); });
  var lookW = 0, glance = 0, nextLook = 5;                     // he looks round at the camera now and then
  // Tracks: the line the board cuts in the snow.
  var TRK = 300, trkP = new Float32Array(TRK * 6), trkGeo = new T.BufferGeometry(), trkLast = null;
  (function () { var idx = []; for (var i = 0; i < TRK - 1; i++) { var a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } trkGeo.setAttribute('position', new T.BufferAttribute(trkP, 3)); trkGeo.setIndex(idx); })();
  var trkMesh = new T.Mesh(trkGeo, new T.MeshBasicMaterial({ color: 0x7f97bd, transparent: true, opacity: 0.45, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); trkMesh.frustumCulled = false; scene.add(trkMesh);
  var _gl0 = 0;
  var trkTexS = tex(16, 1, function (g) { g.clearRect(0, 0, 16, 1); g.fillStyle = '#fff'; g.fillRect(0, 0, 5, 1); g.fillRect(11, 0, 5, 1); });   // skis leave two lines
  (function () { var uv = new Float32Array(TRK * 4); for (var i = 0; i < TRK; i++) { uv[i * 4] = 0; uv[i * 4 + 1] = 0.5; uv[i * 4 + 2] = 1; uv[i * 4 + 3] = 0.5; } trkGeo.setAttribute('uv', new T.BufferAttribute(uv, 2)); })();
  gearLook();
  function trkSet(px, pz, nx, nz, w) {                        // the newest point: two corners, w apart, across the line of travel
    var o = (TRK - 1) * 6, ax = px - nx * w, az = pz - nz * w, bx = px + nx * w, bz = pz + nz * w;
    trkP[o] = ax; trkP[o + 1] = ground(ax, -az) + 0.07; trkP[o + 2] = az; trkP[o + 3] = bx; trkP[o + 4] = ground(bx, -bz) + 0.07; trkP[o + 5] = bz; trkGeo.attributes.position.needsUpdate = true;
  }
  function trkStep() { trkP.copyWithin(0, 6); }
  function trkClear() { var gy = ground(x, s) - 0.5; for (var i = 0; i < TRK * 6; i += 3) { trkP[i] = x; trkP[i + 1] = gy; trkP[i + 2] = -s; } trkLast = null; trkGeo.attributes.position.needsUpdate = true; }
  var shadow = new T.Mesh(new T.CircleGeometry(1, 20), bas(0x061020, { transparent: true, opacity: 0.4, depthWrite: false })); shadow.rotation.x = -Math.PI / 2; scene.add(shadow);
  var trail = new T.Mesh(new T.PlaneGeometry(0.9, 7), new T.MeshBasicMaterial({ map: tex(8, 64, function (g) { var gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, 'rgba(255,255,255,0.9)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 8, 64); }), color: 0x8fd0ff, transparent: true, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide }));
  scene.add(trail);
  // Particles: falling snow near the camera, spray from the board, fireworks.
  var dotTex = tex(32, 32, function (g) { var gr = g.createRadialGradient(16, 16, 0, 16, 16, 16); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 32, 32); });
  function points(n, size, color, add) { var p = new Float32Array(n * 3), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); var m = new T.Points(g, new T.PointsMaterial({ color: color, size: size, map: dotTex, transparent: true, opacity: 0.9, depthWrite: false, blending: add ? T.AdditiveBlending : T.NormalBlending })); m.frustumCulled = false; scene.add(m); return { p: p, g: g, m: m, n: n }; }
  var flakes = points(500, 0.22, 0xffffff); for (var i = 0; i < flakes.n; i++) { flakes.p[i * 3] = (Math.random() - 0.5) * 70; flakes.p[i * 3 + 1] = Math.random() * 26 - 6; flakes.p[i * 3 + 2] = -Math.random() * 90 + 6; }
  var spray = points(720, 0.4, 0xffffff), sprayV = new Float32Array(720 * 4), sprayI = 0;
  var fire = points(360, 2.6, 0xffd98a, true), fireV = new Float32Array(360 * 4), fireI = 0; fire.m.material.fog = false; fire.m.material.vertexColors = false;
  function puff(x, y, z, n, pow, bx, bz) { n = Math.floor(n + Math.random()); for (var i = 0; i < n; i++) { var j = sprayI = (sprayI + 1) % spray.n; spray.p[j * 3] = x + (Math.random() - 0.5) * 0.5; spray.p[j * 3 + 1] = y; spray.p[j * 3 + 2] = z + (Math.random() - 0.5) * 0.9; sprayV[j * 4] = (Math.random() - 0.5) * pow + (bx || 0); sprayV[j * 4 + 1] = Math.random() * pow * 0.7; sprayV[j * 4 + 2] = (Math.random() - 0.2) * pow + (bz || 0); sprayV[j * 4 + 3] = 0.5 + Math.random() * 0.4; } }
  function burst(x, y, z) { for (var i = 0; i < 60; i++) { var j = fireI = (fireI + 1) % fire.n, a = Math.random() * 6.283, e = Math.random() * 3.14 - 1.57, v = 14 + Math.random() * 8; fire.p[j * 3] = x; fire.p[j * 3 + 1] = y; fire.p[j * 3 + 2] = z; fireV[j * 4] = Math.cos(a) * Math.cos(e) * v; fireV[j * 4 + 1] = Math.sin(e) * v; fireV[j * 4 + 2] = Math.sin(a) * Math.cos(e) * v; fireV[j * 4 + 3] = 1.4 + Math.random() * 0.6; } }
  for (i = 0; i < spray.n; i++) spray.p[i * 3 + 1] = -9999; for (i = 0; i < fire.n; i++) fire.p[i * 3 + 1] = -9999;

  // ================= Sound =================
  var AC = null, out = null, musicBus = null, sfx = {}, muted = false; try { muted = localStorage.getItem('nz-powder-mute') === '1'; } catch (e) {}
  function setMute() { el('mute').textContent = muted ? 'Sound off' : 'Sound on'; if (out) out.gain.value = muted ? 0 : 0.9; }
  setMute();
  el('mute').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); muted = !muted; try { localStorage.setItem('nz-powder-mute', muted ? '1' : '0'); } catch (err) {} audio(); setMute(); });
  // iPhone: the ring switch on silent mutes page sound unless the page says it plays media. Newer iOS takes
  // navigator.audioSession; older iOS needs a silent sound element kept playing. Both must start inside a tap.
  var hush = null;
  function loud() {
    try { if (navigator.audioSession) { navigator.audioSession.type = 'playback'; return; } } catch (e) {}
    if (!/iP(hone|ad|od)/.test(navigator.userAgent) && !(navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return;
    try {
      if (!hush) {
        var n = 4000, bts = new Uint8Array(44 + n), dv = new DataView(bts.buffer), w = function (o, t) { for (var i = 0; i < t.length; i++) bts[o + i] = t.charCodeAt(i); };
        w(0, 'RIFF'); dv.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true); dv.setUint16(22, 1, true); dv.setUint32(24, 8000, true); dv.setUint32(28, 8000, true); dv.setUint16(32, 1, true); dv.setUint16(34, 8, true); w(36, 'data'); dv.setUint32(40, n, true);
        for (var i = 44; i < 44 + n; i++) bts[i] = 128;
        hush = document.createElement('audio'); hush.src = URL.createObjectURL(new Blob([bts], { type: 'audio/wav' })); hush.loop = true; hush.setAttribute('playsinline', ''); hush.preload = 'auto';
      }
      if (muted || document.hidden) hush.pause(); else if (hush.paused) { var pr = hush.play(); if (pr && pr.catch) pr.catch(function () {}); }
    } catch (e) {}
  }
  function wake() { if (AC && AC.state !== 'running') { try { var pr = AC.resume(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {} } }
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(function (n) { document.addEventListener(n, function () { if (AC) { loud(); wake(); } }, true); });   // iOS stops the sound after a call or a tab switch; any tap brings it back
  document.addEventListener('visibilitychange', function () { if (hush && document.hidden) hush.pause(); });
  var spokeOnce = false;
  function audio() {
    if (!spokeOnce) { spokeOnce = true; try { if (window.speechSynthesis && window.SpeechSynthesisUtterance) { var u0 = new SpeechSynthesisUtterance(' '); u0.volume = 0; speechSynthesis.speak(u0); } } catch (e) {} }   // an iPhone lets the page speak later only if it first spoke on a tap
    loud();
    if (AC) { wake(); return; }
    var Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return;
    try { AC = new Ctx(); } catch (e) { AC = null; return; }
    wake();
    try { var b0 = AC.createBuffer(1, 1, 22050), s0 = AC.createBufferSource(); s0.buffer = b0; s0.connect(AC.destination); s0.start(0); } catch (e) {}
    out = AC.createGain(); out.connect(AC.destination); setMute();
    var len = AC.sampleRate * 2, buf = AC.createBuffer(1, len, AC.sampleRate), d = buf.getChannelData(0); for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1; sfx.noise = buf;
    function loop(type, freq, q) { var src = AC.createBufferSource(); src.buffer = buf; src.loop = true; var f = AC.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q || 1; var g = AC.createGain(); g.gain.value = 0; src.connect(f); f.connect(g); g.connect(out); src.start(); return { f: f, g: g }; }
    sfx.wind = loop('bandpass', 500, 0.6); sfx.carve = loop('highpass', 2600, 0.7); sfx.grind = loop('bandpass', 3400, 7);
    var o = AC.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 62; var lf = AC.createBiquadFilter(); lf.type = 'lowpass'; lf.frequency.value = 260; var bg = AC.createGain(); bg.gain.value = 0; o.connect(lf); lf.connect(bg); bg.connect(out); o.start(); sfx.boost = { g: bg, o: o };
    musicBus = AC.createGain(); musicBus.gain.value = 0.5; sfx.mf = AC.createBiquadFilter(); sfx.mf.type = 'lowpass'; sfx.mf.frequency.value = 900; musicBus.connect(sfx.mf); sfx.mf.connect(out);
    nextNote = AC.currentTime + 0.1; track();
  }
  // The music track: the one picked from TRACKS, looped.
  // Until the file is loaded, or if it does not load, the code-made beat below plays in its place.
  var trackOn = false, trackTry = 0, trackHold = 0;
  if (el('tune')) el('tune').addEventListener('click', function (e) {   // the next track
    e.stopPropagation(); this.blur(); trackPick = trackPick + 1 >= TRACKS.length ? -1 : trackPick + 1; try { localStorage.setItem('nz-powder-pick', String(trackPick)); } catch (err) {}
    if (trackPick < 0) { trackLabel(); return; } trackSet(trackPick);
  });
  function trackRandom() { if (trackPick >= 0 || !(trackOn || sfx.track) || TRACKS.length < 2) return; var i = Math.floor(Math.random() * (TRACKS.length - 1)); trackSet(i >= trackI ? i + 1 : i); }   // a new track for each event, never the same one twice in a row
  function trackSet(i) {
    trackI = i; trackLabel();
    if (sfx.track) { try { sfx.track.stop(); } catch (err) {} sfx.track = null; } trackOn = false; audio(); trackHold = AC ? AC.currentTime + 6 : 0; track();
  }
  function track() {
    if (!window.fetch || !AC) return; var my = ++trackTry, K = TRACKS[trackI];
    fetch(K.f).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (ab) {
      return new Promise(function (ok, no) { var p = AC.decodeAudioData(ab, ok, no); if (p && p.catch) p.catch(no); });
    }).then(function (buf) {
      if (trackOn || my !== trackTry || !buf || buf.duration < 30) return;
      var L = K.L || 1e9, d = buf.getChannelData(0), lead = 0, cap = Math.floor(buf.sampleRate * 0.08), end = d.length - 1;
      if (!K.L) { while (end > d.length - buf.sampleRate * 3 && Math.abs(d[end]) < 0.004) end--; L = end / buf.sampleRate; }   // a file with no set loop length plays to its last sound
      while (lead < cap && Math.abs(d[lead]) < 0.004) lead++; if (lead >= cap) lead = 0; lead /= buf.sampleRate;
      var src = AC.createBufferSource(), g = AC.createGain(); src.buffer = buf; src.loop = true;
      if (K.L ? buf.duration >= lead + L - 0.02 : true) { src.loopStart = lead; src.loopEnd = Math.min(buf.duration, K.L ? lead + L : L); }
      g.gain.setValueAtTime(0.0001, AC.currentTime); g.gain.linearRampToValueAtTime(0.85, AC.currentTime + 1.2);
      src.connect(g); g.connect(musicBus); src.start(0, lead); trackOn = true; sfx.track = src;
    }).catch(function () {});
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
    bank: function () { glance = 1.5; [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.22, 'triangle', 0.14, 0, AC && AC.currentTime + i * 0.06); }); },
    gift: function () { tone(1320, 0.09, 'sine', 0.12, 1760); },
    crash: function () { hiss(0.5, 300, 0.4, 0, null, 'lowpass'); tone(160, 0.4, 'sawtooth', 0.16, 40); },
    santa: function () { [392, 523, 659, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0.3, 'square', 0.08, 0, AC && AC.currentTime + i * 0.07); }); },
    rail: function () { tone(1900, 0.12, 'square', 0.05, 1500); },
    finish: function () { [523, 659, 784, 1047, 784, 1047, 1319].forEach(function (f, i) { tone(f, 0.35, 'triangle', 0.16, 0, AC && AC.currentTime + i * 0.12); }); },
    boost: function () { if (!AC) return; hiss(0.5, 700, 0.3, 0, null, 'bandpass'); tone(90, 0.45, 'sawtooth', 0.14, 260); tone(520, 0.3, 'sine', 0.06, 1400); },
    crowd: function (k) { if (!AC) return; for (var i = 0; i < 5 + k * 9; i++) hiss(0.5 + Math.random() * 0.5, 900 + Math.random() * 900, 0.05 + k * 0.05, AC.currentTime + i * 0.22 * (1 + Math.random() * 0.4), null, 'bandpass'); }   // the crowd at the line: louder and longer for a better place
  };
  // Music: an original boom-bap track, built from notes at run time. 96 beats a minute with a swing, four sections of four bars:
  // verse, hook, verse with scratches, hook. Drums, a bass riff, horn stabs, record scratches made from filtered noise, and a crowd
  // that shouts "hey" and "ho", made from two formant filters. Nothing is sampled and no tune or words come from another song.
  var nextNote = 0, stepN = 0, SPB = 60 / 96 / 4, TR = [0, 3, -2][MT];
  var ROOTS = [40, 40, 43, 45], RIFF = [0, -1, -1, 0, -1, -1, 12, -1, 0, -1, -1, 7, -1, -1, 10, -1], RIFF2 = [0, -1, 0, -1, -1, 12, -1, 10, -1, 7, -1, -1, 0, -1, 3, 5];
  var KICK = [1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0], KICK2 = [1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0];
  function hz(m) { return 440 * Math.pow(2, (m + TR - 69) / 12); }
  function scratch(t, dur, up, vol) {                         // a record pulled under the needle: noise swept through a narrow filter
    if (!AC) return; var src = AC.createBufferSource(); src.buffer = sfx.noise; var f = AC.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 5;
    f.frequency.setValueAtTime(up ? 500 : 3200, t); f.frequency.exponentialRampToValueAtTime(up ? 3200 : 500, t + dur);
    var g = AC.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol || 0.5, t + dur * 0.2); g.gain.linearRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(musicBus); src.start(t, Math.random()); src.stop(t + dur + 0.02);
  }
  function shout(t, oh, vol) {                                // a crowd shout: three rough voices through two vowel filters
    if (!AC) return; var g = AC.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol || 0.5, t + 0.02); g.gain.setValueAtTime(vol || 0.5, t + 0.12); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); g.connect(musicBus);
    var F = oh ? [[520, 480], [900, 820]] : [[620, 420], [1750, 2250]];
    var fs = F.map(function (q) { var f = AC.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 7; f.frequency.setValueAtTime(q[0], t); f.frequency.linearRampToValueAtTime(q[1], t + 0.22); f.connect(g); return f; });
    [0, 7, -9].forEach(function (det, i) { var o = AC.createOscillator(); o.type = 'sawtooth'; o.detune.value = det * 6; o.frequency.setValueAtTime((oh ? 175 : 205) * (1 + i * 0.25), t); o.frequency.exponentialRampToValueAtTime((oh ? 150 : 170) * (1 + i * 0.25), t + 0.28); fs.forEach(function (f) { o.connect(f); }); o.start(t); o.stop(t + 0.32); });
    var n = AC.createBufferSource(); n.buffer = sfx.noise; var ng = AC.createGain(); ng.gain.value = 0.25; n.connect(ng); fs.forEach(function (f) { ng.connect(f); }); n.start(t, Math.random()); n.stop(t + 0.3);
  }
  function music() {
    if (!AC || muted || trackOn || AC.currentTime < trackHold) return;
    if (nextNote < AC.currentTime - 0.3) nextNote = AC.currentTime + 0.05;
    while (nextNote < AC.currentTime + 0.14) {
      var st = stepN % 16, bar = Math.floor(stepN / 16) % 4, sec = Math.floor(stepN / 64) % 4, hook = sec === 1 || sec === 3, t = nextNote + (st % 2 ? SPB * 0.28 : 0), hot = state === 'play', full = hot && (meter >= 0.98 || santa > 0 || freeB);
      var root = ROOTS[bar], fill = bar === 3 && st >= 8;
      if ((bar % 2 ? KICK2 : KICK)[st]) { tone(120, 0.2, 'sine', 0.7, 38, t, musicBus); hiss(0.02, 3000, 0.12, t, musicBus); }
      if (st === 4 || st === 12 || (fill && st === 15)) { hiss(0.16, 1400, st === 15 ? 0.2 : 0.42, t, musicBus, 'bandpass'); hiss(0.09, 5000, 0.16, t, musicBus); tone(200, 0.09, 'triangle', 0.22, 130, t, musicBus); }
      if (st % 2 === 0 || full) hiss(st === 14 ? 0.16 : 0.035, 7500, st % 4 === 2 ? 0.11 : 0.07, t, musicBus);
      if (st % 4 === 2 && hot) hiss(0.05, 9500, 0.05, t, musicBus, 'bandpass');                                          // a trace of sleigh bell
      var rf = (sec === 2 ? RIFF2 : RIFF)[st]; if (rf >= 0 && (hot || st % 4 === 0)) { tone(hz(root + rf - 12), SPB * 1.6, 'sawtooth', 0.26, 0, t, musicBus); tone(hz(root + rf - 12), SPB * 1.6, 'sine', 0.3, 0, t, musicBus); }
      if (hook && hot && (st === 2 || st === 10 || (bar === 1 && st === 13))) [0, 3, 7, 10].forEach(function (iv) { tone(hz(root + 24 + iv), SPB * (st === 13 ? 2.6 : 1.1), 'sawtooth', 0.05, 0, t, musicBus); });   // horn stabs
      if (hook && hot && bar % 2 === 0 && st === 0) shout(t, false, 0.5);
      if (hook && hot && bar % 2 === 0 && st === 8) shout(t, true, 0.45);
      if (hot && ((sec === 2 && bar % 2 === 1 && (st === 6 || st === 7)) || (fill && (st === 8 || st === 9 || st === 11 || st === 13)))) scratch(t, SPB * (st === 13 ? 1.6 : 0.85), st % 2 === 0 || st === 13, 0.5);
      if (full && st % 4 === 3) tone(hz(root + 36 + (st === 7 ? 7 : st === 15 ? 10 : 0)), SPB * 0.5, 'square', 0.05, 0, t, musicBus);   // the boost bar is full: a bright bell line and busier hats
      if (full && st === 6) scratch(t, SPB * 0.8, true, 0.3);
      nextNote += SPB; stepN++;
    }
  }

  // ================= The game =================
  // Riding is worked out from forces: gravity down the slope, snow friction, air drag, and the grip of the edge.
  var liveS = 0, liveF = 0, airSide = 0, pipeAir = false;
  var windX = 0, windY = 0, spinK = 1, yawMom = 0, pitchMom = 0, boostWas = false;      // the wind-up before a jump, and what it gives the air
  var G = 9.81, MU = 0.045, DRAG = 0.0030, DRAG_TUCK = 0.0019, GRIP = 15, HD_MAX = 1.15;
  var x, s, y, v, vx, vy, grounded, rail, steer, yaw, pitch, airT, airH, tumble, safe, meter, santa, score, time, chain, chainT, airTricks, stale, wipes, bestCombo, giftsGot, tricksDone;
  var railLock = 0, charge, charging, grab, grabT, grabKind, grindT, grindEntry, gap, camY, camX, fov, shake, doneT, hinted, clock = 0, lastBank = 0;
  var lastNI = -1, laneSeen = {};
  var sp, hd, latA, brk, tuck, landT, crouchS, leanS;                 // speed over the snow, heading off the fall line, side force, brake, tuck
  var inp = { sx: 0, sy: 0, jump: false, grab: false, boost: false, gdir: null }, keys = {}, pad = { sx: 0, sy: 0, jump: false, grab: false, boost: false, gdir: null }, bot = null;
  function reset() {
    x = cx(8); s = 8; y = ground(x, s); v = 0; vx = 0; vy = 0; sp = 0; hd = 0; latA = 0; brk = 0; tuck = 0; landT = 0; crouchS = 0.8; leanS = 0; grounded = true; rail = null; steer = 0; yaw = 0; pitch = 0; airT = 0; airH = 0; tumble = 0; safe = 0;
    runN++; sigN = 0; freeB = false; meter = 0.25; santa = 0; score = 0; time = 0; chain = []; chainT = 0; airTricks = []; stale = {}; wipes = 0; bestCombo = 0; giftsGot = 0; tricksDone = 0; rush = 0; sw = false; dance = false; danceT = 0;
    tape = []; clips = []; clipDue = null; rp = null; rpSeen = false; airZ = 0; slowK = 1; slowLeft = 1.4;
    railLock = 0; charge = 0; charging = false; grab = false; grabT = 0; grabKind = ''; grindT = 0; gap = null; camY = y; camX = x; fov = 64; shake = 0; doneT = 0; hinted = {};
    gifts.forEach(function (g) { g.hit = false; }); solids.forEach(function (o) { o.hop = 0; }); lastNI = -1; laneSeen = {}; egg.got = {}; egg.pen = null; egg.men = 0; penguin.visible = false; gold.visible = true; surfLook(); trkClear(); showChain(); hud();
  }
  function toast(big, small, cls) { var t = el('toast'); t.textContent = big; if (small) { var sm = document.createElement('small'); sm.textContent = small; t.appendChild(sm); } t.className = 'toast show ' + (cls || ''); toastT = cls === 'hint' ? 3.2 : 1.6; }
  var toastT = 0;
  function hint(key, at, big, small) { if (!hinted[key] && s > at) { hinted[key] = 1; if (!seen) toast(big, small, 'hint'); } }
  var seen = false; try { seen = localStorage.getItem('nz-powder-seen') === '1'; } catch (e) {}
  function mmss(t) { var m = Math.floor(t / 60), sec = t - m * 60; return m + ':' + (sec < 10 ? '0' : '') + sec.toFixed(1); }
  function hud() {
    el('score').textContent = fmt(score); el('time').textContent = mmss(time); el('kmh').textContent = Math.round((grounded || rail ? sp : Math.sqrt(v * v + vx * vx)) * 3.6);
    el('meter').firstChild.style.width = Math.round((santa > 0 ? santa / 9 : meter) * 100) + '%'; el('meter').className = 'meter' + (santa > 0 ? ' on' : '');
    el('bGrab').textContent = mode === 'race' && (grounded || rail) ? 'Push' : 'Grab'; if (el('wheel')) el('wheel').hidden = !(state === 'play' && !grounded && !rail && airT > 0.12 && tumble <= 0 && !rp);
    if (el('again')) el('again').hidden = state !== 'play' || netRace() || SCHOOL; if (el('back')) el('back').hidden = state === 'play'; if (el('exit')) el('exit').hidden = state !== 'play';
    if (el('place')) el('place').textContent = state !== 'play' ? '' : mode === 'air' ? 'Jump ' + Math.min(3, ev.i + 1) + ' of 3' : JUDGED ? 'Run ' + Math.min(3, ev.i + 1) + ' of 3' : mode === 'gifts' ? giftsGot + ' presents' : ord(place()) + ' of ' + nRacers() + '';
    el('prog').style.width = clamp(s / FINISH * 100, 0, 100) + '%'; el('bBoost').className = (pad.boost ? 'down ' : '') + (meter > 0.05 || santa > 0 || freeB ? 'ready' : ''); lights();
  }
  var CHAIN_T = 2.6;
  // The ladder: each signature move landed clean lights one of six lights. Six lights: boost is free to the end of the run.
  var sigN = 0, freeB = false;
  function lights() { var L = el('lights'); if (!L) return; for (var i = 0; i < 6; i++) L.children[i].className = freeB ? 'on all' : i < sigN ? 'on' : ''; }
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
    if (!chain.length) return; if (JUDGED && ev.names) chain.forEach(function (t) { if (t.key !== 'pipe') ev.names[t.name] = 1; });
    var mult = Math.min(chain.length, 12), total = Math.round(chainSum() * mult * (santa > 0 ? 2 : 1)); score += total; bestCombo = Math.max(bestCombo, total);
    meter = Math.min(1, meter + total / 22000); chain = []; S.bank(); showChain('bank', '+' + fmt(total)); lastBank = clock; if (total >= 8000) S.crowd(clamp(total / 60000, 0.25, 1)); if (total >= 20000 && state === 'play') toast(total >= 90000 ? 'Unreal' : total >= 45000 ? 'Massive' : 'Huge', '+' + fmt(total), 'gold');
    if (meter >= 1 && santa <= 0) { santa = 9; S.santa(); toast('Santa Mode', 'Free boost and double points for 9 seconds', 'gold'); }
    hud();
  }
  function wipeout(msg) {
    pipeAir = false; var lost = chainSum(); chain = []; airTricks = []; showChain(lost ? 'lost' : '', lost ? fmt(lost) : ''); lastBank = clock;
    tumble = 1.9; safe = 3.2; sp = Math.min(sp, Math.sqrt(v * v + vx * vx)) * 0.25; v *= 0.25; vx *= 0.25;   // a fall costs: about two seconds down, most of the speed, all of the boost, the rush and the signature lights
    hd = 0; brk = 0; yaw = 0; pitch = 0; grab = false; rail = null; charging = false; sw = false; wipes++; meter = 0; rush = 0; sigN = 0; freeB = false; boostNow = false; shake = 0.8; S.crash(); toast(msg || 'Wipeout', '', 'bad');
  }
  // Five air tricks for each gear. Grab alone gives the first; Grab with a direction gives the others (the stick, a slide of the thumb off the Grab button, or keys 1 to 5).
  // Boost held with Grab gives a second set of five (keys P, L, R, U, D).
  var GRABS_B = { '': ['Indy', 250], l: ['Nose Grab', 300], r: ['Tail Grab', 300], u: ['Melon', 350], d: ['Stalefish', 400], P: ['Method', 450], L: ['Japan', 500], R: ['Crail', 500], U: ['Rocket Air', 550], D: ['Roast Beef', 600] };
  var GRABS_S = { '': ['Safety', 250], l: ['Mute', 300], r: ['Tail Grab', 300], u: ['Spread Eagle', 350], d: ['Daffy', 400], P: ['Japan', 450], L: ['Mule Kick', 500], R: ['Truck Driver', 500], U: ['Iron Cross', 550], D: ['Backscratcher', 600] };
  function bank2(k) { return k === '' ? 'P' : k.toUpperCase(); }
  function dirOf(k) { return k === 'P' ? '' : k.toLowerCase(); }
  var GRABS = SKI ? GRABS_S : GRABS_B, lastGrab = '', sameN = 0, nagAt = -99;
  wheel();
  function nag() {                                            // the same grab three times running: the game says so, out loud where the browser can speak
    callout('Do not do the same lame trick every time'); if (muted || clock - nagAt < 12) return; nagAt = clock;
    try { if (window.speechSynthesis && window.SpeechSynthesisUtterance) { var u = new SpeechSynthesisUtterance("Don't do the same lame trick every time."); u.rate = 1.05; u.pitch = 0.9; u.volume = 1; speechSynthesis.cancel(); speechSynthesis.speak(u); } } catch (e) {}
  }
  function wheel() { var w = el('wheel'); if (!w || !GRABS_B) return; var G = SKI ? GRABS_S : GRABS_B; w.innerHTML = '<b>Grab</b> ' + G[''][0] + '<br>\u2191 ' + G.u[0] + ' \u00b7 \u2193 ' + G.d[0] + '<br>\u2190 ' + G.l[0] + ' \u00b7 \u2192 ' + G.r[0] + '<br><b>Boost + Grab</b> ' + G.P[0] + '<br>\u2191 ' + G.U[0] + ' \u00b7 \u2193 ' + G.D[0] + '<br>\u2190 ' + G.L[0] + ' \u00b7 \u2192 ' + G.R[0]; }
  var UBERS = { '': ['Sleigh Ride', 1600], l: ['Reindeer Games', 1800], r: ['Reindeer Games', 1800], u: ['Chimney Dive', 2000], d: ['Chimney Dive', 2000] };
  var grabAt0 = -9;                                           // when Grab was last pressed in the air: two quick presses make the signature move
  var SIGS = ['Dash Away', 'Tinsel Twister', 'Birch Switch', 'Meltdown'];                  // one per rider: Grab while you hold Boost, in the air
  function endGrab() {
    if (!grab) return; grab = false;
    if (grabKind.charAt(0) === 'G') { if (grabT >= 0.4) addTrick(airTricks, 'G', SIGS[riderI] || SIGS[0], 2600 + grabT * 1800); return; }
    if (grabT >= 0.25) { var uber = grabKind.charAt(0) === 'U', k = grabKind.slice(1), d = (uber ? UBERS : SKI ? GRABS_S : GRABS_B)[k]; addTrick(airTricks, grabKind, d[0], d[1] + grabT * (uber ? 1400 : 600)); if (!uber && state === 'play' && !rp) { if (d[0] === lastGrab) sameN++; else { lastGrab = d[0]; sameN = 1; } if (sameN >= 3) { sameN = 0; nag(); } } }
  }
  function rotTricks() {                                      // spins and flips of this air, counted at the end
    var spins = Math.round(Math.abs(yaw) / 180), flips = Math.round(Math.abs(pitch) / 360);
    if (flips) addTrick(airTricks, (pitch > 0 ? 'B' : 'F') + flips, ['', '', 'Double ', 'Triple ', 'Quad '][Math.min(flips, 4)] + (pitch > 0 ? 'Backflip' : 'Frontflip'), 500 * flips * (flips + 1) / 2);
    if (spins) addTrick(airTricks, 'S' + spins, String(spins * 180), 100 * spins * (spins + 1) / 2);
    yaw = 0; pitch = 0;
  }
  function aligned() { return Math.abs(yaw - Math.round(yaw / 180) * 180) < 58 && Math.abs(pitch - Math.round(pitch / 360) * 360) < 78; }
  function takeoff() { if (JUDGED) ev.amp = 0; liveS = 0; liveF = 0; grabAt0 = 99; grounded = false; airT = 0; airH = 0; yaw = 0; pitch = 0; gap = null; for (var i = 0; i < gaps.length; i++) if (Math.abs(s - gaps[i].s) < 6) gap = gaps[i];
    if (mode === 'air' && gap && state === 'play') { vy += 7; v *= 1.12; sp = v; } if (SLOPEW && gap && state === 'play') { vy += 1.5; } }                // Big Air: the three kickers throw much higher and farther
  function closeAir() {                                       // a clean end to an air: move its tricks into the chain
    endGrab(); rotTricks();
    if (!freeB && airTricks.some(function (t) { return t.key === 'G'; })) { sigN++; if (sigN >= 6) { freeB = true; S.santa(); toast('All six lights', 'Boost is free to the finish', 'gold'); } else toast('Light ' + sigN + ' of 6', 'Six signature moves give free boost', 'gold'); lights(); }
    var kinds = {}; airTricks.forEach(function (t) { var c = t.key.charAt(0); kinds[c === 'S' ? 's' : c === 'B' || c === 'F' ? 'f' : c === 'N' || c === 'U' || c === 'G' ? 'g' : 'o'] = 1; }); var nk = (kinds.s || 0) + (kinds.f || 0) + (kinds.g || 0);
    if (nk === 3) addTrick(airTricks, 'mix3', 'Full Stocking', 1500); else if (nk === 2) addTrick(airTricks, 'mix2', kinds.g ? 'Gift Wrapped' : 'Corkscrew', 500);
    if (pipeAir) { if (airT > 0.5) addTrick(airTricks, 'pipe', 'Pipe Air', 200 + Math.round(airH * 90)); pipeAir = false; }
    if (airT > 2) addTrick(airTricks, 'air', 'Big Air', Math.round(airT * 180));
    if (gap && s > gap.far) addTrick(airTricks, 'gap' + gap.s, gap.name + ' Gap', 700);
    if (SCHOOL) schoolSaw(airTricks, nk); meter = Math.min(1, meter + airTricks.reduce(function (a, t) { return a + t.pts; }, 0) / 70000); gap = null; chain = chain.concat(airTricks); airTricks = []; chainT = CHAIN_T; showChain();
  }
  var sw = false;                                             // riding switch on a board, or backwards on skis: a landed 180 turns him round, the next one turns him back
  var showT = 0;                                              // the Dance button on the start panel: the picked rider dances close up until a tap or the end of the clip
  function dTime() { return showT > 0 ? showT : danceT; }
  function showEnd() { if (showT <= 0) return; if (film && film.dance) filmStop(); showT = 0; dropG.visible = false; if (state !== 'play') el('panel').hidden = false; }
  if (el('dance')) el('dance').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); if (state === 'play' || rp || showT > 0) return; audio(); showT = 0.001; doneT = Math.max(doneT, 9); el('panel').hidden = true; toast(RD.n || 'Dance', 'Tap to stop', 'hint'); });
  document.addEventListener('pointerdown', function () { if (showT > 0.5) showEnd(); });
  var dance = false, danceT = 0, danceOn = false, DANCE_S = 6.5;   // the finish dance: the race winner, or any finisher in the other events; the gear comes off and the camera moves in
  function land() {
    var slp = ground(x, s + 0.5) - ground(x, s - 0.5), vn = -(vy - slp * v) / Math.sqrt(1 + slp * slp), hard = clamp((vn - 5) / 11, 0, 1);   // vn: how fast he meets the snow, square on
    var dcx = bendAt(x, s), lat = vx - dcx * v; lastNI = NI;
    if (PIPEW && pipeAir && Math.abs(x - cx(s)) < pipeW(s)) { var pj = x > cx(s) ? 1 : -1, drop = Math.abs(vy - slp * v) * 0.8; if (-lat * pj < drop) lat = -pj * drop; hard *= 0.3; }   // he lands on the wall, so the fall turns into speed across the pipe
    grounded = true; y = ground(x, s); sp = Math.sqrt(v * v + lat * lat); hd = clamp(Math.atan2(lat, v), -HD_MAX, HD_MAX);
    if (airT > 0.25 && !aligned()) { wipeout('Wipeout'); return; }
    if (airT > 1.0 && tumble <= 0) clipDue = { at: time + 0.7, len: airT + 1.6, val: airH * 120 + airT * 400 + (Math.abs(yaw) + Math.abs(pitch)) * 3 + (grab ? 400 : 0) + (gap ? 600 : 0), cap: (gap ? gap.name + ': ' : '') + airT.toFixed(1) + ' s of air, ' + Math.round(airH) + ' m high' };
    if (airT > 0.25) {
      if (JUDGED && ev.amps && (PIPEW ? pipeAir : gap) && ev.amp > 0.3) ev.amps.push(ev.amp);
      var swNow = Math.abs(Math.round(yaw / 180)) % 2 === 1; if (swNow) { sw = !sw; if (sw) score += 150; }
      var skew = Math.abs(yaw - Math.round(yaw / 180) * 180) / 58;                                   // board not yet in line with the way he travels
      sp *= 1 - 0.16 * hard * hard - 0.14 * skew; landT = Math.max(landT, 0.35 + hard * 0.65);
      if (skew > 0.6 && chain.length) { chain.forEach(function (t) { t.pts = Math.round(t.pts / 2); }); toast('Sketchy landing', 'The chain is cut in half', 'bad'); }
      S.land(hard); shake = Math.max(shake, hard * 0.6 + Math.min(0.25, airT * 0.08)); puff(x, y + 0.2, -s, 14 + hard * 30 + Math.min(20, airT * 8), 4 + hard * 4 + Math.min(3, airT));
      if (airT > 0.7 && hard < 0.45 && skew < 0.3) { sp += 1.5 + Math.min(3.5, airT * 1.2); meter = Math.min(1, meter + 0.03); if (!swNow) callout('Clean landing: speed up'); }
      if (swNow) callout(sw ? (SKI ? 'Backwards: +150' : 'Switch: +150') : (SKI ? 'Forwards again' : 'Regular again'));        // a clean landing carries the speed on, and adds some
    }
    yawMom = 0; pitchMom = 0; spinK = 1; closeAir();
  }
  function jump() {
    if (state === 'play' && tumble > 0.9) { tumble = Math.max(0.9, tumble - 0.16); safe = Math.max(1.7, safe - 0.16); S.trick(1); return; }   // down: each tap of Jump gets him up sooner
    if (state !== 'play' || tumble > 0) return;
    var pow = 3.1 + 2.2 * clamp(charge / 0.5, 0, 1); charge = 0; charging = false;
    // a perfect launch: let go right at the lip of a kicker and it throws you higher
    if (grounded) for (var ki = 0; ki < kickers.length; ki++) { var kk0 = kickers[ki]; if (s > kk0.s1 - 4.5 && s < kk0.s1 + 1.2 && Math.abs(x - cx(s) - kk0.off) < kk0.w / 2 + 1) { pow += 2.4 + kk0.h * 0.5; callout('Perfect launch'); S.trick(6); break; } }
    if (PIPE && grounded && pipeK(s) > 0.5) { var jW = pipeW(s), jd = x - cx(s), jsd = jd > 0 ? 1 : -1, jl = (vx - bendAt(x, s) * v) * jsd; if (Math.abs(jd) > jW * 0.34 + 1.2 && jl > 1.5) { vx = bendAt(x, s) * v - jsd * 1.4; pipeAir = true; if (Math.abs(jd) > jW - 3) { pow += 2.2; callout('Perfect launch'); S.trick(6); } } }      // a jump on the wall goes up, not out over the deck
    spinK = 1 + 0.4 * Math.max(Math.abs(windX), Math.abs(windY)); yawMom = 0; pitchMom = 0; windX = 0; windY = 0;      // a wound-up jump spins and flips up to 40% faster                   // an ollie: 0.5 to 1.7 m of lift
    var cf = (pow - 3.1) / 2.2, gain = sp < 38 ? 1.4 + 2.4 * cf : 0, kk = (sp + gain) / Math.max(sp, 1);   // an ollie is a push too: 5 to 14 km/h, more with a full wind-up
    // Off a rail: on a steep rail he is already falling fast with it, so the pop is measured from the rail's own line.
    // For a moment no rail can catch him, or the same rail took him straight back and the jump did nothing.
    if (rail) { var rsl = (railY(rail, s + 0.5) - railY(rail, s - 0.5)); rail = null; railLock = 0.6; sp += gain; v = sp; vy = rsl * v + pow + 0.8; vx = bendAt(x, s) * v + inp.sx * 5; takeoff(); addGrind(); crouchS = 1; S.jump(); return; }
    if (grounded || airT < 0.12) { vy += pow; if (grounded) { sp += gain; v *= kk; vx *= kk; } takeoff(); crouchS = 1; S.jump(); }
  }
  function addGrind() { if (SCHOOL && grindT > 0.5) schoolSaw([{ key: 'R' }], 0); if (grindT > 0.2 && SLOPEW && ev.rails) ev.rails[s < 210 ? 0 : s < 320 ? 1 : 2] = 1; if (grindT > 0.2) addTrick(chain, 'G' + grindEntry, grindEntry === 2 ? (SKI ? 'Candy Cane Slide' : 'Candy Cane Boardslide') : 'Candy Cane Grind', 100 + grindT * 300); grindT = 0; chainT = CHAIN_T; }
  function readInput() {
    if (bot) { var b = bot(); inp.sx = b.sx || 0; inp.sy = b.sy || 0; inp.jump = !!b.jump; inp.grab = !!b.grab; inp.boost = !!b.boost; inp.gdir = b.gdir == null ? null : b.gdir; return; }
    var L = keys.ArrowLeft || keys.a, Rk = keys.ArrowRight || keys.d, U = keys.ArrowUp || keys.w, D = keys.ArrowDown || keys.s;
    inp.sx = (L ? -1 : 0) + (Rk ? 1 : 0) || pad.sx || tilt.sx; inp.sy = (U ? -1 : 0) + (D ? 1 : 0) || pad.sy;
    inp.jump = !!keys[' '] || pad.jump; var nk = keys['1'] || keys['!'] ? '' : keys['2'] || keys['@'] || keys['"'] ? 'u' : keys['3'] || keys['#'] ? 'd' : keys['4'] || keys['$'] ? 'l' : keys['5'] || keys['%'] ? 'r' : null;   // keys 1 to 5: one key for each air trick
    inp.grab = !!(keys.z || keys.j || keys.e) || pad.grab || nk !== null; inp.gdir = nk !== null ? nk : pad.grab ? pad.gdir : null; inp.boost = !!(keys.Shift || keys.x || keys.k) || pad.boost;
  }
  function play(dt) {
    time += dt; readInput();
    var live = tumble <= 0; if (tumble > 0) { tumble -= dt; if (grounded) puff(x, y + 0.2, -s, 3, 5); } if (safe > 0) safe -= dt; if (santa > 0) santa -= dt; if (landT > 0) landT -= dt * 2.2;
    steer += ((live ? inp.sx : 0) - steer) * Math.min(1, dt * 7);
    var boosting = live && inp.boost && !(grab && !grounded) && (meter > 0 || santa > 0 || freeB);   // Boost held with a grab picks the second set of tricks and spends no boost if (boosting && santa <= 0 && !freeB) meter = Math.max(0, meter - 0.22 * dt);
    if (boosting && !boostWas && (grounded || rail)) { if (sp < 42) sp += 2.6; shake = Math.max(shake, 0.3); S.boost(); puff(x, y + 0.2, -s + 1, 26, 7, 0, 5); }      // the kick as the boost comes in
    boostWas = boosting; boostNow = boosting || rush > 0;
    // jump: hold to charge, release to pop
    if (inp.jump && live) { if (!charging) { charging = true; charge = 0; windX = 0; windY = 0; } charge += dt;
      // wind up: lean on the stick while you crouch, and the spin or flip turns faster in the air
      if (grounded || rail) { windX = clamp(windX + (Math.abs(inp.sx) > 0.3 ? inp.sx * dt * 2.6 : -windX * dt * 3), -1, 1); windY = clamp(windY + (Math.abs(inp.sy) > 0.45 ? (inp.sy > 0 ? 1 : -1) * dt * 2.6 : -windY * dt * 3), -1, 1); } }
    else if (charging) jump();
    var dcx = bendAt(x, s), high = !grounded && (airT > 0.14 || y - ground(x, s) > 0.5);
    if (NI !== lastNI) {                                      // he crossed onto another route: keep his true heading, and say where he is
      if (grounded) hd = clamp(hd + (cx(s + 1) - cx(s - 1)) / 2 + (lastNI < 0 ? 0 : (LO(lastNI, s + 1) - LO(lastNI, s - 1)) / 2) - dcx, -HD_MAX, HD_MAX);
      lastNI = NI; if (NI >= 0 && Math.abs(LO(NI, s)) > 6 && !laneSeen[NI]) { laneSeen[NI] = 1; toast(LANES[NI].name, LANES[NI].tip, 'gold'); }
    }
    var onSnow = grounded && live;
    brk += ((onSnow && inp.sy > 0.6 ? 1 : 0) - brk) * Math.min(1, dt * 7); tuck += ((onSnow && !charging ? clamp((-inp.sy - 0.2) / 0.45, 0, 1) : 0) - tuck) * Math.min(1, dt * 6);
    if (rail) {
      var rs = slopeAt(s); sp = Math.max(9, sp + (G * rs / Math.sqrt(1 + rs * rs) - 0.25 - DRAG * sp * sp + (boosting ? 4 : 0) + (rail.fast ? 3.2 : 0)) * dt); hd = 0; latA = 0; v = sp; vx = dcx * v;
      var s2 = s + v * dt;
      if (s2 >= rail.s1) { s = s2; rail = null; vy += 2; takeoff(); addGrind(); }
      else { var ry = railY(rail, s2); vy = (ry - y) / dt; y = ry; s = s2; x += (railX(rail, s) - x) * Math.min(1, dt * 14); grindT += dt; meter = Math.min(1, meter + dt * 0.04);
        if (Math.random() < 0.6) puff(x, y, -s, 1, 4); }
    } else if (grounded) {
      var ch = Math.cos(hd), sh = Math.sin(hd);
      var gS = (ground(x, s + 0.6) - ground(x, s - 0.6)) / 1.2, gX = (base(x + 0.7, s) - base(x - 0.7, s)) / 1.4;      // how the snow tilts: down the hill, and across it
      var gT = gS * ch + gX * (sh + dcx * ch), sinA = -gT / Math.sqrt(1 + gT * gT);                                    // and along the way he is heading
      // The edge: it can turn him as tight as the sidecut allows, or as hard as the snow will hold, whichever is less.
      var turn = live ? steer * Math.min(sp / 8, GRIP / Math.max(sp, 4)) : 0;
      var fall = (G * gS * sh - G * gX * ch) * (1 - 0.6 * Math.abs(steer));                                            // a flat board swings back to the fall line
      var hd0 = hd; hd = clamp(hd + (turn + fall / Math.max(sp, 5)) * dt, -HD_MAX, HD_MAX);
      if (hd === hd0) turn = 0; else if (Math.abs(steer) < 0.15) hd -= hd * Math.min(1, dt * 0.9);                  // hands off, he comes back to the fall line
      latA += (sp * turn - latA) * Math.min(1, dt * 10);
      var acc = G * sinA - (sp > 0.3 ? MU * G : 0) - lerp(DRAG, DRAG_TUCK, tuck) * sp * sp - 0.07 * Math.abs(sp * turn) - 0.3 * Math.max(0, Math.abs(sp * turn) - 8) - brk * (4.5 + 0.12 * sp) + (boosting ? 5 : 0) + (rush > 0 ? 6 : 0) + tuck * 2.2;
      if (!live) acc -= 5;
      var deep = edge(x, s), mid = NC; if (deep > 1 && live && sp > 6) puff(x, y + 0.15, -s + 0.4, Math.min(5, deep), 2.5 + sp * 0.08); if (deep > 1) { acc -= Math.min(9, deep * 0.9) * Math.min(1, sp / 8); hd = clamp(hd - (x > mid ? 1 : -1) * Math.min(1.6, deep * 0.3) * dt, -HD_MAX, HD_MAX); }             // off the piste the snow is deep and slow
      sp = Math.max(0, sp + acc * dt); if (sp < 3.5 && brk < 0.3) sp += (3.5 - sp) * Math.min(1, dt * 2.5);            // he pushes off rather than stand still
      v = sp * ch; vx = sp * (sh + dcx * ch); x += vx * dt;
      var sN = s + v * dt, gN = ground(x, sN), yF = y + vy * dt - 0.5 * G * dt * dt;
      var soak = false;                                         // legs take up a bump or a small roll: he leaves the snow only off a ramp or a real drop
      if (yF > gN + 0.004 && kick(x, s) < 0.03 && kick(x, s - 2.5) < 0.03 && kick(x, sN + 1) < 0.03) { soak = true; var lim2 = inR(MOG, s) || landT > 0 ? 2.4 : 1.3; for (var st = 1; st <= 5 && soak; st++) { var tt = st * 0.11; if (y + vy * tt - 0.5 * G * tt * tt - ground(x + vx * tt, s + v * tt) > lim2) soak = false; } }
      if (yF > gN + 0.004 && vy > -60 && !soak) { if (deep > 0.5) { vy = Math.min(vy, samp(Sl, s) * -v + 2.5); yF = y + vy * dt; } y = yF; vy -= G * dt; s = sN; if (y > gN) takeoff(); else y = gN; }   // a bank is no ramp: it does not throw him
      else { vy = clamp((gN - y) / dt, -60, 60); y = gN; s = sN; }
      // The half pipe: at the lip the wall is as good as upright, so his sideways speed turns into height and he comes back down into the pipe.
      if (PIPE && grounded && live && pipeK(s) > 0.5) { var pW = pipeW(s), pd = x - cx(s), psd = pd > 0 ? 1 : -1, latV = (vx - dcx * v) * psd;
        if (!hinted.pipe && s > PIPE.s0 + 20) { hinted.pipe = 1; toast('Half pipe', PIPEW ? 'Carve up a wall and fly off the lip. Hold Jump on the way up to go higher' : 'Carve up a wall and fly off the lip', 'hint'); }
        if (Math.abs(pd) > pW - 0.4 && latV > 2.5) { vy = gS * v + Math.min(PIPEW ? 8 : 11.5, latV * 0.95 + 3) + (charging ? 1 + (PIPEW ? 2.6 * clamp(charge / 0.5, 0, 1) : 0) : 0); vx = dcx * v - psd * (1.3 + latV * 0.05); pipeAir = true; takeoff(); S.jump(); puff(x, y + 0.2, -s, 14, 5); } }
      if (live && grounded) {                                 // snow thrown from the edge, to the outside of the turn
        var eg = Math.abs(latA) / G; if (eg > 0.25) puff(x, y + 0.1, -s + 0.6, eg * 4.5, 1.8 + sp * 0.12, -(latA > 0 ? 1 : -1) * (1.5 + sp * 0.14), 1);
        if (brk > 0.3) puff(x, y + 0.1, -s - 0.3, brk * 5, 2 + sp * 0.12, 0, -(2 + sp * 0.3));
        if (boosting) puff(x, y + 0.1, -s + 0.9, 2.2, 3, 0, 4 + sp * 0.1); else if (sp > 24 && eg <= 0.25) puff(x, y + 0.05, -s + 0.8, (sp - 24) * 0.05, 1.6, 0, 2);          // a rooster tail behind the board
      }
      if (grounded && live) for (var ri = 0; ri < rails.length; ri++) { var r0 = rails[ri]; if (s >= r0.s0 && s <= r0.s0 + 9 && Math.abs(x - railX(r0, s)) < 1.5) { rail = r0; grounded = false; grindEntry = 1; grindT = 0; airT = 0; yaw = 0; pitch = 0; S.rail(); break; } }
      if (chain.length && !rail) { if (grounded) chainT -= dt; if (chainT <= 0) bank(); }
      el('cbar').style.width = (chain.length && state === 'play' ? clamp(chainT / CHAIN_T, 0, 1) * 100 : 0) + '%';
    } else {
      // In the air nothing steers him: he flies where he was going, and gravity is the only force.
      airT += dt; latA = 0; x += vx * dt; s += v * dt; vy -= G * dt; y += vy * dt;
      var gh = ground(x, s); airH = Math.max(airH, y - gh); if (JUDGED && live) ev.amp = Math.max(ev.amp || 0, PIPEW ? (pipeAir ? y - ground(cx(s), s) - PIPE.H * pipeK(s) : 0) : y - gh);
      if (high && live) {
        if (yawMom) { yaw += yawMom * dt; yawMom *= Math.pow(0.12, dt); if (Math.abs(yawMom) < 25) yawMom = 0; } if (pitchMom) { pitch += pitchMom * dt; pitchMom *= Math.pow(0.12, dt); if (Math.abs(pitchMom) < 25) pitchMom = 0; }
        if (Math.abs(inp.sx) > 0.2) yaw += inp.sx * (santa > 0 ? 580 : 500) * spinK * dt; else if (!yawMom) { var ty = Math.round(yaw / 180) * 180; yaw += clamp(ty - yaw, -330 * dt, 330 * dt); }
        if (Math.abs(inp.sy) > 0.45) pitch += (inp.sy > 0 ? 1 : -1) * (santa > 0 ? 500 : 440) * spinK * dt; else if (!pitchMom) { var tp = Math.round(pitch / 360) * 360; if (Math.abs(pitch - tp) > 150) tp = pitch > tp ? tp + 360 : tp - 360; pitch += clamp(tp - pitch, -480 * dt, 480 * dt); }
        if (inp.grab && !grab) { var grabAt = grabAt0; grabAt0 = airT; grab = true; grabT = 0; var k = inp.gdir !== null ? inp.gdir : Math.abs(inp.sy) > 0.5 ? (inp.sy < 0 ? 'u' : 'd') : Math.abs(inp.sx) > 0.5 ? (inp.sx < 0 ? 'l' : 'r') : ''; if (inp.boost && santa <= 0) k = bank2(k); grabKind = (santa > 0 ? 'U' : 'N') + k; if (airT - grabAt < 0.45 && airT > grabAt && meter >= 0.25) { meter -= 0.25; grabKind = 'G' + (riderI === 1 ? '' : 'u'); toast(SIGS[riderI] || SIGS[0], 'Signature move', 'gold'); } }
        if (grab && inp.grab && grabKind.charAt(0) !== 'G') { var kc = grabKind.slice(1), two = kc !== dirOf(kc) || kc === 'P' || (inp.boost && grabKind.charAt(0) === 'N'), dn = inp.gdir !== null ? inp.gdir : dirOf(kc), kn = two && grabKind.charAt(0) === 'N' ? bank2(dn) : dn; if (kn !== kc) { if (grabT >= 0.25) endGrab(), grab = true; grabKind = grabKind.charAt(0) + kn; grabT = 0; } }   // a slide of the thumb, or Boost pressed late, changes the trick in the same air   // the thumb slides to another trick in the same air
        if (grab) { if (inp.grab) grabT += dt; else endGrab(); }
        // the count as it happens: each half turn and each full flip shows the moment it is complete
        var nS = Math.floor(Math.abs(yaw) / 180 + 0.12), nF = Math.floor(Math.abs(pitch) / 360 + 0.1); if (nS !== liveS || nF !== liveF) { if (nS > liveS || nF > liveF) { callout((nS ? nS * 180 + (nF ? ' + ' : '') : '') + (nF ? (nF > 1 ? ['', '', 'Double ', 'Triple ', 'Quad '][Math.min(nF, 4)] : '') + (pitch > 0 ? 'Backflip' : 'Frontflip') : '')); S.trick(nS + nF * 2); } liveS = nS; liveF = nF; }
      }
      // onto a rail?
      if (railLock > 0) railLock -= dt;
      if (vy < 14 && live && railLock <= 0) for (var i = 0; i < rails.length; i++) {
        var r = rails[i]; if (s < r.s0 || s > r.s1 - 3) continue;
        var ry2 = railY(r, s), rdx = railX(r, s) - x; if (Math.abs(rdx) < 3.2 && y > ry2 - 1 && y < ry2 + 6) x += clamp(rdx, -7 * dt, 7 * dt);   // a rail pulls you in a little
        if (Math.abs(x - railX(r, s)) < 1.5 && y <= ry2 + 0.5 && y >= ry2 - 1.0 && vy * dt <= (railY(r, s + v * dt) - ry2) + 0.6) {
          if (airT > 0.25 && Math.abs(pitch - Math.round(pitch / 360) * 360) > 78) { wipeout('Wipeout'); break; }
          var q = Math.round(yaw / 90); grindEntry = Math.abs(q) % 2 ? 2 : 1; yaw = Math.round(yaw / 180) * 180; closeAir(); rail = r; grindT = 0; y = ry2; grounded = false; sp = Math.sqrt(v * v + vx * vx); S.rail(); break;
        }
      }
      if (!rail && !grounded && y <= gh) { if (tumble <= 0) land(); else { y = gh; grounded = true; airTricks = []; yaw = 0; pitch = 0; sp = Math.min(sp, v); hd = 0; } }
    }
    // stay on the mountain
    var out = edge(x, s), off = x - cx(s); if (out > 15) { x += (x > NC ? -1 : 1) * (out - 15); vx = 0; if (grounded) { hd *= 0.5; sp *= 1 - Math.min(1, dt * 2); } }
    // obstacles and presents
    eggs(dt);
    if (safe <= 0) for (i = 0; i < solids.length; i++) { var o = solids[i]; if (Math.abs(o.s - s) < v * dt + o.r * 0.8 && Math.abs(o.x - x) < o.r + 0.35 && y - o.y < 2.3) { if (o.kind === 'snowman') egg.men = (egg.men || 0) + 1; wipeout(o.kind === 'snowman' ? (egg.men === 3 ? 'The snowmen will remember this' : 'Sorry, snowman') : 'Wipeout'); break; } }
    if (mode === 'gifts') for (i = 0; i < gifts.length; i++) { var g = gifts[i]; if (!g.hit && Math.abs(g.s - s) < v * dt + 1.5 && Math.abs(g.x - x) < 1.9 && Math.abs(g.y - y - 1) < 2.4) { g.hit = true; giftsGot++; score += santa > 0 ? 200 : 100; meter = Math.min(1, meter + 0.025); S.gift(); } }
    if (!seen) { hint('a', 20, coarse ? 'Left thumb steers' : 'Arrows steer', coarse ? 'Hold Jump, let go at the lip' : 'Hold Space, let go at the lip'); hint('b', 150, 'In the air', coarse ? 'Stick spins and flips. Hold Grab.' : 'Arrows spin and flip. Hold Z to grab.'); hint('c', 420, 'Chain tricks', 'Land, then jump again fast. The chain multiplies.'); hint('d', 535, 'Candy canes', 'Land on a rail to grind it'); hint('f', 905, 'Icicle Canyon', coarse ? 'Pull the stick down to brake' : 'Down arrow brakes'); hint('e', 830, 'Boost', coarse ? 'Hold Boost when the bar has charge' : 'Hold Shift when the bar has charge'); }
    record0(dt); pushStep(dt); zipStep(dt); if (!BARE) padStep(); if (SCHOOL) schoolStep(dt);
    if (mode === 'air') airStep(dt);
    if (state === 'play' && s >= FINISH && !SCHOOL) { if (JUDGED) runEnd(); else finish(); }
  }
  var boostNow = false;
  // ================= Events and rivals =================
  // Two events on the same mountain. Race: top to bottom against three rivals. Big Air: three tries at the three big gaps.
  var MODES = ['race', 'air', 'gifts', 'pipe', 'slope'], mode = MODES.indexOf(EV0) >= 0 ? EV0 : 'race', mode0 = mode;
  [].forEach.call(document.querySelectorAll('#mts button'), function (b, j) { b.className = j === REG ? 'on' : ''; b.addEventListener('click', function () { if (j === REG || state === 'play' || net || circ) return; try { localStorage.setItem('nz-powder-mt', String(j)); } catch (e) {} location.replace(location.pathname + '?ev=' + mode + '&mt=' + j); }); });
  function setMode(m, room) {
    try { localStorage.setItem('nz-powder-mode', m); } catch (e) {}
    if (hillOf(m) !== hillOf(mode0)) { location.replace(location.pathname + '?ev=' + m + '&mt=' + REG + (room ? '&room=' + room : '')); return false; }   // the other hill: load it
    mode = m; useBoard(m);
    var bs = el('modes'); if (bs) [].forEach.call(bs.children, function (b, j) { b.className = MODES[j] === m ? 'on' : ''; });
    if (el('blurb')) el('blurb').textContent = m === 'race' ? 'Race three rivals down the mountain, 2.9 km. Push them over before they push you. Or make a room and race friends live.' : m === 'gifts' ? 'The mountain to yourself. Collect the presents, chain tricks, fill the boost, beat the clock.' : 'Three huge jumps. Only points count: height and tricks. Land it clean or the jump counts for little.';
    if (state !== 'play') RIV.forEach(function (r) { r.g.visible = false; });
  }
  function ord(n) { return n + (['th', 'st', 'nd', 'rd'][n > 3 ? 0 : n]); }
  function rivalFig(kind) {
    var g = new T.Group(), f = new T.Group(); g.add(f); f.scale.setScalar(1.12);
    part(new T.BoxGeometry(0.3, 0.035, 1.3), lam(kind === 0 ? 0x7a2e2e : kind === 1 ? 0x2f9e6b : 0xf2c14e), 0, 0.03, 0, f);
    function tube(m, r, a, b) { var o = new T.Mesh(limbGeo, m); o.scale.set(r, 1, r); f.add(o); stretch(o, new T.Vector3(a[0], a[1], a[2]), new T.Vector3(b[0], b[1], b[2])); }
    var h = new T.Group(), tt, hh;
    if (kind === 2) { var pg = penguin.clone(true); pg.visible = true; pg.position.set(0, 0.06, 0); pg.rotation.set(0, 0, 0); pg.scale.setScalar(1.15); f.add(pg); return g; }
    if (kind === 0) { tt = tK.clone(true); hh = hK.clone(true); h.position.set(0.0, 0.52, 0); h.rotation.z = -0.4; [-1, 1].forEach(function (sd) { tube(X.fur, 0.09, [0, 0.55, sd * 0.1], [0.12, 0.3, sd * 0.2]); tube(X.fur, 0.08, [0.12, 0.3, sd * 0.2], [0, 0.08, sd * 0.27]); tube(X.fur, 0.07, [0.2, 0.95, sd * 0.25], [0.3, 0.65, sd * 0.45]); }); }
    else { tt = tW.clone(true); hh = hW.clone(true); h.position.set(0.0, 0.5, 0); h.rotation.z = -0.15; var bl = part(jointGeo, Q.snow, 0, 0.36, 0, f); bl.scale.set(0.3, 0.3, 0.31); [-1, 1].forEach(function (sd) { tube(Q.wood, 0.022, [0.05, 0.95, sd * 0.2], [0.2, 0.75, sd * 0.55]); }); }
    tt.visible = hh.visible = true; hh.position.set(0.03, 0.72, 0); hh.rotation.y = 0.9; h.add(tt); h.add(hh); f.add(h); return g;
  }
  // Ember Canyon: red rock walls on both sides of the piste. Where a side route leaves, the wall steps out behind it.
  if (!BARE) CO.walls.forEach(function (rg) {                // rock walls on both sides of a chute. Where a side route leaves, the wall steps out behind it.
    [-1, 1].forEach(function (sd) {
      var P = [], I = [], n = 0, q, rnd = (function () { var t = sd > 0 ? 7 : 91; return function () { t = (t * 16807) % 2147483647; return t / 2147483647; }; })();
      for (q = rg[0]; q <= rg[1]; q += 7) {
        var off = samp(Wd, q) + (CANYON ? 7 : 4.5); LANES.forEach(function (L, i) { if (L.D * sd > 0 && q > L.s0 - 30 && q < L.s1 + 30) off = Math.max(off, Math.abs(LO(i, q)) + L.w + 7); });
        var wx = cx(q) + sd * (off + rnd() * 2.5), gy = ground(wx, q), h = (13 + rnd() * 10) * smooth((q - rg[0]) / 60) * smooth((rg[1] - q) / 60), lean = sd * (2 + rnd() * 5);
        P.push(wx, gy - 3, -q, wx + lean, gy + h, -q + rnd() * 3); if (n) { var b = n * 2; I.push(b - 2, b - 1, b, b - 1, b + 1, b); } n++;
      }
      var g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(I); g = g.toNonIndexed(); g.computeVertexNormals();
      var m = new T.Mesh(g, new T.MeshLambertMaterial({ color: CANYON ? 0x9a949c : MT ? 0x8f949c : 0x4a5468, side: T.DoubleSide, flatShading: true })); m.frustumCulled = false; scene.add(m);
    });
  });
  var RIV = [{ n: 'Krampus', T: 80, A: 5, L: 150, ph: 0.6, o: -3.5, mean: 0.9 }, { n: 'Frostwick', T: 86, A: 6, L: 120, ph: 2.1, o: 3.5, mean: 0.5 }, { n: 'Pip the penguin', T: 92, A: 4, L: 95, ph: 4, o: 7, mean: 0.3 }];
  (function () { var T0 = 0, q; for (q = 8; q < FINISH; q += 2) T0 += 2 / Math.max(8, samp(Vn, q)); RIV.forEach(function (r, i) { r.pace = 91.83 / r.T;                                     // 91.83: the plain ride time of the night mountain, so rivals are as much faster by day as the hill is
    r.g = casts(rivalFig(i)); r.g.visible = false; scene.add(r.g); }); })();
  if (el('modes') && REG === 1) el('modes').children[0].textContent = 'Boardercross';
  if (el('modes')) [].forEach.call(el('modes').children, function (b, j) { b.addEventListener('click', function (e) { e.stopPropagation(); this.blur(); if (state === 'play' || circ) return; if (!net) setMode(MODES[j]); else if (j > 2) toast(EVN[MODES[j]] + ' is a solo event', 'Leave the room to ride it', 'hint'); else if (net.host === net.you && !net.quick && net.phase === 'lobby') netSend({ t: 'ev', ev: MODES[j] }); else toast(net.quick ? 'Quick match is a race' : net.phase === 'lobby' ? 'The host picks the event' : 'Wait for the race to end', '', 'hint'); }); });
  setMode(mode);
  (function () {
    var box = el('daily'); if (!box) return; var b = document.createElement('button'); b.type = 'button'; var MN = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'], day = +DSTR.slice(6) + ' ' + MN[+DSTR.slice(4, 6) - 1];
    var what = REGN[DMT] + (DWX === 1 ? ' in heavy snow' : DWX === 2 ? ' in fog' : ', clear');
    if (DAILY) { ['modes', 'mts', 'circ', 'room'].forEach(function (id) { if (el(id)) el(id).hidden = true; }); if (el('blurb')) el('blurb').textContent = 'Daily run, ' + day + ': Presents on ' + what + '. The same for every rider today. The board below starts fresh each day.';
      b.textContent = 'Leave the daily run'; b.addEventListener('click', function (e) { e.stopPropagation(); if (state !== 'play') location.replace(location.pathname + '?ev=gifts'); }); }
    else { b.textContent = 'Daily run, ' + day + ': ' + what; b.addEventListener('click', function (e) { e.stopPropagation(); if (state !== 'play' && !net) location.replace(DURL); }); }
    box.appendChild(b);
    var b2 = document.createElement('button'); b2.type = 'button';
    if (SCHOOL) { ['modes', 'mts', 'circ', 'room', 'medals', 'board'].forEach(function (id) { if (el(id)) el(id).hidden = true; }); b.hidden = true; if (el('blurb')) el('blurb').textContent = 'Trick school: seven short lessons. Each one shows a move and waits until you land it. Nothing is scored.';
      b2.textContent = 'Leave the school'; b2.addEventListener('click', function (e) { e.stopPropagation(); if (state !== 'play') location.replace(location.pathname + '?ev=gifts'); }); }
    else { var seenS = false; try { seenS = localStorage.getItem('nz-powder-school') === '1'; } catch (e) {} b2.textContent = 'Trick school: 7 short lessons' + (seenS ? ' (done)' : ''); b2.addEventListener('click', function (e) { e.stopPropagation(); if (state !== 'play' && !net) location.replace(location.pathname + '?school=1&mt=0&ev=gifts'); }); }
    box.appendChild(b2);
  })();
  function rivalsModels() { if (net || baking) return; RIV.forEach(function (r, i) { if (i > 1 || r.mdl || r.gAI || !(RIDERS[i + 2] && RIDERS[i + 2].mesh)) return; var st = null; try { st = statue(i + 2, 0); } catch (e) { st = null; } r.mdl = true; if (st) { scene.remove(r.g); st.visible = false; r.g = st; scene.add(st); } }); }   // Krampus and Frostwick race as their models once the files are in
  function rivalsReset() { rivalsModels(); RIV.forEach(function (r, i) { r.s = 9 + i * 2.5; r.v = 11; r.vy = 0; r.push = 0; r.pv = 0; r.down = 0; r.safe = 0; r.wind = 0; r.arm = 0; r.off0 = r.o; r.dOff = 0; r.x = cx(r.s) + r.o; r.y = ground(cx(r.s) + r.o, r.s); r.gy0 = r.y; r.done = 0; r.ahead = true; r.tk = 0; r.ta = 0; r.tland = 0; r.wasOn = true; r.cr = 1; r.ln = 0; r.g.scale.set(1, 1, 1); r.g.visible = mode === 'race'; }); }
  function rivalsStep(dt) {
    if (mode !== 'race' || dt <= 0 || netRace()) return;
    RIV.forEach(function (r, ri) {
      var gr = GRUDGE[ri], band = clamp((s - r.s) / (gr > 0 ? 120 : 250), -0.1 - gr * 0.05, 0.12 + gr * 0.05), tv = r.s > FINISH + 25 ? 0 : r.down > 0 ? 4 : samp(Vn, r.s) * r.pace * (1 + band);
      r.v += (tv - r.v) * Math.min(1, dt * (r.down > 0 ? 4 : 1.8)); r.s += r.v * dt; if (r.down > 0) r.down -= dt; if (r.safe > 0) r.safe -= dt;
      // a rival close beside you drifts in, then winds up a shove: you have a moment to move off or to push first
      var dxp = x - r.x, reach = state === 'play' && Math.abs(r.s - s) < 2.4 && Math.abs(dxp) < 2.5 && Math.abs(r.y - y) < 1.6 && r.down <= 0;
      if (state === 'play' && r.down <= 0 && Math.abs(r.s - s) < 5 && Math.abs(dxp) > 1.9 && Math.abs(dxp) < 6 + gr * 3 && Math.random() < r.mean * (1 + gr * 1.5) * dt) r.pv = (dxp > 0 ? 1 : -1) * 3;
      if (r.wind > 0) { r.wind -= dt; if (r.wind <= 0) { r.arm = 0.35; if (reach && safe <= 0 && tumble <= 0) { r.safe = 2; wipeout(r.n + ' pushes you over'); if (gr > 0) { GRUDGE[ri] = Math.max(0, gr - 1); grudgeSave(); (function (i) { setTimeout(function () { if (state === 'play') toast(EVEN[i], '', 'bad'); }, 1300); })(ri); } } } }
      else if (reach && r.safe <= 0 && safe <= 0 && tumble <= 0 && Math.random() < r.mean * (0.9 + gr * 1.2) * dt) r.wind = 0.45;
      if (r.arm > 0) r.arm -= dt;
      r.push += r.pv * dt; r.pv *= Math.pow(0.12, dt); r.push *= Math.pow(0.55, dt);
      var w = Math.max(2, samp(Wd, r.s) - 3), k = smooth((r.s - 9) / 60), off = clamp(lerp(r.o, r.A * Math.sin(r.s / r.L + r.ph), k) + r.push, -w, w), rx = cx(r.s) + off, gy = ground(rx, r.s);
      r.dOff = (off - r.off0) / dt; r.off0 = off; r.x = rx;
      var gv = clamp((gy - r.gy0) / dt, -40, 40); r.vy -= G * dt; r.y += r.vy * dt; var on = r.y <= gy + 0.02 || (r.wasOn && r.y - gy < 0.5 && r.vy - gv < 3.2); if (on) { r.vy = clamp((gy - r.gy0) / dt, -40, 40); r.y = gy; } r.gy0 = gy;
      // rivals ride like riders: they lean into turns, hop now and then, and spin, flip or grab when they get air
      if (on && r.down <= 0 && r.s > 60 && r.s < FINISH - 40 && Math.random() < 0.015 * dt) { r.vy += 5.2; r.y += 0.06; on = false; }
      if (!on && r.wasOn && r.down <= 0 && r.s > 40 && r.vy - gv > 2.5) { var pick = Math.random(); r.tk = pick < 0.4 ? 1 : pick < 0.6 ? 2 : pick < 0.85 ? 3 : 0; r.ta = 0; r.tdir = Math.random() < 0.5 ? 1 : -1; r.tt = 0; }
      if (!on && r.tk) { r.tt += dt; if (r.tk < 3) r.ta += (r.tk === 1 ? 7.5 : 6.5) * dt * r.tdir; }
      if (on && r.tk) { if (r.tt > 0.45 && Math.abs(r.s - s) < 70 && state === 'play') netFeed(r.n + ': ' + (r.tk === 1 ? (Math.abs(r.ta) > 9 ? 'double spin' : Math.abs(r.ta) > 4.6 ? 'full spin' : 'half spin') : r.tk === 2 ? 'flip' : 'board grab')); r.tk = 0; r.ta = Math.round(r.ta / (Math.PI * 2)) * Math.PI * 2 - r.ta; r.ta = -r.ta; r.tland = 1; }
      if (on && r.tland) { r.ta *= Math.pow(0.0005, dt); if (Math.abs(r.ta) < 0.02) { r.ta = 0; r.tland = 0; } }
      r.wasOn = on; var grabN = !on && r.tk === 3 ? 1 : 0; r.cr = (r.cr || 1) + ((grabN ? 0.7 : on ? 0.93 + Math.sin(clock * 2.3 + ri * 2) * 0.04 - Math.min(0.12, Math.abs(r.dOff) * 0.02) : 1.02) - (r.cr || 1)) * Math.min(1, dt * 10);
      r.ln = (r.ln || 0) + (clamp(-r.dOff * 0.07, -0.45, 0.45) - (r.ln || 0)) * Math.min(1, dt * 6); r.g.scale.set(1, r.cr, 1);
      r.g.position.set(rx, r.y + (r.down > 0 ? Math.abs(Math.sin(r.down * 8)) * 0.5 : 0), -r.s); r.g.visible = Math.abs(r.s - s) < 260;
      if (r.down > 0) r.g.rotation.set(r.down * 12, r.down * 7, 0);
      else r.g.rotation.set((on ? Math.atan((ground(rx, r.s + 0.6) - ground(rx, r.s - 0.6)) / 1.2) : (r.px || 0) * 0.96) + (r.tk === 2 || (r.tland && r.tkWas === 2) ? r.ta : 0), -Math.cos(r.s / r.L + r.ph) * r.A / r.L * k * 1.2 - r.pv * 0.05 + (r.tk === 2 || (r.tland && r.tkWas === 2) ? 0 : r.ta || 0), (r.wind > 0 ? -0.35 : r.arm > 0 ? 0.45 : 0) * (x > r.x ? 1 : -1) + r.ln + grabN * 0.5);
      r.px = on ? Math.atan((ground(rx, r.s + 0.6) - ground(rx, r.s - 0.6)) / 1.2) : (r.px || 0) * 0.96; if (r.tk) r.tkWas = r.tk;
      if (r.g.userData.pz) { var pzR = r.down > 0 ? 2 : grabN ? 3 : !on ? 2 : r.wind > 0 ? 1 : 0; r.g.userData.pz.forEach(function (o, i2) { o.visible = i2 === pzR; }); r.g.scale.set(1, 1, 1); }
      if (!r.done && r.s >= FINISH) r.done = time || 0.01;
      // a crash, body on body: both go down
      if (state === 'play' && r.down <= 0 && r.safe <= 0 && safe <= 0 && tumble <= 0 && Math.abs(r.s - s) < 1.2 && Math.abs(rx - x) < 0.85 && Math.abs(r.y - y) < 1.4) { rivalDown(r, x > rx ? -1 : 1); wipeout('You and ' + r.n + ' crash'); }
      // rivals do the same to each other
      for (var j = ri + 1; j < RIV.length; j++) { var o = RIV[j]; if (o.down > 0 || r.down > 0 || o.safe > 0 || r.safe > 0 || Math.abs(o.s - r.s) > 2.2 || Math.abs(o.x - rx) > 2.3) continue;
        if (Math.abs(o.s - r.s) < 1.2 && Math.abs(o.x - rx) < 0.85) { rivalDown(r, rx > o.x ? 1 : -1); rivalDown(o, rx > o.x ? -1 : 1); }
        else if (Math.random() < 0.7 * dt) { var hit = Math.random() < r.mean / (r.mean + o.mean) ? o : r, by = hit === r ? o : r; by.arm = 0.35; by.safe = 1.5; rivalDown(hit, hit.x > by.x ? 1 : -1); } }
      if (state === 'play' && time > 6) { if (r.ahead && s > r.s + 3) { r.ahead = false; toast('You pass ' + r.n, ord(place()) + ' of ' + nRacers() + '', 'gold'); } else if (!r.ahead && r.s > s + 3) { r.ahead = true; toast(r.n + ' passes you', ord(place()) + ' of ' + nRacers() + '', 'bad'); } }
    });
  }
  // Grudges. A rival you push remembers it: he hunts you for the rest of the race and starts the next ones angry.
  // It fades by one step for each race you leave him alone, and when he gets you back.
  var GRUDGE = [0, 0, 0]; try { var g1 = JSON.parse(localStorage.getItem('nz-powder-grudge') || '[]'); if (g1.length === 3) GRUDGE = g1.map(function (v) { return clamp(+v || 0, 0, 3); }); } catch (e) {}
  var pushedNow = [0, 0, 0];
  function grudgeSave() { try { localStorage.setItem('nz-powder-grudge', JSON.stringify(GRUDGE)); } catch (e) {} }
  var TAUNT = [['Krampus: "I will remember that."', 'Krampus: "Birch for you, boy."', 'Krampus: "Run. It will not help."'], ['Frostwick: "That was cold."', 'Frostwick: "I never melt. I never forget."', 'Frostwick: "Mind the carrot."'], ['Pip: "Rude!"', 'Pip: "I bite, you know."', 'Pip: "Flippers up. It is on."']];
  var EVEN = ['Krampus: "Now we are even."', 'Frostwick: "Chill out down there."', 'Pip: "Ha! Belly slide!"'];
  function rivalDown(r, sg) { r.down = 1.5; r.safe = 3.5; r.pv = sg * 4; r.wind = 0; if (Math.abs(r.s - s) < 80) puff(r.x, r.y + 0.3, -r.s, 18, 6); }
  // Your push: on the snow the Grab button shoves the nearest rider in reach. He falls, you stay up.
  var pushT = 0, pushCd = 0, pushSide = 1, grabWas = false;
  function pushStep(dt) {
    if (pushT > 0) pushT -= dt; if (pushCd > 0) pushCd -= dt;
    var edge = inp.grab && !grabWas; grabWas = inp.grab;
    if (!edge || mode !== 'race' || !(grounded || rail) || tumble > 0 || pushCd > 0) return;
    var best = null, bd = 1e9; RIV.forEach(function (r) { var d = Math.abs(r.s - s) + Math.abs(r.x - x); if (r.down <= 0 && Math.abs(r.s - s) < 2.6 && Math.abs(r.x - x) < 2.7 && Math.abs(r.y - y) < 1.6 && d < bd) { bd = d; best = r; } });
    pushT = 0.32; pushCd = 0.7; pushSide = best ? (best.x > x ? 1 : -1) : pushSide; S.jump();
    if (best) { rivalDown(best, best.x > x ? 1 : -1); if (best.net) netSend({ t: 'push', to: best.net.slot }); else { var bi = RIV.indexOf(best); GRUDGE[bi] = Math.min(3, GRUDGE[bi] + 1.5); pushedNow[bi] = 1; grudgeSave(); setTimeout(function () { if (state === 'play') toast(TAUNT[bi][Math.floor(Math.random() * 3)], '', 'bad'); }, 1100); } score += 500; meter = Math.min(1, meter + 0.1); shake = 0.4; S.land(0.5); toast('You push over ' + best.n, '+500', 'gold'); }
  }
  // ================= Live rooms =================
  // Up to four riders race at the same time. Each phone works out its own rider and tells the room where he is, ten times a second.
  // The other riders are drawn from what they last said, carried forward at their speed, so a late message does not freeze them.
  // A push is decided by the rider who pushes, a crash by whoever sees it first; the room passes the word and the other rider falls on his own phone.
  var net = null, netHold = 0, netBeat = 0, wasNet = false;
  var ROOM_URL = (location.protocol === 'https:' ? 'wss://' : 'ws://') + ((/^localhost$|^127\./.test(location.hostname) && (/[?&]roomhost=([\w.:-]+)/.exec(location.search) || [])[1]) || location.host) + '/api/room/';
  function netRace() { return !!(net && net.racing); }
  var raceN = 4;                                              // riders in the race that is on or just ended
  function nRacers() { return raceN; }
  function netSend(m) { if (net && net.open && net.ws.readyState === 1) try { net.ws.send(JSON.stringify(m)); } catch (e) {} }
  function netName(slot) { var n = 'A rider'; if (net) net.list.forEach(function (p) { if (p.i === slot) n = clean(p.n); }); return n; }
  // A phone drops the connection when the browser goes to the background, for example to send the link. So the game joins the room again by itself,
  // and keeps the room code in the address, so a reload of the page comes back to the same room.
  var rejoin = null, EVN = { race: BX ? 'Boardercross' : 'Race', air: 'Big Air', gifts: 'Presents', pipe: 'Half Pipe', slope: 'Slopestyle' };
  function roomURL(code) { try { history.replaceState(null, '', location.pathname + (code ? '?room=' + code : '')); } catch (e) {} }
  document.addEventListener('visibilitychange', function () { if (document.hidden) return; if (!net && rejoin) netJoin(rejoin.code, 1); else if (net && net.ws.readyState > 1 && !(net.racing && state === 'play')) { var c = net.code; netLeave(); netJoin(c, 1); } });
  function netJoin(code, retry) {
    if (net) netLeave(); rejoin = null; if (!window.WebSocket) return; var qn = /^quick/.test(code) ? +code.slice(5) || 1 : 0; if (qn && setMode('race', code) === false) return; roomURL(code);
    var ws; try { ws = new WebSocket(ROOM_URL + code + '?n=' + encodeURIComponent(who) + '&r=' + riderI + '&k=' + (SKI ? 1 : 0) + '&mt=' + REG + '&ev=' + mode); } catch (e) { return; }
    var me = net = { ws: ws, code: code, open: false, you: -1, host: -1, phase: 'lobby', list: [], racing: false, count: 1, res: [], note: 'Joining the room', retry: retry || 0, qn: qn };
    ws.onopen = function () { me.open = true; me.note = ''; me.retry = 0; netUI(); };
    ws.onmessage = function (e) { var m; try { m = JSON.parse(e.data); } catch (x) { return; } if (net === me && m) netGot(m); };
    ws.onclose = function () { if (net !== me) return; var was = me.open; me.open = false;
      if (me.racing && state === 'play') { toast('Connection lost', 'You ride on alone', 'bad'); RIV.forEach(function (r) { if (r.net) r.net.gone = true; }); me.dead = true; netUI(); return; }
      netClear(); net = null;
      if (!was && !me.retry && me.qn && me.qn < 4) { netJoin('quick' + (me.qn + 1)); return; }      // that public room is full: try the next
      if ((was || me.retry) && me.retry < 5) { var n = me.retry + 1; rejoin = { code: code }; netUI('Connection lost. Joining room ' + code.toUpperCase() + ' again.'); setTimeout(function () { if (!net && rejoin && rejoin.code === code && !document.hidden) netJoin(code, n); }, 700 * n); return; }
      roomURL(''); netUI(was || me.retry ? 'The room could not be reached. Make a new room or open the link again.' : 'The room is full or could not be reached'); };
    netUI();
  }
  function netClear() { RIV.forEach(function (r) { if (r.n0) r.n = r.n0; r.net = null; if (r.gAI) { scene.remove(r.g); r.g = r.gAI; r.gAI = null; } }); }
  // A friend's rider in a live race: a still copy of the modeled rider in a riding stance, with a board. Made once per rider.
  var _sv = new T.Vector3(), _sa = new T.Vector3();
  // Four stances per rider (ride, crouch, air, grab), each baked once. A friend's figure holds all four and shows the one that friend is in.
  function statue1(k, pz, ski) {
    var r = RIDERS[k], ix = pz + (ski ? 4 : 0), ski0 = SKI; r.statues = r.statues || []; if (r.statues[ix]) return r.statues[ix].clone(); SKI = !!ski; gearLook();
    var keep = riderI, sv = [grounded, grab, grabKind, charging, tuck, crouchS, leanS, rail, tumble, landT, clock, deckY]; baking = true; if (keep !== k) setRider(k);
    grounded = pz < 2; grab = pz === 3; grabKind = pz === 3 ? 'N' : ''; charging = pz === 1; tuck = 0; rail = null; tumble = 0; landT = 0; leanS = 0;
    for (var q = 0; q < 24; q++) pose(0.05);
    var inner = null; try {
    var g0 = r.mesh.geometry, P = g0.attributes.position, SI = g0.attributes.skinIndex, SW = g0.attributes.skinWeight, out = new Float32Array(P.count * 3), inv = r.mesh.skeleton.boneInverses, mats = r.bones.map(function (b, i) { return new T.Matrix4().multiplyMatrices(b.matrix, inv[i]); });
    for (var i = 0; i < P.count; i++) { _sa.set(0, 0, 0); for (var j = 0; j < 4; j++) { var w = SW.array[i * 4 + j]; if (w > 0) { _sv.fromBufferAttribute(P, i).applyMatrix4(mats[SI.array[i * 4 + j]]); _sa.addScaledVector(_sv, w); } } out[i * 3] = _sa.x; out[i * 3 + 1] = _sa.y; out[i * 3 + 2] = _sa.z; }
    var g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(out, 3)); g.setAttribute('uv', g0.attributes.uv); g.setIndex(g0.index); g.computeVertexNormals();
    var tx = r.mesh.material.map, m = new T.Mesh(g, new T.MeshLambertMaterial({ map: tx, emissive: 0xffffff, emissiveMap: tx, emissiveIntensity: 0.3 })); inner = new T.Group();
    inner.scale.setScalar(r.model.k || r.k || 1); inner.add(m); var dk = new T.Group(); inner.add(dk); if (ski) { m.rotation.y = Math.PI / 2; [-1, 1].forEach(function (sd) { var sm = new T.Mesh(new T.BoxGeometry(0.09, 0.03, 1.7), lam(k ? 0x2f9e6b : 0xf2c14e)); sm.position.x = sd * 0.13; dk.add(sm); }); arms.forEach(function (A) { var pc = A.pole.clone(); pc.visible = true; m.add(pc); }); } else dk.add(new T.Mesh(new T.BoxGeometry(0.3, 0.04, 1.5), lam(k ? 0x2f9e6b : 0x3b8fd6))); dk.position.y = pz === 3 ? 0.3 : 0.04; if (pz === 3) dk.rotation.z = 0.45;
    } catch (e) { inner = null; if (window.console) console.log('statue', e && e.message); }
    grounded = sv[0]; grab = sv[1]; grabKind = sv[2]; charging = sv[3]; tuck = sv[4]; crouchS = sv[5]; leanS = sv[6]; rail = sv[7]; tumble = sv[8]; landT = sv[9]; clock = sv[10]; deckY = sv[11];
    SKI = ski0; gearLook(); if (keep !== k) setRider(keep); baking = false; pose(0); if (!inner) return null; r.statues[ix] = inner; return inner.clone();
  }
  function statue(k, ski) {
    if ((k === 2 || k === 3) && !(RIDERS[k] && RIDERS[k].mesh)) { var c = RIV[k - 2].gAI || RIV[k - 2].g; return c.clone(); }      // Krampus and Frostwick are built figures already
    var r = RIDERS[k]; if (!r || !r.mesh) return null; var grp = new T.Group(); grp.userData.pz = [];
    for (var pz = 0; pz < 4; pz++) { var st = statue1(k, pz, ski); if (!st) return null; st.visible = pz === 0; grp.userData.pz.push(st); grp.add(st); } casts(grp); return grp;
  }
  function callout(t) { netFeed(t); }
  function netFeed(t) { var f = el('feed'); if (!f) { toast(t, '', 'hint'); return; } f.textContent = t; f.hidden = false; clearTimeout(netFeed.t); netFeed.t = setTimeout(function () { f.hidden = true; }, 5000); }
  function netLeave() { rejoin = null; if (!net) return; var w = net.ws; netClear(); net = null; roomURL(''); try { w.close(); } catch (e) {} netUI(); }
  function netGot(m) {
    if (m.t === 'hi' || m.t === 'room') {
      if (m.t === 'hi') { net.you = m.you; if (m.mt !== REG) { try { localStorage.setItem('nz-powder-mt', String(m.mt)); } catch (e) {} location.replace(location.pathname + '?ev=race&mt=' + m.mt + '&room=' + net.code); return; } }
      if (m.t === 'hi' && m.quick && m.phase === 'race' && net.qn && net.qn < 4) { netJoin('quick' + (net.qn + 1)); return; }      // a race is on in that public room: try the next
      if (m.ev && m.ev !== mode) { var c0 = net.code; if (setMode(m.ev, c0) === false) return; toast('Event: ' + EVN[m.ev], '', 'hint'); }
      net.quick = !!m.quick; net.soonAt = m.soon ? Date.now() + m.soon : 0;
      var was = net.list || [], now = m.list || [], had = net.met, hostWas = net.host; net.met = true;
      net.host = m.host; if (had && hostWas !== m.host && m.host === net.you && state !== 'play') toast('You are the host now', 'You start the race', 'hint'); net.phase = m.phase; net.list = now;
      if (had) now.forEach(function (p) { if (p.i !== net.you && !was.some(function (q) { return q.i === p.i; })) {      // a rider came in: say so, with a chime
        toast(clean(p.n) + ' joined', now.length + ' riders in the room', 'hint'); [659, 880, 1319].forEach(function (f, i) { tone(f, 0.25, 'triangle', 0.2, 0, AC && AC.currentTime + i * 0.09); }); try { if (navigator.vibrate) navigator.vibrate([60, 40, 60]); } catch (e) {} } });
      if (had) was.forEach(function (q) { if (q.i !== net.you && state !== 'play' && !now.some(function (p) { return p.i === q.i; })) toast(clean(q.n) + ' left the room', '', 'hint'); });
      RIV.forEach(function (r) { if (r.net && !net.list.some(function (p) { return p.i === r.net.slot; })) { if (!r.net.gone && state === 'play') toast(r.n + ' left the race', '', 'hint'); r.net.gone = true; } });
      if (m.phase === 'lobby' && net.racing && state !== 'play') { net.racing = false; netClear(); }
      netUI(); return;
    }
    if (m.t === 's') { RIV.forEach(function (r) { if (r.net && r.net.slot === m.i) { r.net.d = m.d; r.net.at = clock; if (!r.net.seen) { r.net.seen = true; r.x = m.d[0]; r.s = m.d[1]; r.y = m.d[2]; } } }); return; }
    if (m.t === 'go') {
      net.list = m.list || net.list; net.phase = 'race'; net.res = []; net.dead = false; netClear();
      var others = net.list.filter(function (p) { return p.i !== net.you; }); net.count = others.length + 1;
      RIV.forEach(function (r, k) { var p = others[k]; r.n0 = r.n0 || r.n; if (p) { r.n = clean(p.n); r.net = { slot: p.i, d: null, at: 0, seen: false, gone: false, fl: 0 }; r.rk = p.r | 0; r.ski = p.k ? 1 : 0; } });
      net.racing = true; if (rp) rpEnd(); start(); raceN = net.count;
      RIV.forEach(function (r) { if (!r.net) return; var st = null; try { st = statue(r.rk, r.ski); } catch (e) { st = null; if (window.console) console.log('statue', e && e.message); } if (st) { r.gAI = r.g; r.gAI.visible = false; r.g = st; scene.add(st); } });   // friends ride as the rider they picked
      setWx(0); x = cx(s) + (net.you - 1.5) * 3.4; y = ground(x, s); camY = y; camX = x; grounded = true; vy = (ground(x, s + 1) - ground(x, s - 1)) / 2 * v; yaw = 0; pitch = 0; safe = 3; netHold = (m.wait || 4000) / 1000; netUI(); return;
    }
    if ((m.t === 'push' || m.t === 'crash') && state === 'play' && netHold <= 0 && safe <= 0 && tumble <= 0) { wipeout(m.t === 'push' ? netName(m.from) + ' pushes you over' : 'You and ' + netName(m.from) + ' crash'); return; }
    if (m.t === 'j') { netFeed(netName(m.i) + ': jump ' + m.k + ', ' + fmt(m.p)); return; }
    if (m.t === 'res') { net.res = m.list || []; var last = net.res[net.res.length - 1]; if (state === 'play' && last && last.i !== net.you) toast(clean(last.n) + ' finishes', mode === 'race' ? mmss(last.time) : fmt(last.score) + ' points', 'hint'); netUI(); }
  }
  // The other riders, every frame, in real time.
  function netStep(dt) {
    if (!netRace() || dt <= 0) return;
    netBeat -= dt; if (netBeat <= 0 && (state === 'play' || state === 'done')) { netBeat = 0.1; netSend({ t: 's', d: [Math.round(x * 100) / 100, Math.round(s * 100) / 100, Math.round(y * 100) / 100, Math.round(v * 10) / 10, Math.round(vx * 10) / 10, Math.round(vy * 10) / 10, Math.round(yaw) + (sw ? 180 : 0), (tumble > 0 ? 1 : 0) + (state === 'done' ? 2 : 0) + (grounded || rail ? 0 : 4), Math.round(pitch), !(grounded || rail) ? (grab ? 3 : 2) : charging || tuck > 0.3 ? 1 : 0] }); }
    RIV.forEach(function (r) {
      var n = r.net; if (!n || n.gone || !n.d) { r.g.visible = false; if (!n || n.gone) { r.s = -999; r.done = 0; } return; }
      var d = n.d, age = Math.min(0.6, clock - n.at), air = d[7] & 4, k = Math.min(1, dt * 9);
      var ts = d[1] + d[3] * age, tx = d[0] + d[4] * age, ty = air ? Math.max(ground(tx, ts), d[2] + d[5] * age - 0.5 * G * age * age) : ground(tx, ts);
      r.s += (ts - r.s) * k; r.x += (tx - r.x) * k; r.y += (ty - r.y) * Math.min(1, dt * 14); r.v = d[3];
      if (r.down > 0) r.down -= dt; if (r.safe > 0) r.safe -= dt; var fallen = r.down > 0 || (d[7] & 1);
      r.g.visible = mode !== 'air' && Math.abs(r.s - s) < 260; r.g.position.set(r.x, r.y + (fallen ? Math.abs(Math.sin(clock * 8)) * 0.5 : 0), -r.s);
      n.yw = n.yw === undefined ? d[6] : n.yw + (d[6] - n.yw) * Math.min(1, dt * 12); n.pt = n.pt === undefined ? (d[8] || 0) : n.pt + ((d[8] || 0) - n.pt) * Math.min(1, dt * 12);     // spins and flips, smoothed between messages
      var lean = air ? 0 : clamp((d[4] - bendAt(r.x, r.s) * d[3]) * 0.06, -0.5, 0.5); n.ln = (n.ln || 0) + (lean - (n.ln || 0)) * Math.min(1, dt * 6);
      if (fallen) r.g.rotation.set(clock * 12, clock * 7, 0); else r.g.rotation.set((air ? 0 : Math.atan((ground(r.x, r.s + 0.6) - ground(r.x, r.s - 0.6)) / 1.2)) + n.pt * Math.PI / 180, -Math.atan2(d[4] - bendAt(r.x, r.s) * d[3], Math.max(4, d[3])) - n.yw * Math.PI / 180, -n.ln);
      if (r.g.userData.pz) { var pz = fallen ? 2 : d[9] | 0; r.g.userData.pz.forEach(function (o, i) { o.visible = i === pz; }); }
      if (!r.done && ((d[7] & 2) || r.s >= FINISH)) r.done = time || 0.01;
      if (state !== 'play' || netHold > 0 || mode !== 'race') return;
      // a crash, body on body: both go down. I fall here, and the room tells the other rider to fall on his phone.
      if (!fallen && r.safe <= 0 && safe <= 0 && tumble <= 0 && Math.abs(r.s - s) < 1.2 && Math.abs(r.x - x) < 0.85 && Math.abs(r.y - y) < 1.4) { rivalDown(r, x > r.x ? -1 : 1); netSend({ t: 'crash', to: n.slot }); wipeout('You and ' + r.n + ' crash'); }
      if (time > 6) { if (r.ahead && s > r.s + 3) { r.ahead = false; toast('You pass ' + r.n, ord(place()) + ' of ' + nRacers(), 'gold'); } else if (!r.ahead && r.s > s + 3) { r.ahead = true; toast(r.n + ' passes you', ord(place()) + ' of ' + nRacers(), 'bad'); } }
    });
  }
  // The room box on the start screen.
  function netUI(note) {
    var box = el('room'); if (!box) return; box.textContent = ''; if (DAILY || SCHOOL) return;
    function line(t, c) { var d = document.createElement('div'); d.textContent = t; if (c) d.className = c; box.appendChild(d); return d; }
    function btn(t, f) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.addEventListener('click', function (e) { e.stopPropagation(); this.blur(); f(b); }); box.appendChild(b); return b; }
    if (!net) { if (note) line(note, 'dim'); btn('Quick match: race anyone who is waiting', function () { netJoin('quick1'); });
      btn('Play friends live: make a room', function () { var c = '', A = 'abcdefghjkmnpqrstuvwxyz23456789'; for (var i = 0; i < 5; i++) c += A.charAt(Math.floor(Math.random() * A.length)); netJoin(c); }); el('go').textContent = state === 'done' ? 'Ride again' : 'Drop in'; return; }
    var host = net.host === net.you;
    line((net.quick ? 'Quick match' : 'Room ' + net.code.toUpperCase() + ', ' + EVN[mode]) + (net.open ? '' : ': ' + (net.note || 'not connected')), 'head');
    net.list.forEach(function (p) { line(clean(p.n) + (p.i === net.you ? ' (you)' : '') + (p.i === net.host ? ', host' : ''), p.i === net.you ? 'me' : ''); });
    if (net.res.length) { line('Last round', 'head'); net.res.forEach(function (r, i) { line(ord(i + 1) + '  ' + clean(r.n) + '  ' + (mode === 'race' ? mmss(r.time) : fmt(r.score)), r.i === net.you ? 'me' : ''); }); }
    var soon = net.soonAt ? Math.max(1, Math.ceil((net.soonAt - Date.now()) / 1000)) : 0;
    if (net.quick) line(net.phase === 'race' ? 'A race is on. You are in the next one.' : net.list.length < 2 ? 'No one else is waiting right now. The race starts by itself 8 seconds after a rider joins. Leave the room to ride alone.' : 'The race starts by itself in about ' + (soon || 8) + ' seconds.', 'dim');
    else line(net.phase === 'race' ? (host ? 'A round is on.' : 'A round is on. You are in the next one. It starts when the riders are down and the host presses start.') : net.list.length < 2 ? 'Share the link. The round can start when a friend is in the room. Up to 4 riders.' : host ? 'All here? Pick Race, Big Air or Presents above, then start.' : 'The host picks the event and starts.', 'dim');
    if (!net.quick) btn('Share the link', function (b) { var url = 'https://nazare.io/powder/?room=' + net.code, d = { url: url };
      if (navigator.share) { navigator.share(d).catch(function () {}); return; } if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { b.textContent = 'Link copied'; }); });
    btn('Leave the room', netLeave);
    el('go').textContent = net.quick ? (net.phase === 'race' ? 'Wait for the race to end' : net.list.length < 2 ? 'Wait for a rider' : 'Get ready') : net.list.length < 2 ? 'Wait for a friend to join' : host ? (net.phase === 'race' ? 'Start a new round now' : 'Start') : net.phase === 'race' ? 'Wait for the round to end' : 'Wait for the host';
  }
  function place() { var p = 1; RIV.forEach(function (r) { if (r.done || r.s > s) p++; }); return p; }
  var myPlace = 0, PLACE_PTS = [0, 10000, 5000, 2000, 0];
  // Ghost: your fastest race on this phone, as a pale rider on the same clock.
  var AKEY = 'nz-powder-air-best' + (DAY ? '-' + DAY : '');
  var ghost = null, ghostRec = [], ghostNew = false, GKEY = 'nz-powder-ghost' + (RB ? '-' + RB : '');
  try { ghost = JSON.parse(localStorage.getItem(GKEY) || 'null'); if (!ghost || !ghost.p || ghost.p.length < 30) ghost = null; } catch (e) { ghost = null; }
  var ghostFig = new T.Group(), ghostMat = new T.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.3, depthWrite: false });
  part(new T.BoxGeometry(0.3, 0.04, 1.3), ghostMat, 0, 0.04, 0, ghostFig); part(new T.CylinderGeometry(0.2, 0.26, 0.95, 10), ghostMat, 0.03, 0.75, 0, ghostFig).rotation.z = -0.25; part(new T.SphereGeometry(0.2, 12, 8), ghostMat, 0.16, 1.42, 0, ghostFig);
  ghostFig.scale.setScalar(1.15); ghostFig.visible = false; scene.add(ghostFig);
  // Map, top left: the course from above, top to village, with a dot for each racer. You are the gold dot.
  var ghostS = -1, mapC = el('map'), mapG = mapC && mapC.getContext('2d'), mapN = 0, MAPCOL = ['#e0564c', '#9fd6ff', '#f2a03a'];
  // The map shows the stretch of the course the racers are on. It zooms out only as far as it must to hold them all.
  var mapA = 0, mapB = 600;
  function mapDraw() {
    if (!mapG) return; var on = state === 'play' && mode !== 'air'; mapC.hidden = !on; if (!on || mapN++ % 3) return;
    var g = mapG, k = mapC.width / 54, q, lo = s, hi = s, race = mode === 'race';
    if (race) RIV.forEach(function (r) { if (r.s >= 0 && !r.done) { lo = Math.min(lo, r.s); hi = Math.max(hi, r.s); } });
    lo -= 90; hi += 150; if (hi - lo < 420) { var mid = (lo + hi) / 2 + 40; lo = mid - 210; hi = mid + 210; }
    mapA += (lo - mapA) * 0.12; mapB += (hi - mapB) * 0.12;
    var span = mapB - mapA, ys = 148 / span, xs = clamp(ys * 1.6, 0.3, 0.75), x0 = cx(clamp((mapA + mapB) / 2, 0, FINISH));
    function X(px) { return 27 + (px - x0) * xs; } function Y(q) { return 6 + (q - mapA) * ys; }
    g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, 54, 160); g.fillStyle = 'rgba(8,14,26,.5)'; g.fillRect(0, 0, 54, 160);
    g.save(); g.beginPath(); g.rect(0, 0, 54, 160); g.clip(); g.lineCap = g.lineJoin = 'round';
    var q0 = Math.max(0, Math.floor(mapA / 10) * 10), q1 = Math.min(FINISH, mapB + 10);
    [['rgba(255,255,255,.3)', 2], ['rgba(255,255,255,.9)', 0]].forEach(function (pass) { g.strokeStyle = pass[0]; g.lineWidth = pass[1] ? Math.max(3, 2 * samp(Wd, clamp(s, 0, FINISH)) * xs) : 1.2; g.beginPath(); for (q = q0; q <= q1; q += 10) { if (q === q0) g.moveTo(X(cx(q)), Y(q)); else g.lineTo(X(cx(q)), Y(q)); } g.stroke(); });
    g.fillStyle = '#4d9fe6'; gaps.forEach(function (gp) { if (gp.s > mapA && gp.s < mapB) g.fillRect(X(cx(gp.s)) - 6, Y(gp.s) - 1, 12, 2); });
    if (FINISH < mapB) { g.fillStyle = '#e8c56a'; g.fillRect(X(cx(FINISH)) - 9, Y(FINISH) - 1, 18, 2); }
    function dot(q, px, col, r) { g.fillStyle = col; g.beginPath(); g.arc(clamp(X(px), 3, 51), Y(clamp(q, mapA, mapB)), r, 0, 6.2832); g.fill(); g.strokeStyle = 'rgba(5,10,20,.8)'; g.lineWidth = 0.8; g.stroke(); }
    if (race) { if (ghost && ghostS >= 0 && time > 1.5) dot(ghostS, cx(clamp(ghostS, 0, FINISH)), 'rgba(255,255,255,.55)', 2.4); RIV.forEach(function (r, i) { if (r.s >= 0) dot(Math.min(r.s, FINISH), r.x, r.down > 0 ? '#777' : MAPCOL[i], 3); }); }
    dot(s, x, '#e8c56a', 3.6); g.restore();
  }
  function ghostStep() {
    ghostS = -1; if (mode !== 'race' || netRace()) { ghostFig.visible = false; return; }
    if (state === 'play' && time >= ghostRec.length / 3 * 0.1) ghostRec.push(Math.round(x * 10), Math.round(y * 10), Math.round(s * 10));
    if (!ghost || state !== 'play') { ghostFig.visible = false; return; }
    var f = time / 0.1, i = Math.min(f | 0, ghost.p.length / 3 - 2), k = Math.min(1, f - i), p = ghost.p, a = i * 3;
    if (i < 0 || a + 5 >= p.length) { ghostFig.visible = false; return; }
    var gs = lerp(p[a + 2], p[a + 5], k) / 10; ghostS = gs; ghostFig.position.set(lerp(p[a], p[a + 3], k) / 10, lerp(p[a + 1], p[a + 4], k) / 10, -gs); ghostFig.visible = time > 1.5 && Math.abs(gs - s) < 220 && Math.abs(gs - s) > 1.5;
  }
  function ghostSave() { ghostNew = !ghost || time < ghost.t; if (ghostNew) { ghost = { t: time, p: ghostRec.slice() }; try { localStorage.setItem(GKEY, JSON.stringify(ghost)); } catch (e) {} } }
  // Weather: most runs are clear, some have heavy snow, a few have fog.
  var WX = [{ n: '', near: 90, far: 430, size: 0.22, fall: 1 }, { n: 'Heavy snow', tip: 'You see less far', near: 55, far: 280, size: 0.42, fall: 1.6 }, { n: 'Fog on the mountain', tip: 'Watch for the trees', near: 22, far: 170, size: 0.2, fall: 0.8 }], wx = 0;
  function setWx(i) { wx = i; var w = WX[i]; scene.fog.near = w.near; scene.fog.far = w.far; flakes.m.material.size = w.size; }
  // Big Air
  var ev = { i: 0, s0: 0, h: 0, wait: 0, res: [] };
  var AIR_RUN = [300, 300, 300];                              // metres of run-in before each jump: room to line up and wind up
  function airPlace() {
    var g = gaps[ev.i]; s = g.s - AIR_RUN[ev.i]; x = cx(s); y = ground(x, s); v = sp = 24; hd = 0; vx = (cx(s + 1) - cx(s - 1)) / 2 * v; vy = (ground(x, s + 1) - ground(x, s - 1)) / 2 * v; grounded = true; rail = null; yaw = 0; pitch = 0; tumble = 0; safe = 1.5; camY = y; camX = x; trkClear(); lastNI = -1;   // vy follows the slope, so he starts on the snow and stays on it
    ev.s0 = score; ev.h = 0; ev.wait = 0; meter = 1; toast('Jump ' + (ev.i + 1) + ' of 3', g.name, 'gold');
  }
  function airIdle(dt) {                                      // between jumps: the replay, then wait for a tap
    if (ev.phase === 'replay') { if (rp) rpStep(dt); if (!rp) { ev.phase = 'wait'; ev.idle = 0; } return; }
    ev.idle += dt; if (toastT <= 0.05 && ev.idle > (JUDGED ? 2.2 : 0.3)) toast(ev.i >= 3 ? 'Tap for your score' : JUDGED ? 'Tap for run ' + (ev.i + 1) : 'Tap for jump ' + (ev.i + 1), ev.i >= 3 || JUDGED ? '' : gaps[ev.i].name, 'gold');
    v *= Math.pow(0.2, dt); sp = v; if (ev.idle > (JUDGED ? 1 : 0.5) && (pad.jump || keys[' '] || keys.Enter)) airNext();
  }
  function airNext() { if (state !== 'play' || !(mode === 'air' || JUDGED) || ev.phase !== 'wait') return; ev.phase = ''; if (ev.i >= 3) { if (!JUDGED) rpSeen = true; finish(); } else if (JUDGED) runPlace(); else airPlace(); }
  // Half Pipe and Slopestyle: three runs, judges give each a score out of 100, the best run counts.
  function runPlace() {
    s = 8; x = cx(s); y = ground(x, s); v = sp = 8; hd = 0; vx = 0; vy = (ground(x, s + 1) - ground(x, s - 1)) / 2 * v; grounded = true; rail = null; yaw = 0; pitch = 0; tumble = 0; safe = 1; sw = false; camY = y; camX = x; trkClear(); lastNI = -1; chain = []; airTricks = []; stale = {}; showChain(); secI = 0; pipeAir = false;
    ev.s0 = score; ev.w0 = wipes; ev.amps = []; ev.names = {}; ev.rails = {}; ev.amp = 0; meter = 0.5;
    toast('Run ' + (ev.i + 1) + ' of 3', PIPEW ? 'Hit both walls. Go high and mix your tricks' : 'Three sets of rails, then three jumps', 'gold');
  }
  function judge() {
    var pts = score - ev.s0, falls = wipes - ev.w0, kinds = Object.keys(ev.names).length, a = ev.amps.slice().sort(function (p, q) { return q - p; }), i, sum = 0, P;
    if (PIPEW) { for (i = 0; i < 5; i++) sum += Math.min(7, a[i] || 0); P = [30 * sum / 35, 40 * pts / (pts + JK[0]), 15 * Math.min(1, kinds / 8), 15 * Math.max(0, 1 - 0.4 * falls)]; }
    else { for (i = 0; i < 3; i++) sum += Math.min(JH, a[i] || 0); P = [20 * sum / (3 * JH) + 15 * Object.keys(ev.rails).length / 3, 35 * pts / (pts + JK[1]), 15 * Math.min(1, kinds / 8), 15 * Math.max(0, 1 - 0.4 * falls)]; }
    return { sc: Math.round(clamp(P[0] + P[1] + P[2] + P[3], 0, 100) * 100) / 100, P: P, f: falls, k: kinds, hits: ev.amps.length };
  }
  var JK = [250000, 250000], JH = 34;
  function runEnd() {
    if (ev.phase) return;
    if (!grounded && !rail) { endGrab(); if (aligned()) { rotTricks(); chain = chain.concat(airTricks); } airTricks = []; grounded = true; y = ground(x, s); vy = 0; yaw = 0; pitch = 0; }
    if (rail) { addGrind(); rail = null; grounded = true; y = ground(x, s); } bank(); chain = []; showChain();
    var r = judge(); ev.res.push(r); ev.i++; S.crowd(clamp(r.sc / 100, 0.2, 1));
    toast('Run ' + ev.i + ': ' + r.sc.toFixed(2), (PIPEW ? 'Height ' : 'Rails and height ') + Math.round(r.P[0]) + ', tricks ' + Math.round(r.P[1]) + ', variety ' + Math.round(r.P[2]) + ', clean ' + Math.round(r.P[3]), 'gold');
    ev.phase = 'wait'; ev.idle = 0;
  }
  function bestRun() { return ev.res.reduce(function (m, r) { return Math.max(m, r.sc); }, 0); }
  function airStep(dt) {
    var g = gaps[ev.i]; if (s > g.s - 5 && !grounded) ev.h = Math.max(ev.h, y - ground(x, s));
    var over = s > g.s + 12 && (grounded || rail) && tumble <= 0 && !airTricks.length; ev.wait = over ? ev.wait + dt : 0;
    if (ev.wait > 0.7 || s > g.far + 420) {
      if (rail) { addGrind(); rail = null; } if (tumble <= 0) bank(); chain = []; airTricks = []; showChain();
      var pts = score - ev.s0 + Math.round(ev.h * 150); score = ev.s0 + pts; ev.res.push({ n: g.name, p: pts, h: ev.h });
      ev.i++; toast(g.name + ': ' + fmt(pts), Math.round(ev.h) + ' m high', 'gold'); if (netRace()) netSend({ t: 'j', k: ev.i, p: pts });
      // the replay of this jump, then a tap takes the rider to the next one
      if (clipDue) cut(); var nc = lastClip !== ev.shown ? lastClip : null; ev.shown = lastClip;
      ev.phase = 'wait'; ev.idle = 0; if (nc) { rp = { c: nc, i: 0, k: 0, t: 0, ct: 0, keep: snap(), again: true, n: 0, one: true }; rpClip(); ev.phase = 'replay'; }
    }
  }
  // Replays. The run keeps the last seconds of the rider's state on a tape. A clean big air cuts a clip from it,
  // the best three are kept, and they play in slow motion after the finish, before the score sheet.
  var tape = [], clips = [], clipDue = null, rp = null, rpSeen = false;
  function snap() { return [x, y, s, v, vx, vy, sp, hd, latA, brk, tuck, landT, grounded, rail, yaw, pitch, airT, tumble, grab, grabKind, charging, steer, boostNow, santa, grindEntry]; }
  function unsnap(a) { x = a[0]; y = a[1]; s = a[2]; v = a[3]; vx = a[4]; vy = a[5]; sp = a[6]; hd = a[7]; latA = a[8]; brk = a[9]; tuck = a[10]; landT = a[11]; grounded = a[12]; rail = a[13]; yaw = a[14]; pitch = a[15]; airT = a[16]; tumble = a[17]; grab = a[18]; grabKind = a[19]; charging = a[20]; steer = a[21]; boostNow = a[22]; santa = a[23]; grindEntry = a[24]; }
  function record0(dt) {
    tape.push({ d: dt, a: snap() }); if (tape.length > 480) tape.shift();
    if (clipDue && time >= clipDue.at) cut();
  }
  var lastClip = null;
  function cut() {
    var t = 0, i = tape.length; while (i > 0 && t < clipDue.len) { i--; t += tape[i].d; }
    lastClip = { f: tape.slice(i), val: clipDue.val, cap: clipDue.cap }; clips.push(lastClip); clips.sort(function (a, b) { return b.val - a.val; }); if (clips.length > 3) clips.length = 3; clipDue = null;
  }
  function rpStart(again) { if (!clips.length) return false; rp = { i: clips.length - 1, k: 0, t: 0, ct: 0, keep: snap(), again: again, n: 0 }; rpSeen = true; safe = 0; rpClip(); return true; }
  function rpClip() { var c = rp.c || clips[rp.i]; rp.k = 0; rp.t = 0; rp.ct = 0; rp.n++; unsnap(c.f[0].a); trkClear(); camY = y; camX = x; toast(rp.one ? 'Replay' : 'Replay ' + rp.n + ' of ' + clips.length, c.cap + (coarse ? '. Tap to skip' : '. Space to skip'), 'gold'); }
  function rpStep(dt) {
    var c = rp.c || clips[rp.i]; rp.ct += dt; rp.t += dt * clamp(c.f.length / 60 / 6.5, 0.5, 0.85);              // half speed, a little faster for a long air
    while (rp.k < c.f.length - 1 && rp.t >= c.f[rp.k].d) { rp.t -= c.f[rp.k].d; rp.k++; }
    unsnap(c.f[rp.k].a);
    if (rp.k >= c.f.length - 1) { if (rp.i > 0 && !rp.one) { rp.i--; rpClip(); } else rpEnd(); }
  }
  function rpEnd() { if (!rp) return; if (rp.one) { unsnap(rp.keep); rp = null; trkClear(); camY = y; camX = x; toastT = 0.01; return; } filmStop(); var again = rp.again; unsnap(rp.keep); rp = null; trkClear(); camY = y; camX = x; toastT = 0.01; if (again) el('panel').hidden = false; else sheet(); }
  function finish() {
    if (clipDue) cut();
    if (!grounded && !rail) { endGrab(); if (aligned()) { rotTricks(); chain = chain.concat(airTricks); } airTricks = []; }
    if (rail) { addGrind(); rail = null; } bank();
    wasNet = netRace(); if (net && net.dead) { var dc = net.code; net = null; netClear(); netJoin(dc, 1); } myPlace = mode === 'race' ? place() : 0;
    if (mode === 'race' && !wasNet) { GRUDGE = GRUDGE.map(function (g, i) { return pushedNow[i] ? g : Math.max(0, g - 1); }); grudgeSave(); } if (myPlace) { score += PLACE_PTS[myPlace]; if (netRace()) netSend({ t: 'fin', time: time, score: score }); else ghostSave(); } else if (netRace()) netSend({ t: 'fin', time: Math.max(6, time), score: score }); ghostFig.visible = false;
    if (mapC) mapC.hidden = true;
    dance = !SCHOOL && (mode !== 'race' || myPlace === 1); danceT = 0;
    state = 'done'; doneT = 0; S.finish(); S.crowd(mode === 'race' ? [0, 1, 0.6, 0.3, 0.1][myPlace] || 0.3 : 0.5); seen = true; try { localStorage.setItem('nz-powder-seen', '1'); } catch (e) {}
    el('pads').className = 'pads'; toast(JUDGED ? EVN[mode] + ' done' : mode === 'air' ? 'Big Air done' : myPlace === 1 ? 'You win' : 'Finish', JUDGED ? 'Best run ' + bestRun().toFixed(2) : mode === 'air' ? fmt(score) + ' points' : (myPlace ? ord(myPlace) + ' of ' + nRacers() + ', ' : '') + mmss(time), 'gold');
  }
  function coast(dt) {                                        // after the line: slow down, fireworks, then the score sheet
    doneT += dt; v += (0 - v) * Math.min(1, dt * 1.2); sp = v; vx = 0; brk = grounded ? Math.min(1, v / 8) : 0; tuck = 0; latA = 0; hd *= 0.9; steer *= 0.9; boostNow = false;
    if (grounded) { var sN = s + v * dt, gN = ground(x, sN); y = gN; s = sN; vy = 0; } else { s += v * dt; vy -= G * dt; y += vy * dt; if (y <= ground(x, s)) { y = ground(x, s); grounded = true; yaw = 0; pitch = 0; } }
    if (Math.floor(doneT * 2.5) !== Math.floor((doneT - dt) * 2.5) && doneT < 9) { burst(cx(FINISH + 60) + (Math.random() - 0.5) * 90, y + 30 + Math.random() * 30, -(s + 40 + Math.random() * 80)); hiss(0.5, 500, 0.12, 0, null, 'lowpass'); }
    if (dance && grounded && v < 1.2 && doneT > 1.4) danceT += dt;
    if (doneT > 2.4 && el('panel').hidden && (!dance || danceT > DANCE_S || doneT > 12)) { if (!rpSeen && rpStart(false)) return; sheet(); }
  }
  function medalOf(total) {
    if (mode === 'race') return wasNet ? 0 : [0, 3, 2, 1, 0][myPlace] || 0;
    var T = JUDGED ? [6000, 7500, 8800] : mode === 'air' ? [100000, 200000, 320000] : [40000, 90000, 160000]; return total >= T[2] ? 3 : total >= T[1] ? 2 : total >= T[0] ? 1 : 0;
  }
  var EVN = { race: BX ? 'Boardercross' : 'Race', air: 'Big Air', gifts: 'Presents', pipe: 'Half Pipe', slope: 'Slopestyle' };
  function medalLine() {
    var L = el('medals'); if (!L) return; var d = DAY ? '-' + DAY : '';
    L.textContent = 'Medals here: ' + MODES.map(function (m) { return EVN[m] + ' ' + (MEDN[MEDALS[m + d] || 0] || 'none').toLowerCase(); }).join(', ') + '. ' + (unlocked() < 3 ? 'One gold unlocks Krampus.' : unlocked() < 4 ? 'Three golds unlock Frostwick.' : '');
    var bs = el('riders'); if (bs) [].forEach.call(bs.children, function (b, j) { b.hidden = j >= unlocked(); });
  }
  // The circuit: four events in a row, medal points added up. Each event may be on another hill, so the page loads between them.
  var CIRC_EV = [['race', 0], ['air', 0], ['gifts', 1], ['race', 1]], circ = null; try { circ = JSON.parse(localStorage.getItem('nz-powder-circuit') || 'null'); } catch (e) { circ = null; }
  if (circ && !/[?&]circuit=1/.test(location.search)) { circ = null; try { localStorage.removeItem('nz-powder-circuit'); } catch (e) {} }   // the circuit lives only while its own links are followed
  circ = null; try { localStorage.removeItem('nz-powder-circuit'); } catch (e) {}                      // the circuit is switched off (Steven, 29 Dec 2026)
  function circGo(i) { circ = i === 0 ? { i: 0, pts: [] } : circ; circ.i = i; try { localStorage.setItem('nz-powder-circuit', JSON.stringify(circ)); localStorage.setItem('nz-powder-mode', CIRC_EV[i][0]); localStorage.setItem('nz-powder-mt', String(CIRC_EV[i][1])); } catch (e) {} location.replace(location.pathname + '?circuit=1&ev=' + CIRC_EV[i][0] + '&mt=' + CIRC_EV[i][1]); }
  function circLine() {
    var c = el('circ'); if (!c) return; c.textContent = ''; c.hidden = true; c.style.display = 'none'; return;
    var b = document.createElement('button'); b.type = 'button';
    if (circ) { var d = document.createElement('div'); d.textContent = 'Circuit, event ' + (circ.i + 1) + ' of 4: ' + EVN[CIRC_EV[circ.i][0]] + ', ' + REGN[CIRC_EV[circ.i][1]] + '. Medal points so far: ' + circ.pts.reduce(function (a, v) { return a + v; }, 0); c.appendChild(d); b.textContent = 'Leave the circuit'; b.addEventListener('click', function (e) { e.stopPropagation(); circ = null; try { localStorage.removeItem('nz-powder-circuit'); } catch (x) {} location.replace(location.pathname + '?ev=' + mode + '&mt=' + REG); }); }
    else { b.textContent = 'Circuit: 4 events, one total' + (MEDALS.circuit ? ' (best: ' + MEDN[MEDALS.circuit].toLowerCase() + ')' : ''); b.addEventListener('click', function (e) { e.stopPropagation(); if (state !== 'play' && !net) circGo(0); }); }
    c.appendChild(b);
  }
  function sheet() {
    var air = mode === 'air', bonus = air || JUDGED ? 0 : Math.max(0, Math.round((PAR - time) * 250)), total = JUDGED ? Math.round(bestRun() * 100) : score + bonus, rows;
    el('title').textContent = JUDGED ? EVN[mode] : air ? 'Big Air' : myPlace === 1 ? 'You win' : BX && mode === 'race' ? 'Boardercross' : time < 104 ? 'Sleigh fast' : 'Run complete'; el('intro').hidden = true;
    if (JUDGED) { rows = ev.res.map(function (r, i) { return ['Run ' + (i + 1) + (PIPEW ? ', ' + r.hits + ' hits' : '') + (r.f ? ', ' + r.f + (r.f > 1 ? ' falls' : ' fall') : ''), r.sc.toFixed(2)]; }); var jb = 0, jk = 'nz-powder-' + mode + '-best'; try { jb = +localStorage.getItem(jk) || 0; if (total > jb) localStorage.setItem(jk, String(total)); } catch (e) {} rows.push(['Your best ' + EVN[mode], (Math.max(jb, total) / 100).toFixed(2)], ['Best run counts', (total / 100).toFixed(2)]); }
    else if (air) { rows = ev.res.map(function (r) { return [r.n + ', ' + Math.round(r.h) + ' m high', fmt(r.p)]; }); var ab = 0; try { ab = +localStorage.getItem(AKEY) || 0; if (total > ab) localStorage.setItem(AKEY, String(total)); } catch (e) {} rows.push(['Your best Big Air', fmt(Math.max(ab, total))], ['Total', fmt(total)]); }
    else rows = (myPlace ? [['Place', ord(myPlace) + ' of ' + nRacers() + '' + (PLACE_PTS[myPlace] ? ', +' + fmt(PLACE_PTS[myPlace]) : '')], ['Tricks and place', fmt(score)], ['Time', mmss(time) + (ghostNew ? ', your best' : '')], ['Your best time', ghost ? mmss(ghost.t) : mmss(time)]] : [['Tricks and presents', fmt(score)], ['Time', mmss(time)]]).concat([['Time bonus', '+' + fmt(bonus)], ['Best combo', fmt(bestCombo)], ['Presents', giftsGot + ' of ' + gifts.length], ['Wipeouts', wipes], ['Total', fmt(total)]]).filter(function (r) { return mode === 'gifts' || r[0] !== 'Presents'; });
    // medals, unlocks and the circuit
    var md = medalOf(total), mk = mode + (DAY ? '-' + DAY : ''), was = unlocked(), newBest = md > (MEDALS[mk] || 0);
    if (newBest) MEDALS[mk] = md;
    if (!wasNet) rows.push(['Medal', md ? MEDN[md] + (newBest ? ', your first here' : '') : mode === 'race' ? 'None. Finish in the top three' : 'None. Bronze is ' + (JUDGED ? '60.00' : fmt(mode === 'air' ? 100000 : 40000))]);
    if (circ && !wasNet) { circ.pts[circ.i] = md; var cp = circ.pts.reduce(function (a, v) { return a + (v || 0); }, 0);
      if (circ.i >= 3) { var cm = cp >= 10 ? 3 : cp >= 7 ? 2 : cp >= 4 ? 1 : 0; rows.push(['Circuit total', cp + ' of 12' + (cm ? ', ' + MEDN[cm] : '')]); if (cm > (MEDALS.circuit || 0)) MEDALS.circuit = cm; circ.done = true; }
      else rows.push(['Circuit', 'Event ' + (circ.i + 1) + ' of 4, ' + cp + ' points']);
      try { localStorage.setItem('nz-powder-circuit', JSON.stringify(circ)); } catch (e) {} }
    try { localStorage.setItem('nz-powder-medals', JSON.stringify(MEDALS)); } catch (e) {}
    if (unlocked() > was) setTimeout(function () { toast(unlocked() >= 4 && was < 4 ? 'Frostwick unlocked' : 'Krampus unlocked', 'Pick the new rider on the start screen', 'gold'); }, 600);
    medalLine();
    var sh = el('sheet'); sh.textContent = ''; rows.forEach(function (r) { var d = document.createElement('div'), a = document.createElement('span'), b = document.createElement('span'); a.textContent = r[0]; b.textContent = r[1]; d.appendChild(a); d.appendChild(b); sh.appendChild(d); });
    sh.hidden = false; if (el('replay')) el('replay').hidden = !clips.length; filmTotal = total; filmFile = null; if (el('clip')) { el('clip').hidden = !filmOK(); el('clip').textContent = 'Make a replay clip to share'; } el('go').textContent = circ ? (circ.done ? 'Circuit done' : 'Next event') : 'Ride again'; el('panel').hidden = false; if (net) { if (net.dead) { netClear(); net = null; } netUI(); } el('dare').hidden = true; if (!JUDGED) offerShare(total); if (mode !== 'race') record(total); else if (!wasNet && time > 30) record(Math.round(1000000 - time * 100));
  }
  function start() {
    showT = 0; raceN = 4; pushedNow = [0, 0, 0]; audio(); trackRandom(); reset(); rivalsReset(); ev = { i: 0, s0: 0, h: 0, wait: 0, res: [], phase: '', idle: 0, shown: lastClip }; myPlace = 0; state = 'play'; el('panel').hidden = true; if (coarse) el('pads').className = 'pads on'; sp = 8; v = 8; vy = (ground(x, s + 1) - ground(x, s - 1)) / 2 * v; toast('Drop in', SECTIONS[0][1] === 'Drop In' ? SECTIONS[SECTIONS.length - 1][1] + ' is 2.9 km down' : '', 'gold'); secI = 0; ghostRec = []; ghostNew = false; var wr = Math.random(); setWx(SCHOOL ? 0 : DAILY ? DWX : mode === 'air' || JUDGED || !seen ? 0 : wr < 0.5 ? 0 : wr < 0.8 ? 1 : 2); if (mode === 'race') { var ang = RIV.filter(function (r, i) { return GRUDGE[i] >= 1; }).map(function (r) { return r.n0 || r.n; }); if (ang.length) setTimeout(function () { if (state === 'play' && !netRace()) toast(ang.join(' and ') + (ang.length > 1 ? ' have' : ' has') + ' not forgotten', 'Watch your sides', 'bad'); }, 5200); }
    if (BX && mode === 'race' && !net) { netHold = 3; v = sp = 0; }   // the start gate: three, two, one
    if (SCHOOL) schoolPlace(0); else if (JUDGED) runPlace(); else if (mode === 'air') airPlace(); else if (wx) setTimeout(function () { if (state === 'play') toast(WX[wx].n, WX[wx].tip, 'hint'); }, 2600);
  }
  var secI = 0;
  // Trick school: seven short lessons. Each one puts the rider in front of the right spot, says what to do, and waits until the move is landed.
  var LESSONS = [
    { n: 'Jump', d: coarse ? 'Hold Jump to crouch. Let go to jump.' : 'Hold Space to crouch. Let go to jump.', at: [70, 0, 15], ok: function (ks) { return airT > 0.3; } },
    { n: 'Spin', d: 'Ride off the kicker. In the air, hold the stick left or right. Let go before you land.', at: [322, 0, 22], ok: function (ks) { return ks.S; } },
    { n: 'Flip', d: 'In the air, hold the stick up or down. Let go when the turn is complete.', at: [322, 0, 22], ok: function (ks) { return ks.B || ks.F; } },
    { n: 'Grab', d: 'In the air, hold Grab. Let go before you land.', at: [322, 0, 22], ok: function (ks) { return ks.N || ks.U || ks.G; } },
    { n: 'Signature move', d: 'In the air, tap Grab twice fast and keep it held. It uses a quarter of the boost bar.', at: [322, 0, 22], ok: function (ks) { return ks.G; } },
    { n: 'Two tricks in one air', d: 'Spin and grab in the same air. Different tricks together score more.', at: [322, 0, 22], ok: function (ks, nk) { return nk >= 2; } },
    { n: 'Grind', d: 'Ride straight onto the candy cane rail. Stay on for a moment. Jump to get off.', at: [540, -14, 17], ok: function (ks) { return ks.R; } }];
  var sch = { i: 0, t: 0, won: 0, fail: 0 };
  function schoolShow() { var L = LESSONS[sch.i], b = el('lesson'); if (!b) return; b.hidden = false; b.textContent = ''; var h = document.createElement('b'); h.textContent = 'Lesson ' + (sch.i + 1) + ' of ' + LESSONS.length + ': ' + L.n; b.appendChild(h); b.appendChild(document.createTextNode(L.d)); }
  function schoolPlace(i) {
    sch.i = i; sch.won = 0; sch.fail = 0; var L = LESSONS[i], q = L.at[0]; v = sp = L.at[2]; hd = 0; s = q; x = cx(q) + L.at[1] * MF; y = ground(x, q); vx = (cx(q + 1) - cx(q - 1)) / 2 * v; vy = (ground(x, q + 0.5) - ground(x, q - 0.5)) * v;
    grounded = true; rail = null; tumble = 0; safe = 1.5; yaw = 0; pitch = 0; grab = false; charging = false; chain = []; airTricks = []; showChain(); meter = 1; camY = y; camX = x; trkClear(); schoolShow();
  }
  function schoolSaw(list, nk) { if (sch.won || state !== 'play') return; var ks = {}; list.forEach(function (t) { ks[t.key.charAt(0)] = 1; }); if (LESSONS[sch.i].ok(ks, nk)) { sch.won = 1.8; S.bank(); toast('Good', LESSONS[sch.i].n + ' done', 'gold'); } }
  function schoolStep(dt) {
    var L = LESSONS[sch.i];
    if (sch.won) { sch.won -= dt; if (sch.won <= 0) { if (sch.i + 1 < LESSONS.length) schoolPlace(sch.i + 1); else { sch.won = 0; state = 'done'; doneT = 0; try { localStorage.setItem('nz-powder-school', '1'); } catch (e) {} if (el('lesson')) el('lesson').hidden = true; el('pads').className = 'pads'; toast('School done', 'You know every move', 'gold'); S.finish(); setTimeout(function () { location.replace(location.pathname + '?ev=gifts'); }, 3500); } } return; }
    if (tumble > 0 || s > L.at[0] + 330) sch.fail += dt; if (sch.fail > 1.3) { toast('Again', '', 'hint'); schoolPlace(sch.i); }
  }

  // ---------- drawing the frame ----------
  var look = new T.Vector3();
  var GSG = /[?&]gsg=-1/.test(location.search) ? -1 : 1, deckY = 0, gOff = new T.Vector3(), gWant = new T.Vector3(), gT = new T.Vector3(), gT2 = new T.Vector3(), gSh = new T.Vector3(), grabGap = 0;
  var yawP = 0, pitchP = 0, yawR = 0, pitchR = 0, dRot = new T.Vector3(), tRot = new T.Vector3();
  var dropG = new T.Group(); dropG.visible = false; scene.add(dropG);
  function dropGear() { while (dropG.children.length) dropG.remove(dropG.children[0]); var c = deckG.clone(); c.visible = true; c.position.set(0, 0, 0); c.rotation.set(0, 0.5, 0.12); dropG.add(c); if (SKI) arms.forEach(function (A) { var q = new T.Mesh(limbGeo, Q.dark); q.scale.set(0.011, 1.05, 0.011); q.rotation.set(Math.PI / 2, 0, 0.3 + A.sd * 0.2); q.position.set(A.sd * 0.35, 0.03, 0.2); dropG.add(q); }); }
  function pose(dt) {
    clock += dt;
    var gy = ground(x, s), sl = (ground(x, s + 0.6) - ground(x, s - 0.6)) / 1.2;
    rider.position.set(x, y, -s);
    var onSnow = grounded || !!rail, playing = state === 'play' || !!rp, dcx = bendAt(x, s), k = grabKind.slice(1), sig1 = grab && !grounded && grabKind === 'Gu' && riderI === 0, uber = grab && !grounded && grabKind.charAt(0) !== 'N' && !sig1;   // sig1: Santa's own move, he sits on the board and drives it like a sleigh
    var leanT = grounded && playing ? (SKI ? clamp(Math.atan(latA / G) * 0.95 + steer * 0.1, -0.78, 0.78) - brk * 0.3 : clamp(Math.atan(latA / G) * 0.8, -0.62, 0.62) - brk * 0.42) : 0; leanS += (leanT - leanS) * Math.min(1, dt * 9);
    if (tumble > 0 && playing) spin.rotation.set(tumble * 13, tumble * 8, 0);
    else { var sg = sw ? -1 : 1; spin.rotation.set(sg * ((onSnow ? Math.atan(sl) : Math.atan(sl) * 0.3) + pitch * Math.PI / 180),
      -yaw * Math.PI / 180 - (grounded ? hd + Math.atan(dcx) : Math.atan2(vx, Math.max(v, 1))) * (playing ? 1 : 0) + brk * 1.25 + (rail ? (grindEntry === 2 ? Math.PI / 2 : 0.25) : 0) + (sw ? Math.PI : 0), -sg * leanS); }
    danceOn = (dance && danceT > 0 && state === 'done' && !rp) || showT > 0; var dB = danceOn ? clock * 7.2 : 0, dK = danceOn ? Math.min(1, dTime() * 2.5) : 0;
    if (danceOn) { var ca = Math.min(1, doneT / 2.5) * 2.6; spin.rotation.set(0, (SKI ? ca + Math.PI : ca - Math.PI / 2) + Math.sin(dB * 0.5) * 0.35 * dK, 0); }   // he turns to the camera
    var leanKeep = leanS; if (sw) leanS = -leanS; if (danceOn) leanS = 0;                    // seen from his own body, a rider who faces the other way leans the other way
    // How he moves in the air: a pop off the lip, a tuck while he turns, arms that lead the spin, then legs and arms out to meet the snow.
    var yr0 = dt > 0 ? clamp((yaw - yawP) / dt, -900, 900) : 0, pr0 = dt > 0 ? clamp((pitch - pitchP) / dt, -900, 900) : 0; yawP = yaw; pitchP = pitch;
    yawR += (yr0 - yawR) * Math.min(1, dt * 8); pitchR += (pr0 - pitchR) * Math.min(1, dt * 8);
    var inAir = !onSnow && playing && tumble <= 0, turnK = inAir ? clamp((Math.abs(yawR) + Math.abs(pitchR)) / 380, 0, 1) : 0, airH2 = inAir ? y - ground(x, s) : 0, spot = inAir && vy < -2 && airH2 < 2.2 && turnK < 0.5 ? clamp((2.2 - airH2) / 1.4, 0, 1) : 0, pop = inAir && airT < 0.2 ? 1 - airT / 0.2 : 0;
    // the board in his hands
    var dz = 0, dy = 0, dx2 = 0, dpy = 0;
    if (tumble > 0 && playing) { dx2 = tumble * 17; dy = tumble * 11; dpy = Math.sin(Math.min(1, tumble) * 3.14) * 1.1; rider.position.y += Math.abs(Math.sin(tumble * 8)) * 0.55 * Math.min(1, tumble * 1.5); }   // a real tumble: he bounces, and the board flies off his feet
    else if (sig1) { dpy = 0.34; dz = Math.sin(clock * 5) * 0.12; }
    else if (grab && !grounded) { if (uber) { dpy = 1.75; dy = clock * 14; if (k === 'u' || k === 'd') dx2 = 1.2; } else if (k === 'l') dy = 0.6; else if (k === 'r') dy = -0.6; else if (k === 'u') dx2 = -0.5; else if (k === 'd') dz = 0.5; else if (SKI) dx2 = 0.3; else if (k === 'P') { dx2 = -0.5; dz = -0.75; dy = 0.35; } else if (k === 'L') { dz = 0.6; dy = 0.5; } else if (k === 'R') { dy = -0.75; dz = 0.3; } else if (k === 'U') dx2 = 0.75; else if (k === 'D') { dz = -0.55; dy = -0.4; } else dx2 = 0.3; }
    if (charging && grounded && playing) dx2 -= 0.1 * Math.min(1, charge / 0.5);
    if (danceOn && !dropG.visible) { dropGear(); var da = Math.min(1, doneT / 2.5) * 2.6 + 1.3; dropG.position.set(x + Math.sin(da) * 1.5, ground(x + Math.sin(da) * 1.5, s - Math.cos(da) * 1.5) + 0.03, -s + Math.cos(da) * 1.5); dropG.visible = true; } else if (!danceOn && dropG.visible) dropG.visible = false;
    deckG.visible = !danceOn; if (danceOn) { dx2 = dy = dz = 0; dpy = 0; }
    if (inAir && !uber && !sig1) { if (!(grab && !grounded)) { dx2 += turnK * 0.22 - spot * 0.1; dz += clamp(yawR / 900, -1, 1) * 0.12; } var dk2 = Math.min(1, dt * 11); dRot.x += (dx2 - dRot.x) * dk2; dRot.y += (dy - dRot.y) * dk2; dRot.z += (dz - dRot.z) * dk2; dx2 = dRot.x; dy = dRot.y; dz = dRot.z; } else if (tumble > 0 || uber || sig1) dRot.set(0, 0, 0); else { var dk3 = Math.min(1, dt * 14); dRot.x += (dx2 - dRot.x) * dk3; dRot.y += (dy - dRot.y) * dk3; dRot.z += (dz - dRot.z) * dk3; dx2 = dRot.x; dy = dRot.y; dz = dRot.z; }   // the board or the skis ease into each hold and out of it
    deckG.rotation.set(dx2, dy, dz); deckY += (dpy - deckY) * Math.min(1, dt * 14); deckG.position.y = deckY;
    // how low he rides: 1 is standing tall
    var cT = 0.8 - Math.abs(leanS) * (SKI ? 0.12 : 0.16) - Math.min(0.1, sp * 0.003) + (SKI && grounded ? Math.sin(clock * 2.6) * 0.018 : 0);
    if (!playing) cT = state === 'done' ? 0.9 : 0.84; else if (tumble > 0) cT = 0.6; else if (charging) cT = 0.52; else if (sig1) cT = 0.44; else if (!onSnow) cT = grab ? (splitK > 0.3 ? 0.62 : 0.42) : lerp(lerp(0.68, 0.5, turnK), 0.84, spot) + pop * 0.22; else if (tuck > 0.3) cT = 0.5;
    if (danceOn) cT = 0.86 - Math.abs(Math.sin(dB)) * 0.13 * dK;                                       // the bounce
    cT -= Math.max(0, landT) * 0.34; crouchS += (clamp(cT, 0.42, 1) - crouchS) * Math.min(1, dt * (inAir ? 7 : cT > crouchS ? 9 : 16));
    var heel = SKI ? 0 : Math.max(0, -leanS), toe = SKI ? 0 : Math.max(0, leanS), hipY = 0.13 + DM.legK * crouchS, hipX = 0.03 - (1 - crouchS) * 0.2 - heel * 0.1 + toe * 0.06 + (SKI ? tuck * 0.05 : 0);
    var bend = 0.12 + (1 - crouchS) * 1.25 * (1 - toe * 1.1) + tuck * (SKI ? 0.62 : 0.46) + heel * 0.2, twist = SKI ? 0 : onSnow ? 0.35 - tuck * 0.2 : 0.15;
    if (playing) { glance -= dt; nextLook -= dt; if (nextLook < 0 && grounded && tumble <= 0 && !charging) { glance = 1.6; nextLook = 8 + Math.random() * 7; } }
    _p.copy(camera.position); torso.worldToLocal(_p).sub(head.position);                              // where the camera is, as his shoulders see it
    var lyaw = Math.atan2(-_p.z, _p.x), lpit = Math.atan2(_p.y, Math.sqrt(_p.x * _p.x + _p.z * _p.z));
    var lwant = (playing ? (glance > 0 && tumble <= 0 && !(grab && !grounded) ? 1 : 0) : 1) * clamp((2.5 - Math.abs(lyaw)) / 0.5, 0, 1);
    lookW += (lwant - lookW) * Math.min(1, dt * (lwant > lookW ? 7 : 5)); var lw = smooth(lookW);
    twist = lerp(twist, clamp(lyaw * 0.35, -0.5, 0.5), lw * (playing ? 1 : 0.5));
    if (sig1) { bend = -0.38; twist = 0; }
    if (danceOn) { bend = 0.1 + Math.sin(dB) * 0.08; twist = Math.sin(dB * 0.5) * 0.5 * dK; hipX = 0; }
    if (charging && (grounded || rail)) twist -= windX * 0.7;
    var skL = SKI && onSnow && tumble <= 0 ? leanS : 0;                                                  // on skis the hips drop into the turn, the shoulders stay level over the outside ski, and the chest faces down the hill
    if (SKI) twist += skL * 0.3;
    torso.position.set(hipX, hipY, 0); torso.rotation.set(-skL * 0.5, twist, -bend - Math.abs(skL) * 0.15);
    head.rotation.set(0, lerp((SKI ? (sw && onSnow ? 1.25 : 0) : 1.15) - twist, clamp(lyaw, -1.45, 1.45), lw), lerp(bend * 0.75, clamp(lpit, -0.45, 0.75), lw));
    if (RD.blob) { blob.position.set(hipX * 0.7, (hipY + 0.14) / 2, 0); blob.scale.set(0.3, (hipY + 0.02) / 2, 0.31); }
    // A grab: the hand must hold the board or the ski. Where the arm is too short, the knees come up and bring it to the hand.
    var split = SKI && grab && !grounded && !uber && !sig1 && (k === 'u' || k === 'd' || k === 'L' || k === 'U' || k === 'D') && !(tumble > 0 && playing); if (split) splitWas = k;
    splitK += ((split ? 1 : 0) - splitK) * Math.min(1, dt * 11); if (splitK < 0.002) splitK = 0;
    skiG.forEach(function (g, i) { var sd = i ? 1 : -1; if (splitWas === 'L') { g.position.set(0.3 * splitK, 0.12 * splitK, 0); g.rotation.set(0, 0.9 * splitK, 0.25 * splitK); } else if (splitWas === 'U') { g.position.set(0, sd * 0.04 * splitK, 0); g.rotation.set(0, sd * 0.6 * splitK, 0); } else if (splitWas === 'D') { g.position.set(0, 0.1 * splitK, 0.12 * splitK); g.rotation.set(1.15 * splitK, 0, 0); } else if (splitWas === 'u') { g.position.set(sd * 0.42 * splitK, 0, 0); g.rotation.set(0, -sd * 0.42 * splitK, -sd * 0.32 * splitK); } else { g.position.set(0, 0, -sd * 0.46 * splitK); g.rotation.set(sd * 0.95 * splitK, 0, 0); } });   // Spread Eagle: both skis out to the sides. Daffy: one tip up in front, one tail up behind
    var both = !SKI ? k === 'U' : k === 'R', gArm = SKI ? (k === 'l' ? -1 : 1) : (k === 'l' || k === 'u' || k === 'P' || k === 'L') ? -1 : 1, gOn = grab && !grounded && !uber && !sig1 && !split && !(tumble > 0 && playing); gWant.set(0, 0, 0);
    if (gOn) {
      if (SKI && k === 'P') gT.set(-gArm * 0.13, 0.07, 0.24); else if (SKI && k === 'R') { gT.set(gArm * 0.13, 0.09, -0.6); gT2.set(-gArm * 0.13, 0.09, -0.6); }   // Japan: the hand goes behind to the other ski. Truck Driver: a hand on each tip
      else if (!SKI && k === 'P') gT.set(-0.17, 0.08, 0); else if (!SKI && k === 'L') gT.set(0.17, 0.08, -0.3); else if (!SKI && k === 'R') gT.set(0.17, 0.08, -0.5); else if (!SKI && k === 'U') { gT.set(0.09, 0.1, -0.66); gT2.set(-0.09, 0.1, -0.66); } else if (!SKI && k === 'D') gT.set(-0.17, 0.08, 0.02);   // Method, Japan, Crail, Rocket Air (both hands on the nose), Roast Beef
      else if (SKI) { if (k === 'l') gT.set(-gArm * 0.13, 0.07, -0.18); else if (k === 'r') gT.set(gArm * 0.14, 0.07, 0.36); else gT.set(gArm * 0.2, 0.06, 0.05); }   // Mute: the hand crosses to the other ski. Tail Grab. Safety: the outside of the ski under the boot
      else if (k === 'l') gT.set(0, 0.1, -0.64); else if (k === 'r') gT.set(0, 0.1, 0.64); else if (k === 'u') gT.set(-0.17, 0.08, -0.05); else if (k === 'd') gT.set(-0.17, 0.08, 0.3); else gT.set(0.17, 0.08, 0.05);   // Nose, Tail, Melon (front hand, heel edge), Stalefish (back hand, heel edge, behind the back leg), Indy
      gT.applyEuler(deckG.rotation); gT.y += deckY; if (SKI) toB(gT); if (both) { gT2.applyEuler(deckG.rotation); gT2.y += deckY; if (SKI) toB(gT2); }
      if (SKI && k === 'P') { torso.rotation.y -= GSG * 0.6; torso.rotation.z += 0.15; } else if (both) torso.rotation.z -= 0.35; else
      if (!SKI && (k === 'l' || k === 'r')) { torso.rotation.x += GSG * gArm * 0.5; torso.rotation.z += 0.2; } else if (SKI && k === 'r') { torso.rotation.y -= GSG * gArm * 0.95; torso.rotation.z += 0.3; }   // the body turns to a nose or tail hold
      gSh.set(DM.shX, DM.shY, gArm * DM.shW).applyEuler(torso.rotation).add(torso.position);
      var gd = gSh.distanceTo(gT), reach = (DM.a1 + DM.a2) * 0.97 + 0.05; if (gd > reach) gWant.subVectors(gSh, gT).multiplyScalar(Math.min(0.46, gd - reach) / gd);
    }
    gOff.lerp(gWant, Math.min(1, dt * 13)); if (SKI) deckG.position.set(gOff.z, deckY + gOff.y, -gOff.x); else deckG.position.set(gOff.x, deckY + gOff.y, gOff.z);
    legs.forEach(function (L) {
      if (danceOn) L.foot.set(Math.max(0, Math.sin(dB * 0.5) * L.sd) * 0.1, 0.1 + Math.max(0, Math.sin(dB * 0.5 + (L.sd > 0 ? 0 : Math.PI))) * 0.16 * dK, L.sd * (0.15 + Math.max(0, Math.sin(dB * 0.5) * L.sd) * 0.06)); else
      if (sig1) L.foot.set(0.8, hipY - 0.12 + Math.sin(clock * 9 + L.sd) * 0.05, L.sd * 0.13); else if (uber) L.foot.set(0.12, hipY - 0.5, L.sd * 0.16); else if (SKI && splitK > 0) { var sgq = skiG[L.sd > 0 ? 1 : 0]; toB(L.foot.set(L.sd * 0.13, 0.11, 0).applyEuler(sgq.rotation).add(sgq.position).applyEuler(deckG.rotation)); } else if (SKI) toB(L.foot.set(L.sd * (0.13 + Math.abs(skL) * 0.05), 0.11, -L.sd * skL * 0.1).applyEuler(deckG.rotation)); else L.foot.set(0, 0.11, L.sd * 0.27).applyEuler(deckG.rotation);      // on skis the inside ski leads
      if (!sig1 && !uber && !danceOn) L.foot.add(gOff);
      L.hip.set(hipX, hipY, L.sd * DM.hipW); var e = limb(L.thigh, L.shin, L.hip, L.foot, DM.l1, DM.l2, KNEE, L.k); L.e.copy(e); L.knee.position.copy(L.k); L.boot.position.copy(e); L.boot.position.x += 0.03; L.fur.position.copy(e).lerp(L.k, 0.24);
    });
    arms.forEach(function (A) {
      var sd = A.sd; A.sh.set(DM.shX, DM.shY, sd * DM.shW).applyEuler(torso.rotation).add(torso.position); A.sho.position.copy(A.sh);
      if (danceOn) { var up = Math.sin(dB * 0.5 + (sd > 0 ? 0 : Math.PI)); A.to.set(0.2 + up * 0.1, hipY + DM.shY * (0.95 + up * 0.75), sd * (DM.shW + 0.16 + Math.abs(up) * 0.1)); A.now.lerp(A.to, Math.min(1, dt * 6)); }
      else if (tumble > 0 && playing) A.to.set(0.2, hipY + 0.6 + Math.sin(clock * 20 + sd) * 0.2, sd * 0.55);
      else if (sig1) A.to.set(0.6, hipY + 0.34 + Math.sin(clock * 11 + sd * 2) * 0.07, sd * 0.15);            // hands on the reins
      else if (uber) A.to.set(0.05, dpy - 0.08, sd * 0.2);
      else if (pushT > 0 && playing) A.to.set(pushSide * 0.75, hipY + DM.shY * 0.75, sd * 0.2);                 // the shove: both hands out to the side he pushes
      else if (state === 'done' && sd < 0) A.to.set(0.2, hipY + 0.92, sd * 0.42 + Math.sin(clock * 8) * 0.16);   // a wave at the finish
      else if (split) A.to.set(k === 'u' || k === 'U' ? 0.05 : k === 'D' ? 0.3 : sd * 0.22, hipY + DM.shY * (k === 'u' ? 1.25 : k === 'D' ? 1.3 : 0.95), sd * (DM.shW + (k === 'u' || k === 'U' ? 0.5 : 0.34)));   // arms wide and high in a Spread Eagle, out to the sides in a Daffy
      else if (gOn && both && sd !== gArm) { A.to.copy(gT2).add(gOff); A.now.lerp(A.to, Math.min(1, dt * 9)); }
      else if (gOn && sd === gArm) { A.to.copy(gT).add(gOff); A.now.lerp(A.to, Math.min(1, dt * 9)); }                 // the grabbing hand goes to its hold
      else if (grab && !grounded) A.to.set(0.12, hipY + 0.2, sd * 0.3);                                 // the free arm stays low and loose
      else if (tuck > 0.3 && grounded) A.to.set(SKI ? 0.34 : -0.16, hipY + (SKI ? 0.12 : 0.04), sd * 0.1);                          // a tuck: hands behind the back
      else if (!onSnow) { var lead = clamp(yawR / 500, -1, 1), fl = clamp(pitchR / 500, -1, 1), dr = Math.sin(clock * 2.1 + sd * 1.3) * 0.03 * (1 - turnK);   // loose and a little wide for balance; in a spin the arms wrap the way he turns; in a flip they come to the knees; then they open for the landing
        A.to.set(0.16 + turnK * 0.1 + Math.abs(fl) * 0.12 + spot * 0.06 + dr, hipY + lerp(0.2, 0.3, turnK) - Math.abs(fl) * 0.22 + spot * 0.18 + pop * 0.3 + dr, sd * lerp(0.4, 0.2, turnK) + lead * 0.16 * (SKI ? -1 : 1) + sd * spot * 0.22); }
      else if (SKI && onSnow) { var ins = leanS * sd > 0 ? Math.abs(leanS) : 0, outs = leanS * sd < 0 ? Math.abs(leanS) : 0; A.to.set(0.27 + brk * 0.05 + outs * 0.16 - ins * 0.05, hipY + 0.12 - ins * 0.3 + outs * 0.16 + Math.sin(clock * 2.6 + sd) * 0.015, sd * (0.31 + ins * 0.22) + leanS * 0.16); }            // a skier holds the hands forward and wide
      else A.to.set(0.1 + leanS * 0.06 + brk * 0.08, hipY - 0.1 - Math.abs(leanS) * (leanS * sd > 0 ? 0.02 : 0.1) + brk * 0.12, sd * (0.25 - tuck * 0.1));   // arms hang loose by the hips; a carve moves them only a little
      A.now.lerp(A.to, Math.min(1, dt * 7));
      var e = limb(A.up, A.fore, A.sh, A.now, DM.a1, DM.a2, ELBOW, A.k); A.e.copy(e); A.hand.position.copy(e); A.cuff.position.copy(e).lerp(A.k, 0.25);
    });
    arms.forEach(function (A) { A.pole.visible = A.bask.visible = SKI && !danceOn; });
    if (SKI) arms.forEach(function (A) {                        // the poles: back and down on the snow, level under the arms in a tuck or in the air
      if (tumble > 0 && playing) A.pt.set(Math.sin(clock * 17 + A.sd), 1, A.sd); else if ((tuck > 0.3 && grounded) || !onSnow) A.pt.set(-1, 0.1, A.sd * 0.12); else { var pin = leanS * A.sd > 0 ? Math.abs(leanS) : 0; A.pt.set(-0.5 + pin * 0.3, -0.8, A.sd * (0.14 + pin * 0.35)); }
      A.pd.lerp(A.pt, Math.min(1, dt * 8)); _m.copy(A.pd).normalize().multiplyScalar(1.05).add(A.e); _s.copy(A.e); stretch(A.pole, _s, _d.copy(_m)); A.pole.scale.x = A.pole.scale.z = 0.011; A.bask.position.copy(_d).lerp(_s, 0.06);
    });
    handCurl += (((SKI && !danceOn) || (grab && !grounded) ? 1.3 : 0.45) - handCurl) * Math.min(1, dt * 10);
    if (gOn) { var gA = arms[gArm < 0 ? 0 : 1]; grabGap = gA.e.distanceTo(_v2.copy(gT).add(gOff)); } else grabGap = -1;
    if (inAir) { var tk = Math.min(1, dt * 10); tRot.x += (torso.rotation.x - tRot.x) * tk; tRot.y += (torso.rotation.y - tRot.y) * tk; tRot.z += (torso.rotation.z - tRot.z) * tk; torso.rotation.set(tRot.x, tRot.y, tRot.z); } else tRot.set(torso.rotation.x, torso.rotation.y, torso.rotation.z);   // the body eases between poses in the air
    var clipOn = danceOn && RD.mesh && RD.clip; body.rotation.y = clipOn ? 0 : SKI ? Math.PI / 2 : 0; if (clipOn) { body.position.set(0, 0, 0); body.rotation.x = body.rotation.z = 0; spin.rotation.set(0, Math.min(1, doneT / 2.5) * 2.6 - Math.PI / 2, 0); clipPose(RD, dTime()); } else if (RD.mesh) rig(RD);
    leanS = leanKeep;
    rider.visible = !(safe > 0 && safe <= 2 && tumble <= 0 && Math.floor(safe * 12) % 2);
    var hgt = Math.max(0, y - gy), k2 = Math.max(0.25, 1 - hgt * 0.06); shadow.position.set(x, gy + 0.06, -s); shadow.scale.set(k2 * 0.6, k2 * 1.05, 1); shadow.material.opacity = (moonLight.castShadow ? 0.14 : 0.42) * k2; shadow.rotation.set(-Math.PI / 2 + Math.atan(sl), 0, spin.rotation.y, 'YXZ');
    trail.visible = boostNow || santa > 0; if (trail.visible) { trail.position.set(x, y + 0.5, -s + 4); trail.rotation.set(-Math.PI / 2 + Math.atan(sl), 0, 0); trail.material.color.setHex(santa > 0 ? 0xffd77a : 0x8fd0ff); trail.scale.x = 1 + Math.sin(clock * 30) * 0.2; }
    // the track in the snow: thin on a clean edge, wide in a skid, gone in the air
    if (playing) {
      var wy = spin.rotation.y, nx = Math.cos(wy), nz = -Math.sin(wy), tw = grounded && tumble <= 0 ? (SKI ? 0.17 : 0.05) + 0.08 * (1 - Math.min(1, Math.abs(leanS) * 2.5)) + brk * 0.62 + Math.max(0, landT) * 0.2 : 0;
      if (brk > 0.2) { nx = 1; nz = 0; }
      if (!trkLast || Math.abs(-s - trkLast.z) + Math.abs(x - trkLast.x) > 0.7) { trkStep(); trkLast = { x: x, z: -s }; }
      trkSet(x, -s, nx, nz, tw);
    }
    // camera
    var VW = VIEWS[camV]; zoomS += (VW.z - zoomS) * Math.min(1, dt * 6); var pov = VW.pov && playing && !rp;
    var bigAir = 0; airZ += (bigAir - airZ) * Math.min(1, dt * 5);   // the camera zoom on big jumps is off (Steven, 26 Dec 2026: too close); huge jumps get slow motion in tick()
    var tall = camera.aspect < 0.8, D = ((tall ? 8.4 : 7.0) + Math.min(5, hgt * 0.35) * (1 - airZ) + sp * 0.03 + (boostNow ? 1.2 : 0)) * zoomS * (1 - 0.5 * airZ);
    camX += (x - (grounded ? Math.sin(hd) * 1.6 : 0) - camX) * Math.min(1, dt * 5); camY += (y - camY) * Math.min(1, dt * (grounded ? 12 : 7));
    var csl = slopeAt(s), cyy = camY + (tall ? 3.5 : 2.9) * (0.35 + 0.65 * zoomS) + hgt * 0.22 * zoomS + csl * D * 0.55, cz = -s + D;
    cyy = Math.max(cyy - airZ * 0.8, ground(camX, s - D) + 0.9 + 0.7 * Math.min(1, zoomS));
    airSide += ((state === 'play' && !grounded && !rail && hgt > 3.5 && tumble <= 0 ? Math.min(1, (hgt - 3.5) / 5) : 0) - airSide) * Math.min(1, dt * 2.2);
    if (rp) {                                                 // a replay: a slow pass from ahead of the rider round to the side
      var ra = 1.0 - rp.ct * 0.28, rR = 5.6, rx = x + Math.cos(ra) * rR, rz = -s - Math.sin(ra) * rR;
      camera.position.set(rx, Math.max(y + 1.1, ground(rx, -rz) + 1.3), rz); look.set(x, y + 1.0, -s);
    }
    else if (state === 'ready' && showT <= 0) { var a = Math.sin(clock * 0.3) * 0.9; camera.position.set(x + Math.sin(a) * 6.5, y + 2.8, -s + Math.cos(a) * 6.5); look.set(x, y - 1.5, -s - 18); }
    else if (state === 'done' || showT > 0) { var a2 = Math.min(1, doneT / 2.5) * 2.6, zk = danceOn ? smooth(Math.min(1, dTime() / 0.9)) : 0, cR = lerp(7, 3.3, zk); camera.position.set(x + Math.sin(a2) * cR, camY + lerp(2.8, 1.5, zk), -s + Math.cos(a2) * cR); look.set(x, y + lerp(1.1, 0.95, zk), -s); }
    else if (pov) {                                           // through the rider's eyes: the board and the hill, and the world rolls when he does
      var ey = 1.5 * RD.k * (0.55 + 0.45 * crouchS), sy0 = spin.rotation.y, fwx = -Math.sin(sy0), fwz = -Math.cos(sy0), tum = tumble > 0 ? tumble : 0;
      camera.position.set(x + (Math.random() - 0.5) * shake * 0.5, y + ey + (Math.random() - 0.5) * shake * 0.5, -s - 0.15);
      look.set(x + fwx * 14 + vx * 0.2, y + ey - 2.2 - csl * 14 + Math.sin(pitch * Math.PI / 180) * 10, -s + fwz * 14 - 4);
    }
    else if (airSide > 0.01) { camera.position.set(camX + airSide * 3.4 + (Math.random() - 0.5) * shake, Math.max(cyy - airSide * 1.6, ground(camX + airSide * 3.4, s - D) + 1.1) + (Math.random() - 0.5) * shake, cz); look.set(camX * 0.35 + x * 0.65 + vx * 0.25, camY + 1.2 - csl * 9 + hgt * 0.1, -s - 12).lerp(_p.set(x, y + 0.6, -s - 4), airSide * 0.45); }
    else { camera.position.set(camX + airZ * 2.4 + (Math.random() - 0.5) * shake, cyy + (Math.random() - 0.5) * shake, cz); look.set(camX * 0.35 + x * 0.65 + vx * 0.25, camY + 1.2 - csl * 9 + hgt * 0.1, -s - 12); if (airZ > 0.01) look.lerp(_p.set(x, y + 0.9, -s - 3), airZ * 0.75); }
    camera.lookAt(look); if (state === 'play') camera.rotation.z += -leanS * (pov ? 0.3 : 0.14) + (pov && tumble > 0 ? Math.sin(tumble * 9) * 0.5 : 0);
    body.visible = !pov;
    shake *= Math.pow(0.02, dt); if (state === 'play' && grounded && sp > 29 && !rp) shake = Math.max(shake, (sp - 29) * 0.006 + (boostNow ? 0.04 : 0));      // the board chatters at speed
    streaks.visible = state === 'play' && !rp; if (streaks.visible) { var sk = clamp((sp - 26) / 16, 0, 1) * 0.3 + (boostNow ? 0.3 : 0) + (santa > 0 ? 0.12 : 0); streaks.material.opacity += (sk - streaks.material.opacity) * Math.min(1, dt * 6); streaks.rotation.z = Math.floor(clock * 24) * 2.399; streaks.scale.setScalar(1 + (Math.floor(clock * 24) % 3) * 0.06); }
    var tf = rp ? 46 : (tall ? 76 : 64) + clamp((sp - 14) * 0.62, 0, 19) + (boostNow ? 11 : 0) - airZ * (tall ? 26 : 20); fov += (tf - fov) * Math.min(1, dt * 3); if (Math.abs(camera.fov - fov) > 0.05) { camera.fov = fov; camera.updateProjectionMatrix(); }
    back.position.copy(camera.position); var lz = Math.round((s + 26) / 2) * 2, ly = samp(Hs, lz), lx = Math.round(cx(lz) / 2) * 2; moonLight.target.position.set(lx, ly, -lz); moonLight.position.set(lx + MOON.x * 200, ly + MOON.y * 200, -lz + MOON.z * 200);
    liftStep();
    auroras.forEach(function (m, i) { m.material.map.offset.x = clock * 0.008 * (i + 1); m.material.opacity = (santa > 0 ? 0.8 : 0.42) + 0.12 * Math.sin(clock * 0.5 + i * 2); });
    for (var i = 0; i < chunks.length; i++) { var c = chunks[i]; c.o.visible = c.b > s - 50 && c.a < s + 450; }
    yetiArm.rotation.z = Math.abs(s - YS) < 160 ? 0.5 + Math.sin(clock * 6) * 0.45 : 2.2; gold.rotation.y = clock * 1.4; gold.position.y = base(GX, GS) + 1.7 + Math.sin(clock * 2) * 0.2;
    var st = (clock % 47) / 47; skySleigh.position.set(-1500 + st * 9 * 1900, 905 + Math.sin(st * 28) * 12, -1880); skySleigh.visible = st < 1 / 9 && !MT;      // one crossing every 47 seconds
    var sh = (clock % 13) / 0.7; star.material.opacity = sh < 1 && !MT ? Math.sin(sh * Math.PI) * 0.8 : 0; if (sh < 1) { var sn = Math.floor(clock / 13); star.position.set(-900 + (sn * 577) % 1800 - sh * 260, 1250 + (sn * 131) % 400 - sh * 140, -1700); }
    crowd.forEach(function (m, i) { if (m.visible) m.position.y = Math.abs(Math.sin(clock * 7 + i)) * 0.22; });
    giftMesh.visible = mode === 'gifts'; if (giftMesh.visible) { for (i = 0; i < gifts.length; i++) { var g = gifts[i]; if (g.s > s - 20 && g.s < s + 420) placeGift(i, clock); } giftMesh.instanceMatrix.needsUpdate = true; }   // presents are in the Presents event only
    // particles
    var f = flakes.p, fsp = state === 'play' ? v : 4;
    for (i = 0; i < flakes.n; i++) { var j = i * 3; f[j + 1] -= (2.4 + (i % 5) * 0.6) * dt; f[j + 2] += fsp * 0.8 * dt; f[j] += Math.sin(i + clock) * dt; if (f[j + 1] < -8) f[j + 1] += 30; if (f[j + 2] > 6) f[j + 2] -= 96; }
    flakes.g.attributes.position.needsUpdate = true; flakes.m.position.set(camera.position.x, camera.position.y - 6, camera.position.z - 4);
    for (i = 0; i < spray.n; i++) { if (sprayV[i * 4 + 3] <= 0) continue; j = i * 3; sprayV[i * 4 + 3] -= dt; sprayV[i * 4 + 1] -= 12 * dt; spray.p[j] += sprayV[i * 4] * dt; spray.p[j + 1] += sprayV[i * 4 + 1] * dt; spray.p[j + 2] += sprayV[i * 4 + 2] * dt; if (sprayV[i * 4 + 3] <= 0) spray.p[j + 1] = -9999; }
    spray.g.attributes.position.needsUpdate = true;
    for (i = 0; i < fire.n; i++) { if (fireV[i * 4 + 3] <= 0) continue; j = i * 3; fireV[i * 4 + 3] -= dt; fireV[i * 4 + 1] -= 7 * dt; fire.p[j] += fireV[i * 4] * dt; fire.p[j + 1] += fireV[i * 4 + 1] * dt; fire.p[j + 2] += fireV[i * 4 + 2] * dt; if (fireV[i * 4 + 3] <= 0) fire.p[j + 1] = -9999; }
    fire.g.attributes.position.needsUpdate = true; fire.m.material.color.setHSL((clock * 0.2) % 1, 0.9, 0.7);
    // sound follows the ride
    if (AC && sfx.wind) {
      var on = state === 'play' ? 1 : 0.25, t = AC.currentTime;
      sfx.wind.g.gain.setTargetAtTime(on * clamp(sp / 34, 0, 1) * (grounded ? 0.16 : 0.26) * (1 - tuck * 0.3), t, 0.1); sfx.wind.f.frequency.setTargetAtTime(350 + sp * 18, t, 0.1);
      sfx.carve.g.gain.setTargetAtTime(state === 'play' && grounded && tumble <= 0 ? 0.02 + clamp(sp / 30, 0, 1) * 0.03 + Math.min(1.2, Math.abs(latA) / G) * 0.13 + brk * 0.22 : 0, t, 0.05); sfx.carve.f.frequency.setTargetAtTime(2600 - brk * 1500, t, 0.05);
      sfx.grind.g.gain.setTargetAtTime(rail ? 0.22 : 0, t, 0.03); sfx.boost.g.gain.setTargetAtTime(boostNow ? 0.16 : 0, t, 0.08); sfx.boost.o.frequency.setTargetAtTime(boostNow ? 80 + v : 60, t, 0.2);
      sfx.mf.frequency.setTargetAtTime(state === 'play' ? 9000 : 1100, t, 0.4); music();
    }
  }
  var hudT = 0;
  function tick(dt) {
    if (state === 'play') {
      // A huge jump runs in slow motion for a moment at the top. The run clock keeps real time, so it costs nothing and gains nothing.
      var huge = !grounded && !rail && tumble <= 0 && y - ground(x, s) > 5.5 && slowLeft > 0;
      if (grounded || rail) slowLeft = 1.4; else if (huge) slowLeft -= dt;
      slowK += ((huge ? 0.4 : 1) - slowK) * Math.min(1, dt * (huge ? 5 : 3.5));
      if (netHold > 0) { var n0 = Math.ceil(netHold); netHold -= dt; var n1 = Math.ceil(netHold); if (n1 !== n0 || toastT <= 0) toast(netHold > 0 ? String(n1) : 'Go', netHold > 0 ? 'Get ready' : '', 'gold'); if (netHold > 0) { netStep(dt); mapDraw(); } }
      if ((mode === 'air' || JUDGED) && ev.phase) airIdle(dt); else if (netHold <= 0) { var dtp = dt * slowK; play(dtp); time += dt - dtp; rivalsStep(dtp); netStep(dt); ghostStep(); mapDraw(); if (state === 'play' && mode !== 'air') { while (secI + 1 < SECTIONS.length && s > SECTIONS[secI + 1][0]) { secI++; toast(SECTIONS[secI][1], '', 'gold'); } } } }
    else if (state === 'done') { if (rp) rpStep(dt); else { coast(dt); rivalsStep(dt); netStep(dt); } }
    else { x = cx(8); s = 8; y = ground(x, s); steer = Math.sin(clock) * 0.2; }
    if (el('danceclip') && !film && !danceWait && showT <= 0 && state !== 'play') { var dl = danceFile && danceFor === riderI + '/' + (SKI ? 1 : 0) ? 'Share the dance clip' : 'Make a dance clip to share', dc = el('danceclip'); if (dc.textContent !== dl && dc.textContent.indexOf('clip') > 0 && dc.textContent.indexOf('not') < 0 && dc.textContent.indexOf('cannot') < 0) dc.textContent = dl; }
    if (showT > 0) { showT += dt; if (showT > (RD.clip ? Math.min(12, (RD.clip.n - 1) / RD.clip.fps) : 7)) showEnd(); }
    if (toastT > 0) { toastT -= dt; if (toastT <= 0) el('toast').className = 'toast'; }
    if (lastBank && clock - lastBank > 1.6 && !chain.length && !airTricks.length) { lastBank = 0; showChain(); }
    hudT += dt; if (hudT > 0.1) { hudT = 0; hud(); }
    pose(dt);
  }
  function draw() { renderer.render(scene, camera); if (film && (rp || (film.dance && showT > 0))) filmFrame(); }
  // A replay clip to share: the replays play once more while a small copy of the picture, with the score on it, is recorded as a video.
  // The phone shares a file only straight after a tap, so the button is pressed twice: once to make the clip, once to share it.
  var film = null, filmFile = null, filmTotal = 0;
  function filmOK() { return !!(window.MediaRecorder && canvas.captureStream && clips.length); }
  var danceFile = null, danceFor = '', danceWait = false;
  function filmStart(isDance) {
    var w = 540, h = Math.round(Math.min(960, w * canvas.height / canvas.width) / 2) * 2, cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    var type = ['video/mp4', 'video/webm;codecs=vp9', 'video/webm'].filter(function (t) { return MediaRecorder.isTypeSupported(t); })[0]; if (!type) return false;
    audio(); var stream = cv.captureStream(30), tap = null;
    try { if (AC && out && AC.createMediaStreamDestination) { tap = AC.createMediaStreamDestination(); out.connect(tap); var at = tap.stream.getAudioTracks()[0]; if (at) stream.addTrack(at); } } catch (e) { tap = null; }   // the game's sound goes into the clip
    var rec; try { rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 2500000, audioBitsPerSecond: 128000 }); } catch (e) { try { if (tap) out.disconnect(tap); } catch (e2) {} return false; }
    var parts = []; rec.ondataavailable = function (e) { if (e.data && e.data.size) parts.push(e.data); };
    rec.onstop = function () { try { if (tap) out.disconnect(tap); } catch (e) {} var ext = type.indexOf('mp4') > 0 ? 'mp4' : 'webm', b = new Blob(parts, { type: type.split(';')[0] }); film = null; if (isDance) { if (!b.size) { el('danceclip').textContent = 'The clip did not record'; return; } danceFile = new File([b], 'powder-run-dance.' + ext, { type: b.type }); el('danceclip').textContent = 'Share the dance clip'; return; } if (!b.size) { el('clip').textContent = 'The clip did not record'; return; } filmFile = new File([b], 'powder-run.' + ext, { type: b.type }); el('clip').textContent = 'Share the clip'; };
    film = { cv: cv, g: cv.getContext('2d'), rec: rec, n: 0, dance: !!isDance }; if (isDance) danceFile = null; else filmFile = null; return true;      // the recorder starts in filmFrame, once a frame of the game is on the clip's canvas
  }
  function filmFrame() {
    var g = film.g, w = film.cv.width, h = film.cv.height, sw = canvas.width, sh = canvas.height, k = Math.max(w / sw, h / sh);
    g.drawImage(canvas, (w - sw * k) / 2, (h - sh * k) / 2, sw * k, sh * k);
    var gr = g.createLinearGradient(0, h - 190, 0, h); gr.addColorStop(0, 'rgba(5,10,20,0)'); gr.addColorStop(1, 'rgba(5,10,20,.85)'); g.fillStyle = gr; g.fillRect(0, h - 190, w, 190);
    g.textAlign = 'center'; g.fillStyle = '#fff'; g.font = '600 26px Georgia, serif'; g.fillText('Powder Run', w / 2, 44);
    if (film.dance) { g.font = '700 34px system-ui, sans-serif'; g.fillStyle = '#e8c56a'; g.fillText(RD.n, w / 2, h - 62); g.font = '20px system-ui, sans-serif'; g.fillStyle = '#dbe6f2'; g.fillText('nazare.io/powder', w / 2, h - 22); }
    else { g.font = '700 46px system-ui, sans-serif'; g.fillStyle = '#e8c56a'; g.fillText(fmt(filmTotal), w / 2, h - 86);
    g.font = '20px system-ui, sans-serif'; g.fillStyle = '#dbe6f2'; g.fillText(clips[rp.i] ? clips[rp.i].cap : '', w / 2, h - 52); g.fillText('nazare.io/powder', w / 2, h - 22); }
    if (++film.n === 3 && film.rec.state === 'inactive') film.rec.start();      // the clip opens on the game, not on an empty frame: that first frame is the preview where it is shared
  }
  function filmStop() { if (!film) return; if (film.rec.state !== 'inactive') film.rec.stop(); else { var id = film.dance ? 'danceclip' : 'clip'; film = null; if (el(id)) el(id).textContent = 'The clip did not record'; } }
  if (el('danceclip')) { if (!(window.MediaRecorder && canvas.captureStream)) el('danceclip').hidden = true; el('danceclip').addEventListener('click', function (e) {   // pressed twice, like the replay clip: once to make it, once to share it
    e.stopPropagation(); this.blur(); if (state === 'play' || rp || showT > 0 || film || danceWait) return; var key = riderI + '/' + (SKI ? 1 : 0);
    if (danceFile && danceFor === key) { var d = { files: [danceFile], title: 'Powder Run', text: RD.n + ' dances on Powder Run' };
      if (navigator.canShare && navigator.canShare(d)) { navigator.share(d).catch(function () {}); return; }
      var a = document.createElement('a'); a.href = URL.createObjectURL(danceFile); a.download = danceFile.name; document.body.appendChild(a); a.click(); a.remove(); return; }
    var btn = this, n = 0; audio(); btn.textContent = 'Making the clip'; danceWait = true;
    (function go() { if (!muted && AC && !trackOn && n++ < 25) { setTimeout(go, 200); return; } danceWait = false; if (state === 'play' || rp || showT > 0 || film) { btn.textContent = 'Make a dance clip to share'; return; }   // waits up to 5 seconds for the music to load, so the clip opens with sound
      if (filmStart(true)) { danceFor = key; el('dance').click(); } else btn.textContent = 'This browser cannot record a clip'; })();
  }); }
  if (el('clip')) el('clip').addEventListener('click', function (e) {
    e.stopPropagation(); this.blur(); if (state !== 'done' || rp) return;
    if (filmFile) { var d = { files: [filmFile], title: 'Powder Run', text: 'My run on Powder Run: ' + fmt(filmTotal) + ' points' };
      if (navigator.canShare && navigator.canShare(d)) { navigator.share(d).catch(function () {}); return; }
      var a = document.createElement('a'); a.href = URL.createObjectURL(filmFile); a.download = filmFile.name; document.body.appendChild(a); a.click(); a.remove(); return; }
    if (filmStart() && rpStart(true)) { el('panel').hidden = true; el('clip').textContent = 'Making the clip'; } else { filmStop(); this.textContent = 'This browser cannot record a clip'; }
  });
  function resize() {
    var w = window.innerWidth, h = window.innerHeight; renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2)); renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);

  // ================= Input =================
  function go() { if (rp) { rpEnd(); return; } if (state === 'play') return; if (net) { if (net.host === net.you && net.open && net.list.length > 1 && !net.quick) { if (net.phase !== 'lobby') netSend({ t: 'again' }); netSend({ t: 'go' }); } return; } if (state === 'done' && doneT < 3.2) return; if (circ && state === 'done') { if (circ.done) { circ = null; try { localStorage.removeItem('nz-powder-circuit'); } catch (e) {} location.replace(location.pathname + '?ev=' + mode + '&mt=' + REG); } else circGo(circ.i + 1); return; } if (tilt.on) { tilt.zero = null; tiltAsk().then(function (ok) { if (!ok) { tilt.on = false; tiltLabel('motion access was refused'); } }); } start(); }
  el('go').addEventListener('click', function (e) { e.stopPropagation(); this.blur(); go(); });
  window.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if ((k === ' ' || k === 'Enter') && state !== 'play') { e.preventDefault(); go(); return; }
    if (k === ' ' || /^Arrow/.test(k)) e.preventDefault();
    if (k === 'r' && state === 'play' && time > 2) { start(); return; }
    if (k === 'v' && !e.repeat) { setView(camV + 1); return; }
    keys[k] = true;
  });
  window.addEventListener('keyup', function (e) { keys[e.key.length === 1 ? e.key.toLowerCase() : e.key] = false; });
  window.addEventListener('blur', function () { keys = {}; });
  var stickId = null, sx0 = 0, sy0 = 0, knob = el('knob'), stickEl = el('stick');
  function stickMove(e) { var dx = clamp((e.clientX - sx0) / 46, -1, 1), dy = clamp((e.clientY - sy0) / 46, -1, 1); pad.sx = Math.abs(dx) < 0.12 ? 0 : dx; pad.sy = Math.abs(dy) < 0.3 ? 0 : dy; knob.style.transform = 'translate(' + dx * 34 + 'px,' + dy * 34 + 'px)'; }
  canvas.addEventListener('pointerdown', function (e) {
    if (rp) { if (rp.ct > 0.4 || rp.n > 1) rpEnd(); return; }
    if (state === 'play' && (mode === 'air' || JUDGED) && ev.phase === 'wait' && ev.idle > (JUDGED ? 1 : 0.3)) { airNext(); return; }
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
  (function () {                                              // a slide of the thumb off the Grab button picks one of the four other tricks
    var b = el('bGrab'), x0 = 0, y0 = 0;
    b.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; pad.gdir = null; });
    b.addEventListener('pointermove', function (e) { if (!pad.grab) return; var dx = e.clientX - x0, dy = e.clientY - y0; if (Math.abs(dx) < 26 && Math.abs(dy) < 26) return; pad.gdir = Math.abs(dy) > Math.abs(dx) ? (dy < 0 ? 'u' : 'd') : (dx < 0 ? 'l' : 'r'); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (n) { b.addEventListener(n, function () { pad.gdir = null; }); });
  })();
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  el('keys').innerHTML = coarse
    ? '<b>Left thumb</b><span>Carve. Up to tuck, down to brake. In the air: spin and flip</span><b>Tilt</b><span>Or lean the phone to steer and spin</span><b>Jump</b><span>Hold to wind up. Let go right at the lip of a kicker for a perfect launch. Hold the stick to a side as you wind up and you spin faster</span><b>Grab</b><span>Hold in the air. Slide your thumb off the button, up, down, left or right, for the four other tricks. Hold Boost too for a second set of five</span><b>Push</b><span>On the snow the Grab button shoves a rival beside you</span><b>Boost</b><span>Spend the bar. Tricks fill it</span><b>Signature</b><span>In the air, tap Grab twice fast and hold. Costs a quarter of the bar</span><b>Chain</b><span>Land the next trick before the gold bar empties. A fall loses it all</span><b>Rails</b><span>Land on a candy cane to grind</span>'
    : '<b>Arrows</b><span>Carve. Up to tuck, down to brake. In the air: spin and flip</span><b>Space</b><span>Hold to wind up. Let go right at the lip of a kicker for a perfect launch. Hold an arrow as you wind up and you spin faster</span><b>Z</b><span>In the air: grab. On the snow: push a rival beside you</span><b>1 to 5</b><span>The five air tricks, one key each. Hold X too for the second five</span><b>Shift</b><span>Boost. Tricks fill the bar</span><b>Z, Z</b><span>In the air, tap twice fast and hold: the signature move. Costs a quarter of the bar</span><b>Chain</b><span>Land the next trick before the gold bar empties. A fall loses it all</span><b>Rails</b><span>Land on a candy cane to grind</span>';

  // Tilt steering: lean the phone left and right. The stick still works and wins while it is held.
  // iPhone asks for leave to read motion, and only inside a tap, so the switch and the start button both ask.
  var tilt = { on: false, sx: 0, zero: null, seen: false, n: 0 };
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
    // Left-right lean is read from where gravity pulls along the screen, not from gamma alone: gamma swings wide
    // and flips sign when the phone is held near upright, which pulled the rider to one side.
    var RAD = Math.PI / 180, gxp = Math.asin(clamp(Math.sin(e.gamma * RAD) * Math.cos(e.beta * RAD), -1, 1)) / RAD, gyp = Math.asin(clamp(Math.sin(e.beta * RAD), -1, 1)) / RAD;
    var lr = a === 90 ? gyp : (a === 270 || a === -90) ? -gyp : a === 180 ? -gxp : gxp;
    tilt.seen = true; tilt.ev = (tilt.ev || 0) + 1;
    if (!tilt.on || state !== 'play') { tilt.sx = 0; tilt.zero = null; tilt.n = 0; return; }
    if (tilt.zero === null) { tilt.zero = lr; tilt.n = 1; }
    else if (tilt.n < 20) { tilt.n++; tilt.zero += (lr - tilt.zero) / tilt.n; }          // straight ahead is how the phone is held over the first moments, not at one instant
    var d = lr - tilt.zero;
    if (tilt.n >= 20 && Math.abs(d) < 2) tilt.zero += d * 0.002;                          // a slow re-center, only while the phone is held level: it must never cancel a lean
    tilt.sx = tilt.n < 8 || Math.abs(d) < 2 ? 0 : clamp((d - (d > 0 ? 2 : -2)) / 15, -1, 1);
  }
  if (coarse && DOE) {
    tiltBtn.hidden = false; tiltLabel(); window.addEventListener('deviceorientation', onTilt);
    tiltBtn.addEventListener('click', function (e) {
      e.stopPropagation(); this.blur();
      if (tilt.on) { tilt.on = false; tilt.sx = 0; try { localStorage.setItem('nz-powder-tilt', '0'); } catch (err) {} tiltLabel(); return; }
      tiltAsk().then(function (ok) { tilt.on = ok; try { localStorage.setItem('nz-powder-tilt', ok ? '1' : '0'); } catch (err) {} tiltLabel(ok ? '' : 'motion access was refused');
        if (ok) { var e0 = tilt.ev || 0; setTimeout(function () { if (tilt.on) tiltLabel((tilt.ev || 0) > e0 ? 'sensor works' : 'no sensor data'); }, 1200); } });
    });
  }

  // Tap the title five times: Santa swaps the snowboard for a big-wave gun.
  var titleTaps = 0;
  el('title').addEventListener('click', function () {
    if (++titleTaps % 5) return; egg.surf = !egg.surf; try { localStorage.setItem('nz-powder-surf', egg.surf ? '1' : '0'); } catch (e) {} surfLook();
    toast(egg.surf ? 'Nazar\u00e9 mode' : 'Back on the snowboard', egg.surf ? 'He rides the big-wave board' : '', 'gold');
  });

  // ================= Go =================
  resize(); reset(); state = 'ready'; el('load').style.display = 'none'; el('panel').hidden = false; view(); sync();
  var manual = /[?&]manual/.test(location.search), last = 0;
  var slowN = 0, slowT = 0;
  function frame(now) {
    var raw = (now - last) / 1000 || 0.016, dt = Math.min(0.05, raw); last = now; tick(dt); draw(); requestAnimationFrame(frame);
    if (moonLight.castShadow && state === 'play' && raw < 0.2) { slowT += raw; if (++slowN === 150) { if (slowT / slowN > 1 / 40) moonLight.castShadow = false; slowN = 0; slowT = 0; } }   // under 40 frames a second: ride without shadows
  }
  medalLine(); circLine();
  netUI(); (function (m) { if (m && !DAILY && !SCHOOL) netJoin(m[1].toLowerCase()); })(/[?&]room=([a-zA-Z0-9]{4,8})/.exec(location.search));
  if (manual) { tick(0.016); draw(); } else requestAnimationFrame(frame);
  window.__game = {
    dance: function () { return [dance, danceT, danceOn, sw, showT, danceFile ? danceFile.size : 0, danceFile ? danceFile.name : '']; },
    dbg: function () { return [rider.visible, rider.position.toArray(), camera.position.toArray(), deckG.position.toArray(), torso.position.toArray(), camV, safe, legs[0].foot.toArray(), legs[0].e.toArray(), legs[0].hip.toArray(), legs[0].k.toArray(), gOff.toArray(), grabKind, [DM.l1, DM.l2, DM.a1, DM.a2]]; },
    grabGap: function () { return [grabGap, gOff.length()]; },
    trackI: function () { return [trackI, trackPick]; }, track: function () { return trackOn ? [sfx.track.loopStart, sfx.track.loopEnd, sfx.track.buffer.duration, AC.state] : null; },
    state: function () { return state; }, start: start, draw: draw, tick: function (dt, n) { for (var i = 0; i < (n || 1); i++) tick(dt); },
    info: function () { return { lane: lastNI, pen: egg.pen ? egg.pen.s : 0, got: Object.keys(egg.got).join(','), x: x, s: s, y: y, v: v, vy: vy, sp: sp, hd: hd, latA: latA, brk: brk, grounded: grounded, rail: !!rail, yaw: yaw, pitch: pitch, airT: airT, airH: airH, h: y - ground(x, s), score: score, time: time, meter: meter, santa: santa, chain: chain.length, wipes: wipes, off: x - cx(s), tumble: tumble, tricks: tricksDone, gifts: giftsGot, best: bestCombo }; },
    glance: function () { glance = 1.6; }, close: function (dx, dy, dz, fov) { camera.position.set(x + dx, y + dy, -s + dz); camera.lookAt(x, y + 1.15, -s); if (fov) { camera.fov = fov; camera.updateProjectionMatrix(); } draw(); },
    rider: function (i) { setRider(i); }, tap: function () { ev.idle = 1; airNext(); }, net: function () { return net && { open: net.open, you: net.you, host: net.host, phase: net.phase, list: net.list, racing: net.racing, res: net.res, hold: netHold }; }, join: netJoin, go: go, filmFile: function () { return filmFile; }, film: function () { return [film ? film.cv.toDataURL('image/jpeg', 0.8) : '', filmFile ? filmFile.size : 0, filmFile ? filmFile.type : '']; }, rivXY: function () { return RIV.map(function (r) { return [r.x, r.s, r.down, r.tk || 0, r.tt || 0]; }); }, weather: function (i) { setWx(i); }, ghost: function () { return ghost ? [ghost.t, ghost.p.length / 3, ghostFig.visible] : null; }, mode: function (m) { setMode(m); }, riv: function () { return RIV.map(function (r) { return [r.n, Math.round(r.s), +r.v.toFixed(1), r.done ? +r.done.toFixed(1) : 0]; }); }, ev: function () { return ev; }, clips: function () { return clips.map(function (c) { return [c.f.length, Math.round(c.val), c.cap]; }); }, rp: function () { return rp ? [rp.i, rp.k, rp.n] : null; }, view: function (i) { setView(i); },
    bot: function (f) { bot = f; }, renderInfo: function () { return { calls: renderer.info.render.calls, triangles: renderer.info.render.triangles }; }, tilt: tilt, course: { zips: zips, secs: SECTIONS, walls: CO.walls, pipe: PIPE, cx: cx, ground: ground, base: base, pads: pads, rollers: rollers, railY: railY, MF: MF, rails: rails, kickers: kickers, solids: solids, gifts: gifts, gaps: gaps, vn: function (q) { return samp(Vn, q); }, eggs: { gold: [GS, GX], yeti: [YS, YX] }, lanes: LANES, LO: LO, edge: edge, width: function (q) { return samp(Wd, q); }, railX: railX, FINISH: FINISH },
    goto: function (q, vel) { if (vel) { v = vel; sp = vel; } hd = 0; s = q; x = cx(q); y = ground(x, q); vx = (cx(q + 1) - cx(q - 1)) / 2 * v; vy = (ground(x, q + 0.5) - ground(x, q - 0.5)) * v; grounded = true; rail = null; camY = y; camX = x; trkClear(); }
  };
})();
