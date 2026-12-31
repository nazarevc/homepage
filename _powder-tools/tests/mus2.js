const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
  const p = await b.newPage(); await p.setViewport({ width: 420, height: 800 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto((process.argv[2] || 'http://localhost:8765') + '/powder/?manual&mt=1', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 3000));
  for (let k = 0; k < 9; k++) { await p.click('#tune'); await new Promise(r => setTimeout(r, 3500)); console.log(await p.evaluate(() => [document.querySelector('#tune').textContent, document.querySelector('#ver').textContent, JSON.stringify(window.__game.track())].join(' | '))); }
  await p.screenshot({ path: '/tmp/pt/mus2.png' }); await b.close();
})();
