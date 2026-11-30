import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {articles} from '../content/nov30-editorial.mjs';
const date='2026-11-30',origin='https://luvieindustry.com';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const provenance=[];
const labels={en:['Resources','Home','Quick answer','Discuss this specification','Send the project requirements on WhatsApp','View SPC flooring','SPC catalog','Email'], 'pt-BR':['Guias','Início','Resposta direta','Converse sobre a especificação','Envie os requisitos pelo WhatsApp','Conheça os pisos SPC','Catálogo SPC','E-mail'],es:['Guías','Inicio','Respuesta breve','Consulte la especificación','Envíe los requisitos por WhatsApp','Ver pisos SPC','Catálogo SPC','Correo']};
for(const a of articles){
 const path=`${a.prefix}articles/field-guides/${a.slug}.html`,asset=`assets/articles/${a.slug}.webp`,url=origin+'/'+path,l=labels[a.lang];
 if(a.family==='wpc-wall-panels'){l[5]='Conheça os painéis WPC';l[6]='Catálogo WPC';}
 const source=a.sourceImage;
 execFileSync('/opt/homebrew/bin/cwebp',['-quiet','-q','86',source,'-o',asset]);
 const schema={'@context':'https://schema.org','@type':'Article',headline:a.title,description:a.description,inLanguage:a.lang,datePublished:date,dateModified:date,image:origin+'/'+asset,mainEntityOfPage:url,author:{'@type':'Organization',name:'Luvie Industry'},publisher:{'@type':'Organization',name:'Luvie Industry'}};
 const html=`<!doctype html><html lang="${a.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(a.title)} | Luvie</title><meta name="description" content="${esc(a.description)}"><link rel="canonical" href="${url}"><meta name="robots" content="index, follow, max-image-preview:large"><meta property="og:type" content="article"><meta property="og:title" content="${esc(a.title)}"><meta property="og:description" content="${esc(a.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/${asset}"><meta property="article:published_time" content="${date}"><link rel="stylesheet" href="/assets/daily-guides.css"><link rel="stylesheet" href="/assets/comparison-guides.css"><link rel="icon" href="/assets/brand/favicon-32.png"><script async src="https://www.googletagmanager.com/gtag/js?id=G-VCLMP6Q5KJ"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','G-VCLMP6Q5KJ');</script><script type="application/ld+json">${JSON.stringify(schema)}</script></head><body><header class="site-header"><div class="wrap nav"><a class="brand" href="/${a.prefix}">LUVIE INDUSTRY</a><a href="/${a.prefix}articles/">${l[0]}</a><a class="contact" data-contact-method="whatsapp" href="https://wa.me/8619005833027">WhatsApp</a></div></header><main class="wrap"><article><nav class="breadcrumbs"><a href="/${a.prefix}">${l[1]}</a> / <a href="/${a.prefix}articles/">${l[0]}</a> / ${a.family==='wpc-wall-panels'?'WPC':'SPC'}</nav><p class="eyebrow">Luvie Industry · ${date}</p><h1>${esc(a.title)}</h1><p class="lead">${a.intro}</p><figure><img src="/${asset}" alt="${esc(a.alt)}" width="1536" height="1024" fetchpriority="high"></figure><aside class="answer"><h2>${l[2]}</h2><p>${a.answer}</p></aside>${a.sections.map(([h,b])=>`<section><h2>${h}</h2>${b}</section>`).join('\n')}<section class="answer"><h2>${l[3]}</h2><p><a data-contact-method="whatsapp" href="https://wa.me/8619005833027?text=${encodeURIComponent(a.title)}">${l[4]}</a> · <a href="mailto:globalsales@luvieindustry.com">${l[7]}</a></p></section><footer><a href="/${a.prefix}products/${a.family}.html">${l[5]}</a> · <a href="/assets/catalogs/${a.family==='wpc-wall-panels'?'wpc-collection-2026.pdf':'spc-flooring-catalog.pdf'}">${l[6]}</a> · <a href="/${a.prefix}articles/">${l[0]}</a></footer></article></main></body></html>`;
 const tableHint={en:'Scroll horizontally to compare all columns.', 'pt-BR':'Deslize a tabela para comparar todas as colunas.',es:'Deslice la tabla para comparar todas las columnas.'}[a.lang];
 fs.writeFileSync(path,html.replace('https://cdn2.quick-step.com/-/media/imported%20assets/flooring/6/9/f/qsfloorheatinglmpenpdf2189.ashx?hash=B46D706705FC435B481FEEE364367838&amp;rev=785e7ea630c34143a644e73ef0f1230a','https://www.quick-step.com.au/-/media/Imported%20Assets/Flooring/6/9/F/QSFloorheatingLMPENpdf2189.ashx?filename=Floor+heating+Quick-Step+laminate+-+LMP.pdf&amp;rev=697e3797eab94685b4b004452674718a&amp;type=original').replace('Três informações que não devem ocupar a mesma coluna','Informações que não devem ocupar a mesma coluna').replaceAll('<section><h2>','<section class="data-comparison"><h2>').replaceAll('<div class="comparison-scroll"',`<p class="table-scroll-hint">${tableHint}</p><div class="comparison-scroll"`).replace(/<thead>([\s\S]*?)<\/thead>/g,m=>m.replaceAll('<th>','<th scope="col">')).replaceAll('<tr><th>','<tr><th scope="row">'));
 const index=`${a.prefix}articles/index.html`;
 let archive=fs.readFileSync(index,'utf8');
const card=`<!-- nov30-cards:start --><a class="article-card" href="/${path}"><img src="/${asset}" alt="${esc(a.alt)}" loading="lazy"><div><span>${date}</span><h2>${esc(a.title)}</h2><p>${a.description}</p></div></a><!-- nov30-cards:end -->\n`;
 archive=archive.replace(/<!-- nov30-cards:start -->[\s\S]*?<!-- nov30-cards:end -->\s*/g,'');
 if(!archive.includes('<!-- nov29-cards:start -->'))throw Error('archive marker missing');
 fs.writeFileSync(index,archive.replace('<!-- nov29-cards:start -->',card+'<!-- nov29-cards:start -->'));
 const product=`${a.prefix}products/${a.family}.html`;let p=fs.readFileSync(product,'utf8');
 const li=`<li><a href="/${path}">${esc(a.title)}</a></li>`;
 if(!p.includes(`href="/${path}"`))p=p.replace('<ul class="series-reading">','<ul class="series-reading">'+li);
 fs.writeFileSync(product,p);
 provenance.push({article:path,asset,sourceImage:source,generator:'OpenAI imagegen',created:date,usage:'Original generated editorial material illustration; not a real project or test result',status:'draft'});
}
let sitemap=fs.readFileSync('sitemap.xml','utf8');for(const a of articles){const url=`${origin}/${a.prefix}articles/field-guides/${a.slug}.html`;if(!sitemap.includes(`<loc>${url}</loc>`))sitemap=sitemap.replace('</urlset>',`  <url><loc>${url}</loc><lastmod>${date}</lastmod></url>\n</urlset>`);}fs.writeFileSync('sitemap.xml',sitemap);
fs.writeFileSync('content/release-20261130.json',JSON.stringify({date,languageQuota:{en:1,'pt-BR':1,es:1},articles:provenance},null,2)+'\n');
console.log(provenance);



