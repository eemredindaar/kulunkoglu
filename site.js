// Sayfaların küçük çalıştırıcısı: {{ }} bağlarını doldurur, tıklamaları bağlar
class DCLogic {
  state = {};
  setState(p) {
    this.state = { ...this.state, ...(typeof p === 'function' ? p(this.state) : p) };
    if (this.bekliyor) return; this.bekliyor = true;
    queueMicrotask(() => { this.bekliyor = false; this.ciz(); if (this.componentDidUpdate) this.componentDidUpdate(); });
  }
}
function baslat(C) {
  const c = new C(), kok = document.getElementById('site'); let v = {};
  const al = (yol) => yol.split('.').reduce((o, k) => (o == null ? o : o[k]), v);
  const doldur = (t) => t.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, y) => { const d = al(y); return d == null ? '' : d; });
  const bagla = (dal) => {
    const isler = [], ref = [];
    const gez = (n) => {
      if (n.nodeType === 3) { const t = n.data; if (t.includes('{{')) isler.push(() => { const y = doldur(t); if (n.data !== y) n.data = y; }); return; }
      if (n.nodeType !== 1) return;
      if (n.tagName === 'TEMPLATE' && n.dataset.if) {
        let acik = null; const yol = n.dataset.if;
        isler.push(() => {
          const ac = !!al(yol);
          if (ac && !acik) { const f = n.content.cloneNode(true), d = [...f.childNodes], b = bagla(f); n.after(f); acik = { d, b }; }
          else if (!ac && acik) { acik.d.forEach((e) => e.remove()); acik = null; }
          if (acik) acik.b();
        }); return;
      }
      for (const a of [...n.attributes]) {
        if (!a.value.includes('{{')) continue; const t = a.value, ad = a.name;
        if (ad === 'ref' || ad.startsWith('data-on-')) { const yol = t.replace(/[{}\s]/g, ''); n.removeAttribute(ad); if (ad === 'ref') ref.push(() => al(yol)(n)); else n.addEventListener(ad.slice(8), (e) => { const f = al(yol); if (f) f(e); }); }
        else isler.push(() => { const y = doldur(t); if (n.getAttribute(ad) !== y) n.setAttribute(ad, y); });
      }
      [...n.childNodes].forEach(gez);
    };
    [...dal.childNodes].forEach(gez);
    return () => { isler.forEach((f) => f()); ref.splice(0).forEach((f) => f()); };
  };
  const ciz = bagla(kok); c.ciz = () => { v = c.renderVals(); ciz(); }; c.ciz(); c.componentDidMount();
}
