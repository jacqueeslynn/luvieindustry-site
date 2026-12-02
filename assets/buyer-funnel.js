// Measurement-only pilot: no UI changes, cookies, storage, PII or new vendor.
(() => {
  if (window.__luvieBuyerFunnel) return;
  window.__luvieBuyerFunnel = true;
  const source = location.pathname;
  const language = document.documentElement.lang || 'en';
  const emit = (name, values = {}) => {
    if (typeof window.gtag !== 'function') return;
    window.gtag('event', name, {
      measurement_version: 'buyer_v1',
      source_page: source,
      content_language: language,
      ...values,
      transport_type: 'beacon'
    });
  };
  const pageType = /\/articles\//.test(source) ? 'guide' : /\/products\//.test(source) ? 'product' : 'home';
  emit('buyer_page_view', {page_type: pageType});
  document.addEventListener('click', event => {
    const link = event.target.closest?.('a[href]');
    if (!link) return;
    let target;
    try { target = new URL(link.getAttribute('href'), location.href); } catch { return; }
    if (target.hostname === 'wa.me' && target.pathname === '/8619005833027') {
      emit('buyer_contact_click', {contact_method: 'whatsapp'});
    } else if (target.protocol === 'mailto:' && target.pathname.toLowerCase() === 'globalsales@luvieindustry.com') {
      emit('buyer_contact_click', {contact_method: 'email'});
    } else if (target.origin === location.origin) {
      if (/^\/(?:es\/|pt-br\/|ar\/)?products(?:\/|\.html)/.test(target.pathname)) {
        emit('buyer_product_click', {target_path: target.pathname});
      } else if (/^\/assets\/.*\.pdf$/i.test(target.pathname)) {
        emit('buyer_catalog_open', {target_path: target.pathname});
      } else if (target.searchParams.get('inquiry') === '1') {
        emit('buyer_contact_click', {contact_method: 'website_form'});
      } else if (link.dataset.viewTarget === 'catalog' || target.hash === '#catalog') {
        emit('buyer_catalog_section', {});
      }
    }
  });
})();
