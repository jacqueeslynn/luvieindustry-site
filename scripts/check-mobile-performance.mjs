// PSI first; a clearly labelled local Lighthouse report if its API is unavailable.
// Optional PAGESPEED_API_KEY is read only from the environment, never persisted.
import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
const [url='https://luvieindustry.com/',output='/tmp/luvie-performance']=process.argv.slice(2);
if(!/^https?:\/\//.test(url))throw Error('Expected HTTP(S) URL');
fs.mkdirSync(output,{recursive:true});
const endpoint=new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
endpoint.searchParams.set('url',url);endpoint.searchParams.set('strategy','mobile');endpoint.searchParams.set('category','performance');
if(process.env.PAGESPEED_API_KEY)endpoint.searchParams.set('key',process.env.PAGESPEED_API_KEY);
let source='pagespeed-insights',reason=null,report;
try{
 const response=await fetch(endpoint,{signal:AbortSignal.timeout(90000)});
 const result=await response.json();
 if(!response.ok||!result.lighthouseResult)throw Error(`PSI HTTP ${response.status}; ${result.error?.status||'missing Lighthouse result'}`);
 report=result.lighthouseResult;
}catch(error){
 reason=error.name==='TimeoutError'?'PSI request timed out':error.message.replaceAll(process.env.PAGESPEED_API_KEY||'__NO_KEY__','[redacted]');
 source='local-lighthouse';
 console.log(`${reason}. Running local Lighthouse; not a PSI field result.`);
 const file=path.resolve(output,'lighthouse.json');
 const run=spawnSync('npx',['--yes','lighthouse@13.6.0',url,'--only-categories=performance','--chrome-flags=--headless --no-sandbox','--output=json',`--output-path=${file}`,'--quiet'],{stdio:'inherit',timeout:180000});
 if(run.status!==0)throw Error('Local Lighthouse failed; no successful measurement recorded');
 report=JSON.parse(fs.readFileSync(file));
}
if(report.runtimeError)throw Error(report.runtimeError.message);
fs.writeFileSync(path.join(output,'lighthouse.json'),JSON.stringify(report,null,2));
const summary={url,source,fallbackReason:reason,timestamp:new Date().toISOString(),lighthouseVersion:report.lighthouseVersion,score:report.categories.performance.score,metrics:Object.fromEntries(['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift','speed-index'].map(k=>[k,report.audits[k].numericValue])),fieldDataVerified:false};
fs.writeFileSync(path.join(output,'summary.json'),JSON.stringify(summary,null,2));console.log(summary);
