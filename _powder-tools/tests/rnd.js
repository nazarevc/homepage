const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage(); await p.setViewport({ width: 420, height: 800 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto((process.argv[2] || 'http://localhost:8765') + '/powder/?manual&mt=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 3000));
  const rd = async (w) => console.log(w, await p.evaluate(() => [document.querySelector('#tune').textContent, JSON.stringify(window.__game.trackI()), JSON.stringify(window.__game.track())].join(' | ')));
  await rd('load');
  for (let k = 0; k < 4; k++) { await p.evaluate(() => window.__game.start()); await new Promise(r => setTimeout(r, 3500)); await rd('start ' + k); }
  await p.evaluate(() => { window.__game.tick(1/60, 1); }); 
  for (let k = 0; k < 2; k++) { await p.evaluate(() => document.querySelector('#tune').click()); await new Promise(r => setTimeout(r, 3000)); await rd('click'); }
  await p.evaluate(() => window.__game.start()); await new Promise(r => setTimeout(r, 3000)); await rd('start after pick');
  await p.reload({ waitUntil: 'load' }); await new Promise(r => setTimeout(r, 3000)); await rd('reload');
  for (let k = 0; k < 6; k++) await p.evaluate(() => document.querySelector('#tune').click()); await rd('6 clicks');
  await b.close();
})();
