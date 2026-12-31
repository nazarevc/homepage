const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const NM = ['Santa', 'Holly', 'Krampus', 'Frostwick'];
  for (const [rider, ski, ev] of [[1, 0, 'gifts'], [0, 1, 'gifts'], [2, 0, 'gifts'], [3, 1, 'gifts']]) {
    const p = await b.newPage(); await p.setViewport({ width: 700, height: 520 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.evaluateOnNewDocument((r) => { try { localStorage.setItem('nz-powder-rider', String(r)); } catch (e) {} }, rider);
    await p.goto('http://localhost:8765/powder/?manual&mt=1&ev=' + ev + '&ski=' + ski, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 4500));
    const d = await p.evaluate(() => { const g = window.__game; g.start(); g.weather(0); g.goto(2880, 18); g.bot(() => ({})); let n = 0; while (g.state() !== 'done' && n++ < 2000) g.tick(1 / 60, 1); const out = [];
      for (const k of [150, 60, 60, 60]) { g.tick(1 / 60, k); g.draw(); out.push(document.querySelector('canvas').toDataURL('image/jpeg', 0.9)); } return [out, JSON.stringify(g.dance()), g.state(), document.querySelector('#panel').hidden]; });
    console.log(NM[rider], ski ? 'ski' : 'board', ev, d[1], d[2], 'panel hidden', d[3]); d[0].forEach((u, i) => fs.writeFileSync(`/tmp/pt/dance_${rider}${ski}${ev}_${i}.jpg`, Buffer.from(u.split(',')[1], 'base64'))); await p.close(); }
  await b.close();
})();
