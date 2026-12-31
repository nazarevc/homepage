const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const base = process.argv[2] || 'http://localhost:8765';
  for (const [rider, ski] of [[1, 0], [2, 1]]) {
    const p = await b.newPage(); await p.setViewport({ width: 420, height: 760, isMobile: true, hasTouch: true }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.evaluateOnNewDocument((r) => { try { localStorage.setItem('nz-powder-rider', String(r)); } catch (e) {} }, rider);
    await p.goto(base + '/powder/?manual&mt=1&ski=' + ski, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 5000));
    await p.screenshot({ path: `/tmp/pt/show_${rider}_a.png` });
    await p.evaluate(() => { document.querySelector('#dance').click(); window.__game.tick(1 / 60, 200); window.__game.draw(); });
    console.log(await p.evaluate(() => JSON.stringify([window.__game.dance(), document.querySelector('#panel').hidden]))); await p.screenshot({ path: `/tmp/pt/show_${rider}_b.png` });
    await p.touchscreen.tap(200, 300); await p.evaluate(() => { window.__game.tick(1 / 60, 5); window.__game.draw(); });
    console.log(await p.evaluate(() => JSON.stringify([window.__game.dance(), document.querySelector('#panel').hidden, window.__game.state()])));
    await p.evaluate(() => document.querySelector('#go').click()); await new Promise(r => setTimeout(r, 1500)); console.log(await p.evaluate(() => window.__game.state())); await p.close(); }
  await b.close();
})();
