import fs from 'node:fs';
import {article as pt} from '../content/dec30-pt.mjs';
import {article as es} from '../content/dec30-es.mjs';

const date='2026-12-30', origin='https://luvieindustry.com';
const guides=[
 {...pt,resource:'Guias',label:'Pisos SPC',citation:'Brastemp · orientações de instalação por modelo',source:'https://www.brastemp.com.br/atendimento/perguntas-frequentes/como-instalar-minha-lava-loucas'},
 {...es,resource:'Guías',label:'Pisos SPC',citation:'Quick-Step · instalación de pisos vinílicos y perfiles',source:'https://int.quick-step.com/en/vinyl/installation'}
];
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
let sitemap=fs.readFileSync('sitemap.xml','utf8');
for(const g of guides){
 const route=`${g.prefix}articles/field-guides/${g.slug}.html`, asset=g.sourceImage, product=`${g.prefix}products/${g.family}.html`;
 if(!fs.existsSync(asset))throw Error('Missing original illustration '+asset);
 const url=origin+'/'+route;
 const schema={'@context':'https://schema.org','@type':'Article',headline:g.title,description:g.description,inLanguage:g.lang,datePublished:date,dateModified:date,image:origin+'/'+asset,mainEntityOfPage:url,author:{'@type':'Organization',name:'Luvie Industry'},publisher:{'@type':'Organization',name:'Luvie Industry'}};
 const intro=esc(g.intro), answer=esc(g.answer);
 const hint=g.lang==='es'?'Deslice la tabla para comparar todas las columnas.':'Deslize a tabela para comparar todas as colunas.';
 const html=`<!doctype html><html lang="${g.lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(g.title)} | Luvie</title><meta name="description" content="${esc(g.description)}"><link rel="canonical" href="${url}"><meta name="robots" content="index, follow, max-image-preview:large"><meta property="og:type" content="article"><meta property="og:title" content="${esc(g.title)}"><meta property="og:description" content="${esc(g.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${origin}/${asset}"><meta property="article:published_time" content="${date}"><link rel="stylesheet" href="/assets/daily-guides.css"><link rel="stylesheet" href="/assets/comparison-guides.css"><link rel="icon" href="/assets/brand/favicon-32.png"><script type="application/ld+json">${JSON.stringify(schema)}</script></head><body><header class="site-header"><div class="wrap nav"><a class="brand" href="/${g.prefix}">LUVIE INDUSTRY</a><a href="/${g.prefix}articles/">${g.resource}</a><a class="contact" href="https://wa.me/8619005833027" data-contact-method="whatsapp">WhatsApp</a></div></header><main class="wrap"><article><nav class="breadcrumbs"><a href="/${g.prefix}articles/">${g.resource}</a> / <a href="/${product}">${esc(g.label)}</a></nav><p class="eyebrow">Luvie Industry · <time datetime="${date}">${date}</time></p><h1>${esc(g.title)}</h1><p class="lead">${intro}</p><figure><img src="/${asset}" width="1200" height="750" alt="${esc(g.alt)}" fetchpriority="high"></figure><aside class="answer"><h2>${g.lang==='es'?'Respuesta breve':'Resposta direta'}</h2><p>${answer}</p></aside>${g.sections.map(([h,p])=>`<section class="data-comparison"><h2>${esc(h)}</h2>${p}</section>`).join('')}<section class="answer"><h2>${g.lang==='es'?'Solicite una cotización verificable':'Peça uma cotação verificável'}</h2><p><a href="https://wa.me/8619005833027?text=${encodeURIComponent(g.title)}" data-contact-method="whatsapp">WhatsApp ↗</a> · <a href="mailto:globalsales@luvieindustry.com">E-mail ↗</a></p></section><footer><p><a href="/${product}">${esc(g.label)}</a></p><p><a href="${g.source}">${esc(g.citation)}</a></p><p><a href="/${g.prefix}articles/">${g.resource}</a></p></footer></article></main></body></html>`;
 fs.writeFileSync(route,html.replace(/<thead>([\s\S]*?)<\/thead>/g,m=>m.replaceAll('<th>','<th scope="col">')).replace('<div class="comparison-scroll"',`<p class="table-scroll-hint">${hint}</p><div class="comparison-scroll" role="region" aria-label="${hint}"`));
 const archive=`${g.prefix}articles/index.html`;let ah=fs.readFileSync(archive,'utf8');
 const marker=ah.match(/<!-- dec\d+-cards:start -->/)?.[0];if(!marker)throw Error('Missing archive marker '+archive);
 const card=`<!-- dec30-cards:start --><a class="article-card" href="/${route}"><img src="/${asset}" alt="${esc(g.alt)}" loading="lazy"><div><span>${date}</span><h2>${esc(g.title)}</h2><p>${esc(g.description)}</p></div></a><!-- dec30-cards:end -->\n`;
 if(!ah.includes('href="/'+route+'"'))ah=ah.replace(marker,card+marker);fs.writeFileSync(archive,ah);
 const ph=fs.readFileSync(product,'utf8');const item=`<li><a href="/${route}">${esc(g.title)}</a></li>`;
 const ul=ph.indexOf('<ul class="series-reading">');if(ul<0)throw Error('Missing product guide list '+product);
 if(!ph.includes('href="/'+route+'"'))fs.writeFileSync(product,ph.replace('<ul class="series-reading">','<ul class="series-reading">'+item));
 const homeFile=`${g.prefix}index.html`;let home=fs.readFileSync(homeFile,'utf8');
 const latest=home.match(/<!--latest-guides:start-->([\s\S]*?)<!--latest-guides:end-->/);
 if(!latest)throw Error('Missing homepage latest-guide block '+homeFile);
 const old=[...latest[1].matchAll(/<a class="latest-guide"[^>]*>[\s\S]*?<\/a>/g)].map(m=>m[0]).filter(card=>!card.includes('href="/'+route+'"')).slice(0,2);
 const homepageCard=`<a class="latest-guide" href="/${route}"><img src="/${asset}" alt="" loading="lazy" width="82" height="92"><div><time datetime="${date}">${date}</time><h3>${esc(g.title)}</h3></div></a>`;
 home=home.replace(latest[0],`<!--latest-guides:start--><div class="latest-guides-grid">${[homepageCard,...old].join('')}</div><!--latest-guides:end-->`);
 fs.writeFileSync(homeFile,home);
 if(!sitemap.includes('<loc>'+url+'</loc>'))sitemap=sitemap.replace('</urlset>',`<url><loc>${url}</loc><lastmod>${date}</lastmod></url>\n</urlset>`);
}
fs.writeFileSync('sitemap.xml',sitemap);
console.log(guides.map(g=>origin+'/'+g.prefix+'articles/field-guides/'+g.slug+'.html').join('\n'));
