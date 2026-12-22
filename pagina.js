// Lo que comparten /ruleta y /app: idioma y tipo de móvil. Cada página carga antes su textos.js (generado con
// scripts/web-regalo.mjs). Idioma: el primero del navegador que tengamos; si no hay ninguno, inglés, como en la app.
// ?l=de lo fuerza (para probar).
window.PAGINA = (function () {
  var L = window.TEXTOS || {}, id = 'en', p = new URLSearchParams(location.search);
  [p.get('l')].concat(navigator.languages || [navigator.language]).some(function (x) {
    var c = String(x || '').slice(0, 2).toLowerCase();
    return Object.prototype.hasOwnProperty.call(L, c) && (id = c);
  });
  p.delete('l');
  if (L[id]) { document.documentElement.lang = id; if (id === 'ar') document.documentElement.dir = 'rtl'; }
  var A = window.TIENDAS || {}, ua = navigator.userAgent || '', and = /Android/.test(ua);
  var ios = !and && (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1));
  return {
    T: L[id], p: p, ios: ios, and: and, tiendas: A, tienda: ios ? A.ios : and ? A.android : '',
    // Pone «s» en el elemento con {boton} en negrita. Siempre como texto, nunca como HTML.
    conBoton: function (el, s, boton) {
      var x = s.split('{boton}'), b = document.createElement('strong');
      b.textContent = boton; el.textContent = ''; el.append(x[0], b, x[1]);
    },
  };
})();
