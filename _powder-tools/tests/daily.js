const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const base = process.argv[2];
  const p = await b.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  const reqs = []; p.on('request', r => { if (r.url().includes('/api/scores/')) reqs.push(r.method() + ' ' + r.url().split('/api/scores/')[1].split('?')[0]); });
  await p.goto(base + '/powder/?manual&ev=race', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  console.log(JSON.stringify(await p.evaluate(() => document.getElementById('daily').innerText)));
  await p.evaluate(() => document.querySelector('#daily button').click()); await new Promise(r => setTimeout(r, 4000));
  console.log(p.url(), JSON.stringify(await p.evaluate(() => [document.getElementById('blurb').textContent, document.getElementById('daily').innerText, document.getElementById('modes').hidden, document.getElementById('go').textContent])));
  await p.screenshot({ path: 'daily0.jpg', type: 'jpeg', quality: 70 });
  const r = await p.evaluate(() => { const g = window.__game, C = g.course; g.start(); g.bot(() => { const i = g.info(); return { sx: Math.max(-1, Math.min(1, (C.cx(i.s + 25) - i.x) * 0.15 - i.hd * 1.5)) }; }); for (let n = 0; n < 200; n++) g.tick(1 / 60, 1); g.goto(2850, 25); for (let n = 0; n < 900 && g.state() === 'play'; n++) g.tick(1 / 60, 1); for (let n = 0; n < 900; n++) g.tick(1 / 60, 1); return [g.state(), document.getElementById('sheet') ? document.getElementById('sheet').innerText.slice(0, 200) : '']; });
  await new Promise(r => setTimeout(r, 3000)); console.log(JSON.stringify(r), JSON.stringify(reqs), JSON.stringify(await p.evaluate(() => document.getElementById('board').innerText.slice(0, 200))));
  await b.close();
})();
