const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.evaluateOnNewDocument(() => { try { localStorage.setItem('nz-powder-air-best', '4321'); } catch (e) {} });
  await p.goto('https://nazare.io/powder/?manual=1&mt=0', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const rd = () => p.evaluate(() => document.getElementById('board').innerText.replace(/\n/g, ' '));
  await p.evaluate(() => window.__game.mode('race')); await new Promise(r => setTimeout(r, 2000)); console.log('race:', await rd());
  await p.evaluate(() => window.__game.mode('air')); await new Promise(r => setTimeout(r, 3500)); console.log('air:', await rd());
  await p.evaluate(() => window.__game.mode('race')); await new Promise(r => setTimeout(r, 2000)); console.log('race:', await rd());
  await b.close();
})();
