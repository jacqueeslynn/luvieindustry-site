// Only page paths and funnel stages enter analytics; never names, emails or messages.
(() => {
  const form = document.getElementById('inquiryForm');
  const trigger = document.getElementById('quickInquiryBtn');
  if (!form || !trigger) return;
  const language = document.documentElement.lang;
  const candidate = new URLSearchParams(location.search).get('from') || '';
  const source = /^\/(?:es\/|pt-br\/|ar\/)?(?:articles\/(?:field-guides\/)?[a-z0-9-]+\.html|products\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)?\.html)?|contact\.html)$/.test(candidate) ? candidate : location.pathname;
  const hidden = document.createElement('input');
  hidden.type = 'hidden'; hidden.name = 'source_page'; hidden.value = source;
  form.append(hidden);
  const emit = stage => {
    if (typeof window.gtag === 'function') window.gtag('event', 'inquiry_' + stage, {source_page: source, content_language: language});
  };
  trigger.addEventListener('click', () => emit('open'));
  let started = false;
  form.addEventListener('input', event => {
    if (!started && event.target.name !== '_honey') { started = true; emit('start'); }
  });
  form.addEventListener('submit', () => emit('submit_attempt'));
  const error = document.getElementById('formError');
  if (error) new MutationObserver(() => {
    if (error.classList.contains('is-active')) emit('error');
  }).observe(error, {attributes: true, attributeFilter: ['class']});
  // Provider acceptance is NOT proof of inbox delivery or a qualified lead.
  const success = document.getElementById('formSuccess');
  let accepted = false;
  if (success) new MutationObserver(() => {
    if (!accepted && success.classList.contains('is-active')) {
      accepted = true;
      emit('provider_accepted');
    }
  }).observe(success, {attributes: true, attributeFilter: ['class']});
  if (new URLSearchParams(location.search).get('inquiry') === '1') {
    trigger.click();
    form.querySelector('input[required]')?.focus();
  }
})();
