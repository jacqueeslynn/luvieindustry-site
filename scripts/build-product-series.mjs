import { featuredWallProducts, featuredWallDetails } from '../content/featured-wall-products.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {families,locales,labels} from '../content/product-series.mjs';
import {refreshProductGuides} from './refresh-product-guides.mjs';
import {applyProductPhotos} from './product-photo-gallery.mjs';
import {applyCatalogPreviews} from './product-catalog-previews.mjs';
import {buildPolycarbonate} from './build-polycarbonate.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const base='https://luvieindustry.com';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const prefix=l=>l==='en'?'':'/'+l;
const href=(l,route)=>prefix(l)+route;
const put=(route,h)=>{const file=path.join(root,route);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,h);};
const wa=(l,name,url)=>`https://wa.me/8619005833027?text=${encodeURIComponent(labels[l].message+' '+name+'\n'+base+url)}`;
const icon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 2 17.7L.5 23.5l6-1.5A11.8 11.8 0 0 0 20.5 3.5ZM12 21a9 9 0 0 1-4.6-1.3l-.4-.2-3.5.9.9-3.4-.2-.4A9 9 0 1 1 12 21Zm5-6.8c-.3-.1-1.7-.8-2-.9-.2-.1-.4-.1-.6.2l-.9 1c-.2.2-.3.2-.6.1a7.4 7.4 0 0 1-3.6-3.2c-.2-.3 0-.4.1-.6l.6-.7c.1-.2.2-.4.1-.6l-.9-2c-.2-.5-.5-.5-.7-.5H8c-.2 0-.5.1-.7.3-.7.7-1 1.5-1 2.4 0 1.4 1 2.8 1.2 3 .1.2 2 3.2 5 4.4 1.9.8 2.7.8 3.7.6.6-.1 1.7-.7 2-1.4.2-.6.2-1.2.2-1.3-.1-.2-.3-.3-.5-.4Z"/></svg>';
const direct=(l,name,url)=>`<!-- direct-wa:start --><a class="direct-wa" href="${esc(wa(l,name,url))}" aria-label="WhatsApp: +86 19005833027">${icon}<span>WhatsApp</span></a><!-- direct-wa:end -->`;
const menu=l=>`<details class="series-menu"><summary>${labels[l].series}</summary><div class="series-menu-panel"><a href="${href(l,'/products/')}">${labels[l].series} ↗</a>${families.map(f=>`<a href="${href(l,`/products/${f.id}.html`)}">${f.name[l]}</a>`).join('')}</div></details>`;
const assets='<link rel="stylesheet" href="/assets/product-series.css"><script src="/assets/product-series.js" defer></script>';
const alternatives=route=>locales.map(l=>`<link rel="alternate" hreflang="${l==='pt-br'?'pt-BR':l}" href="${base+href(l,route)}">`).join('');
const switcher=(l,route)=>`<nav class="language-links" aria-label="${labels[l].series}">${locales.map((x,i)=>`<a href="${href(x,route)}" lang="${x==='pt-br'?'pt-BR':x}"${l===x?' aria-current="page"':''}>${['English','Español','Português','العربية'][i]}</a>`).join('')}</nav>`;
const actions=(l,f,c,route)=>`<div class="series-actions"><a class="series-action" href="${esc(wa(l,c?c.name[l]:f.name[l],href(l,route)))}">WhatsApp</a><a class="series-action" href="${prefix(l)}/?inquiry=1&amp;from=${encodeURIComponent(href(l,route))}">${labels[l].quote}</a>${f.catalog?`<a class="series-action" href="/assets/catalogs/${f.catalog}${c?'#page='+parseInt(c.page):''}">${labels[l].catalog}</a>`:''}</div>`;
const card=(l,f,c)=>`<a class="series-card" href="${href(l,c?`/products/${f.id}/${c.slug}.html`:`/products/${f.id}.html`)}">${!c?`<img src="/assets/catalogs/covers/${f.cover}" alt="${esc(f.name[l])}" width="320" height="213" loading="lazy">`:(c.cover?`<img src="/assets/catalogs/covers/${c.cover}" alt="${esc(c.name[l])}" width="320" height="213" loading="lazy">`:'')}<span class="series-kicker">${c?esc(c.ref):labels[l].series}</span><h3>${c?c.name[l]:f.name[l]} ↗</h3><p>${c?c.copy[l]:labels[l].browse}</p></a>`;
const crumbs=(l,f,c)=>`<nav class="series-crumbs" aria-label="${labels[l].series}"><a href="${prefix(l)}/">${labels[l].home}</a> / <a href="${href(l,'/products/')}">${labels[l].series}</a>${f?` / <a href="${href(l,`/products/${f.id}.html`)}">${f.name[l]}</a>`:''}${c?' / <span>'+c.name[l]+'</span>':''}</nav>`;
const seriesSocials=`<p class="series-social"><a href="https://www.facebook.com/profile.php?id=61590545168005" target="_blank" rel="noopener noreferrer">Facebook</a> · <a href="https://www.instagram.com/luvie_industry/" target="_blank" rel="noopener noreferrer">Instagram</a> · <a href="https://www.youtube.com/@LuvieIndustry" target="_blank" rel="noopener noreferrer">YouTube</a></p>`;
function page(l,route,title,description,body,f,c,image){const url=base+href(l,route),trail=[['Luvie Industry',prefix(l)+'/'],[labels[l].series,href(l,'/products/')]];if(f)trail.push([f.name[l],href(l,`/products/${f.id}.html`)]);if(c)trail.push([c.name[l],href(l,route)]);return `<!DOCTYPE html><html lang="${l==='pt-br'?'pt-BR':l}"${l==='ar'?' dir="rtl"':''}><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | Luvie Industry</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index, follow, max-image-preview:large"><link rel="canonical" href="${url}">${alternatives(route)}<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${base}${image || ('/assets/catalogs/covers/'+(c?.cover||f?.cover||'wpc-collection-2026.jpg'))}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/assets/brand/favicon-32.png">${assets}<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@graph':[{'@type':'CollectionPage',name:title,url},{'@type':'BreadcrumbList',itemListElement:trail.map(([name,u],i)=>({'@type':'ListItem',position:i+1,name,item:base+u}))}]})}</script></head><body class="series-body"><div class="series-shell"><header class="series-head"><a href="${prefix(l)}/">LUVIE INDUSTRY</a><nav>${menu(l)}<a href="${prefix(l)}/articles/">${labels[l].guides}</a></nav></header>${switcher(l,route)}${crumbs(l,f,c)}<main>${body}</main><footer><p>${labels[l].contact}</p><a href="mailto:globalsales@luvieindustry.com">globalsales@luvieindustry.com</a> · <a href="https://wa.me/8619005833027" dir="ltr">+86 19005833027</a>${seriesSocials}</footer></div>${direct(l,title,href(l,route))}</body></html>`;}
const newRoutes=[];
for (const l of locales) {
  for (const detail of featuredWallDetails(l)) {
    const {route, title, description, body, image} = detail;
    const hub = fs.readFileSync(path.join(root,href(l,'/products/index.html')),'utf8');
    const analytics = [...hub.matchAll(/<script\b[^>]*>[\s\S]*?<\/script>/g)]
      .map(match => match[0]).filter(tag => !tag.includes('application/ld+json') &&
        /G-VCLMP6Q5KJ|1331142262420820/.test(tag)).join('');
    put(href(l,route),page(l,route,title,description,body,null,null,image).replace('</head>',analytics+'<link rel="stylesheet" href="/assets/inquiry-path.css"></head>'));
    newRoutes.push(href(l,route));
  }
}
if (process.argv.includes('--featured-wall-only')) {
  for (const l of locales) {
    const file=path.join(root,href(l,'/products/index.html'));
    const html=fs.readFileSync(file,'utf8');
    const block=/<!-- featured-wall-products:start -->[\s\S]*?<!-- featured-wall-products:end -->/;
    if (!block.test(html)) throw Error('Missing featured wall products on '+file);
    fs.writeFileSync(file,html.replace(block,featuredWallProducts(l)));
  }
  const file=path.join(root,'sitemap.xml');
  let xml=fs.readFileSync(file,'utf8');
  for (const route of newRoutes) {
    if (!xml.includes('<loc>'+base+route+'</loc>')) {
      xml=xml.replace('</urlset>', '<url><loc>'+base+route+'</loc></url>\n</urlset>');
    }
  }
  fs.writeFileSync(file,xml);
  process.exit(0);
}

for(const l of locales){const ui=labels[l];
 const hub='/products/';put(href(l,hub)+'index.html',page(l,hub,ui.series,ui.lead,`<section class="series-hero"><div><span class="series-kicker">LUVIE / ${ui.series}</span><h1>${ui.intro}</h1><p>${ui.lead}</p></div><figure><img src="/assets/quote-product-images/image6.jpeg" width="500" height="340" alt="WPC"><figcaption>${ui.selection}</figcaption></figure></section><div class="series-grid">${families.map(f=>card(l,f)).join('')}</div>${featuredWallProducts(l)}<!-- product-guides:start --><!-- product-guides:end -->`));newRoutes.push(href(l,hub));
 for(const f of families){const route=`/products/${f.id}.html`,file=path.join(root,href(l,route));const block=`<!-- product-series:start --><section class="series-section series-family-block"><h2>${ui.selection}</h2><div class="series-grid">${f.children.map(c=>card(l,f,c)).join('')}</div></section><!-- product-series:end -->`;
  if(!fs.existsSync(file)||f.intro){const intro=f.intro?.[l]||ui.note;const cap=f.catalog?ui.image:ui.previewNoPdf;put(href(l,route),page(l,route,f.name[l],intro,`<section class="series-hero"><div><span class="series-kicker">${ui.series}</span><h1>${f.name[l]}</h1><p>${intro}</p>${actions(l,f,null,route)}</div><figure><img src="/assets/catalogs/covers/${f.cover}" width="500" height="333" alt="${f.name[l]}"><figcaption>${cap}</figcaption></figure></section>${block}<section class="series-note"><h2>${ui.check}</h2><p>${ui.note}</p></section><!-- product-guides:start --><!-- product-guides:end -->`,f));newRoutes.push(href(l,route));}
  else{let h=fs.readFileSync(file,'utf8');h=h.replace(/<!-- product-series:start -->[\s\S]*?<!-- product-series:end -->/,'');h=h.replace(/(<main\b[^>]*>)/,`$1${block}`);if(!h.includes('/assets/product-series.css'))h=h.replace('</head>',assets+'</head>');h=h.replace(/<!-- direct-wa:start -->[\s\S]*?<!-- direct-wa:end -->/,'');h=h.replace('</body>',direct(l,f.name[l],href(l,route))+'</body>');if(!h.includes('series-product-nav'))h=h.replace('</header>',`<nav class="container series-product-nav"><a href="${href(l,'/products/')}">← ${ui.series}</a></nav></header>`);fs.writeFileSync(file,h);}
  for(const c of f.children){const r=`/products/${f.id}/${c.slug}.html`;const cap=f.catalog?ui.image:ui.previewNoPdf;const imgCover=c.cover||f.cover;put(href(l,r),page(l,r,c.name[l],c.copy[l],`<section class="series-hero"><div><span class="series-kicker">${f.name[l]}</span><h1>${c.name[l]}</h1><p>${c.copy[l]}</p>${actions(l,f,c,r)}</div><figure><img src="/assets/catalogs/covers/${imgCover}" width="500" height="333" alt="${esc(c.name[l])}"><figcaption>${cap}</figcaption></figure></section><section class="series-section"><h2>${ui.spec}</h2><p class="series-spec" dir="ltr">${esc(c.ref)}</p>${f.catalog?`<a href="/assets/catalogs/${f.catalog}#page=${parseInt(c.page)}">${ui.source}: ${c.page} · PDF</a>`:''}</section><section class="series-note"><h2>${ui.check}</h2><p>${ui.note}</p></section><section class="series-section"><h2>${ui.related}</h2><div class="series-grid">${f.children.filter(x=>x!==c).map(x=>card(l,f,x)).join('')}${card(l,f)}</div></section><!-- product-guides:start --><!-- product-guides:end -->`,f,c));newRoutes.push(href(l,r));}
 }
 const home=path.join(root,prefix(l),'index.html');let h=fs.readFileSync(home,'utf8');if(!h.includes('/assets/product-series.css'))h=h.replace('</head>',assets+'</head>');
 h=h.replace(/<a\b[^>]*data-meta-click="Product Series"[^>]*>[\s\S]*?<\/a>/,menu(l));
 // Localized builds may translate the data label: target only the navigation link, not section actions.
 h=h.replace(/<nav[^>]*class="nav-links"[^>]*>[\s\S]*?<\/nav>/,nav=>nav.replace(/<a\b[^>]*data-view-target="systems"[^>]*>[\s\S]*?<\/a>/,menu(l)));
 let seenMenu=false;h=h.replace(/<details class="series-menu">[\s\S]*?<\/details>/g,m=>seenMenu?`<a class="button" href="${href(l,'/products/')}">${ui.browse}</a>`:(seenMenu=true,m));
 h=h.replace(/<!-- direct-wa:start -->[\s\S]*?<!-- direct-wa:end -->/,'').replace('</body>',direct(l,'Luvie Industry',prefix(l)+'/')+'</body>');
 h=h.replace(/(<button\b[^>]*id="quickInquiryBtn"[^>]*>)[\s\S]*?(<\/button>)/,`$1<span>${ui.quote}</span>$2`);
 h=h.replace(/(<section[^>]*id="systems"[^>]*>)/,`$1<!-- series-hub-link:start --><div class="container series-actions"><a class="series-action" href="${href(l,'/products/')}">${ui.browse} ↗</a></div><!-- series-hub-link:end -->`);
 // Avoid duplicated injected links on rerun.
 const all=h.match(/<!-- series-hub-link:start -->[\s\S]*?<!-- series-hub-link:end -->/g)||[];if(all.length>1){let seen=false;h=h.replace(/<!-- series-hub-link:start -->[\s\S]*?<!-- series-hub-link:end -->/g,m=>seen?'':(seen=true,m));}
 const heroNotes={en:['Explore six material families','Explore our product families'],es:['Explore seis familias de materiales','Explore nuestras familias de productos'],'pt-br':['Explore seis famílias de materiais','Explore nossas famílias de produtos'],ar:['استكشف ست فئات من المواد','استكشف مجموعات منتجاتنا']};h=h.replace(...heroNotes[l]);
 h=h.replace(/<!-- added-family-cards:start -->[\s\S]*?<!-- added-family-cards:end -->/,'');
 h=h.replace('<div class="systems-grid">',`<div class="systems-grid"><!-- added-family-cards:start -->${families.filter(f=>f.intro).map(f=>`<article class="system-card"><div class="system-image"><img src="/assets/catalogs/covers/${f.cover}" alt="${f.name[l]}" width="800" height="533" loading="lazy"></div><h3>${f.name[l]}</h3><p>${f.intro[l]}</p><a href="${href(l,`/products/${f.id}.html`)}">${ui.browse} ↗</a></article>`).join('')}<!-- added-family-cards:end -->`);
 h=h.replace(/(<section[^>]*id="systems"[^>]*>[\s\S]*?<div class="section-head">[\s\S]*?<h2>)[\s\S]*?(<\/h2>)/,`$1${ui.series}$2`);
 fs.writeFileSync(home,h);
}
// Retain the existing site's analytics without treating contact clicks as submitted leads.
const baseline=fs.readFileSync(path.join(root,'products/pvc-wall-panels.html'),'utf8');
const analytics=baseline.match(/<script>!function\(f,b,e,v,n,t,s\)[\s\S]*?gtag\('config','G-VCLMP6Q5KJ'\);<\/script>/)?.[0];
if(!analytics)throw Error('Existing analytics block not found');
for(const l of locales){
 const archive=path.join(root,prefix(l),'articles/index.html');let a=fs.readFileSync(archive,'utf8');
 const links=`<!-- product-series-nav:start --><nav class="series-product-nav"><a href="${href(l,'/products/')}">${labels[l].series}</a> · ${[...families.map(f=>`<a href="${href(l,`/products/${f.id}.html`)}">${f.name[l]}</a>`),...featuredWallDetails(l).map(d=>`<a href="${href(l,d.route)}">${d.title}</a>`)].join(' · ')}</nav><!-- product-series-nav:end -->`;
 if(a.includes('<!-- product-series-nav:start -->'))a=a.replace(/<!-- product-series-nav:start -->[\s\S]*?<!-- product-series-nav:end -->/,links);else a=a.replace('</header>',links+'</header>');
 if(!a.includes('/assets/product-series.css'))a=a.replace('</head>',assets+'</head>');fs.writeFileSync(archive,a);
 for(const route of newRoutes.filter(r=>l==='en'?!/^\/(es|pt-br|ar)\//.test(r):r.startsWith('/'+l+'/'))){const file=path.join(root,route.endsWith('/')?route+'index.html':route);let h=fs.readFileSync(file,'utf8');if(!h.includes('G-VCLMP6Q5KJ'))h=h.replace('</head>',analytics+'<link rel="stylesheet" href="/assets/inquiry-path.css"></head>');
 const from=route.endsWith('/')?route+'index.html':route;
 const inquiry=`<!-- online-inquiry:start --><section class="online-inquiry"><h2>${labels[l].contact}</h2><a href="${prefix(l)}/?inquiry=1&amp;from=${encodeURIComponent(from)}">${labels[l].quote}</a></section><!-- online-inquiry:end -->`;
 if(!h.includes('<!-- online-inquiry:start -->'))h=h.replace('</main>',inquiry+'</main>');
 if(!h.includes('/assets/inquiry-path.css'))h=h.replace('</head>','<link rel="stylesheet" href="/assets/inquiry-path.css"></head>');
 fs.writeFileSync(file,h);}
 for(const f of families){if(f.intro)continue;const file=path.join(root,href(l,`/products/${f.id}.html`));let h=fs.readFileSync(file,'utf8');h=h.replace(/<div class="container crumbs">[\s\S]*?<\/div>/,`<div class="container crumbs">${crumbs(l,f)}</div>`);h=h.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,(m,j)=>{const data=JSON.parse(j);for(const item of data['@graph']||[])if(item['@type']==='BreadcrumbList')item.itemListElement=[['Luvie Industry',prefix(l)+'/'],[labels[l].series,href(l,'/products/')],[f.name[l],href(l,`/products/${f.id}.html`)]].map(([name,u],i)=>({'@type':'ListItem',position:i+1,name,item:base+u}));return `<script type="application/ld+json">${JSON.stringify(data)}</script>`;});fs.writeFileSync(file,h);}
}
let sitemap=fs.readFileSync(path.join(root,'sitemap.xml'),'utf8');for(const route of newRoutes)if(!sitemap.includes(`<loc>${base+route}</loc>`))sitemap=sitemap.replace('</urlset>',`<url><loc>${base+route}</loc></url>\n</urlset>`);fs.writeFileSync(path.join(root,'sitemap.xml'),sitemap);
fs.writeFileSync(path.join(root,'content/product-series-release.json'),JSON.stringify({date:'2026-11-10',routes:newRoutes},null,2)+'\n');
refreshProductGuides();applyProductPhotos(root);applyCatalogPreviews(root);buildPolycarbonate();console.log(`Built ${newRoutes.length} product hierarchy pages across four languages.`);
