const puppeteer = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  let k = 0;
  for (const [rider, ski] of [[1,1],[1,0]]) {
    const p = await b.newPage(); await p.setViewport({ width: 700, height: 500 }); p.on('pageerror', e => console.log('PAGEERR', e.message));
    await p.evaluateOnNewDocument((r) => { try { localStorage.setItem('nz-powder-rider', String(r)); localStorage.setItem('nz-powder-view', '2'); } catch (e) {} }, rider);
    await p.evaluate(()=>0); await p.goto('http://localhost:8765/powder/?manual&ev=gifts&mt=1&ski=' + ski, { waitUntil: 'load' }); await new Promise(r => setTimeout(r, 4000));
    for (const [nm, bot, n] of [['ride', {sx:0}, 70], ['carve', {sx:0.8}, 50], ['tuck', {sx:0, sy:-1}, 80], ['air', {sx:0, jump:true}, 40, {sx:0, grab:true, }]]) {
      const d = await p.evaluate((bot, n, nm) => { const g = window.__game; g.start(); g.weather(0); document.querySelectorAll('#toast,#hint,#feed,.top,#stick,#btns,#map').forEach(e => e.style.display = 'none'); g.goto(620, 16); g.bot(() => bot); for (let k = 0; k < n; k++) g.tick(1 / 60, 1);
        if (nm === 'air') { g.bot(() => ({})); for (let k = 0; k < 14; k++) g.tick(1 / 60, 1); g.bot(() => ({ grab: true, sx: -1 })); for (let k = 0; k < 16; k++) g.tick(1 / 60, 1); }
        g.draw(); const i = g.info(); return [document.querySelector('canvas').toDataURL('image/jpeg', 0.9), i.sp, i.grounded]; }, bot, n, nm);
      console.log(rider, ski, nm, d[1].toFixed(1), d[2]); fs.writeFileSync(`/tmp/pt/ski_${k++}.jpg`, Buffer.from(d[0].split(',')[1], 'base64')); }
    await p.close(); }
  await b.close();
})();
