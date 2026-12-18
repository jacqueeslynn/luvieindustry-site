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
    const route = prefix + '/products/' + id + '.html';
    return `<article class="series-card" id="${id}"><h3>${title}</h3><p>${description}</p><div class="series-actions"><a class="series-action" href="${route}" aria-label="${title}">${detailsLabel[locale]}</a></div></article>`;
  }).join('');
  return `<!-- featured-wall-products:start --><section class="series-section series-family-block" aria-labelledby="featured-wall-products"><h2 id="featured-wall-products">${heading}</h2><div class="series-grid">${cards}</div></section><!-- featured-wall-products:end -->`;
}

const detailsLabel = {en:'View product details',es:'Ver detalles del producto','pt-br':'Ver detalhes do produto',ar:'عرض تفاصيل المنتج'};
const sectionTitles = {
  en:['Sample details','What to confirm before ordering','Send the project details'],
  es:['Detalles de la muestra','Qué confirmar antes del pedido','Envíenos los datos del proyecto'],
  'pt-br':['Detalhes da amostra','O que confirmar antes do pedido','Envie os dados do projeto'],
  ar:['تفاصيل العينة','ما يجب التحقق منه قبل الطلب','أرسل تفاصيل المشروع']
};
const productNotes = {
  en:[
    ['PU foam-core cross-section','Wood-look aluminum face on the sample','Confirm the facing and backing construction, core thickness, joint profile and fixing system for the selected model. Where the project requires thermal or fire performance, request the corresponding technical report.','Send the facade dimensions, project location, substrate, finish and estimated quantity.'],
    ['Blue PVC cushioned surface','Dry fit of two sample panels','Confirm panel size, thickness, color and seam layout with a physical sample. For damp areas or commercial applications, check the suitability and any project-specific performance requirements before specifying the product.','Send the wall dimensions, substrate, preferred color and estimated quantity.']
  ],
  es:[
    ['Corte del núcleo de espuma de PU','Cara de aluminio con acabado imitación madera','Confirme las caras del panel, el espesor del núcleo, el perfil de junta y el sistema de fijación del modelo elegido. Si la obra exige prestaciones térmicas o de reacción al fuego, solicite el informe correspondiente.','Envíenos las medidas de la fachada, la ubicación, el soporte, el acabado y la cantidad estimada.'],
    ['Superficie acolchada de PVC azul','Presentación en seco de dos paneles','Confirme las dimensiones, el espesor, el color y la disposición de las juntas con una muestra física. Para zonas húmedas o espacios comerciales, verifique la idoneidad y las prestaciones exigidas por el proyecto.','Envíenos las medidas del muro, el tipo de soporte, el color y la cantidad estimada.']
  ],
  'pt-br':[
    ['Corte do núcleo de espuma de PU','Face de alumínio com acabamento amadeirado','Confirme as faces do painel, a espessura do núcleo, o perfil da junta e o sistema de fixação do modelo escolhido. Para requisitos térmicos ou de reação ao fogo, solicite os relatórios correspondentes.','Envie as dimensões da fachada, a localização da obra, o substrato, o acabamento e a quantidade estimada.'],
    ['Superfície acolchoada de PVC azul','Teste de encaixe a seco de duas amostras','Confirme as dimensões, a espessura, a cor e a posição das juntas com uma amostra física. Em áreas úmidas ou comerciais, verifique a adequação do produto e os requisitos específicos do projeto.','Envie as dimensões da parede, o substrato, a cor e a quantidade estimada.']
  ],
  ar:[
    ['مقطع في قلب رغوة البولي يوريثان','وجه ألمنيوم بتشطيب يحاكي الخشب','تحقق من وجهي اللوح وسماكة القلب وشكل الوصلة ونظام التثبيت للطراز المختار. إذا تطلب المشروع أداءً حراريًا أو أداءً محددًا عند الحريق، فاطلب التقرير الفني المناسب.','أرسل أبعاد الواجهة وموقع المشروع ونوع السطح والتشطيب والكمية التقديرية.'],
    ['سطح مبطن من PVC أزرق','تجربة محاذاة عينتين على الجدار','تحقق من أبعاد اللوح وسماكته ولونه وترتيب الفواصل بعينة فعلية. عند الاستخدام في أماكن رطبة أو تجارية، تحقق من ملاءمة المنتج ومتطلبات المشروع.','أرسل أبعاد الجدار ونوع السطح واللون والكمية التقديرية.']
  ]
};
const products = [
  ['pu-aluminum-exterior-panels','pu-aluminum-core','pu-aluminum-face'],
  ['self-adhesive-cushioned-pvc','cushioned-pvc-face','cushioned-pvc-fit']
];
export function featuredWallDetails(locale) {
  const [, aluminum, aluminumDescription, cushioned, cushionedDescription, action] = copy[locale];
  const [sampleHeading, checkHeading, inquiryHeading] = sectionTitles[locale];
  const prefix = locale === 'en' ? '' : '/' + locale;
  return products.map(([id, hero, secondary], index) => {
    const [title, description] = index === 0 ? [aluminum, aluminumDescription] : [cushioned, cushionedDescription];
    const [heroCaption, secondaryCaption, checks, inquiry] = productNotes[locale][index];
    const route = '/products/' + id + '.html';
    const photo = name => '/assets/product-samples/' + name + '.webp';
    const figure = (name, caption, lazy = false) => `<figure><img style="max-height:420px;object-fit:contain" src="${photo(name)}" alt="${caption}" width="640" height="1138"${lazy ? ' loading="lazy"' : ''}><figcaption>${caption}</figcaption></figure>`;
    const quote = `${prefix}/?inquiry=1&amp;from=${encodeURIComponent(prefix + route)}`;
    const button = `<a class="series-action" href="${quote}">${action}</a>`;
    const body = `<section class="series-hero"><div><h1>${title}</h1><p>${description}</p><div class="series-actions">${button}</div></div>${figure(hero, heroCaption)}</section>
<section class="series-hero"><div><h2>${sampleHeading}</h2><h3>${checkHeading}</h3><p>${checks}</p></div>${figure(secondary, secondaryCaption, true)}</section>
<!-- online-inquiry:start --><section class="online-inquiry"><h2>${inquiryHeading}</h2><p>${inquiry}</p><a href="${quote}">${action}</a></section><!-- online-inquiry:end -->`;
    return {route, title, description, body, image: photo(hero)};
  });
}
