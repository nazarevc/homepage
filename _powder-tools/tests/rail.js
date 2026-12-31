const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  const r = await p.evaluate(() => { const g = window.__game, C = g.course, out = []; g.start();
    for (const sx of [0, 1]) for (const R of C.rails.slice(0, 4)) {
      g.bot(() => ({})); g.goto(R.s0 - 30, 22); let i, on = 0, st = 'pre', held = 0, log = { rail: Math.round(R.s0), len: Math.round(R.s1 - R.s0), sx };
      g.bot(() => { const I = g.info(); const dx = C.railX(R, Math.max(I.s, R.s0)) - I.x; if (st === 'pre') return { sx: Math.max(-1, Math.min(1, dx * 0.5 - I.hd * 2)) }; if (st === 'hold') return { jump: true }; return { sx: st === 'air' ? sx : 0 }; });
      for (let n = 0; n < 900; n++) { g.tick(1/60, 1); i = g.info();
        if (st === 'pre' && i.rail) st = 'grind';
        if (st === 'grind') { on++; if (on > 25) st = 'hold'; }
        else if (st === 'hold') { held++; if (held > 14) { st = 'air'; log.jumpS = Math.round(i.s); log.v0 = +i.sp.toFixed(1); } }
        else if (st === 'air') { log.t = (log.t || 0) + 1; if (i.rail) { log.regrab = +(log.t / 60).toFixed(2); break; } if (i.grounded) { log.landed = +(log.t / 60).toFixed(2); log.off = +(i.x - C.railX(R, i.s)).toFixed(1); log.wipe = i.tumble > 0; break; } log.maxH = Math.max(log.maxH || 0, +i.h.toFixed(1)); }
        if (i.s > R.s1 + 60) break; }
      log.st = st; out.push(log); }
    // ollie on snow: speed before and after
    g.bot(() => ({})); g.goto(2500, 22); g.tick(1/60, 60); const a = g.info().sp; let k = 0; g.bot(() => ({ jump: k++ < 30 })); g.tick(1/60, 32); const b2 = g.info(); g.bot(() => ({})); g.tick(1/60, 90); const c = g.info();
    out.push({ before: a.toFixed(1), after: b2.sp.toFixed(1), air: !b2.grounded, landedSp: c.sp.toFixed(1), wipes: c.wipes });
    k = 0; g.goto(2500, 22); g.tick(1/60, 60); const a3 = g.info().sp; g.bot(() => ({ jump: k++ < 3 })); g.tick(1/60, 5); out.push({ tapBefore: a3.toFixed(1), tapAfter: g.info().sp.toFixed(1) });
    return out; });
  r.forEach(x => console.log(JSON.stringify(x)));
  await b.close();
})();
