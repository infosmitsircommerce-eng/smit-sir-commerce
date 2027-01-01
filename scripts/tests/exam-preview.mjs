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
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 const paths=["/board-exam-2027","/board-exam-2027/cbse-class-11","/board-exam-2027/cbse-class-12","/board-exam-2027/gseb-class-11-english","/board-exam-2027/gseb-class-11-gujarati","/board-exam-2027/gseb-class-12-english","/board-exam-2027/gseb-class-12-gujarati"];
 const sitemap=readFileSync('dist/sitemap.xml','utf8');
 const pdfs=new Set(),issues=new Set();let topics=0;
 for(const path of paths) {
   assert(sitemap.includes('https://www.smitsircommerce.in'+path+'</loc>'),path+' sitemap');
   await goto(path+'.html');
   await p.locator('header h1').waitFor();
   for (const width of [320,375,768,1280]){
     await p.setViewportSize({width,height:840});
     const extra=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
     assert(extra<=1,path+' layout '+width+' extra '+extra);
   }
   const links=await p.locator('a').evaluateAll(a=>a.map(x=>x.getAttribute('href')));
   for (let link of links) {
     if(!link.startsWith('/'))continue;
     const file=link.split(/[?#]/)[0];
     if(file.endsWith('.pdf'))pdfs.add(file);
     else if(![file,file+'.html',file+'/index.html'].some(f=>existsSync('dist'+f)))issues.add(file);
   }
   if(path===paths[0]){assert.equal(await p.locator('.tile').count(),6);continue}
   await p.setViewportSize({width:360,height:820});
   topics+=await p.locator('.topic').count();
   await p.locator('#quiz fieldset').evaluateAll(fs=>fs.forEach(f=>f.querySelectorAll('input')[Number(f.dataset.key)].click()));
   await p.click('#quiz button[type=submit]');
   assert((await p.locator('#result').innerText()).includes('6 / 6'));
   assert.equal(await p.locator('.solution:visible').count(),6);
   await p.click('#quiz button[type=reset]');
   assert.equal(await p.locator('.solution:visible').count(),0);
   await p.click('#quiz button[type=submit]');
   assert((await p.locator('#result').innerText()).includes('0 / 6'));
   await p.selectOption('#subject',{index:1});
   const count=await p.locator('.topic:visible').count();assert(count>1&&count<42);
   await p.fill('#search','xxzzxx');assert.equal(await p.locator('.topic:visible').count(),0);
   await p.fill('#search','');
   await p.locator('.topic:visible details summary').first().click();
   await p.locator('.topic:visible .pick input').first().check();
   await p.selectOption('#days','7');await p.click('#make');
   assert.equal(await p.locator('#schedule p').count(),7);
   await p.reload({waitUntil:'domcontentloaded'});
   assert.equal(await p.locator('#schedule p').count(),7);
   await p.evaluate(()=>{window.print=()=>{}});
   await p.click('#printSheet');await p.emulateMedia({media:'print'});
   assert.equal(await p.locator('#test:visible').count(),0);
   assert.equal(await p.locator('#formulas:visible').count(),1);
   await p.emulateMedia({media:'screen'});await p.evaluate(()=>window.onafterprint());
   await p.click('#clear');assert.equal(await p.locator('.pick input:checked').count(),0);
   console.log('QA '+path+' scoring, responsive, search, save, print OK');
 }
 assert.equal(topics,279);
 console.log('QA checked 279 topics. Non-file destinations',JSON.stringify([...issues]));
 const unavailable=[];
 for (const file of pdfs){
   if(file.startsWith('/premium/demos/bst-'))continue;
   if(!existsSync('dist'+file)||readFileSync('dist'+file).subarray(0,5).toString()!=='%PDF-')unavailable.push(file);
 }
 console.log('QA PDFs',pdfs.size,'missing',unavailable.length,unavailable.slice(0,3));
 assert.equal(unavailable.length,0);
 for(const page of ['/','/study-material']){
    await goto(page);await p.waitForTimeout(1000);
    await p.locator('a[href="/board-exam-2027"]').first().waitFor();
 }
 assert.deepEqual(errors,[]);
 console.log('QA exam hub passed');
}finally{await browser.close();await server.httpServer.close()}