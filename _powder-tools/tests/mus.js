const puppeteer=require('puppeteer-core');(async()=>{const b=await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--use-gl=swiftshader','--autoplay-policy=no-user-gesture-required']});
const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto((process.argv[2]||'http://localhost:8765/powder/')+'?manual=1&ev=gifts&mt=1',{waitUntil:'networkidle2'});
await p.mouse.click(400,300);await p.keyboard.press('Space');await new Promise(r=>setTimeout(r,6000));
console.log(JSON.stringify(await p.evaluate(()=>[document.getElementById('ver').textContent,window.__game.track()])),'errors',errs.length,errs[0]||'');await b.close();})();
