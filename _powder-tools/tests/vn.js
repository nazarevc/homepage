const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 800, height: 500 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' });
  await new Promise(r => setTimeout(r, 1500));
  const out = await p.evaluate(() => {
    const g = window.__game, C = g.course; g.start(); let ev = [], prev = g.info(), sp = {}, marks = [190, 270, 396, 800, 1296, 1800, 2296, 2800];
    g.bot(() => { const i = g.info(); let target = 0; for (const o of C.solids) { const ds = o.s - i.s; if (ds > 0 && ds < 45 && Math.abs(o.off - target) < o.r + 1.6) target = o.off > 0 ? o.off - o.r - 3 : o.off + o.r + 3; } return { sx: i.grounded ? Math.max(-1, Math.min(1, (target - i.off) * 0.25 - i.hd * 1.5)) : 0 }; });
    for (let n = 0; n < 60 * 400 && g.state() === 'play'; n++) { g.tick(1 / 60, 1); const i = g.info(); for (const m of marks) if (prev.s < m - 2 && i.s >= m - 2) sp[m] = +i.sp.toFixed(1); if (i.wipes > prev.wipes) ev.push([Math.round(i.s), +i.off.toFixed(1), document.getElementById('toast').textContent, prev.grounded, +prev.airT.toFixed(2), Math.round(prev.yaw)]); prev = i; }
    return { sp, vn: marks.map(m => +C.vn(m).toFixed(1)), ev };
  });
  console.log(JSON.stringify(out)); await b.close();
})();
