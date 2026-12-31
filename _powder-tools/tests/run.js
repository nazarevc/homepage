const puppeteer = require('puppeteer-core');
(async () => {
  const mode = process.argv[2] || 'straight';
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 800, height: 500 });
  p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 1500));
  const out = await p.evaluate((mode) => {
    const g = window.__game, C = g.course; g.start();
    let log = [], t = 0, lastSec = 0, maxSp = 0, airs = [], wasAir = false, airStart = 0, maxH = 0, jumpHold = 0;
    g.bot(() => {
      const i = g.info(); let sx = 0, sy = 0, jump = false, grab = false, boost = false;
      // steer back to the center line, avoid solids ahead
      let target = 0;
      for (const o of C.solids) { const ds = o.s - i.s; if (ds > 0 && ds < 45 && Math.abs(o.off - target) < o.r + 1.6) target = o.off > 0 ? o.off - o.r - 3 : o.off + o.r + 3; }
      const err = target - i.off; sx = i.grounded ? Math.max(-1, Math.min(1, err * 0.25 - i.hd * 1.5)) : 0;
      if (mode === 'tricks') {
        for (const k of C.kickers) { if (i.s > k.s1 - 14 && i.s < k.s1 - 1 && Math.abs(i.off - k.off) < k.w / 2) jump = true; }
        if (!i.grounded && !i.rail && i.h > 1.2) { grab = true; if (i.h > 3) sx = 1; }
      }
      if (mode === 'tuck' && i.grounded) sy = -1;
      if (mode === 'boost') boost = true;
      return { sx, sy, jump, grab, boost };
    });
    for (let n = 0; n < 60 * 400 && g.state() === 'play'; n++) {
      g.tick(1 / 60, 1); t += 1 / 60; const i = g.info();
      maxSp = Math.max(maxSp, i.sp);
      const air = !i.grounded && !i.rail;
      if (air && !wasAir) { airStart = t; maxH = 0; var s0 = i.s; }
      if (air) maxH = Math.max(maxH, i.h);
      if (!air && wasAir && t - airStart > 0.5) airs.push([Math.round(s0), +(t - airStart).toFixed(2), +maxH.toFixed(1), Math.round(i.s - s0), +i.sp.toFixed(1)]);
      wasAir = air;
      if (i.s - lastSec >= 200) { lastSec = i.s; log.push([Math.round(i.s), +t.toFixed(1), +(i.sp * 3.6).toFixed(0), +i.off.toFixed(1), i.wipes, i.score]); }
    }
    const i = g.info();
    return { gaps: C.gaps, state: g.state(), time: +i.time.toFixed(1), score: i.score, wipes: i.wipes, maxKmh: Math.round(maxSp * 3.6), tricks: i.tricks, gifts: i.gifts, log, airs };
  }, mode);
  console.log(JSON.stringify(out));
  if (process.argv[3]) { await p.evaluate(() => window.__game.draw()); await p.screenshot({ path: process.argv[3] }); }
  await b.close();
})();
