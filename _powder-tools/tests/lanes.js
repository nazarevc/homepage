const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); await p.setViewport({ width: 1280, height: 720 });
  p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
  for (let li = 0; li < 4; li++) {
    const r = await p.evaluate((li) => { const g = window.__game, C = g.course, L = C.lanes[li], o = []; g.start(); g.goto(L.s0 - 30, 24);
      g.bot(() => { const i = g.info(); const tgt = C.LO(li, i.s + 12); return { sx: i.grounded ? Math.max(-1, Math.min(1, (tgt - i.off) * 0.2 - i.hd * 1.2)) : 0 }; });
      let shotAt = L.s0 + 45, shot = false, maxAir = 0, t0 = g.info().time;
      for (let n = 0; n < 3000; n++) { g.tick(1 / 60, 1); const i = g.info(); if (!shot && i.s > shotAt) { shot = true; g.draw(); window.__shot = document.getElementById('c').toDataURL('image/jpeg', 0.8); } if (n % 90 === 0) o.push([Math.round(i.s), +i.off.toFixed(0), Math.round(C.LO(li, i.s)), i.lane, Math.round(i.sp * 3.6)]); if (i.s > L.s1 + 20) break; }
      const i = g.info(); return { name: L.name, t: +(i.time - t0).toFixed(1), wipes: i.wipes, gifts: i.gifts, score: i.score, o, toast: document.getElementById('toast').textContent }; }, li);
    console.log(JSON.stringify(r));
    const d = await p.evaluate(() => window.__shot); require('fs').writeFileSync(`/tmp/pt/lane-${li}.jpg`, Buffer.from(d.split(',')[1], 'base64'));
  }
  // the main line through the same stretches, for time
  console.log(await p.evaluate(() => { const g = window.__game, C = g.course, out = []; for (const L of C.lanes) { g.start(); g.goto(L.s0 - 30, 24); g.bot(() => { const i = g.info(); let target = 0; for (const q of C.solids) { const ds = q.s - i.s; if (ds > 0 && ds < 45 && Math.abs(q.off - target) < q.r + 1.6) target = q.off > 0 ? q.off - q.r - 3 : q.off + q.r + 3; } return { sx: i.grounded ? Math.max(-1, Math.min(1, (target - i.off) * 0.25 - i.hd * 1.5)) : 0 }; }); const t0 = g.info().time; for (let n = 0; n < 3000 && g.info().s < L.s1 + 20; n++) g.tick(1 / 60, 1); out.push([L.name, +(g.info().time - t0).toFixed(1), g.info().wipes]); } return JSON.stringify(out); }));
  await b.close();
})();
