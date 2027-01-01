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

 await goto('/');
 for (const i of [0,1,2]) {
   await p.locator('#minute-class .minute-picks button').nth(i).click();
   await p.locator('#minute-class .minute-options button').first().click();
   const demo=p.locator('[data-lesson-demo]');
   const href=await demo.getAttribute('href');
   assert.ok(href.includes(i===0?'class=11&subject=Economics':'class=12&subject=Business%20Studies'));
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 }
 await p.locator('[data-lesson-demo]').click();
 await p.getByLabel('Subject for demo *').waitFor();
 assert.equal(await p.getByLabel('Subject for demo *').inputValue(),'Business Studies');
 console.log('QA all lesson paths and subject prefill passed');
 await goto('/study-material?board=CBSE&class=12&subject=Macroeconomics');
 await p.getByText('How to calculate MPC and MPS',{exact:true}).first().waitFor();
 assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 console.log('QA new worked checks passed',readFileSync('dist/study-material.html','utf8').includes('MPC = 350'));
 await goto('/book-demo');
 await p.locator('a[href="#demo-enquiry-form"]').filter({hasText:'Request my free demo'}).click();
 await p.locator('#demo-enquiry-form form input:not([type=hidden])').evaluateAll(nodes=>nodes.find(n=>n.offsetWidth>10).focus());
 await p.waitForTimeout(450);
 const events=await p.evaluate(()=>JSON.parse(localStorage.getItem('ssc-analytics-events-v1')||'[]').filter(e=>e.path==='/book-demo').map(e=>e.event_name));
 console.log('QA form events',events.filter(t=>t.startsWith('lead_')).join(','));
 for(const e of ['lead_form_view','lead_form_start']) assert.equal(events.filter(v=>v===e).length,1);
 for (const item of ['micro-2','bst-1','collection']){
   await goto('/premium?checkout='+item);
   await p.locator('dialog.pb-checkout[open] a[href*="login"]').waitFor();
   assert.equal(await p.locator('.pb-qr').count(),0);
   console.log('QA guest gated',item);
 }
 await goto('/admissions-2027-28?utm_source=referral&utm_campaign=admissions-2027-28&class=12&subject=Business%20Studies');
 await p.getByText('Best time for a callback',{exact:true}).waitFor();
 assert.equal(await p.getByLabel('Best time for a callback').inputValue(),'Any time');
 assert.equal(await p.getByLabel('Subject for demo *').inputValue(),'Business Studies');
 const referral = await p.getByText('Share on WhatsApp',{exact:true}).getAttribute('href');
 assert.ok(decodeURIComponent(referral).includes('utm_source=referral'));
 assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('ssc-acquisition-v1')).last.source),'Referral');
 assert.ok(await p.locator('a[href*="query_place_id"]').count());
 for (const width of [360,390,1024]){
  await p.setViewportSize({width,height:822});
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
 }
 console.log('QA referral, callback, maps and admissions widths passed');
 await goto('/premium#subject-preview');
 await p.locator('#sample-subject').waitFor();
 for (let i=0;i<6;i++) {
   await p.locator('#sample-subject').selectOption(String(i));
   const sample = p.locator('#subject-preview');
   await sample.locator('summary').click();
   assert.equal(await sample.locator('details[open]').count(),1);
   assert.ok((await sample.locator('a[href*="wa.me"]').getAttribute('href')).includes('916353709585'));
 }
 console.log('QA 6 workbook answer reveals and enquiry links passed');
 await goto('/my-purchases');
 await p.locator('a[href*="next=%2Fmy-purchases"]').first().waitFor();
 console.log('QA guest purchase return link passed');
 // Inject only synthetic rows into the local direct-entry page.
 const directPage = readFileSync('dist/my-purchases.html','utf8').replace('const incoming=', `
 token = () => 'fixture';
 rest = async path => {
  if(path === '/auth/v1/user') return {id:'local-test'};
  if(path.startsWith('/rest/v1/premiumbook_orders?student_id=eq.local-test&')) return [
    {item:'collection',status:'approved',amount_inr:999},
    {item:'bst-11',status:'pending',amount_inr:299},
    {item:'micro-3',status:'rejected',amount_inr:299}
  ];
  return [];
 };
 const incoming=`);
 await p.route(url+'/my-purchases-check',r=>r.fulfill({contentType:'text/html',body:directPage}));
 await goto('/my-purchases-check');
 await p.locator('a[href="/premium?checkout=collection"]').waitFor();
 assert.equal(await p.locator('#book-orders a').count(),2);
 assert.equal(await p.locator('a[href="/premium?checkout=bst-11"]').count(),1);
 console.log('QA direct entry fixture with pending, rejected, approved and account filter passed');
 // Component in memory only. No credentials or real APIs.
 const esbuild=await import('esbuild');
 const test = await esbuild.build({stdin:{contents:`
 import {createRoot} from 'react-dom/client';
 import {MemoryRouter} from 'react-router-dom';
 import Orders from './src/components/premium/PremiumBookOrders.jsx';
 import Checkout from './src/components/premium/PremiumBookCheckout.jsx';
 window.stages=[];
 createRoot(document.getElementById('app')).render(<MemoryRouter>{window.testList?<Orders library userId='fixture' open={x=>window.clicked=x}/>:<Checkout user={{id:'fixture'}} item={window.item} close={()=>{}}/>}</MemoryRouter>);`,loader:'jsx',resolveDir:process.cwd()},bundle:true,write:false,jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},plugins:[{name:'fixture',setup(build){
  build.onResolve({filter:/^\.\.\/\.\.\/lib\/(analytics|supabase)$/},args=>({path:args.path,namespace:'fixture'}));
  build.onLoad({filter:/.*/,namespace:'fixture'},()=>({contents:`
    export const trackEvent=(name,meta)=>window.stages.push({name,meta});
    const list={select:()=>list,eq:()=>list,in:()=>list,order:async()=>({data:[{id:'a',item:'micro-2',status:'pending',amount_inr:299},{id:'b',item:'collection',status:'approved',amount_inr:999},{id:'c',item:'bst-1',status:'rejected',amount_inr:299}]})};
    export const supabase={from:()=>list,auth:{getSession:async()=>({data:{session:{access_token:'fixture'}}})},rpc:async name=>name==='quote_premiumbook'?{data:{id:'demo',status:window.statusTest,amount_inr:window.item==='collection'?999:299}}:{error:null}};
  `}));
 }}]});
 for(const item of ['micro-2','bst-1','collection']){
   await p.goto('about:blank');await p.setContent('<div id="app"></div>');
   await p.evaluate(i=>{window.item=i;window.statusTest='quoted';window.fetch=async(path,init)=>{window.target=path;return new Response(window.good?'%PDF-1.4':'bad',{headers:{'Content-Type':'application/pdf'}})};HTMLAnchorElement.prototype.click=function(){window.clicked=this.download}},item);
   await p.addScriptTag({content:test.outputFiles[0].text});
   await p.locator('#pb-utr').fill('000000000000');
   await p.locator('form button').click();
   await p.getByText('Payment reference received.',{exact:true}).waitFor();
   assert.equal(await p.locator('.pb-qr').count(),0);
   await p.evaluate(()=>{window.statusTest='approved'});
   await p.getByText('Refresh payment status').click();
   await p.getByText('Download chapter PDF').click();
   await p.locator('[role="alert"]').waitFor();
   assert.equal(await p.evaluate(()=>window.clicked),undefined);
   await p.evaluate(()=>{window.good=true});
   await p.getByText('Download chapter PDF').click();
   await p.waitForFunction(()=>window.clicked);
   const results=await p.evaluate(()=>({file:window.clicked,endpoint:window.target,stages:window.stages}));
   assert.ok(!JSON.stringify(results.stages).includes('000000000000'));
   if(item!=='collection')assert.equal(results.file,'PremiumBooks-'+item+'.pdf');
   assert.equal(results.endpoint,item==='bst-1'?'/api/premium-business-studies':'/api/premium-study');
   console.log('QA simulated pending, approval, invalid PDF rejection, retry and download',item,results.file);
 }
 await p.goto('about:blank');await p.setContent('<div id="app"></div>');
 await p.evaluate(()=>{window.testList=true});
 await p.addScriptTag({content:test.outputFiles[0].text});
 await p.getByText('Check payment status').click();
 assert.equal(await p.evaluate(()=>window.clicked),'micro-2');
 await p.getByText('Open downloads').click();
 assert.equal(await p.evaluate(()=>window.clicked),'collection');
 assert.equal(await p.locator('article button').count(),2);
 console.log('QA My Purchases pending, approved and rejected controls passed');
 console.log('QA all student journeys passed');
}finally{await browser.close();await server.httpServer.close()}
