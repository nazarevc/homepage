const puppeteer = require('puppeteer-core');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const ua of [null, 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1']) {
    const p = await b.newPage(); if (ua) await p.setUserAgent(ua);
    p.on('pageerror', e => console.log('PAGEERR', e.message)); p.on('console', m => m.type() === 'error' && console.log('CONSOLE', m.text()));
    await p.goto('http://localhost:8765/powder/?manual', { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 1500));
    await p.click('#go'); await new Promise(r => setTimeout(r, 500));
    console.log(await p.evaluate(() => { const a = document.querySelectorAll('audio').length; window.__game.tick(1/60, 120); return [window.__game.state(), document.getElementById('ver').textContent]; }));
    await p.click('#mute'); await p.click('#mute'); await p.close();
  }
  await b.close();
})();
