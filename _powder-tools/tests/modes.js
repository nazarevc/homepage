const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('https://nazare.io/powder/?manual=1&ev=race&mt=0', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 2500));
  const st = () => p.evaluate(() => [location.search, document.querySelector('#modes .on').textContent, document.getElementById('ver').textContent]);
  console.log(JSON.stringify(await st()));
  await Promise.all([p.waitForNavigation({ waitUntil: 'load' }), p.evaluate(() => document.querySelectorAll('#modes button')[1].click())]); await new Promise(r => setTimeout(r, 2500)); console.log(JSON.stringify(await st()));
  await Promise.all([p.waitForNavigation({ waitUntil: 'load' }), p.evaluate(() => document.querySelectorAll('#modes button')[2].click())]); await new Promise(r => setTimeout(r, 2500)); console.log(JSON.stringify(await st()));
  const r = await p.evaluate(() => { const g = window.__game; g.start(); g.bot(() => ({})); g.tick(1/60, 900); return [g.info().s, g.info().wipes]; }); console.log(JSON.stringify(r));
  await b.close();
})();
