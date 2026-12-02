import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import fs from 'node:fs';
const code=fs.readFileSync(new URL('../assets/buyer-funnel.js',import.meta.url),'utf8');
function setup(enabled=true){
 const events=[],handlers={};
 const context={URL,location:new URL('https://luvieindustry.com/es/articles/field-guides/test.html?private=ignored'),document:{documentElement:{lang:'es'},addEventListener:(k,v)=>handlers[k]=v},window:enabled?{gtag:(...args)=>events.push(args)}:{}};
 vm.runInNewContext(code,context);
 return {events,context,click:(href,dataset={})=>handlers.click({target:{closest:()=>({getAttribute:()=>href,dataset})}})};
}
test('classifies funnel stages without capturing contact text or query strings',()=>{
 const s=setup();
 s.click('/es/products/spc-flooring.html?email=private');
 s.click('/assets/catalogs/spc.pdf?private=value');
 s.click('https://wa.me/8619005833027?text=SECRET');
 s.click('mailto:globalsales@luvieindustry.com?body=SECRET');
 s.click('/es/?inquiry=1&from=SECRET');
 assert.deepEqual(s.events.map(x=>x[1]),['buyer_page_view','buyer_product_click','buyer_catalog_open','buyer_contact_click','buyer_contact_click','buyer_contact_click']);
 assert.equal(JSON.stringify(s.events).includes('SECRET'),false);
 assert.equal(JSON.stringify(s.events).includes('private'),false);
 assert.equal(s.events[1][2].target_path,'/es/products/spc-flooring.html');
 assert.equal(s.events[0][2].page_type,'guide');
});
test('does not count foreign targets or install duplicate listeners',()=>{
 const s=setup();s.click('https://other.example/products/a.html');s.click('https://wa.me/1234');
 vm.runInNewContext(code,s.context);
 assert.equal(s.events.length,1);
});
test('works without analytics and never manufactures a lead event',()=>{
 const s=setup(false);s.click('https://wa.me/8619005833027');assert.equal(s.events.length,0);
 assert.doesNotMatch(code,/generate_lead|localStorage|sessionStorage|document\.cookie/);
});
