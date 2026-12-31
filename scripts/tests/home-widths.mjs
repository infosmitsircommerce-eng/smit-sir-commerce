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
 p.on('pageerror',er=>console.log('QA error',er.message.slice(0,95)));await p.goto('http://127.0.0.1:4188/');
 await p.locator('.minute-options').waitFor({timeout:12000});
 await p.evaluate(()=>document.fonts.ready);
 const errors=[];
 for(const width of [320,375,390,430,768,1024,1366]){
  await p.setViewportSize({width,height:844});
  const diag=await p.evaluate(()=>{
   const over=[...document.querySelectorAll('.ssc-home-refined :is(h1,h2,h3,p,a,button,span,.minute-picks,.minute-sheet,.minute-result,.edition-copy,.notebook-start,.library-facts)')].filter(el=>el.clientWidth>8 && el.scrollWidth>el.clientWidth+3).map(el=>el.className||el.tagName);
   // A full-bleed background and a rotated paper shadow extend beyond their wrappers by design.
   // Assert that the actual text, icons and images on those surfaces are inside the viewport.
   const clipped=[...document.querySelectorAll('.library-facts span,.library-facts strong,.printed-note img,.ss-stand button,.minute-options button,.notebook-mini a,.board-launch a,.ssc-home-search button,.ssc-home-refined h1,.edition-links a,.minute-picks button,.ss-whatsapp,.ss-reviews a,.study-shelf a,.edition-tabs button,.edition-decision a,.ss-stand figcaption strong,.ss-stack img,.ss-portrait img')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&(r.left<-.5||r.right>window.innerWidth+.5)}).map(e=>e.className||e.tagName);
   const rect=s=>document.querySelector(s).getBoundingClientRect();
   return {clipped,over:[...new Set(over.filter(name=>!['library-facts','printed-note'].includes(name)))],viewport:document.documentElement.scrollWidth,titleRight:Math.round(rect('.notebook-start em').right),bookTop:Math.round(rect('.ss-book').top),quiz:Math.round(rect('.minute-sheet').width)};
  });
  console.log('QA '+width,JSON.stringify(diag));
  if(diag.viewport>width||diag.titleRight>width||diag.clipped.length||diag.over.length) errors.push(width);
 }
 await p.setViewportSize({width:390,height:844});
 await p.locator('.edition-tabs button').nth(1).tap({timeout:4500});
 const sampleLinks=await p.locator('.edition-links a').evaluateAll(els=>els.map(el=>el.href));
 if(!sampleLinks.every(href=>href.includes('principles-of-management'))) throw Error('Mismatched BST chapters');
 await p.locator('.edition-tabs button').first().tap({timeout:4500});
 const ecoLinks=await p.locator('.edition-links a').evaluateAll(els=>els.map(el=>el.href));
 if(!ecoLinks[0].includes('economics-and-economy.pdf')||!ecoLinks[1].includes('microeconomics-chapter-01.pdf')) throw Error('Mismatched Economics chapters');
 if(await p.locator('a[href*="wa.me"].fixed').count())throw Error('Floating contact overlaps the homepage');
 await p.locator('.ss-whatsapp').waitFor({timeout:4500});
 console.log('QA passed inline chat and all four links.');
 await p.locator('.ss-notes summary').tap({timeout:4000});
 await p.locator('.note-switch button').nth(1).tap({timeout:4000});
 const studyPage=await p.locator('.printed-note').getAttribute('href');
 if(!studyPage.endsWith('page=14'))throw Error('Wrong sample');
 const note=await p.locator('.printed-note img').boundingBox();
 if(!note||note.x<0||note.x+note.width>390)throw Error('Note outside phone viewport');
 await p.locator('.ss-notes summary').tap({timeout:4000});
 await p.locator('.try-story').tap({timeout:4000});
 for(const key of [1,0,2]){
   await p.locator('.minute-options button').nth(key).tap({timeout:4000});
   await p.locator('.minute-label.correct').waitFor({timeout:3000});
   await p.locator('.minute-result button').tap({timeout:4000});
 }
 await p.locator('.minute-options button').nth(2).tap({timeout:4000});
 await p.locator('.minute-label.retry').waitFor({timeout:3000});
 await p.locator('.minute-result a').waitFor({timeout:3000});
 console.log('QA sample, retry explanation and phone tap checks passed.');
 console.log('QA completed three correct answers. Check widths',JSON.stringify(errors));
 if(errors.length) process.exitCode=1;
}finally{await browser.close();await server.httpServer.close()}