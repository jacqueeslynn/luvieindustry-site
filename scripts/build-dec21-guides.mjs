import fs from 'node:fs';
const input=process.argv[2] || 'content/dec21-buying-guides.json';
const date=process.argv[3] || '2026-12-21';
if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('Expected a publication date in YYYY-MM-DD format.');
const guides=JSON.parse(fs.readFileSync(input,'utf8'));
const origin='https://luvieindustry.com';
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let sitemap=fs.readFileSync('sitemap.xml','utf8');
for(const g of [...guides].sort((a,b)=>b.slug.localeCompare(a.slug,'en'))){
 const route='/'+g.prefix+'articles/field-guides/'+g.slug+'.html';
 const archive='/'+g.prefix+'articles/';
 const product='/'+g.prefix+'products/'+g.product+'.html';
 const image='/assets/articles/'+g.slug+'.webp';
 const url=origin+route;
 if(!fs.existsSync(image.slice(1))) throw new Error(image);
 const schema={'@context':'https://schema.org','@type':'Article',headline:g.title,description:g.desc,inLanguage:g.lang,datePublished:date,dateModified:date,image:origin+image,mainEntityOfPage:url,author:{'@type':'Organization',name:'Luvie Industry'},publisher:{'@type':'Organization',name:'Luvie Industry'}};
 const title=escape(g.title), desc=escape(g.desc), alt=escape(g.art);
 const quote='/'+g.prefix+'?inquiry=1&amp;from='+encodeURIComponent(route);
 const html=`<!doctype html>
<html lang="${g.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | Luvie</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}"><meta property="og:type" content="article"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin+image}"><meta property="article:published_time" content="${date}"><link rel="stylesheet" href="/assets/daily-guides.css"><link rel="stylesheet" href="/assets/comparison-guides.css"><link rel="icon" href="/assets/brand/favicon-32.png"><script async src="https://www.googletagmanager.com/gtag/js?id=G-VCLMP6Q5KJ"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-VCLMP6Q5KJ');</script><script type="application/ld+json">${JSON.stringify(schema)}</script></head>
<body><header class="site-header"><div class="wrap nav"><a class="brand" href="/${g.prefix}">LUVIE INDUSTRY</a><a href="${archive}">${g.resources}</a><a class="contact" href="https://wa.me/8619005833027" data-contact-method="whatsapp">WhatsApp</a></div></header><main class="wrap"><article><nav class="breadcrumbs"><a href="${archive}">${g.resources}</a> / <a href="${product}">${escape(g.label)}</a></nav><p class="eyebrow">Luvie Industry · <time datetime="${date}">${date}</time></p><h1>${title}</h1><p class="lead">${escape(g.intro)}</p><figure><img src="${image}" width="1200" height="750" alt="${alt}" fetchpriority="high"></figure>
${g.sections.map(([h,p])=>`<section class="data-comparison"><h2>${escape(h)}</h2><p>${escape(p)}</p></section>`).join('\n')}
<section class="answer luvie-cta"><h2>${escape(g.cta)}</h2><p>${{en:'Luvie Industry, EST. 1998 — wholesale supplier in China. Message us on WhatsApp for current specifications and free samples; we reply within 24 hours. Test reports available on request.',es:'Luvie Industry, desde 1998 — proveedor mayorista en China. Escríbanos por WhatsApp para especificaciones y muestras gratis; respondemos en 24 horas. Informes de ensayo a pedido.','pt-BR':'Luvie Industry, desde 1998 — fornecedor atacadista na China. Fale no WhatsApp para especificações e amostras grátis; respondemos em 24 horas. Relatórios de teste mediante solicitação.',ar:'Luvie Industry منذ 1998 — مورّد جملة في الصين. راسلنا عبر واتساب للمواصفات والعينات المجانية؛ نرد خلال 24 ساعة. تقارير الاختبار عند الطلب.'}[g.lang]||''}</p><p><a href="https://wa.me/8619005833027?text=${encodeURIComponent('Hello Luvie, please send wholesale details and free sample options for '+g.label)}" data-contact-method="whatsapp">WhatsApp ↗</a> · <a href="${product}">${escape(g.label)} ↗</a> · <a href="${quote}">${escape(g.cta)} ↗</a></p></section><footer><p><a href="${product}">${escape(g.label)}</a></p><p><a href="${escape(g.source)}">${escape(g.citation)}</a></p></footer></article></main><script src="/assets/guide-conversion.js" defer></script></body></html>`;
 fs.writeFileSync(route.slice(1),html);
 const add=(file,marker,value)=>{
   const before=fs.readFileSync(file,'utf8');
   if(before.includes('href="'+route+'"'))return;
   if(!before.includes(marker))throw new Error(file+' '+marker);
   fs.writeFileSync(file,before.replace(marker,value+marker));
 };
 const archiveFile=archive.slice(1)+'index.html';
 const archiveHtml=fs.readFileSync(archiveFile,'utf8');
 const archiveMarker=archiveHtml.match(/<!-- dec\d+-cards:start -->/)?.[0];
 if(!archiveMarker) throw new Error('Missing recent article block in '+archiveFile);
 add(archiveFile,archiveMarker,`<!-- dec21-cards:start --><a class="article-card" href="${route}"><img src="${image}" alt="${alt}" loading="lazy"><div><span>${date}</span><h2>${title}</h2><p>${desc}</p></div></a><!-- dec21-cards:end -->\n`);
 const home=g.prefix+'index.html', homeContent=fs.readFileSync(home,'utf8');
 const grid='<div class="latest-guides-grid">';
 if(!homeContent.includes(grid))throw new Error(home);
 if(!homeContent.includes('href="'+route+'"')){
   const updated=homeContent.replace(grid,grid+`<a class="latest-guide" href="${route}"><img alt="" height="92" loading="lazy" src="${image}" width="82"><div><time datetime="${date}">${date}</time><h3>${title}</h3></div></a>`);
   let cardCount=0;
   fs.writeFileSync(home,updated.replace(/<a class="latest-guide"[^>]*>[\s\S]*?<\/a>/g,card=>++cardCount<=3?card:''));
 }
 if(!sitemap.includes('<loc>'+url+'</loc>'))sitemap=sitemap.replace('</urlset>',`<url><loc>${url}</loc><lastmod>${date}</lastmod></url>\n</urlset>`);
}
fs.writeFileSync('sitemap.xml',sitemap);
