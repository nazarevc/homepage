import sys
p='powder/game.js'; t=open(p).read()
def rep(a,b,n=1):
    global t
    if t.count(a)!=n: print('ANCHOR',t.count(a),a[:80]); sys.exit(1)
    t=t.replace(a,b)
ev="  var EV0 = (/[?&]ev=(race|air|gifts|pipe|slope)/.exec(location.search) || [])[1] || ''; if (!EV0) try { EV0 = localStorage.getItem('nz-powder-mode') || ''; } catch (e) {}\n"
rep(ev, "")
rep("  var DAY = ['', 'day', 'canyon', 'tokyo'][MT0], REG = MT0,", ev + "  var BX = MT0 === 1 && !/^(air|gifts|pipe|slope)$/.test(EV0);   // the race at Aspen is a boardercross: a short banked track, four riders, first over the line\n  var DAY = ['', 'day', 'canyon', 'tokyo'][MT0], REG = MT0,")
rep("RB = ['', 'aspen', 'snowbird', 'sapporo'][MT0];", "RB = BX ? 'bx' : ['', 'aspen', 'snowbird', 'sapporo'][MT0];")
rep("function hillOf(m) { return m === 'air' || m === 'pipe' || m === 'slope' ? m : ''; }", "function hillOf(m) { return m === 'air' || m === 'pipe' || m === 'slope' ? m : m === 'race' && REG === 1 ? 'bx' : ''; }")
rep("FINISH = PIPEW ? 345 : SLOPEW ? 1010 : 2900,", "FINISH = PIPEW ? 345 : SLOPEW ? 1010 : BX ? 1500 : 2900,")
rep("PAR = [130, 135, 128, 128][MT0];", "PAR = BX ? 64 : [130, 135, 128, 128][MT0];")
rep("  if (JUDGED) { CO.lanes = []; CO.walls = []; CO.mog = []; CO.trun = []; }", """  if (BX) {                                                   // start rollers, three banked turns, step jumps, the esses, a roller straight, the finish jump
    CO.slopes = [[0, 0.42], [50, 0.26], [530, 0.3], [700, 0.25], [970, 0.3], [1290, 0.3], [1385, 0.5], [1470, 0.22], [1510, 0.04], [1620, 0.2]];
    CO.widths = [[0, 15], [150, 10], [530, 13], [700, 10], [970, 13]]; CO.cx = function () { return 0; }; CO.extra = function () { return 0; };
    CO.hd = [[0, 0], [150, 0], [195, 36], [250, 36], [305, -36], [370, -36], [425, 36], [480, 36], [530, 0], [700, 0], [745, -40], [800, -40], [855, 40], [920, 40], [970, 0], [1150, 0], [1190, 28], [1240, -28], [1290, 0], [3000, 0]];
    CO.secs = [[0, 'Start Gate'], [150, 'Turn One'], [530, 'Step Jumps'], [700, 'The Esses'], [970, 'Roller Straight'], [1290, 'Finish Jump']];
    CO.pipe = null; CO.bigs = [[1385, 16, 3.2, 'Finish Jump']];
  }
  if (JUDGED || BX) { CO.lanes = []; CO.walls = []; CO.mog = []; CO.trun = []; }""")
rep("    if (BARE) return;\n    var q, sd;", """    if (BX) {
      for (q = 36; q < 130; q += 22) rollers.push({ s0: q, len: 16, h: 1.3 });
      kicker(585, 0, 30, 9, 1.9, 'Step One'); kicker(650, 0, 30, 10, 2.2, 'Step Two'); pad(690, 0);
      for (q = 990; q < 1090; q += 26) rollers.push({ s0: q, len: 18, h: 1.5 }); kicker(1125, 0, 30, 10, 2.1, 'Step Down'); pad(1270, 0);
    }
    if (BARE || BX) return;
    var q, sd;""")
rep("EVN = { race: 'Race', air: 'Big Air',", "EVN = { race: BX ? 'Boardercross' : 'Race', air: 'Big Air',", 2)
rep("if (SCHOOL) schoolPlace(0); else if (JUDGED) runPlace();", "if (BX && mode === 'race' && !net) { netHold = 3; v = sp = 0; }   // the start gate: three, two, one\n    if (SCHOOL) schoolPlace(0); else if (JUDGED) runPlace();")
rep("  if (el('modes')) [].forEach.call(el('modes').children, function (b, j) { b.addEventListener(", "  if (el('modes') && REG === 1) el('modes').children[0].textContent = 'Boardercross';\n  if (el('modes')) [].forEach.call(el('modes').children, function (b, j) { b.addEventListener(")
rep("var VERSION = 86", "var VERSION = 87")
open(p,'w').write(t)
