// Progressive enhancement only: product links and direct contact work without JavaScript.
document.addEventListener('click',e=>{for(const menu of document.querySelectorAll('.series-menu[open]'))if(!menu.contains(e.target))menu.open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const menu of document.querySelectorAll('.series-menu[open]')){menu.open=false;menu.querySelector('summary').focus();}});
for(const section of document.querySelectorAll('#buying-guides')){
 const search=section.querySelector('.series-search');if(!search)continue;
 const rows=[...section.querySelectorAll('li')],details=section.querySelector('details');
 if(rows.length<7)continue;
 search.hidden=false;
 const normalize=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLocaleLowerCase();
 search.querySelector('input').addEventListener('input',e=>{
  const terms=normalize(e.target.value).trim().split(/\s+/).filter(Boolean);let count=0;
  for(const row of rows){row.hidden=!terms.every(t=>normalize(row.textContent).includes(t));if(!row.hidden)count++;}
  if(details){details.open=terms.length>0;details.hidden=terms.length>0&&!details.querySelector('li:not([hidden])');}
  search.querySelector('[role="status"]').hidden=count>0;
 });
}

// LUVIE conversion layer (2026-12-29): floating WhatsApp + unified CTA/trust block.
// No prices, MOQ or certifications are stated here; reply-time wording is site copy.
(function () {
  var L = (document.documentElement.lang || 'en').toLowerCase();
  var T = {
    en: {wa:'Hello Luvie, please send wholesale details and free sample options.', sample:'Hello Luvie, I would like to request free samples.', h:'Buying for import or distribution?', b:'Luvie Industry, EST. 1998. Message us on WhatsApp for current specifications and free samples — we reply within 24 hours. Test reports available on request.', view:'View product', req:'Request free samples', chat:'Chat on WhatsApp'},
    es: {wa:'Hola Luvie, envíenme detalles mayoristas y opciones de muestras gratis.', sample:'Hola Luvie, quiero solicitar muestras gratis.', h:'¿Compra para importar o distribuir?', b:'Luvie Industry, desde 1998. Escríbanos por WhatsApp para especificaciones actuales y muestras gratis; respondemos en 24 horas. Informes de ensayo disponibles a pedido.', view:'Ver producto', req:'Pedir muestras gratis', chat:'WhatsApp'},
    pt: {wa:'Olá Luvie, enviem detalhes de atacado e opções de amostras grátis.', sample:'Olá Luvie, quero solicitar amostras grátis.', h:'Comprando para importar ou distribuir?', b:'Luvie Industry, desde 1998. Fale no WhatsApp para especificações atuais e amostras grátis; respondemos em 24 horas. Relatórios de teste disponíveis mediante solicitação.', view:'Ver produto', req:'Pedir amostras grátis', chat:'WhatsApp'},
    ar: {wa:'مرحباً Luvie، أرسلوا تفاصيل الجملة وخيارات العينات المجانية.', sample:'مرحباً Luvie، أرغب في طلب عينات مجانية.', h:'تشتري للاستيراد أو التوزيع؟', b:'Luvie Industry منذ 1998. راسلنا عبر واتساب للمواصفات الحالية والعينات المجانية؛ نرد خلال 24 ساعة. تقارير الاختبار متاحة عند الطلب.', view:'عرض المنتج', req:'طلب عينات مجانية', chat:'واتساب'}
  };
  var t = T[L.slice(0,2)] || T.en;
  var wa = function (msg) { return 'https://wa.me/8619005833027?text=' + encodeURIComponent(msg + '\n' + location.href); };
  function ready(fn){ if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',fn); else fn(); }
  ready(function () {
    if (!document.querySelector('.direct-wa')) {
      var a = document.createElement('a');
      a.className = 'direct-wa'; a.href = wa(t.wa); a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('data-contact-method','whatsapp'); a.setAttribute('aria-label','WhatsApp: +86 19005833027');
      a.textContent = 'WhatsApp';
      a.style.cssText = 'position:fixed;inset-inline-end:16px;bottom:max(16px,env(safe-area-inset-bottom));z-index:1001;background:#216749;color:#fff!important;text-decoration:none!important;min-height:52px;padding:12px 20px;display:flex;align-items:center;border-radius:28px;box-shadow:0 5px 18px rgba(44,37,29,.25);font:700 15px/1.2 sans-serif';
      document.body.appendChild(a);
    }
    var host = document.querySelector('article') || document.querySelector('main');
    if (host && !document.querySelector('.luvie-cta')) {
      var prod = document.querySelector('a[href*="/products/"]');
      var box = document.createElement('section');
      box.className = 'luvie-cta';
      box.style.cssText = 'margin:40px auto;padding:24px;background:#fffaf4;border:1px solid #dcc9b7;border-radius:14px;color:#392a21;box-sizing:border-box;max-width:800px';
      var btn = 'display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:10px 18px;margin:4px 8px 4px 0;border-radius:8px;text-decoration:none;font-weight:700;background:#216749;color:#fff';
      var btn2 = btn.replace('#216749','#6f4e37');
      box.innerHTML = '<h2 style="margin:0 0 10px;font-size:clamp(22px,3vw,30px);line-height:1.25"></h2><p style="margin:0 0 14px;font-size:16px;line-height:1.65"></p>';
      box.querySelector('h2').textContent = t.h;
      box.querySelector('p').textContent = t.b;
      var mk = function (href, label, style, method) { var x=document.createElement('a'); x.href=href; x.textContent=label; x.style.cssText=style; if(method)x.setAttribute('data-contact-method',method); box.appendChild(x); };
      mk(wa(t.wa), t.chat, btn, 'whatsapp');
      mk(wa(t.sample), t.req, btn2, 'whatsapp');
      if (prod && /\/products\/[^/]+\.html/.test(prod.getAttribute('href')||'')) mk(prod.getAttribute('href'), t.view, btn2);
      var foot = host.querySelector('footer');
      if (foot) host.insertBefore(box, foot); else host.appendChild(box);
    }
  });
})();

// GA4 outbound & contact click tracking (contact clicks are NOT counted as confirmed leads).
(function () {
  if (window.__luvieOutboundTracked) return;
  window.__luvieOutboundTracked = true;
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || typeof window.gtag !== 'function') return;
    var href = a.getAttribute('href') || '';
    var lang = document.documentElement.lang || 'en';
    var pagePath = location.pathname;
    if (/wa\.me\//i.test(href)) {
      window.gtag('event', 'whatsapp_click', {page_path: pagePath, content_language: lang, link_url: href.slice(0, 120)});
    } else if (/^mailto:/i.test(href)) {
      window.gtag('event', 'email_click', {page_path: pagePath, content_language: lang});
    } else if (/facebook\.com|instagram\.com|youtube\.com|linkedin\.com/i.test(href)) {
      var net = /facebook/i.test(href) ? 'facebook' : /instagram/i.test(href) ? 'instagram' : /youtube/i.test(href) ? 'youtube' : 'linkedin';
      window.gtag('event', 'social_click', {social_network: net, page_path: pagePath, content_language: lang});
    }
  });
})();
