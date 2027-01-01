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
 await p.setContent(readFileSync('dist/gseb-commerce-practice.html','utf8'));
 for(const width of [320,375,768,1200]){
   await p.setViewportSize({width,height:850});
   assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'layout '+width);
 }
 await p.setViewportSize({width:375,height:820});
 assert.equal(await p.locator('article:visible').count(),100);
 await p.selectOption('#subject',{label:'Class 12 · Accountancy · Part 2'});
 assert.equal(await p.locator('article:visible').count(),6);
 await p.selectOption('#medium','gu');
 assert.equal(await p.locator('details:visible').count(),6);
 await p.click('#answers');
 assert.equal(await p.locator('details[open]:visible').count(),6);
 await p.emulateMedia({media:'print'});
 assert.equal(await p.locator('details[open]:visible').count(),6);
 await p.emulateMedia({media:'screen'});
 await p.click('button[type=reset]');
 await p.waitForFunction(()=>document.querySelectorAll('article:not([hidden])').length===100);
 await p.fill('#search','માંગ');
 assert((await p.locator('article:visible').count())>0);
 await p.fill('#search','zzzzzzz');
 assert.equal(await p.locator('article:visible').count(),0);
 console.log('QA English and Gujarati filter, answer, print, reset and responsive tests passed');
 for (const path of ["/school-resource/gseb/class-11/economics/gseb-class-11-economics-chapter-3-demand-notes","/school-resource/gseb/class-11/economics/gseb-class-11-economics-chapter-3-demand-gujarati-notes"]){
    await goto(path);
    const type=path.includes('gujarati')?'gu':'en';
    await p.locator('[data-'+type+'-practice] summary').first().waitFor();
    await p.waitForTimeout(550);
    await p.locator('[data-'+type+'-practice] summary').first().click();
    await p.locator('[data-'+type+'-practice] details[open]').first().waitFor();
    assert(await p.locator('a[href="/gseb-commerce-practice"]').count()>0);
    assert(await p.locator('a[data-medium-link]').count()>0);
    console.log('QA chapter link and disclosure '+type);
 }
 for(const [path,example] of [["/cbse/class-12/macroeconomics/introduction-to-macroeconomics-notes","Prices double and quantities stay fixed. What happens to output at unchanged base prices?"],["/cbse/class-12/business-studies/controlling-notes","The rejection standard is 2% of 500 units. There are 16 rejects. What is the excess over the standard in units?"]]){
   await goto(path);await p.waitForTimeout(700);
   console.log('QA CBSE loaded '+path,await p.title(),(await p.locator('body').innerText()).includes(example));
 }
 await goto('/gseb-commerce-practice.html');
 await p.locator('#eco11-03 .pin').click();
 await p.locator('#acc12p2-05 .pin').click();
 await p.reload({waitUntil:'domcontentloaded'});
 await p.click('#saved');
 assert.equal(await p.locator('article:visible').count(),2);
 await p.selectOption('#medium','gu');
 await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>{window.testLink=text}}}));
 await p.click('#share');
 const link=await p.evaluate(()=>window.testLink);
 assert(link.startsWith('https://www.smitsircommerce.in/gseb-commerce-practice#set=gu:'));
 await p.evaluate(()=>localStorage.clear());
 await goto('/gseb-commerce-practice.html#'+link.split('#')[1]);
 await p.reload({waitUntil:'domcontentloaded'});
 assert.equal(await p.locator('article:visible').count(),2);
 assert.equal(await p.locator('details:visible').count(),2);
 assert.equal(await p.locator('details[open]').count(),0);
 await p.click('button[type=reset]');
 await p.waitForFunction(()=>document.querySelectorAll('article:not([hidden])').length===100);
 console.log('QA two saved chapters persisted, shared and restored in Gujarati, then reset');
 for(const grade of [11,12]){
   await goto('/study-material?board=CBSE&class='+grade+'&subject=Business%20Studies');
   await p.getByText('Business Studies · Try a full PremiumBooks chapter',{exact:true}).waitFor();
   await p.waitForFunction(expected=>JSON.parse(localStorage.getItem('ssc-analytics-events-v1')||'[]').filter(x=>x.event_name==='page_view'&&x.path==='/study-material').length>=expected,grade===11?1:2,{timeout:4000});
   const samples=await p.locator('.nl-subject a[href^="/premium/demos/"]').evaluateAll(a=>a.map(x=>x.pathname));
   console.log('QA samples grade',grade,samples.join(' '));
   assert.equal(samples.length,2);
   for(const [i,file] of samples.entries()){
     if(grade===11)assert.equal(readFileSync('dist'+file).subarray(0,5).toString(),'%PDF-');
     else assert(JSON.parse(readFileSync('vercel.json','utf8')).rewrites.some(row=>row.source===file&&row.destination==='/api/premium-business-studies?demo='+[2,9][i]));
   }
 }
 await p.fill('.nl-chapter-search input','case');
 await p.waitForTimeout(500);
 const views=await p.evaluate(()=>JSON.parse(localStorage.getItem('ssc-analytics-events-v1')||'[]').filter(x=>x.event_name==='page_view'&&x.path==='/study-material'));
 console.log('QA measured views, path and entry',views.length,views.map(v=>[v.metadata.page_path,v.metadata.entry_source]));
 assert.equal(views.length,2);
 assert(views.every(v=>v.metadata.page_path==='/study-material'&&v.metadata.entry_source));
 await goto('/study-material?board=GSEB&class=11&medium=gujarati');
 await p.locator('a[href="/gseb-class-11-gujarati-accountancy-premium.html#samples"]').first().waitFor();
 await p.addInitScript(()=>{Date.now=()=>Date.parse('2027-01-04T09:00:00Z')});
 await goto('/');
 await p.locator('[data-january-demo]').click();
 await p.waitForURL('**/admissions-2027-28');
 await p.locator('form').first().waitFor({state:'attached'});
 console.log('QA January invite leads to demo form');
 await goto('/tools/cost-curves-calculator');
 await p.getByText('Can average cost fall while marginal cost rises?',{exact:true}).first().waitFor();
 console.log('QA verified cost example and Gujarati sample path');
 assert.deepEqual(errors,[]);
 console.log('QA commerce journeys passed');
}finally{await browser.close();await server.httpServer.close()}