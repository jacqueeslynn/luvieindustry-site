import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {articleFiles} from './refresh-homepage-latest.mjs';
test('article inventory includes nested guides and excludes indexes',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'luvie-article-inventory-'));
 try{
  fs.mkdirSync(path.join(dir,'field-guides'));
  for(const file of ['index.html','old.html','field-guides/index.html','field-guides/new.html','note.txt'])fs.writeFileSync(path.join(dir,file),'');
  assert.deepEqual(articleFiles(dir).sort(),['field-guides/new.html','old.html']);
 }finally{fs.rmSync(dir,{recursive:true});}
});
