const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const code = 'zt' + Math.floor(Math.random() * 90000 + 10000);
  const open = async () => { const c = await b.createBrowserContext(); const p = await c.newPage(); await p.setViewport({ width: 390, height: 780 }); p.on('pageerror', e => console.log('PAGEERR', e.message)); await p.goto('https://nazare.io/powder/?manual=1&ev=race&mt=0&room=' + code, { waitUntil: 'load' }); return p; };
  const A = await open(); await new Promise(r => setTimeout(r, 3500));
  const look = p => p.evaluate(() => [document.getElementById('ver').textContent, document.getElementById('go').textContent, document.getElementById('toast').textContent, document.getElementById('room').innerText.replace(/\n/g, ' | ')]);
  console.log('A alone', JSON.stringify(await look(A)));
  await A.evaluate(() => document.getElementById('go').click()); await new Promise(r => setTimeout(r, 1500));
  console.log('A after press alone', JSON.stringify(await A.evaluate(() => [window.__game.state(), window.__game.net().phase])));
  const B = await open(); await new Promise(r => setTimeout(r, 3500));
  console.log('A after join', JSON.stringify(await look(A))); console.log('B', JSON.stringify(await look(B)));
  await A.screenshot({ path: 'join48.jpg', type: 'jpeg', quality: 80 });
  await B.close(); await new Promise(r => setTimeout(r, 2500)); console.log('A after leave', JSON.stringify(await look(A)));
  await b.close();
})();
