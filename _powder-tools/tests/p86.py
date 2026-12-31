import re,sys
p='/home/user/homepage/powder/game.js'; t=open(p).read()
def rep(a,b,n=1):
    global t
    c=t.count(a)
    if c!=n: print('ANCHOR',c,a[:90]); sys.exit(1)
    t=t.replace(a,b)
# boards
rep("snap: 'powderair', shared: [] } };", "snap: 'powderair', shared: [] }, pipe: { game: 'powderpipe' + PV, rows: 'nz-powder-pipe-rows' + (PV ? '-pv' : ''), key: 'nz-powder-pipe-board', snap: 'powderpipe', shared: [], judge: true }, slope: { game: 'powderslope' + PV, rows: 'nz-powder-slope-rows' + (PV ? '-pv' : ''), key: 'nz-powder-slope-board', snap: 'powderslope', shared: [], judge: true } };")
rep("var b = m === 'air' ? BOARDS.air : m === 'race' ? BOARDS.race : BOARDS.run;", "var b = BOARDS[m === 'gifts' ? 'run' : m] || BOARDS.run;")
rep("b.textContent = BD.time ? mmss((1000000 - o.r.s) / 100) : fmt(o.r.s);", "b.textContent = BD.time ? mmss((1000000 - o.r.s) / 100) : BD.judge ? (o.r.s / 100).toFixed(2) : fmt(o.r.s);")
# flags
rep("(/[?&]ev=(race|air|gifts)/.exec", "(/[?&]ev=(race|air|gifts|pipe|slope)/.exec")
rep("var AIRW = EV0 === 'air';", "var AIRW = EV0 === 'air', PIPEW = EV0 === 'pipe', SLOPEW = EV0 === 'slope', JUDGED = PIPEW || SLOPEW, BARE = AIRW || JUDGED;   // Big Air, Half Pipe and Slopestyle each have a hill of their own\n  function hillOf(m) { return m === 'air' || m === 'pipe' || m === 'slope' ? m : ''; }")
rep("var LEN = 3040, FINISH = 2900,", "var LEN = 3040, FINISH = PIPEW ? 700 : SLOPEW ? 1010 : 2900,")
rep("  var SLOPES = CO.slopes.concat(", """  // Half Pipe: one long pipe down an even pitch. Slopestyle: three sets of rails, then three jumps, each with a steep landing.
  if (PIPEW) { CO.slopes = [[0, 0.3], [660, 0.2], [710, 0.04], [820, 0.2]]; CO.widths = [[0, 16]]; CO.secs = [[0, 'Drop In'], [70, 'The Pipe']]; CO.pipe = [60, 665]; CO.bigs = []; }
  if (SLOPEW) { CO.slopes = [[0, 0.34], [100, 0.24], [470, 0.22], [546, 0.5], [620, 0.24], [706, 0.52], [785, 0.24], [866, 0.55], [950, 0.2], [1020, 0.04], [1130, 0.2]]; CO.widths = [[0, 20]]; CO.secs = [[0, 'Drop In'], [110, 'Rail Garden'], [470, 'Jump Line']]; CO.pipe = null; CO.bigs = [[540, 14, 3.2, 'First Kicker'], [700, 16, 3.8, 'Second Kicker'], [860, 18, 4.4, 'Money Booter']]; }
  if (JUDGED) { CO.lanes = []; CO.walls = []; CO.mog = []; CO.trun = []; }
  var SLOPES = CO.slopes.concat(""")
rep("Cx[i] = (AIRW ? 1 : 0.4) * amp * CO.cx(s) + (AIRW ? 0 : CO.extra(s));", "Cx[i] = JUDGED ? 0 : (AIRW ? 1 : 0.4) * amp * CO.cx(s) + (AIRW ? 0 : CO.extra(s));")
rep("  if (!AIRW) (function () {                                   // bends", "  if (!BARE) (function () {                                   // bends")
rep("var PIPE = AIRW || !CO.pipe ? null", "var PIPE = AIRW || !CO.pipe ? null")
rep("    if (AIRW) return;\n    var q, sd;", """    if (SLOPEW) {                                             // the rail garden: three sets, a choice of line in each
      rail(132, 172, 0, 0, 1.3); rail(128, 176, -9, -9, 0.9); rail(128, 176, 9, 9, 0.9);
      rail(232, 292, -8, -3, 1.8); rail(232, 292, 8, 3, 1.8); rail(240, 284, 0, 0, 1.1);
      rail(345, 425, 0, 0, 2.6, true); rail(350, 410, -10, -10, 1.5); rail(350, 410, 10, 10, 1.5);
    }
    if (BARE) return;
    var q, sd;""")
rep("var MOG = AIRW ? [] : CO.mog, TRUN = AIRW ? [] : CO.trun;", "var MOG = BARE ? [] : CO.mog, TRUN = BARE ? [] : CO.trun;")
rep("    if (AIRW || SCHOOL) return; var n = 0;", "    if (BARE || SCHOOL) return; var n = 0;")
rep("if (!MT && !TOKYO && !AIRW) (function", "if (!MT && !TOKYO && !BARE) (function")
rep("if (TOKYO && !AIRW) (function", "if (TOKYO && !BARE) (function")
rep("if (!AIRW) padStep();", "if (!BARE) padStep();")
rep("  if (!AIRW) CO.walls.forEach(", "  if (!BARE) CO.walls.forEach(")
# modes
rep("var MODES = ['race', 'air', 'gifts'], mode", "var MODES = ['race', 'air', 'gifts', 'pipe', 'slope'], mode")
rep("if ((m === 'air') !== AIRW) { location.replace", "if (hillOf(m) !== hillOf(mode0)) { location.replace")
rep("mode = MODES.indexOf(EV0) >= 0 ? EV0 : 'race';", "mode = MODES.indexOf(EV0) >= 0 ? EV0 : 'race', mode0 = mode;")
rep("if (!net) setMode(MODES[j]); else if (net.host", "if (!net) setMode(MODES[j]); else if (j > 2) toast(EVN[MODES[j]] + ' is a solo event', 'Leave the room to ride it', 'hint'); else if (net.host")
rep("EVN = { race: 'Race', air: 'Big Air', gifts: 'Presents' };", "EVN = { race: 'Race', air: 'Big Air', gifts: 'Presents', pipe: 'Half Pipe', slope: 'Slopestyle' };", 2)
# hud
rep("mode === 'air' ? 'Jump ' + Math.min(3, ev.i + 1) + ' of 3' :", "mode === 'air' ? 'Jump ' + Math.min(3, ev.i + 1) + ' of 3' : JUDGED ? 'Run ' + Math.min(3, ev.i + 1) + ' of 3' :")
# tracking
rep("  function bank() {\n    if (!chain.length) return;", "  function bank() {\n    if (!chain.length) return; if (JUDGED && ev.names) chain.forEach(function (t) { if (t.key !== 'pipe') ev.names[t.name] = 1; });")
rep("    if (airT > 0.25) {\n      var swNow", "    if (airT > 0.25) {\n      if (JUDGED && ev.amps && (PIPEW ? pipeAir : gap) && ev.amp > 0.3) ev.amps.push(ev.amp);\n      var swNow")
rep("function takeoff() { liveS = 0;", "function takeoff() { if (JUDGED) ev.amp = 0; liveS = 0;")
rep("var gh = ground(x, s); airH = Math.max(airH, y - gh);", "var gh = ground(x, s); airH = Math.max(airH, y - gh); if (JUDGED && live) ev.amp = Math.max(ev.amp || 0, PIPEW ? (pipeAir ? y - ground(cx(s), s) - PIPE.H * pipeK(s) : 0) : y - gh);")
rep("if (grindT > 0.2) addTrick(chain, 'G' + grindEntry,", "if (grindT > 0.2 && SLOPEW && ev.rails) ev.rails[s < 210 ? 0 : s < 320 ? 1 : 2] = 1; if (grindT > 0.2) addTrick(chain, 'G' + grindEntry,")
rep("if (state === 'play' && s >= FINISH && !SCHOOL) finish();", "if (state === 'play' && s >= FINISH && !SCHOOL) { if (JUDGED) runEnd(); else finish(); }")
# idle / next
rep("ev.idle += dt; if (toastT <= 0.05 && ev.idle > 0.3) toast(ev.i >= 3 ? 'Tap for your score' : 'Tap for jump ' + (ev.i + 1), ev.i >= 3 ? '' : gaps[ev.i].name, 'gold');", "ev.idle += dt; if (toastT <= 0.05 && ev.idle > (JUDGED ? 2.2 : 0.3)) toast(ev.i >= 3 ? 'Tap for your score' : JUDGED ? 'Tap for run ' + (ev.i + 1) : 'Tap for jump ' + (ev.i + 1), ev.i >= 3 || JUDGED ? '' : gaps[ev.i].name, 'gold');")
rep("function airNext() { if (state !== 'play' || mode !== 'air' || ev.phase !== 'wait') return; ev.phase = ''; if (ev.i >= 3) { rpSeen = true; finish(); } else airPlace(); }", """function airNext() { if (state !== 'play' || !(mode === 'air' || JUDGED) || ev.phase !== 'wait') return; ev.phase = ''; if (ev.i >= 3) { if (!JUDGED) rpSeen = true; finish(); } else if (JUDGED) runPlace(); else airPlace(); }
  // Half Pipe and Slopestyle: three runs, judges give each a score out of 100, the best run counts.
  function runPlace() {
    s = 8; x = cx(s); y = ground(x, s); v = sp = 8; hd = 0; vx = 0; vy = (ground(x, s + 1) - ground(x, s - 1)) / 2 * v; grounded = true; rail = null; yaw = 0; pitch = 0; tumble = 0; safe = 1; sw = false; camY = y; camX = x; trkClear(); lastNI = -1; chain = []; airTricks = []; stale = {}; showChain(); secI = 0; pipeAir = false;
    ev.s0 = score; ev.w0 = wipes; ev.amps = []; ev.names = {}; ev.rails = {}; ev.amp = 0; meter = 0.5;
    toast('Run ' + (ev.i + 1) + ' of 3', PIPEW ? 'Hit both walls. Go high and mix your tricks' : 'Three sets of rails, then three jumps', 'gold');
  }
  function judge() {
    var pts = score - ev.s0, falls = wipes - ev.w0, kinds = Object.keys(ev.names).length, a = ev.amps.slice().sort(function (p, q) { return q - p; }), i, sum = 0, P;
    if (PIPEW) { for (i = 0; i < 5; i++) sum += Math.min(5.5, a[i] || 0); P = [30 * sum / 27.5, 35 * pts / (pts + JK[0]), 15 * Math.min(1, kinds / 8), 20 * Math.max(0, 1 - 0.4 * falls)]; }
    else { for (i = 0; i < 3; i++) sum += Math.min(9, a[i] || 0); P = [20 * sum / 27 + 15 * Object.keys(ev.rails).length / 3, 30 * pts / (pts + JK[1]), 15 * Math.min(1, kinds / 8), 20 * Math.max(0, 1 - 0.4 * falls)]; }
    return { sc: Math.round(clamp(P[0] + P[1] + P[2] + P[3], 0, 100) * 100) / 100, P: P, f: falls, k: kinds, hits: ev.amps.length };
  }
  var JK = [60000, 60000];
  function runEnd() {
    if (ev.phase) return;
    if (!grounded && !rail) { endGrab(); if (aligned()) { rotTricks(); chain = chain.concat(airTricks); } airTricks = []; grounded = true; y = ground(x, s); vy = 0; yaw = 0; pitch = 0; }
    if (rail) { addGrind(); rail = null; grounded = true; y = ground(x, s); } bank(); chain = []; showChain();
    var r = judge(); ev.res.push(r); ev.i++; S.crowd(clamp(r.sc / 100, 0.2, 1));
    toast('Run ' + ev.i + ': ' + r.sc.toFixed(2), (PIPEW ? 'Height ' : 'Rails and height ') + Math.round(r.P[0]) + ', tricks ' + Math.round(r.P[1]) + ', variety ' + Math.round(r.P[2]) + ', clean ' + Math.round(r.P[3]), 'gold');
    ev.phase = 'wait'; ev.idle = 0;
  }
  function bestRun() { return ev.res.reduce(function (m, r) { return Math.max(m, r.sc); }, 0); }""")
rep("if (mode === 'air' && ev.phase) airIdle(dt); else if (netHold <= 0)", "if ((mode === 'air' || JUDGED) && ev.phase) airIdle(dt); else if (netHold <= 0)")
rep("if (state === 'play' && mode === 'air' && ev.phase === 'wait' && ev.idle > 0.3) { airNext(); return; }", "if (state === 'play' && (mode === 'air' || JUDGED) && ev.phase === 'wait' && ev.idle > (JUDGED ? 1 : 0.3)) { airNext(); return; }")
rep("v *= Math.pow(0.2, dt); sp = v; if (ev.idle > 0.5 && (pad.jump", "v *= Math.pow(0.2, dt); sp = v; if (ev.idle > (JUDGED ? 1 : 0.5) && (pad.jump")
# finish and sheet
rep("toast(mode === 'air' ? 'Big Air done' : myPlace === 1 ? 'You win' : 'Finish', mode === 'air' ? fmt(score) + ' points' :", "toast(JUDGED ? EVN[mode] + ' done' : mode === 'air' ? 'Big Air done' : myPlace === 1 ? 'You win' : 'Finish', JUDGED ? 'Best run ' + bestRun().toFixed(2) : mode === 'air' ? fmt(score) + ' points' :")
rep("var air = mode === 'air', bonus = air ? 0 : Math.max(0, Math.round((PAR - time) * 250)), total = score + bonus, rows;", "var air = mode === 'air', bonus = air || JUDGED ? 0 : Math.max(0, Math.round((PAR - time) * 250)), total = JUDGED ? Math.round(bestRun() * 100) : score + bonus, rows;")
rep("el('title').textContent = air ? 'Big Air' :", "el('title').textContent = JUDGED ? EVN[mode] : air ? 'Big Air' :")
rep("    if (air) { rows = ev.res.map(function (r) { return [r.n + ', '", "    if (JUDGED) { rows = ev.res.map(function (r, i) { return ['Run ' + (i + 1) + (PIPEW ? ', ' + r.hits + ' hits' : '') + (r.f ? ', ' + r.f + (r.f > 1 ? ' falls' : ' fall') : ''), r.sc.toFixed(2)]; }); var jb = 0, jk = 'nz-powder-' + mode + '-best'; try { jb = +localStorage.getItem(jk) || 0; if (total > jb) localStorage.setItem(jk, String(total)); } catch (e) {} rows.push(['Your best ' + EVN[mode], (Math.max(jb, total) / 100).toFixed(2)], ['Best run counts', (total / 100).toFixed(2)]); }\n    else if (air) { rows = ev.res.map(function (r) { return [r.n + ', '")
rep("el('dare').hidden = true; offerShare(total);", "el('dare').hidden = true; if (!JUDGED) offerShare(total);")
rep("var T = mode === 'air' ? [100000, 200000, 320000] : [40000, 90000, 160000];", "var T = JUDGED ? [6000, 7500, 8800] : mode === 'air' ? [100000, 200000, 320000] : [40000, 90000, 160000];")
rep("'None. Bronze is ' + fmt(mode === 'air' ? 100000 : 40000)", "'None. Bronze is ' + (JUDGED ? '60.00' : fmt(mode === 'air' ? 100000 : 40000))")
rep("if (SCHOOL) schoolPlace(0); else if (mode === 'air') airPlace(); else if (wx)", "if (SCHOOL) schoolPlace(0); else if (JUDGED) runPlace(); else if (mode === 'air') airPlace(); else if (wx)")
rep("setWx(SCHOOL ? 0 : DAILY ? DWX : mode === 'air' || !seen ? 0", "setWx(SCHOOL ? 0 : DAILY ? DWX : mode === 'air' || JUDGED || !seen ? 0")
rep("var VERSION = 85", "var VERSION = 86")
open(p,'w').write(t)
