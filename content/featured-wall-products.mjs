const copy = {
  en: [
    'Exterior cladding and self-adhesive wall panels',
    'PU foam-core aluminum exterior wall panels',
    'Exterior cladding with an aluminum alloy face and a polyurethane (PU) foam core. Ask for the available surface finishes and confirm the panel thickness, joint detail and installation method for your project.',
    'Self-adhesive cushioned PVC wall panels',
    'Cushioned decorative panels with a PVC face and peel-and-stick backing for interior walls. Check that the surface is clean, dry and smooth, and test adhesion with a sample before ordering.',
    'Ask about this product'
  ],
  es: [
    'Revestimientos de fachada y paneles autoadhesivos',
    'Paneles de aluminio para fachadas con núcleo de espuma de poliuretano',
    'Revestimiento exterior con cara de aleación de aluminio y núcleo de espuma de poliuretano (PU). Consulte los acabados disponibles y confirme el espesor, el detalle de las juntas y el sistema de instalación para su proyecto.',
    'Paneles de PVC acolchados y autoadhesivos para pared',
    'Paneles decorativos acolchados con cara de PVC y respaldo autoadhesivo para muros interiores. Compruebe que la superficie esté limpia, seca y lisa, y pruebe la adherencia con una muestra antes de hacer el pedido.',
    'Consultar por este producto'
  ],
  'pt-br': [
    'Revestimentos de fachada e painéis autoadesivos',
    'Painéis de alumínio para fachadas com núcleo de espuma de poliuretano',
    'Revestimento externo com face de liga de alumínio e núcleo de espuma de poliuretano (PU). Consulte os acabamentos disponíveis e confirme a espessura, o detalhe das juntas e o sistema de instalação para a obra.',
    'Painéis de PVC acolchoados e autoadesivos para parede',
    'Painéis decorativos acolchoados com face de PVC e verso autoadesivo para paredes internas. Verifique se a superfície está limpa, seca e lisa e teste a aderência com uma amostra antes de fazer o pedido.',
    'Consultar este produto'
  ],
  ar: [
    'كسوات الواجهات وألواح الجدران ذاتية اللصق',
    'ألواح ألمنيوم للواجهات بقلب من رغوة البولي يوريثان',
    'كسوة خارجية بوجه من سبائك الألمنيوم وقلب من رغوة البولي يوريثان (PU). استفسر عن التشطيبات المتاحة وتحقق من سماكة اللوح وتفاصيل الوصلات وطريقة التركيب المناسبة للمشروع.',
    'ألواح جدران PVC مبطنة وذاتية اللصق',
    'ألواح تزيين مبطنة بوجه من PVC وظهر ذاتي اللصق للجدران الداخلية. تأكد من أن السطح نظيف وجاف وأملس، واختبر الالتصاق بعينة قبل الطلب.',
    'استفسر عن المنتج'
  ]
};

export function featuredWallProducts(locale) {
  const [heading, aluminum, aluminumDescription, cushioned, cushionedDescription, action] = copy[locale];
  const prefix = locale === 'en' ? '' : '/' + locale;
  const items = [
    ['pu-aluminum-exterior-panels', aluminum, aluminumDescription],
    ['self-adhesive-cushioned-pvc', cushioned, cushionedDescription]
  ];
  const cards = items.map(([id, title, description]) => {
    const source = encodeURIComponent(prefix + '/products/#' + id);
    return `<article class="series-card" id="${id}"><h3>${title}</h3><p>${description}</p><div class="series-actions"><a class="series-action" href="${prefix}/?inquiry=1&amp;from=${source}" aria-label="${action} · ${title}">${action}</a></div></article>`;
  }).join('');
  return `<!-- featured-wall-products:start --><section class="series-section series-family-block" aria-labelledby="featured-wall-products"><h2 id="featured-wall-products">${heading}</h2><div class="series-grid">${cards}</div></section><!-- featured-wall-products:end -->`;
}
