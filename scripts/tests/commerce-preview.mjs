// Preview branch only, never part of production build. Test static output without live APIs.
import {execFileSync} from 'node:child_process';
import {mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createRequire} from 'node:module';
import {preview} from 'vite';
if(process.env.VERCEL_ENV!=='preview') process.exit(0);
const scratch=mkdtempSync(join(tmpdir(),'ssc-responsive-'));
execFileSync('npm',['install','--ignore-scripts','--no-audit','--no-fund','--no-save','--prefix',scratch,'playwright-core@1.49.1','@sparticuz/chromium@131.0.1'],{timeout:65000});
const req=createRequire(join(scratch,'runner.cjs'));
const pw=req('playwright-core');
const chromium=req('@sparticuz/chromium');
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {brotliDecompressSync} from 'node:zlib';
const bin=join(scratch,'node_modules/@sparticuz/chromium/bin');
const libs=['al2023.tar.br','al2.tar.br'].find(n=>existsSync(join(bin,n)));
if(libs) execFileSync('tar',['-xf','-','-C',scratch],{input:brotliDecompressSync(readFileSync(join(bin,libs)))});
const dirs=readdirSync(scratch,{recursive:true}).filter(name=>String(name).endsWith('libnss3.so')).map(name=>join(scratch,name,'..'));
console.log('QA library paths located',dirs.length);
const server=await preview({configFile:false,preview:{host:'127.0.0.1',port:4188,strictPort:true}});
const browser=await pw.chromium.launch({executablePath:await chromium.executablePath(),args:chromium.args,headless:true,env:{PATH:process.env.PATH,HOME:scratch,TMPDIR:tmpdir(),LD_LIBRARY_PATH:dirs.join(':'),FONTCONFIG_PATH:process.env.FONTCONFIG_PATH||'/tmp/fonts'}});
try{
 const p=await browser.newPage({hasTouch:true,serviceWorkers:'block'});
 await p.route('**/*',r=>r.request().url().startsWith('http://127.0.0.1:4188/')?r.continue():r.abort());
 const url = 'http://127.0.0.1:4188';
 const assert = (await import('node:assert/strict')).default;
 p.setDefaultTimeout(8500);
 await p.setViewportSize({width:375,height:812});
 async function goto(path){await p.goto(url+path,{waitUntil:'domcontentloaded'})}
 for(const [grade,subject,expected] of [[11,'Statistics for Economics',7],[12,'Accountancy',12]]){
   await goto('/study-material?board=CBSE&class='+grade+'&subject='+encodeURIComponent(subject));
   const links=p.locator('a.nl-open[href*="-revision/"]');
   await links.first().waitFor();assert.equal(await links.count(),expected);
   for(const path of await links.evaluateAll(nodes=>nodes.map(n=>n.getAttribute('href')))){
     assert.ok(path.startsWith('/materials/cbse/'));
     const res=await p.request.get(url+path);assert.equal((await res.body()).subarray(0,5).toString(),'%PDF-');
   }
   console.log('QA verified chapter downloads',grade,expected);
 }

 for (const path of ['/cbse-class-11-statistics-for-economics-notes','/cbse-class-12-accountancy-notes']) {
   const html=readFileSync('dist'+path+'.html','utf8');
   await p.setContent(html);
   const n=path.includes('11-')?7:12;
   assert.equal(await p.locator('article').count(),n);
   assert.equal(await p.locator('a[download]').count(),n);
   await p.locator('summary').first().click();
   assert.ok(await p.locator('details p').first().isVisible());
   for (const width of [320,375,768,1200]) {
    await p.setViewportSize({width,height:812});
    assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'overflow '+width+path);
   }
   console.log('QA verified revision layout and answer disclosure',path,n);
 }
 await p.setViewportSize({width:375,height:812});
 const tests=["/school-resource/gseb/class-11/economics/gseb-class-11-economics-chapter-1-economics-an-introduction-gujarati-notes","/school-resource/gseb/class-11/business-administration/gseb-class-11-business-administration-chapter-3-business-services-2-gujarati-notes","/school-resource/gseb/class-11/accountancy/gseb-class-11-accountancy-part-2-chapter-9-accounts-of-non-trading-concerns-gujarati-notes","/school-resource/gseb/class-12/economics/gseb-class-12-economics-chapter-1-graphs-in-economics-gujarati-notes","/school-resource/gseb/class-12/business-administration/gseb-class-12-business-administration-chapter-8-financial-management-gujarati-notes","/school-resource/gseb/class-12/statistics/gseb-class-12-statistics-part-1-chapter-3-linear-regression-gujarati-notes"];
 for(const path of tests){
   await goto(path);
   await p.locator('[data-gu-practice] summary').waitFor();
   await p.locator('[data-gu-practice] summary').click();
   await p.locator('[data-gu-practice] details[open] p').waitFor();
   assert.ok(await p.locator('a[data-medium-link]').count());
   assert.ok(!(await p.locator('meta[name=robots]').first().getAttribute('content')).includes('noindex'));
   assert.ok((await p.title()).includes('ધોરણ'));
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),'overflow '+path);
   console.log('QA checked mobile language link, answer and robots',path);
 }
 console.log('QA SEO journeys passed');
}finally{await browser.close();await server.httpServer.close()}