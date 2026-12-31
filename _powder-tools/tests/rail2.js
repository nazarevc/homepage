const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  const r = await p.evaluate(() => { const g = window.__game, C = g.course, out = []; g.start();
    // ollie on snow: speed before and after
    g.bot(() => ({})); g.goto(180, 20); g.tick(1/60, 60); const a = g.info().sp; let k = 0; g.bot(() => ({ jump: k++ < 30 })); g.tick(1/60, 32); const b2 = g.info(); g.bot(() => ({})); g.tick(1/60, 90); const c = g.info();
    out.push({ before: a.toFixed(1), after: b2.sp.toFixed(1), air: !b2.grounded, landedSp: c.sp.toFixed(1), wipes: c.wipes });
    k = 0; g.bot(() => ({})); g.goto(180, 20); g.tick(1/60, 60); const a3 = g.info().sp; g.bot(() => ({ jump: k++ < 3 })); g.tick(1/60, 5); out.push(g.info().wipes); out.push({ tapBefore: a3.toFixed(1), tapAfter: g.info().sp.toFixed(1) });
    return out; });
  r.forEach(x => console.log(JSON.stringify(x)));
  await b.close();
})();
