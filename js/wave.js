// The nazaré wave. Ridge lines drawn back to front, each hiding the ones behind it.
// Height and period come from the live swell off Praia do Norte when the fetch works.
// Home page: fills #wave-canvas in the hero. Other pages: a band at the foot of the .brand header.
(function () {
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var swell = { height: 3, period: 10 };   // used until live data arrives, or if it never does
  var waves = [], t0 = performance.now(), raf = 0;

  function make(canvas, band) {
    var box = canvas.parentElement, ctx = canvas.getContext('2d');
    var w = { W: 0, H: 0, on: true };
    w.resize = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w.W = canvas.clientWidth; w.H = canvas.clientHeight;
      canvas.width = Math.round(w.W * dpr); canvas.height = Math.round(w.H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      w.draw();
    };
    w.draw = function () {
      var W = w.W, H = w.H; if (!W || !H) return;
      var t = still ? 4.2 : (performance.now() - t0) / 1000;
      var narrow = W < 700;
      var lines = band ? (narrow ? 12 : 16) : (narrow ? 40 : 68);
      var steps = narrow ? 70 : 150;
      var top = H * (band ? 0.5 : narrow ? 0.64 : 0.52);          // where the far water starts
      var gain = 0.45 + 0.55 * Math.min(swell.height, 10) / 10;
      var peakX = band ? 0.8 : narrow ? 0.74 : 0.73, peakW = band ? 0.16 : narrow ? 0.3 : 0.24;
      var big = H * (band ? 0.62 : narrow ? 0.3 : 0.5) * gain;
      var chopK = band ? 0.35 : 1;
      var phase = t / swell.period;
      ctx.clearRect(0, 0, W, H);
      if (!band && (!w.top || w.top.length !== steps + 1)) w.top = new Float32Array(steps + 1);   // skyline, read by holiday.js
      ctx.lineWidth = 1; ctx.lineJoin = 'round';
      var snow = w.snow || 0;                                      // 0 to 1, set by holiday.js while it snows
      if (snow && (!w.ys || w.ys.length !== steps + 1)) { w.ys = new Float32Array(steps + 1); w.lift = new Float32Array(steps + 1); }
      for (var i = 0; i < lines; i++) {
        var d = i / (lines - 1);                                   // 0 far, 1 near
        var base = top + (H + (band ? 8 : 30) - top) * Math.pow(d, 1.2);
        ctx.beginPath();
        for (var s = 0; s <= steps; s++) {
          var x = s / steps;
          var env = Math.exp(-Math.pow((x - peakX) / peakW, 2));
          var th = 6.283 * (d * 1.1 + x * 0.25 - phase);
          var crest = Math.max(0, Math.sin(th + 0.55 * Math.sin(th)));   // steeper on the near face
          crest = crest * crest * crest;
          var set = big * env * crest * (0.5 + 0.5 * d) * (1 - 0.55 * d * d * d);
          var chop = chopK * (3 + 7 * d) * gain * (
            Math.sin(x * 21 + d * 9 - t * 0.9) +
            0.6 * Math.sin(x * 47 - d * 17 + t * 1.3) +
            0.35 * Math.sin(x * 93 + d * 31 - t * 1.7));
          var y = base - set - chop * (0.5 + env * crest);
          if (w.top && (!i || y < w.top[s])) w.top[s] = y;
          if (s) ctx.lineTo(x * W, y); else ctx.moveTo(0, y);
          if (snow) { w.ys[s] = y; w.lift[s] = env * crest; }
        }
        ctx.strokeStyle = 'rgba(59,158,218,' + (0.22 + 0.68 * d).toFixed(3) + ')';
        ctx.stroke();
        ctx.lineTo(W, H + 2); ctx.lineTo(0, H + 2); ctx.closePath();
        ctx.fillStyle = '#05070a';
        ctx.fill();
        if (snow) {
          // Snow lies on the ridges of the big wave, deepest at the top. The snow line comes down as it builds.
          var line = 0.6 - 0.6 * snow, deep = narrow ? 6 : 9;
          ctx.beginPath();
          for (s = 0; s <= steps; s++) {
            var c = Math.max(0, Math.min(1, (w.lift[s] - line) / 0.3)); c = c * c * (3 - 2 * c);
            var lump = 0.7 + 0.3 * Math.sin(s * 0.61 + i * 1.7) * Math.sin(s * 0.23 - i * 0.9);
            w.lift[s] = snow * (0.45 + 0.55 * d) * deep * c * lump;
            if (s) ctx.lineTo(s / steps * W, w.ys[s] - w.lift[s]); else ctx.moveTo(0, w.ys[0] - w.lift[0]);
          }
          for (s = steps; s >= 0; s--) ctx.lineTo(s / steps * W, w.ys[s] + Math.min(0.5, w.lift[s]));
          ctx.closePath();
          ctx.fillStyle = 'rgba(232,236,240,' + (0.3 + 0.65 * d).toFixed(3) + ')';
          ctx.fill();
        }
      }
    };
    new IntersectionObserver(function (e) { w.on = e[0].isIntersecting; sync(); }).observe(box);
    waves.push(w);
    w.resize();
  }

  function loop() {
    for (var i = 0; i < waves.length; i++) if (waves[i].on) waves[i].draw();
    raf = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(raf);
    if (still || document.hidden) return;
    for (var i = 0; i < waves.length; i++) if (waves[i].on) { loop(); return; }
  }

  var hero = document.getElementById('wave-canvas');
  var brand = document.querySelector('.brand');
  var foot = null;
  if (hero) { make(hero, false); window.nzWave = waves[0]; }
  else if (brand) {
    var c = document.createElement('canvas');
    c.className = 'shell-wave'; c.setAttribute('aria-hidden', 'true');
    brand.appendChild(c);
    make(c, true);
    foot = document.querySelector('footer.foot, .foot');
  }
  if (!waves.length) return;
  window.addEventListener('resize', function () { for (var i = 0; i < waves.length; i++) waves[i].resize(); });
  document.addEventListener('visibilitychange', sync);
  sync();

  var compass = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];
  function show(c) {
    var h = +c.swell_wave_height, p = +c.swell_wave_period;
    if (!(h > 0 && p > 0)) return;
    swell.height = h; swell.period = Math.max(5, Math.min(p, 22));
    var from = compass[Math.round((+c.swell_wave_direction % 360) / 45) % 8];
    var line = 'Praia do Norte, Nazaré, now: <b>' + h.toFixed(1) + ' m</b> swell from the ' + from +
      ', a crest every <b>' + Math.round(p) + ' s</b>. The wave on this page keeps that time.';
    var el = document.getElementById('swell');
    if (el) el.innerHTML = '<span>' + line + '</span>';
    else if (foot) {
      var pEl = document.createElement('p');
      pEl.className = 'shell-swell';
      pEl.innerHTML = line + ' <a href="https://open-meteo.com/" target="_blank" rel="noopener">Swell data by Open-Meteo</a>';
      foot.appendChild(pEl);
    }
    if (still) for (var i = 0; i < waves.length; i++) waves[i].draw();
  }
  var KEY = 'nz-swell', cached = null;
  try { cached = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) {}
  if (cached && Date.now() - cached.at < 9e5) { show(cached.c); return; }
  fetch('https://marine-api.open-meteo.com/v1/marine?latitude=39.61&longitude=-9.09&current=swell_wave_height,swell_wave_period,swell_wave_direction')
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (j) {
      show(j.current);
      try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), c: j.current })); } catch (e) {}
    })
    .catch(function () {});
})();
