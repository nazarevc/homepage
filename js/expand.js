/* Tap-to-preview for news lists on nazare.io.
   Each .it inside a container marked data-expand gets a "Preview" button.
   Tap the item (not a link) or the button to open a preview:
   - a post on X opens as X's embed, with the post it replies to;
   - any other link opens a card built from previews.json (title, summary, image).
   The item's link is data-u on the .it, else the first link in its last .meta.
   Preview maps load from the space-separated paths in the script tag's data-previews. */
(function () {
  var me = document.currentScript;
  var SRC = ((me && me.getAttribute('data-previews')) || '').split(/\s+/).filter(Boolean);
  var MAP = {}, MAPS = null, WJ = null;
  var XRE = /^https:\/\/(?:x|twitter)\.com\/([A-Za-z0-9_]{1,15})\/status\/(\d{15,20})/;

  var css = document.createElement('style');
  css.textContent =
    '[data-expand] .it{cursor:pointer;border-radius:0 8px 8px 0;transition:background-color .15s}' +
    '[data-expand] .it:hover{background:var(--surface,#0c111c)}' +
    '.it .tog{font:inherit;font-size:12px;color:var(--accent,#3b9eda);background:none;border:0;padding:0;cursor:pointer}' +
    '.emb{margin:10px 0 4px;max-width:550px;cursor:auto}' +
    '.emb .ld{display:block;font-size:12px;color:var(--ink2,#9aa3ae);margin:6px 0}' +
    '.emb a.ld{color:var(--accent,#3b9eda)}' +
    '.emb .twitter-tweet{margin:0!important}' +
    '.pv{display:block;border:1px solid var(--line,#18202e);border-radius:12px;overflow:hidden;background:var(--surface,#0c111c);color:inherit;text-decoration:none}' +
    '.pv img{display:block;width:100%;max-height:260px;object-fit:cover;background:var(--line,#18202e)}' +
    '.pv .b{padding:10px 12px}' +
    '.pv .s{font-size:12px;color:var(--ink2,#9aa3ae)}' +
    '.pv .t{font-weight:500;margin:2px 0 4px;color:var(--ink,#e8ecf0)}' +
    '.pv .d{font-size:13px;color:var(--ink2,#9aa3ae);margin:0}' +
    '.pv .go{display:block;font-size:12px;color:var(--accent,#3b9eda);margin-top:8px}';
  document.head.appendChild(css);

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }

  function maps() {
    if (MAPS) return MAPS;
    MAPS = Promise.all(SRC.map(function (p) {
      return fetch(p, { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : {}; })
        .then(function (m) { for (var k in m) MAP[k] = m[k]; }).catch(function () {});
    }));
    return MAPS;
  }
  function widgets() {
    if (WJ) return WJ;
    WJ = new Promise(function (ok, no) {
      var s = document.createElement('script');
      s.src = 'https://platform.twitter.com/widgets.js'; s.async = true; s.charset = 'utf-8';
      s.onload = function () { (window.twttr && twttr.ready) ? twttr.ready(function () { ok(window.twttr); }) : no(); };
      s.onerror = function () { WJ = null; no(); };
      document.head.appendChild(s);
    });
    return WJ;
  }
  function linkOf(it) {
    if (it.dataset.u) return it.dataset.u;
    var m = it.querySelectorAll('.meta'), a = m.length && m[m.length - 1].querySelector('a[href^="http"]');
    return a ? a.href : '';
  }
  function link(u, text) {
    var a = document.createElement('a');
    a.href = u; a.target = '_blank'; a.rel = 'noopener'; a.className = 'ld'; a.textContent = text;
    return a;
  }

  function loadX(box, u, id) {
    box.innerHTML = '<span class="ld">Loading the post from X.</span>';
    widgets().then(function (T) {
      return T.widgets.createTweet(id, box, { theme: 'dark', dnt: true, conversation: 'all', align: 'left' });
    }).then(function (el) {
      var ld = box.querySelector('.ld'); if (ld) ld.remove();
      box.appendChild(link(u, el ? 'Read the full thread on X' : 'X did not return this post. It may be deleted or protected. Open it on X'));
    }).catch(function () {
      box.dataset.done = '';
      box.innerHTML = ''; box.appendChild(link(u, 'The post could not load here. Open it on X'));
    });
  }
  function loadCard(box, u) {
    maps().then(function () {
      var p = MAP[u] || {}, h = host(u);
      if (!p.t) {
        box.innerHTML = '<a class="pv" href="' + esc(u) + '" target="_blank" rel="noopener"><div class="b"><div class="s">' + esc(h) +
          '</div><p class="d">No preview for this page.</p><span class="go">Read on ' + esc(h) + '</span></div></a>';
        return;
      }
      box.innerHTML = '<a class="pv" href="' + esc(u) + '" target="_blank" rel="noopener">' +
        (p.i ? '<img alt="" loading="lazy" referrerpolicy="no-referrer" src="' + esc(p.i) + '">' : '') +
        '<div class="b"><div class="s">' + esc(p.s || h) + '</div><div class="t">' + esc(p.t) + '</div>' +
        (p.d ? '<p class="d">' + esc(p.d) + '</p>' : '') + '<span class="go">Read on ' + esc(h) + '</span></div></a>';
      var img = box.querySelector('img'); if (img) img.onerror = function () { img.remove(); };
    });
  }

  function toggle(it) {
    var u = linkOf(it); if (!u) return;
    var box = it.querySelector(':scope > .emb'), b = it.querySelector('.tog');
    if (!box) { box = document.createElement('div'); box.className = 'emb'; box.hidden = true; it.appendChild(box); }
    var open = box.hidden;
    box.hidden = !open;
    if (b) { b.textContent = open ? 'Hide preview' : 'Preview'; b.setAttribute('aria-expanded', open ? 'true' : 'false'); }
    if (!open || box.dataset.done) return;
    box.dataset.done = '1';
    var m = XRE.exec(u);
    if (m) loadX(box, u, m[2]); else loadCard(box, u);
  }

  function addButtons(root) {
    [].forEach.call(root.querySelectorAll('.it'), function (it) {
      if (it.querySelector('.tog')) return;
      var m = it.querySelectorAll('.meta'); if (!m.length) return;
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'tog'; b.textContent = 'Preview'; b.setAttribute('aria-expanded', 'false');
      m[m.length - 1].insertBefore(b, m[m.length - 1].firstChild);
    });
  }

  function wire(root) {
    root.addEventListener('click', function (e) {
      if (e.target.closest('a') || e.target.closest('.emb')) return;
      var it = e.target.closest('.it'); if (it && root.contains(it)) toggle(it);
    });
    addButtons(root);
    new MutationObserver(function () { addButtons(root); }).observe(root, { childList: true, subtree: true });
  }

  function start() { [].forEach.call(document.querySelectorAll('[data-expand]'), wire); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
