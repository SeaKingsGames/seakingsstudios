/* =====================================================================
   SeaKingsStudios · Idiomas (español, inglés, francés y portugués)
   El sitio está escrito en español. Si la persona usa otro idioma, este
   archivo cambia los textos en pantalla con el diccionario de la página.

   Uso, dentro de <head> y antes de los demás scripts:
     <script src="idiomas.js" data-dic="idiomas-dic.js"></script>
   Selector: pon <span data-idioma></span> donde quieras que salga.

   DICCIONARIO: una línea por texto →  español | inglés | francés | portugués
   {0}, {1}… son las partes que cambian (números, nombres).
   Un texto que no está en el diccionario se queda en español.
   Para que algo nunca se traduzca: data-sin-traducir.

   Es el mismo archivo en la página oficial, la arcada y Trazo.
   ===================================================================== */
window.SKI = (function () {
  'use strict';
  var IDIOMAS = { es: 'Español', en: 'English', fr: 'Français', pt: 'Português' };
  var yo = document.currentScript, CLAVE = 'sk-idioma';
  function valido(x) { x = String(x || '').slice(0, 2).toLowerCase(); return IDIOMAS[x] ? x : ''; }
  function guardar(l) {
    try { localStorage.setItem(CLAVE, l); } catch (e) {}
    try { document.cookie = CLAVE + '=' + l + ';path=/;max-age=31536000;SameSite=Lax' + (/(^|\.)seakingsstudios\.com$/.test(location.hostname) ? ';domain=.seakingsstudios.com;Secure' : ''); } catch (e) {}
  }
  function elegir() {
    var q = ''; try { q = valido(new URLSearchParams(location.search).get('lang')); } catch (e) {}
    if (q) { guardar(q); return q; }
    var c = ''; try { c = valido((document.cookie.match(/(?:^|; )sk-idioma=(\w+)/) || [])[1]); } catch (e) {}
    if (c) return c;
    try { c = valido(localStorage.getItem(CLAVE)); } catch (e) {}
    if (c) return c;
    // Google, AdSense y las vistas previas de las redes siempre leen la versión en español
    if (/bot|crawl|spider|slurp|mediapartners|google|facebookexternalhit|whatsapp|lighthouse|preview/i.test(navigator.userAgent)) return 'es';
    var ls = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language];
    for (var i = 0; i < ls.length; i++) if (valido(ls[i])) return valido(ls[i]);
    return ls[0] ? 'en' : 'es';
  }
  var lang = elegir(), N = { en: 1, fr: 2, pt: 3 }[lang] || 0;
  var exacto = new Map(), sinCaja = new Map(), patrones = [], memo = new Map();

  function agregar(texto) {
    if (!N) return;
    texto.split('\n').forEach(function (l) {
      if (!l.trim() || l.indexOf('#') === 0) return;
      var p = l.split(' | '); if (p.length < 4) return;
      var k = p[0].trim(), v = p[N].trim();
      if (lang === 'fr') v = v.replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
      if (/\{\d\}/.test(k)) {
        var orden = [], re = k.replace(/[.*+?^$()[\]\\|]/g, '\\$&').replace(/\{(\d)\}/g, function (_, n) { orden.push(+n); return '(.+?)'; });
        // la primera letra puede venir en mayúscula o minúscula
        if (/^[a-zà-ÿ]/i.test(re)) re = '[' + re[0].toUpperCase() + re[0].toLowerCase() + ']' + re.slice(1);
        patrones.push({ re: new RegExp('^' + re + '$'), may: new RegExp('^' + re + '$', 'i'), v: v, orden: orden, ini: k[0], punto: k.indexOf(' · ') >= 0, peso: k.replace(/\{\d\}/g, '').length - (k[0] === '{' ? 10 : 0) });
      } else { exacto.set(k, v); if (!sinCaja.has(k.toLowerCase())) sinCaja.set(k.toLowerCase(), v); }
    });
    patrones.sort(function (a, b) { return b.peso - a.peso; });
    memo.clear();
  }
  function caja(s, v) {
    if (v.length > 1 && v === v.toUpperCase() && s !== s.toUpperCase()) v = v[0] + v.slice(1).toLowerCase();
    if (s === s.toUpperCase() && s !== s.toLowerCase()) return v.toUpperCase();
    if (s[0] !== s[0].toLowerCase()) return v[0].toUpperCase() + v.slice(1);
    if (s[0] === s[0].toLowerCase() && s[0] !== s[0].toUpperCase()) return v[0].toLowerCase() + v.slice(1);
    return v;
  }
  function buscar(s, n) {
    if (exacto.has(s)) return exacto.get(s);
    var b = sinCaja.get(s.toLowerCase()); if (b !== undefined) return caja(s, b);
    for (var i = 0; i < patrones.length; i++) {
      var p = patrones[i], m = !p.punto && s.indexOf(' · ') > 0 ? null : s.match(s === s.toUpperCase() ? p.may : p.re);
      // lo que cambia no puede traer otra oración: esas se traducen por separado
      if (m && m.slice(1).some(function (x) { return /; \S|[.!?…] ["¡¿«A-ZÁÉÍÓÚÑ]/.test(x) || /[^.][.;]$/.test(x); })) m = null;
      if (m) { var v = (s === s.toUpperCase() && s !== s.toLowerCase() ? p.v.toUpperCase() : p.v).replace(/\{(\d)\}/g, function (_, d) { var x = m[p.orden.indexOf(+d) + 1]; return x === undefined ? '' : n < 7 ? frase(x, n + 1) : x; });
        if (s[0] !== p.ini && p.ini.toLowerCase() === s[0].toLowerCase()) v = (s[0] === s[0].toUpperCase() ? v[0].toUpperCase() : v[0].toLowerCase()) + v.slice(1);
        return v; }
    }
    return null;
  }
  // Traduce un texto; si no lo conoce, prueba por partes y si no, lo deja igual
  function frase(s, n) {
    if (!/[A-Za-zÀ-ÿ]{2}/.test(s)) return s;
    var m = s.match(/^(\s*)([\s\S]*?)(\s*)$/), c = m[2].replace(/\s+/g, ' ');
    var r = exacto.has(c) ? exacto.get(c) : null, q = c.match(/^([^A-Za-zÀ-ÿ0-9¡¿«"(]*)([\s\S]*?)([^A-Za-zÀ-ÿ0-9!?.)»…"%:]*)$/);
    if (r === null && q && (q[1] || q[3]) && q[2]) { r = buscar(q[2], n); if (r !== null) r = q[1] + r + q[3]; }
    if (r === null) r = buscar(c, n);
    // «3 madera, 2 piedra»: cantidades y listas
    if (r === null && (q = c.match(/^([×x+]?\d+ )(.+)$/))) { var u = frase(q[2], n + 1); if (u !== q[2]) r = q[1] + u; }
    if (r === null) ['\n', ' | ', ' · '].some(function (sep) {
      if (m[2].indexOf(sep) < 0) return false;
      r = m[2].split(sep).map(function (x) { return frase(x, n + 1); }).join(sep); return true;
    });
    // varias oraciones juntas: se traducen solo si se conocen todas
    if (r === null && n < 7) {
      var o = c.match(/[^.!?…;]+[.!?…;]+(?= |$)/g);
      if (o && o.join('').length === c.length) {
        var tr = o.map(function (x) {
          x = x.trim(); var y = o.length > 1 ? buscar(x, n + 1) : null; if (y !== null) return y;
          y = x.match(/^(.*?)([.;]+)$/); if (!y) return null;
          var z = buscar(y[1], n + 1); return z === null ? null : z + (lang === 'fr' && y[2] === ';' ? '\u00a0' : '') + y[2];
        });
        if (tr.every(function (x) { return x !== null; })) r = tr.join(' ');
      }
    }
    if (r === null && c.indexOf(', ') > 0 && n < 6) {
      var li = c.split(', '), lt = li.map(function (x) { return frase(x, n + 1); });
      if (lt.every(function (x, i) { return x !== li[i]; })) r = lt.join(', ');
    }
    return r === null ? s : m[1] + r + m[3];
  }
  function t(s) {
    if (!N || typeof s !== 'string' || !s) return s;
    var r = memo.get(s);
    if (r === undefined) { r = frase(s, 0); if (memo.size > 5000) memo.clear(); memo.set(s, r); }
    return r;
  }

  // ---------- Página ----------
  var ATRIBUTOS = ['placeholder', 'title', 'aria-label', 'alt'], puestos = new WeakMap(), NO = 'script,style,textarea,[data-sin-traducir],[contenteditable=""],[contenteditable=true]';
  function nodo(x) {
    if (puestos.get(x) === x.data || !x.data.trim()) return;
    var p = x.parentElement; if (p && p.closest(NO)) return;
    var r = t(x.data); if (r !== x.data) { puestos.set(x, r); x.data = r; }
  }
  function atributos(el) {
    if (!el.hasAttributes()) return;
    ATRIBUTOS.forEach(function (a) {
      var v = el.getAttribute(a); if (!v || el.closest('[data-sin-traducir]')) return;
      var h = puestos.get(el) || {}; if (h[a] === v) return;
      var r = t(v); if (r !== v) { h[a] = r; puestos.set(el, h); el.setAttribute(a, r); }
    });
  }
  function recorrer(raiz) {
    if (raiz.nodeType === 3) return nodo(raiz);
    if (raiz.nodeType !== 1) return;
    var w = document.createTreeWalker(raiz, 5), x = raiz;
    do { if (x.nodeType === 3) nodo(x); else atributos(x); } while ((x = w.nextNode()));
  }
  function selector(donde) {
    if (donde.firstChild) return;
    if (!document.getElementById('sk-idioma-css')) {
      var css = document.createElement('style'); css.id = 'sk-idioma-css';
      css.textContent = '.sk-idioma{font:600 14px/1.2 inherit;font-family:inherit;color:inherit;background:transparent;border:1.5px solid currentColor;border-radius:999px;padding:7px 10px;cursor:pointer;max-width:100%}.sk-idioma option{color:#16222b;background:#fff}';
      document.head.insertBefore(css, document.head.firstChild);
    }
    var s = document.createElement('select'); s.className = 'sk-idioma'; s.setAttribute('aria-label', 'Idioma / Language');
    donde.setAttribute('data-sin-traducir', '');
    Object.keys(IDIOMAS).forEach(function (k) { var o = document.createElement('option'); o.value = k; o.textContent = k.toUpperCase() + '\u00a0\u00a0\u00a0' + IDIOMAS[k]; o.selected = k === lang; s.appendChild(o); });
    s.onchange = function () { cambiar(s.value); };
    donde.appendChild(s);
  }
  function cambiar(l) {
    guardar(valido(l) || 'es');
    var u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); location.replace(u); } else location.reload();
  }

  if (N) {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    // Con document.write el diccionario carga antes de que se vea la página: así no parpadea en español
    if (yo && yo.dataset.dic) document.write('<script src="' + yo.dataset.dic + '"><\/script>');
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === 'childList') m.addedNodes.forEach(recorrer);
        else if (m.type === 'characterData') nodo(m.target);
        else atributos(m.target);
      });
    }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATRIBUTOS });
    // Textos que no están en la página: dibujos en canvas, avisos y mensajes para compartir
    var C = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
    if (C && !(yo && yo.hasAttribute('data-sin-canvas'))) ['fillText', 'strokeText', 'measureText'].forEach(function (f) { var o = C[f]; C[f] = function () { arguments[0] = t(arguments[0]); return o.apply(this, arguments); }; });
    ['alert', 'confirm', 'prompt'].forEach(function (f) { var o = window[f]; window[f] = function () { if (arguments.length) arguments[0] = t(arguments[0]); return o.apply(window, arguments); }; });
    if (window.Clipboard) { var w = Clipboard.prototype.writeText; Clipboard.prototype.writeText = function (x) { return w.call(this, String(x).length < 1500 ? t(String(x)) : x); }; }
    if (navigator.share) { var sh = navigator.share.bind(navigator); try { navigator.share = function (d) { d = Object.assign({}, d); if (d.text) d.text = t(d.text); if (d.title) d.title = t(d.title); return sh(d); }; } catch (e) {} }
  }
  document.addEventListener('DOMContentLoaded', function () {
    if (N) recorrer(document.documentElement);
    document.querySelectorAll('[data-idioma]').forEach(selector);
  });
  return { lang: lang, t: t, agregar: agregar, selector: selector, cambiar: cambiar, idiomas: IDIOMAS };
})();
