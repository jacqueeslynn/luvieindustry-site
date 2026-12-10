import fs from 'node:fs';
import path from 'node:path';
import {articleFiles} from './refresh-homepage-latest.mjs';
export function refreshCards(home,folder,prefix=''){
 const entries=articleFiles(folder).map(file=>{
  const html=fs.readFileSync(path.join(folder,file),'utf8');
  return {file,date:html.match(/property="article:published_time" content="([^"]+)"/)?.[1]||html.match(/content="([^"]+)" property="article:published_time"/)?.[1],title:html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1],image:html.match(/property="og:image" content="([^"]+)"/)?.[1]||html.match(/content="([^"]+)" property="og:image"/)?.[1]};
 }).filter(a=>a.date&&a.title&&a.image).sort((a,b)=>b.date.localeCompare(a.date)||a.file.localeCompare(b.file)).slice(0,3);
 if(entries.length!==3)throw Error('Expected three latest articles');
 const pattern=/<!--latest-guides:start-->[\s\S]*?<!--latest-guides:end-->/;
 if(!pattern.test(home))throw Error('Homepage latest marker missing');
 const cards='<div class="latest-guides-grid">'+entries.map(a=>`<a class="latest-guide" href="/${prefix}articles/${a.file}"><img src="${a.image.replace('https://luvieindustry.com','')}" alt="" loading="lazy" width="82" height="92"><div><time datetime="${a.date}">${a.date}</time><h3>${a.title}</h3></div></a>`).join('')+'</div>';
 return home.replace(pattern,`<!--latest-guides:start-->${cards}<!--latest-guides:end-->`);
}
