const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let k = 0;
  for (const [rider, ski] of [[1, 0], [1, 1], [0, 0], [0, 1]]) {
    const p = await b.newPage(); await p.setViewport({ width: 900, height: 700 }); p.on('console', m => { if ((m.text().startsWith('[true') || m.text().startsWith('[false')) && !global.dn) { global.dn = 1; console.log('DBG', m.text().slice(0, 600)); } }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.evaluateOnNewDocument((r) => { try { localStorage.setItem('nz-powder-rider', String(r)); localStorage.setItem('nz-powder-view', '2'); } catch (e) {} }, rider);
    await p.goto('http://localhost:8765/powder/?manual&ev=air&mt=1&gsg=-1&ski=' + ski, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 4000));
    for (const [nm, st] of [['plain', {}], ['left', { sx: -1 }], ['right', { sx: 1 }], ['up', { sy: -1 }], ['down', { sy: 1 }]]) {
      const d = await p.evaluate((st) => { const g = window.__game; g.start(); g.weather(0); document.querySelectorAll('#toast,#hint,#feed,.top,#stick,#btns,#map').forEach(e => e.style.display = 'none'); g.goto(80, 20); g.bot(() => ({ jump: true })); for (let k = 0; k < 30; k++) g.tick(1 / 60, 1); g.bot(() => ({})); for (let k = 0; k < 6; k++) g.tick(1 / 60, 1);
        g.bot(() => Object.assign({ grab: true }, st)); g.tick(1 / 60, 1); g.bot(() => ({ grab: true })); for (let k = 0; k < 20; k++) g.tick(1 / 60, 1);
        const gg = g.grabGap(), i = g.info(); g.close(3.4, 0.9, -2.6, 42); console.log(JSON.stringify(g.dbg())); return [document.querySelector('canvas').toDataURL('image/jpeg', 0.92), gg[0].toFixed(3), gg[1].toFixed(2), i.grounded]; }, st);
      console.log(rider ? 'Holly' : 'Santa', ski ? 'ski' : 'board', nm, 'gap', d[1], 'pull', d[2], 'grounded', d[3]); fs.writeFileSync(`/tmp/pt/grab_${k++}.jpg`, Buffer.from(d[0].split(',')[1], 'base64')); }
    await p.close(); }
  await b.close();
})();
