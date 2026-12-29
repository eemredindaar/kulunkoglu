// Yalnızca Samsung tarayıcısı. Karanlık mod / yüksek kontrast modu düz renkleri, kenarlıkları, koyu yazıları ve linkleri kendi boyar,
// görsellere dokunmaz. Burada zeminler, kenarlıklar ve açık zemindeki koyu yazılar aynı görünümle görsele çevrilir; linkler href'siz çalışır.
if (/SamsungBrowser/i.test(navigator.userAgent)) (() => {
  const cevir = (k) => k.querySelectorAll('a[href]').forEach((a) => {
    if (a.isConnected && getComputedStyle(a).textDecorationLine === 'underline') a.style.textDecorationLine = 'underline';
    a.dataset.git = a.getAttribute('href'); a.removeAttribute('href'); a.setAttribute('role', 'link'); a.tabIndex = 0; a.style.cursor = 'pointer';
  });
  // harita: Google'ın kendi düğmeleri de boyanıyor, haritanın görüntüsü konur, basınca Google Haritalar açılır
  document.querySelectorAll('[data-har] iframe').forEach((f) => {
    const g = f.style.backgroundImage, q = new URL(f.src).searchParams.get('q'); if (!g) return;
    const o = [...document.querySelectorAll('a[href*="maps/search"]')][0], d = document.createElement('a');
    d.href = q ? 'https://www.google.com/maps/search/?api=1&query=' + q : o ? o.getAttribute('href') : f.src; d.target = '_blank';
    d.setAttribute('aria-label', f.title + ', Google Haritalar’da açın'); d.style.cssText = f.style.cssText; d.dataset.harita = ''; f.replaceWith(d);
  });
  cevir(document); document.querySelectorAll('template').forEach((t) => cevir(t.content));
  const git = (e) => {
    const a = e.target.closest && e.target.closest('a[data-git]'); if (!a || e.defaultPrevented) return;
    if (e.type === 'keydown') { if (e.key !== 'Enter') return; e.preventDefault(); }
    const h = a.dataset.git;
    if (a.target === '_blank') window.open(h, '_blank', 'noopener');
    else if (h[0] === '#') { const y = document.getElementById(h.slice(1)); if (y) { y.scrollIntoView(); history.replaceState(null, '', h); } } else location.href = h;
  };
  document.addEventListener('click', git); document.addEventListener('keydown', git);

  const st = document.createElement('style'); st.textContent = 'a,button,.kl b,.kb i{transition:none!important}'; document.head.append(st); // renk geçişi ortasında ölçüm yapılmasın
  const D = 3, sayi = (c) => { const m = (c.match(/[\d.]+/g) || []).map(Number); return m.length < 3 ? [0, 0, 0, 0] : [m[0], m[1], m[2], m[3] === undefined ? 1 : m[3]]; };
  const isik = (c) => { const [r, g, b] = sayi(c); return (.3 * r + .59 * g + .11 * b) / 255; };
  const tuval = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const EN = 160, pay = (x) => Math.max(0, (EN - x) / 2);
  const duz = {}; // düz renk görseli
  const renk = (c) => { if (!duz[c]) { const t = tuval(160, 160), g = t.getContext('2d'); g.fillStyle = c; g.fillRect(0, 0, 160, 160); duz[c] = 'url(' + t.toDataURL() + ')'; } return duz[c]; };
  const koy = (e, o) => { e.__s = o; for (const k in o) e.style.setProperty(k, o[k]); };
  const sil = (e) => { if (e.__s) { for (const k in e.__s) e.style.removeProperty(k); for (const k in e.__o) if (e.__o[k]) e.style.setProperty(k, e.__o[k]); e.__s = null; } };
  const KEN = ['Top', 'Right', 'Bottom', 'Left'];
  // zemin ve kenarlık
  const yuzey = (e) => {
    if (e.closest('svg,canvas,iframe,img,video,.boya') || e.dataset.harita !== undefined) return;
    const s = getComputedStyle(e), w = e.offsetWidth, h = e.offsetHeight; if (!w || !h) return;
    const bg = s.backgroundColor, dolu = sayi(bg)[3] > 0, bos = s.backgroundImage === 'none';
    const kk = KEN.map((k) => [parseFloat(s['border' + k + 'Width']), s['border' + k + 'Color'], s['border' + k + 'Style']]), var_ = kk.map((k) => k[0] > 0 && k[2] !== 'none' && sayi(k[1])[3] > 0);
    if (!dolu && !var_.some(Boolean)) return; const o = {};
    const yuv = parseFloat(s.borderTopLeftRadius) || 0, hepsi = var_.every(Boolean) && kk.every((k) => k[1] === kk[0][1] && k[0] === kk[0][0]);
    if ((hepsi || dolu && !var_.some(Boolean) && Math.min(w, h) < 100 && w < 420) && bos && w * h < 260000) {
      const b = kk[0][0], pw = pay(w), ph = pay(h), t = tuval((w + 2 * pw) * D, (h + 2 * ph) * D), g = t.getContext('2d'); g.scale(D, D); g.translate(pw, ph);
      const r = Math.min(w / 2, h / 2, s.borderTopLeftRadius.endsWith('%') ? w * yuv / 100 : yuv);
      if (dolu) { g.fillStyle = bg; g.beginPath(); g.roundRect(0, 0, w, h, r); g.fill(); }
      if (hepsi) { g.strokeStyle = kk[0][1]; g.lineWidth = b; g.beginPath(); g.roundRect(b / 2, b / 2, w - b, h - b, Math.max(0, r - b / 2)); g.stroke(); }
      o['background-image'] = 'url(' + t.toDataURL() + ')'; o['background-size'] = (w + 2 * pw) + 'px ' + (h + 2 * ph) + 'px'; o['background-position'] = 'center'; o['background-repeat'] = 'no-repeat'; o['background-origin'] = 'border-box'; o['background-color'] = 'transparent'; o['border-color'] = 'transparent';
    } else {
      if (dolu && bos) { o['background-image'] = renk(bg); o['background-size'] = '100% 100%'; o['background-color'] = 'transparent'; }
      if (!yuv && e.clientWidth && e.clientHeight && var_.some(Boolean)) { const c = kk[var_.indexOf(true)][1]; o['border-image'] = renk(c) + ' 1 stretch'; }
    }
    if (!Object.keys(o).length) return;
    e.__o = {}; for (const k in o) e.__o[k] = e.style.getPropertyValue(k); e.__b = bg; koy(e, o);
  };
  const zemin = (e) => { for (let a = e; a; a = a.parentElement) { const c = a.__s && a.__b ? a.__b : getComputedStyle(a).backgroundColor; if (sayi(c)[3] > .9) return c; } return 'rgb(5, 11, 31)'; };
  // açık zemindeki koyu yazı ve simgeler: zeminiyle birlikte görsel
  const yazi = async (e) => {
    const z = zemin(e), w = e.offsetWidth, h = e.offsetHeight; if (!w || !h || isik(z) < .5) return;
    const kutu = e.getBoundingClientRect(), k = kutu.width / w || 1, pw = pay(w), ph = pay(h), t = tuval((w + 2 * pw) * D, (h + 2 * ph) * D), g = t.getContext('2d'); g.scale(D, D); g.translate(pw, ph);
    const es = getComputedStyle(e), r = e.__b === z ? Math.min(w / 2, h / 2, (es.borderTopLeftRadius.endsWith('%') ? w / 100 : 1) * parseFloat(es.borderTopLeftRadius)) : 0;
    g.fillStyle = z; g.beginPath(); g.roundRect(0, 0, w, h, r); g.fill();
    const X = (x) => (x - kutu.left) / k, Y = (y) => (y - kutu.top) / k, tw = document.createTreeWalker(e, 4), R = document.createRange(); let n;
    while ((n = tw.nextNode())) {
      if (n.parentElement.closest('svg')) continue; const p = getComputedStyle(n.parentElement); g.font = p.fontWeight + ' ' + p.fontSize + ' "Hanken Grotesk",sans-serif'; if ('letterSpacing' in g) g.letterSpacing = p.letterSpacing === 'normal' ? '0px' : p.letterSpacing;
      g.fillStyle = p.color; g.textBaseline = 'alphabetic'; const m = g.measureText('Hx');
      for (const q of n.data.matchAll(/\S+/g)) {
        R.setStart(n, q.index); R.setEnd(n, q.index + q[0].length); const b = R.getBoundingClientRect(); if (!b.width) continue;
        const ta = Y(b.top) + (b.height / k + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2; g.fillText(q[0], X(b.left), ta);
        if (/underline/.test(p.textDecorationLine) || /underline/.test(getComputedStyle(n.parentElement.closest('a') || n.parentElement).textDecorationLine)) { const bs = R.endOffset < n.data.trimEnd().length ? g.measureText(' ').width : 0; g.fillRect(X(b.left), ta + 3, b.width / k + bs, 1.2); }
      }
    }
    for (const sv of e.querySelectorAll('svg')) {
      const c = sv.cloneNode(true), b = sv.getBoundingClientRect(); if (!b.width) continue; c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', b.width * D); c.setAttribute('height', b.height * D);
      const i = new Image(), ok = new Promise((f) => { i.onload = f; i.onerror = f; }); i.src = 'data:image/svg+xml,' + encodeURIComponent(new XMLSerializer().serializeToString(c).replace(/currentColor/gi, getComputedStyle(sv).color)); await ok;
      if (i.naturalWidth) g.drawImage(i, X(b.left), Y(b.top), b.width / k, b.height / k);
    }
    if (e.__i) e.__i.remove();
    const i = document.createElement('i'); i.className = 'boya'; i.setAttribute('aria-hidden', 'true'); const bl = parseFloat(es.borderLeftWidth) || 0, bt = parseFloat(es.borderTopWidth) || 0;
    i.style.cssText = 'position:absolute;left:' + -bl + 'px;top:' + -bt + 'px;width:' + w + 'px;height:' + h + 'px;max-width:none;margin:0;border:0;animation:none;pointer-events:none;z-index:1;background:url(' + t.toDataURL() + ') center/' + (w + 2 * pw) + 'px ' + (h + 2 * ph) + 'px no-repeat';
    if (es.position === 'static') e.style.position = 'relative'; e.append(i); e.__i = i; e.__k = anahtar(e);
  };
  const anahtar = (e) => e.offsetWidth + 'x' + e.offsetHeight + e.className + (e.innerText || '') + e.disabled + zemin(e);
  const koyuYazi = () => {
    const l = new Set();
    document.querySelectorAll('body *').forEach((e) => {
      if (e.closest('.boya,svg,script,style,template') || !e.offsetWidth) return;
      const sv = /^(A|BUTTON|SPAN|DIV)$/.test(e.tagName) && [...e.children].some((c) => c.tagName === 'svg');
      if (![...e.childNodes].some((n) => n.nodeType === 3 && n.data.trim()) && !sv) return;
      if (isik(getComputedStyle(e).color) > .45 && !sv) return; if (sv && isik(getComputedStyle(e.querySelector('svg')).color) > .45) return;
      let u = e; const a = e.closest('a,button'); if (a && a.offsetHeight < 80) u = a; else while (/^(SPAN|B|STRONG|A)$/.test(u.tagName) && getComputedStyle(u).display === 'inline') u = u.parentElement;
      l.add(u);
    });
    return [...l].filter((e) => ![...l].some((x) => x !== e && x.contains(e)));
  };
  let suruyor = 0, bekle = 0;
  const hepsi = async () => {
    if (suruyor) { bekle = 1; return; } suruyor = 1; goz.disconnect();
    try {
      const T = [...document.querySelectorAll('body,body *')];
      T.forEach((e) => { const y = e.offsetWidth + 'x' + e.offsetHeight + e.className + e.disabled; if (e.__s && (e.__y !== y || !e.style.getPropertyValue('background-image') && !e.style.getPropertyValue('border-image'))) sil(e); });
      T.forEach((e) => { if (!e.__s && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(e.tagName)) { yuzey(e); e.__y = e.offsetWidth + 'x' + e.offsetHeight + e.className + e.disabled; } });
      const K = koyuYazi(), S = new Set(K);
      T.forEach((e) => { if (e.__i && !S.has(e)) { e.__i.remove(); e.__i = null; e.__k = ''; } });
      for (const e of K) if (!e.__i || !e.__i.isConnected || e.__k !== anahtar(e)) await yazi(e);
    } catch (x) { console.warn(x); }
    suruyor = 0; goz.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true, attributeFilter: ['class', 'disabled', 'style'] });
    if (bekle) { bekle = 0; sonra(60); }
  };
  let z1, z2; const sonra = (ms) => { clearTimeout(z1); clearTimeout(z2); z1 = setTimeout(hepsi, ms); z2 = setTimeout(hepsi, ms + 480); };
  const goz = new MutationObserver((l) => { if (l.some((m) => m.type !== 'attributes' ? !!(m.target.parentElement || m.target).closest('.btn,a,button') || [...m.addedNodes].some((n) => n.nodeType === 1) : m.attributeName !== 'style' || (m.target.__s && !m.target.style.getPropertyValue('background-image') && !m.target.style.getPropertyValue('border-image')))) sonra(30); });
  addEventListener('resize', () => sonra(80)); hepsi(); document.fonts.ready.then(() => sonra(0)); setTimeout(hepsi, 2500);
})();
