/*
 * Mini-runtime para visualizar as telas de referência do Rota no navegador.
 * Lê o <template id="tpl"> (marcação do design) e o <script type="text/x-dc">
 * (classe Component com renderVals) e renderiza com suporte a:
 *   {{ caminho }} em texto e atributos, <sc-if value>, <sc-for list as>,
 *   eventos (onClick="{{ fn }}") e setState.
 * Só serve para PREVIEW. Não é código de produção.
 */
(function () {
  class DCLogic {
    constructor() { this.props = {}; this.state = {}; }
    setState(patch) { Object.assign(this.state, patch); render(); }
    forceUpdate() { render(); }
  }
  window.DCLogic = DCLogic;

  const WHOLE = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/;
  const ANY = /\{\{\s*([^}]+?)\s*\}\}/g;

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), scope);
  }

  function fixHref(v) {
    return typeof v === 'string' ? v.replace(/\.dc\.html(#.*)?$/, '.html$1') : v;
  }

  function processAttrs(el, scope) {
    for (const attr of Array.from(el.attributes)) {
      const name = attr.name;
      const val = attr.value;
      if (name.startsWith('hint-')) { el.removeAttribute(name); continue; }
      const whole = val.match(WHOLE);
      if (name.startsWith('on') && whole) {
        const fn = lookup(whole[1], scope);
        el.removeAttribute(name);
        if (typeof fn === 'function') el.addEventListener(name.slice(2).toLowerCase(), fn);
        continue;
      }
      if (whole) {
        const v = lookup(whole[1], scope);
        el.setAttribute(name, v == null ? '' : String(v));
      } else if (ANY.test(val)) {
        el.setAttribute(name, val.replace(ANY, (_, p) => {
          const v = lookup(p, scope); return v == null ? '' : String(v);
        }));
      }
      ANY.lastIndex = 0;
      if (name === 'href') el.setAttribute('href', fixHref(el.getAttribute('href')));
    }
  }

  function processNode(node, scope) {
    if (node.nodeType === Node.TEXT_NODE) {
      if (ANY.test(node.nodeValue)) {
        node.nodeValue = node.nodeValue.replace(ANY, (_, p) => {
          const v = lookup(p, scope); return v == null ? '' : String(v);
        });
      }
      ANY.lastIndex = 0;
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return;
    const tag = node.tagName.toLowerCase();

    if (tag === 'sc-if') {
      const m = (node.getAttribute('value') || '').match(WHOLE);
      const ok = m ? !!lookup(m[1], scope) : false;
      const parent = node.parentNode;
      if (ok) {
        const kids = Array.from(node.childNodes);
        kids.forEach((k) => parent.insertBefore(k, node));
        kids.forEach((k) => processNode(k, scope));
      }
      parent.removeChild(node);
      return;
    }

    if (tag === 'sc-for') {
      const m = (node.getAttribute('list') || '').match(WHOLE);
      const list = (m ? lookup(m[1], scope) : []) || [];
      const as = node.getAttribute('as') || 'item';
      const parent = node.parentNode;
      list.forEach((item, i) => {
        const childScope = Object.assign({}, scope, { [as]: item, $index: i });
        Array.from(node.childNodes).forEach((k) => {
          const c = k.cloneNode(true);
          parent.insertBefore(c, node);
          processNode(c, childScope);
        });
      });
      parent.removeChild(node);
      return;
    }

    processAttrs(node, scope);
    Array.from(node.childNodes).forEach((k) => processNode(k, scope));
  }

  let comp = null;
  let tpl = null;
  let root = null;

  function render() {
    const vals = comp.renderVals() || {};
    const frag = tpl.content.cloneNode(true);
    const helmet = frag.querySelector('helmet');
    if (helmet) helmet.remove();
    const wrap = document.createElement('div');
    wrap.appendChild(frag);
    Array.from(wrap.childNodes).forEach((k) => processNode(k, vals));
    root.replaceChildren(...Array.from(wrap.childNodes));
  }

  document.addEventListener('DOMContentLoaded', () => {
    tpl = document.getElementById('tpl');
    root = document.getElementById('root');
    const helmet = tpl.content.querySelector('helmet');
    if (helmet) Array.from(helmet.children).forEach((c) => document.head.appendChild(c.cloneNode(true)));
    const src = document.querySelector('script[type="text/x-dc"]').textContent;
    const Component = new Function('DCLogic', src + '\nreturn Component;')(DCLogic);
    comp = new Component();
    render();
  });
})();
