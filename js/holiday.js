// Holiday touches for the home page, drawn on a canvas over the hero.
//   Christmas, to 30 December 2026: light snow that settles on the wave and builds up, and a sleigh that rides the wave. A click on the sleigh or the wave opens /sleigh/.
//   New Year, 31 December 2026 and 1 January 2027: fireworks and three robots dancing on the wave.
// Outside those dates it does nothing. Preview with ?holiday=xmas or ?holiday=newyear, hide with ?holiday=off.
// To remove it: delete this file and its script tag in index.html.
(function () {
  var q = /[?&]holiday=(xmas|newyear|off)/.exec(location.search);
  var now = new Date(), y = now.getFullYear(), m = now.getMonth(), day = now.getDate();
  var mode = q ? q[1]
    : y === 2026 && m === 11 && day <= 30 ? 'xmas'
    : (y === 2026 && m === 11 && day === 31) || (y === 2027 && m === 0 && day === 1) ? 'newyear'
    : 'off';
  if (mode === 'off') return;
  // Links to the two holiday games, under the hero buttons. They go when this script goes.
  (function () {
    var actions = document.querySelector('.hero-inner .actions'); if (!actions || document.getElementById('nz-games')) return;
    var p = document.createElement('p'); p.id = 'nz-games';
    p.style.cssText = 'margin-top:1.1rem;font-size:14px;color:var(--ink2)';
    p.innerHTML = 'Holiday games: <a href="/sleigh/?v=4" style="color:var(--ink);text-decoration:underline;text-underline-offset:3px">Sleigh Surf</a> and <a href="/powder/" style="color:var(--ink);text-decoration:underline;text-underline-offset:3px">Powder Run</a>';
    actions.parentNode.insertBefore(p, actions.nextSibling);
  })();
  var hero = document.querySelector('.hero'), wave = window.nzWave;
  if (!hero || !wave) return;

  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:1;pointer-events:none';
  hero.insertBefore(canvas, document.getElementById('wave-canvas').nextSibling);
  var ctx = canvas.getContext('2d'), W = 0, H = 0, t0 = performance.now(), raf = 0, seen = true;
  var INK = '#e8ecf0', RED = '#d6453d', BG = '#05070a', BLUE = '#3b9eda', GOLD = '#e3b45a';

  // Snow: each flake's place is a pure function of time, so there is no state to keep.
  var flakes = [];
  for (var i = 0; i < 90; i++) {
    var r = function () { return Math.random(); };
    flakes.push({ x: r(), y: r(), size: 0.7 + 1.6 * r(), fall: 16 + 30 * r(), sway: 8 + 18 * r(), ph: 6.283 * r(), a: 0.25 + 0.5 * r() });
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  // Height of the wave's skyline at x, in pixels, from the array wave.js fills on each frame.
  function skyline(x) {
    var top = wave.top; if (!top) return H * 0.6;
    var f = Math.max(0, Math.min(1, x / W)) * (top.length - 1), k = Math.floor(f);
    var b = top[Math.min(k + 1, top.length - 1)];
    return top[k] + (b - top[k]) * (f - k);
  }
  // Snow on the wave: a depth in pixels for each of N columns across the hero. It grows where flakes land,
  // thins on steep faces, and is pressed down where the sleigh has passed. All zero outside Christmas.
  var N = 220, drift = new Float32Array(N + 1), cap = new Float32Array(N + 1), lumpy = new Float32Array(N + 1), lastT = 0;
  for (var c = 0; c <= N; c++) lumpy[c] = 0.72 + 0.16 * Math.sin(c * 0.13 + 1) + 0.12 * Math.sin(c * 0.41 + 4);
  function depth(x) {
    var f = Math.max(0, Math.min(1, x / W)) * N, k = Math.floor(f);
    var b = drift[Math.min(k + 1, N)];
    return drift[k] + (b - drift[k]) * (f - k);
  }
  function surface(x) { return skyline(x) - depth(x); }
  function settle(dt, narrow) {
    var deep = narrow ? 8 : 12, dx = W / N, i;
    for (i = 0; i <= N; i++) {
      var slope = (skyline((i + 1) * dx) - skyline((i - 1) * dx)) / (2 * dx);
      cap[i] = deep * lumpy[i] / (1 + 2.5 * slope * slope);              // steep water holds less
      if (still) { drift[i] = 0.7 * cap[i]; continue; }
      if (drift[i] > cap[i]) drift[i] += (cap[i] - drift[i]) * Math.min(1, dt * 2);   // the rest slides off
      else drift[i] += (deep / 40) * dt * (1 - drift[i] / cap[i]);       // fine snow, about 40 seconds to fill
    }
    if (still) return;
    var k = Math.min(0.25, dt * 5), prev = drift[0];
    for (i = 1; i < N; i++) {                                            // lumps slump into their neighbours
      var here = drift[i];
      drift[i] = here + k * (prev + drift[i + 1] - 2 * here);
      prev = here;
    }
  }
  function land(x, narrow) {                                             // one flake adds a small mound
    var dx = W / N, mid = x / dx, wide = (narrow ? 9 : 12) / dx, lo = Math.max(0, Math.floor(mid - 3 * wide)), hi = Math.min(N, Math.ceil(mid + 3 * wide));
    for (var i = lo; i <= hi; i++) {
      var g = Math.exp(-Math.pow((i - mid) / wide, 2));
      if (drift[i] < cap[i]) drift[i] += 1.6 * g * (1 - drift[i] / cap[i]);
    }
  }
  function press(x0, x1) {                                               // the runners leave a packed track
    var dx = W / N, lo = Math.max(0, Math.ceil(x0 / dx)), hi = Math.min(N, Math.floor(x1 / dx));
    for (var i = lo; i <= hi; i++) drift[i] = Math.min(drift[i], 0.55 * cap[i]);
  }
  function snowcap() {
    var dx = W / N, i;
    ctx.beginPath();
    for (i = 0; i <= N; i++) { var y = skyline(i * dx) - drift[i]; if (i) ctx.lineTo(i * dx, y); else ctx.moveTo(0, y); }
    for (i = N; i >= 0; i--) ctx.lineTo(i * dx, skyline(i * dx) + Math.min(0.6, drift[i]));
    ctx.closePath(); ctx.fillStyle = 'rgba(232,236,240,.95)'; ctx.fill();
  }
  function place(x) {
    return { x: x, y: surface(x), tilt: Math.max(-0.7, Math.min(0.7, Math.atan2(surface(x + 9) - surface(x - 9), 18))) };
  }

  function sleigh(p, u) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.tilt); ctx.scale(u, u);
    ctx.lineWidth = 1.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.arc(-15, -18, 5.5, 0, 6.283); ctx.fillStyle = BG; ctx.fill(); ctx.stroke();          // sack
    ctx.beginPath(); ctx.moveTo(-11, -9); ctx.quadraticCurveTo(-12, -21, -5, -21);                            // coat
    ctx.quadraticCurveTo(1, -20, 2, -9); ctx.closePath(); ctx.fillStyle = RED; ctx.fill();
    ctx.beginPath(); ctx.arc(-3.5, -24, 3.3, 0, 6.283); ctx.fillStyle = INK; ctx.fill();                      // head and beard
    ctx.beginPath(); ctx.moveTo(-7, -25.5); ctx.quadraticCurveTo(-5, -32, -11, -31);                          // hat
    ctx.quadraticCurveTo(-7, -28, -0.5, -26); ctx.closePath(); ctx.fillStyle = RED; ctx.fill();
    ctx.beginPath(); ctx.arc(-11.5, -31, 1.5, 0, 6.283); ctx.fillStyle = INK; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-21, -15); ctx.lineTo(-19, -4); ctx.lineTo(15, -4);                           // body
    ctx.quadraticCurveTo(19, -8, 17, -15); ctx.quadraticCurveTo(11, -13, 9, -9); ctx.lineTo(-10, -9);
    ctx.quadraticCurveTo(-13, -14, -21, -15); ctx.closePath(); ctx.fillStyle = BG; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-23, 0); ctx.lineTo(18, 0); ctx.quadraticCurveTo(26, 0, 25, -8);              // runner
    ctx.moveTo(-13, -4); ctx.lineTo(-13, 0); ctx.moveTo(9, -4); ctx.lineTo(9, 0); ctx.stroke();
    ctx.restore();
  }
  function deer(p, u, step, lead) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.tilt); ctx.scale(u, u);
    ctx.lineWidth = 1.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK;
    var a = 2.2 * Math.sin(step), b = 2.2 * Math.sin(step + 3.14);
    ctx.beginPath();
    ctx.moveTo(-6, -9); ctx.lineTo(-7 + a, 0); ctx.moveTo(-4, -9); ctx.lineTo(-4 + b, 0);                     // legs
    ctx.moveTo(4, -9); ctx.lineTo(4 + a, 0); ctx.moveTo(6, -9); ctx.lineTo(7 + b, 0);
    ctx.moveTo(10.5, -20); ctx.lineTo(9, -26); ctx.moveTo(9.7, -23); ctx.lineTo(7, -25);                      // antlers
    ctx.moveTo(11.5, -20); ctx.lineTo(13, -26); ctx.moveTo(12.3, -23); ctx.lineTo(15, -24.5);
    ctx.moveTo(-8, -12); ctx.lineTo(-10, -14);                                                               // tail
    ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, -11, 8, 3.6, 0, 0, 6.283);                                               // body
    ctx.moveTo(5, -12); ctx.lineTo(9, -19); ctx.lineTo(12, -18); ctx.lineTo(8, -10); ctx.closePath();        // neck
    ctx.fillStyle = BG; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(12, -18.5, 3.6, 2.2, 0.25, 0, 6.283); ctx.fill(); ctx.stroke();             // head
    if (lead) { ctx.beginPath(); ctx.arc(15.6, -17.4, 1.5, 0, 6.283); ctx.fillStyle = RED; ctx.fill(); }
    ctx.restore();
  }

  function xmas() {
    var t = still ? 14 : (performance.now() - t0) / 1000;
    var narrow = W < 700, u = narrow ? 0.8 : 1.15;
    ctx.clearRect(0, 0, W, H);
    var dt = Math.max(0, Math.min(0.05, t - lastT)); lastT = t;
    settle(dt, narrow);
    snowcap();
    // Snow on the wave itself is drawn by wave.js, ridge by ridge, from this one number. About a minute and a half to full depth.
    if (still) { if (wave.snow !== 0.7) { wave.snow = 0.7; wave.draw(); } }
    else wave.snow = wave.snow ? wave.snow + (1 - wave.snow) * dt / 30 : 0.001;

    // The team crosses left to right on the skyline, then waits a while before the next pass.
    var span = W + 260 * u, pass = span / (narrow ? 22 : 34), every = pass + 14;
    var k = ((t + 2) % every) / pass;
    if (still) k = 0.7;
    if (k <= 1) {
      var x = -130 * u + span * k;
      var s = place(x), d1 = place(x + 44 * u), d2 = place(x + 74 * u);
      ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(232,236,240,.55)';
      ctx.beginPath(); ctx.moveTo(s.x + 14 * u, s.y - 12 * u);                                               // reins
      ctx.lineTo(d1.x, d1.y - 13 * u); ctx.lineTo(d2.x, d2.y - 13 * u); ctx.stroke();
      sleigh(s, u); deer(d1, u, t * 9, false); deer(d2, u, t * 9 + 1.4, true);
      press(s.x - 24 * u, d2.x + 8 * u);
      team = { x0: s.x - 30 * u, x1: d2.x + 22 * u, y0: Math.min(s.y, d2.y) - 40 * u, y1: Math.max(s.y, d2.y) + 8 * u };
    } else team = null;

    var n = narrow ? 40 : flakes.length;
    for (var i = 0; i < n; i++) {
      var f = flakes[i];
      var fy = ((f.y * (H + 20) + f.fall * t) % (H + 20)) - 10;
      var fx = f.x * W + f.sway * Math.sin(t * 0.6 + f.ph);
      if (i % 2) {                                                // every other flake is far enough back to land on the wave
        if (fy >= surface(fx)) { if (!f.down) { f.down = true; if (!still) land(fx, narrow); } continue; }
        f.down = false;
      }
      ctx.beginPath(); ctx.arc(fx, fy, f.size, 0, 6.283);
      ctx.fillStyle = 'rgba(232,236,240,' + f.a.toFixed(2) + ')'; ctx.fill();
    }
  }

  // New Year. Bursts are a pure function of time: each launcher repeats on its own period.
  function rnd(n) { var v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); }
  var COLORS = [INK, BLUE, GOLD, RED];
  function burst(j, t, narrow) {
    var period = 3.1 + 0.7 * j, tt = t + j * 1.37, n = Math.floor(tt / period), a = tt - n * period;
    var seed = j * 53 + n * 7;
    var cx = W * (narrow ? 0.12 + 0.76 * rnd(seed) : 0.4 + 0.56 * rnd(seed));
    var cy = H * (narrow ? 0.1 + 0.3 * rnd(seed + 1) : 0.14 + 0.24 * rnd(seed + 1));
    var col = COLORS[Math.floor(rnd(seed + 2) * 4)], R = (narrow ? 46 : 78) * (0.7 + 0.5 * rnd(seed + 3));
    var rise = 0.7;
    if (a < rise) {                                               // the rocket going up
      var k = a / rise, y0 = skyline(cx), yy = y0 + (cy - y0) * (1 - (1 - k) * (1 - k));
      ctx.strokeStyle = col; ctx.globalAlpha = 0.5; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, yy + 14); ctx.lineTo(cx, yy); ctx.stroke();
      ctx.globalAlpha = 1; return;
    }
    var b = (a - rise) / 1.9; if (b > 1) return;
    var out = 1 - Math.pow(1 - b, 3), fade = b < 0.5 ? 1 : 2 * (1 - b), sparks = narrow ? 18 : 26;
    ctx.fillStyle = col; ctx.strokeStyle = col; ctx.lineWidth = 1;
    for (var i = 0; i < sparks; i++) {
      var ang = 6.283 * i / sparks + rnd(seed + 9) * 6, len = R * (i % 2 ? 1 : 0.62);
      var dx = Math.cos(ang), dy = Math.sin(ang), drop = 26 * b * b;
      var x1 = cx + dx * len * out, y1 = cy + dy * len * out + drop;
      ctx.globalAlpha = 0.3 * fade;
      ctx.beginPath(); ctx.moveTo(cx + dx * len * out * 0.72, cy + dy * len * out * 0.72 + drop); ctx.lineTo(x1, y1); ctx.stroke();
      ctx.globalAlpha = 0.9 * fade;
      ctx.beginPath(); ctx.arc(x1, y1, 1.3, 0, 6.283); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function robot(p, u, t, ph, light) {
    var beat = t * 5.2 + ph, hop = Math.max(0, Math.sin(beat)) * 3.5, lean = 0.14 * Math.sin(beat * 0.5);
    ctx.save(); ctx.translate(p.x, p.y - hop * u); ctx.rotate(p.tilt * 0.5 + lean); ctx.scale(u, u);
    ctx.lineWidth = 1.4; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = INK; ctx.fillStyle = BG;
    var arm = 0.9 * Math.sin(beat), leg = 2 * Math.sin(beat);
    ctx.beginPath();
    ctx.moveTo(-3, -8); ctx.lineTo(-3 - leg, 0); ctx.lineTo(-5.5 - leg, 0);                                   // legs and feet
    ctx.moveTo(3, -8); ctx.lineTo(3 + leg, 0); ctx.lineTo(5.5 + leg, 0);
    ctx.moveTo(-6, -17); ctx.lineTo(-6 - 7 * Math.cos(arm + 0.9), -17 - 7 * Math.sin(arm + 0.9));             // arms
    ctx.moveTo(6, -17); ctx.lineTo(6 + 7 * Math.cos(0.9 - arm), -17 - 7 * Math.sin(0.9 - arm));
    ctx.moveTo(0, -30); ctx.lineTo(0, -34);                                                                  // antenna
    ctx.stroke();
    ctx.beginPath(); ctx.rect(-6, -20, 12, 12); ctx.fill(); ctx.stroke();                                    // body
    ctx.beginPath(); ctx.rect(-5, -30, 10, 8.5); ctx.fill(); ctx.stroke();                                   // head
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(-2, -26, 1, 0, 6.283); ctx.arc(2, -26, 1, 0, 6.283); ctx.fill();                // eyes
    ctx.fillStyle = light; ctx.beginPath(); ctx.arc(0, -35, 1.8, 0, 6.283); ctx.fill();                      // antenna light
    ctx.beginPath(); ctx.arc(0, -14, 1.5, 0, 6.283); ctx.fill();
    ctx.restore();
  }
  function newyear() {
    var t = still ? 7.3 : (performance.now() - t0) / 1000;
    var narrow = W < 700, u = narrow ? 0.85 : 1.2;
    ctx.clearRect(0, 0, W, H);
    for (var j = 0; j < (narrow ? 3 : 5); j++) burst(j, t, narrow);
    var cx = narrow ? W * 0.5 : Math.max(W * 0.47, 480), gap = 26 * u;
    robot(place(cx - gap), u, t, 0, GOLD); robot(place(cx), u, t, 2.1, RED); robot(place(cx + gap), u, t, 4.2, BLUE);
    ctx.font = '500 ' + (narrow ? 15 : 19) + 'px "Playfair Display", Georgia, serif';
    ctx.textAlign = 'center'; ctx.fillStyle = INK;
    ctx.fillText('Happy New Year 2027', cx, skyline(cx) - (narrow ? 40 : 56));
  }
  function draw() {
    if (!W || !H) return;
    if (mode === 'newyear') newyear(); else xmas();
  }

  // Click or tap the sleigh to open the game. The canvas sits under the hero text, so the hit test is done by hand.
  var team = null;
  function onTeam(e, pad) {
    if (!team) return false;
    var r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    return x > team.x0 - pad && x < team.x1 + pad && y > team.y0 - pad && y < team.y1 + pad;
  }
  // The wave counts too: any point in the hero that is on or below the skyline.
  function onWave(e) {
    var r = canvas.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    return x >= 0 && x <= W && y <= H && y >= skyline(x) - 4;
  }
  // Taps are read from pointer events, not click: iOS Safari sends no click for plain text and empty space.
  var down = null;
  function interactive(t) { return t && t.closest && t.closest('a, button, input, select, textarea, label'); }
  function open(e) {
    if (interactive(e.target)) return;
    if (String(window.getSelection && window.getSelection()) !== '') return;
    if (onTeam(e, 14) || onWave(e)) location.href = '/sleigh/?v=4';
  }
  if (window.PointerEvent) {
    document.addEventListener('pointerdown', function (e) { down = e.isPrimary ? { x: e.clientX, y: e.clientY, t: Date.now() } : null; }, { passive: true });
    document.addEventListener('pointerup', function (e) {
      var d = down; down = null;
      if (!d || !e.isPrimary || Date.now() - d.t > 600) return;
      if (Math.abs(e.clientX - d.x) > 10 || Math.abs(e.clientY - d.y) > 10) return;   // a scroll, not a tap
      open(e);
    }, { passive: true });
    document.addEventListener('pointercancel', function () { down = null; }, { passive: true });
  } else document.addEventListener('click', open);
  document.addEventListener('mousemove', function (e) { hero.style.cursor = onTeam(e, 6) || onWave(e) ? 'pointer' : ''; });

  function loop() { draw(); raf = requestAnimationFrame(loop); }
  function sync() {
    cancelAnimationFrame(raf);
    if (still) { draw(); return; }
    if (!document.hidden && seen) loop();
  }
  new IntersectionObserver(function (e) { seen = e[0].isIntersecting; sync(); }).observe(hero);
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', sync);
  resize();
  if (still) setTimeout(draw, 400);   // once more after the wave has drawn with live swell data
  sync();
})();
