/* ================= live prototypes ================= */
/* A tiny renderer for prototypes made as design components: {{holes}}, <sc-if>, <sc-for> and on* handlers.
   Each render builds a fresh tree and morphs the live one into it, so nodes, focus, scroll and animations survive. */
class DCLogic { constructor(p){ this.props = p || {}; this.state = {}; } setState(p){ this.state = Object.assign({}, this.state, p); if(this._q) this._q(); } }
const SVGNS = 'http://www.w3.org/2000/svg';
const DCEV = {onclick:'click', onchange:'input', oninput:'input', onpointerdown:'pointerdown', onpointerup:'pointerup', onpointermove:'pointermove', onpointercancel:'pointercancel', onkeydown:'keydown'};
function dcMount(host, html, Comp, props){
  const root = host.shadowRoot || host.attachShadow({mode: 'open'}); root.innerHTML = '';
  const tp = document.createElement('template'); tp.innerHTML = html;
  $$('style', tp.content).forEach(s => { root.appendChild(s.cloneNode(true)); s.remove(); });
  const box = document.createElement('div'); root.appendChild(box);
  const app = new Comp(props); let raf = 0, dead = false;
  const look = (p, sc) => { p = p.trim(); if(p === 'true') return true; if(p === 'false') return false; const ks = p.split('.');
    for(let i = sc.length - 1; i >= 0; i--){ const o = sc[i]; if(o && typeof o === 'object' && ks[0] in o){ let v = o; for(const k of ks){ if(v == null) return undefined; v = v[k]; } return v; } } return undefined; };
  const hole = /^\s*\{\{([^}]+)\}\}\s*$/;
  const str = (s, sc) => s.replace(/\{\{([^}]+)\}\}/g, (_, p) => { const v = look(p, sc); return v == null || v === false ? '' : v; });
  const build = (node, sc, out) => {
    for(const n of node.childNodes){
      if(n.nodeType === 3){ out.push(document.createTextNode(str(n.nodeValue, sc))); continue; }
      if(n.nodeType !== 1) continue;
      const tag = n.localName;
      if(tag === 'sc-if'){ const m = (n.getAttribute('value') || '').match(hole); if(m && look(m[1], sc)) build(n, sc, out); continue; }
      if(tag === 'sc-for'){ const m = (n.getAttribute('list') || '').match(hole), as = n.getAttribute('as'); (m && look(m[1], sc) || []).forEach(it => build(n, sc.concat([{[as]: it}]), out)); continue; }
      const el = n.namespaceURI === SVGNS ? document.createElementNS(SVGNS, tag) : document.createElement(tag);
      el._src = n; el._h = {};
      for(const a of n.attributes){
        const nm = a.name; if(nm.startsWith('hint-')) continue;
        const m = a.value.match(hole);
        if(DCEV[nm]){ const f = m && look(m[1], sc); if(typeof f === 'function') el._h[DCEV[nm]] = f; continue; }
        if(m){ const v = look(m[1], sc); if(v === false || v == null) continue; }
        el.setAttribute(nm, str(a.value, sc));
      }
      const kids = []; build(n, sc, kids); kids.forEach(k => el.appendChild(k)); out.push(el);
    }
  };
  const morph = (par, nu) => {
    const old = [...par.childNodes];
    nu.forEach((nw, i) => {
      const o = old[i];
      if(!o){ par.appendChild(nw); return; }
      if(o.nodeType !== nw.nodeType || (o.nodeType === 1 && o._src !== nw._src)){ par.replaceChild(nw, o); return; }
      if(o.nodeType === 3){ if(o.nodeValue !== nw.nodeValue) o.nodeValue = nw.nodeValue; return; }
      for(const a of [...o.attributes]) if(!nw.hasAttribute(a.name)) o.removeAttribute(a.name);
      for(const a of nw.attributes) if(o.getAttribute(a.name) !== a.value) o.setAttribute(a.name, a.value);
      o._h = nw._h; morph(o, [...nw.childNodes]);
    });
    for(let i = nu.length; i < old.length; i++) old[i].remove();
  };
  const stop = () => { if(dead) return; dead = true; try { app.componentWillUnmount && app.componentWillUnmount(); } catch(e){} };
  const render = () => { raf = 0; if(dead) return; if(!host.isConnected){ stop(); return; } const out = []; build(tp.content, [app.renderVals()], out); morph(box, out); };
  app._q = () => { if(!raf && !dead) raf = requestAnimationFrame(render); };
  ['click', 'input', 'pointerdown', 'pointerup', 'pointermove', 'pointercancel', 'keydown'].forEach(type => box.addEventListener(type, e => {
    for(let n = e.target; n && n !== box; n = n.parentNode){ const f = n._h && n._h[type]; if(f){ f(e); app._q(); if(e.cancelBubble) break; } }
  }));
  render(); try { app.componentDidMount && app.componentDidMount(); } catch(e){}
  return {app, stop};
}
const WTB = (SITE ? '/' : '') + 'img/';
const WTAPP = DCLogic => {
/*WTLOGIC*/
return Component; };
let wtFonts = false;
function wtFontsOnce(){
  if(wtFonts) return; wtFonts = true;
  const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&family=Cormorant+Garamond:ital,wght@0,500;1,500&display=swap'; document.head.appendChild(l);
  const s = document.createElement('style'); s.textContent = `@font-face{font-family:'Gatchina';src:url(${WTB}wt-gatchina.woff2) format('woff2');font-style:normal;font-weight:300 500;font-display:swap}@font-face{font-family:'Gatchina';src:url(${WTB}wt-gatchina-it.woff2) format('woff2');font-style:italic;font-weight:300 500;font-display:swap}`; document.head.appendChild(s);
}
let wtHTML = null;
/* the phone keeps its real 390 × 844 size and is scaled to the column */
function wtFit(el){ const ph = $('.pt-ph', el), w = ph.clientWidth; ph.style.setProperty('--s', (w / 390).toFixed(4)); }
