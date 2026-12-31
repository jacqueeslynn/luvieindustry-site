// LUVIE floating WhatsApp button (2026-12-31 quick-win coverage).
// Float only: no reply-time, price, MOQ or certification claims.
(function () {
  var L = (document.documentElement.lang || 'en').toLowerCase().slice(0, 2);
  var M = {
    en: 'Hello Luvie, please send wholesale details and free sample options.',
    es: 'Hola Luvie, envíenme detalles mayoristas y opciones de muestras gratis.',
    pt: 'Olá Luvie, enviem detalhes de atacado e opções de amostras grátis.',
    ar: 'مرحباً Luvie، أرسلوا تفاصيل الجملة وخيارات العينات المجانية.'
  };
  function ready(fn){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',fn); else fn(); }
  ready(function () {
    if (document.querySelector('.direct-wa')) return;
    var a = document.createElement('a');
    a.className = 'direct-wa';
    a.href = 'https://wa.me/8619005833027?text=' + encodeURIComponent((M[L] || M.en) + '\n' + location.href);
    a.target = '_blank'; a.rel = 'noopener';
    a.setAttribute('data-contact-method', 'whatsapp');
    a.setAttribute('aria-label', 'WhatsApp: +86 19005833027');
    a.textContent = 'WhatsApp';
    a.style.cssText = 'position:fixed;inset-inline-end:16px;bottom:max(16px,env(safe-area-inset-bottom));z-index:1001;background:#216749;color:#fff!important;text-decoration:none!important;min-height:52px;padding:12px 20px;display:flex;align-items:center;border-radius:28px;box-shadow:0 5px 18px rgba(44,37,29,.25);font:700 15px/1.2 sans-serif';
    document.body.appendChild(a);
  });
})();
