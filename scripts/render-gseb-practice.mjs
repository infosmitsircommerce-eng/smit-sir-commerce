import {writeFile,readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import assert from 'node:assert/strict';
import {gsebMaterials} from '../src/data/gsebMaterials.js';
import {englishLesson} from '../src/data/gsebEnglishPractice.js';
import {gujaratiLesson,otherEdition} from '../src/data/gujaratiPractice.js';

const dist=new URL('../dist/',import.meta.url);
const page='/gseb-commerce-practice';
const base='https://www.smitsircommerce.in';
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const items=gsebMaterials.filter(m=>m.is_free && m.notebookId && m.available!==false && m.file_url);
const groups=new Map();
const chapters=items.filter(m=>m.medium==='english').sort((a,b)=>a.class_level-b.class_level || a.subject.localeCompare(b.subject) || (a.part||0)-(b.part||0) || a.chapterNumber-b.chapterNumber);
for (const m of chapters) {
  const alt=otherEdition(m,items);
  const pair=items.find(x=>x.seo_path===alt?.path);
  const en=englishLesson(m),gu=gujaratiLesson(pair);
  assert(en && gu && otherEdition(pair,items)?.path===m.seo_path, 'Check medium pair '+m.notebookId);
  const group='Class '+m.class_level+' · '+m.subject+(m.part?' · Part '+m.part:'');
  if(!groups.has(group))groups.set(group,[]);
  const exercise=(row,task,lang)=>`<div lang="${lang}-IN"><a href="${esc(row.seo_path)}">${esc(row.chapter)} ↗</a><p>${esc(task.question)}</p><details><summary>${lang==='gu'?'જવાબ અને સમજૂતી':'Show worked answer'}</summary><p>${esc(task.answer)}</p></details></div>`;
  groups.get(group).push(`<article id="${m.notebookId}"><h3>Chapter ${m.chapterNumber} <a href="#${m.notebookId}" aria-label="Link to chapter ${m.chapterNumber}">#</a></h3><div class="pair">${exercise(m,en,'en')}${exercise(pair,gu,'gu')}</div>${pair.collectionLabel.startsWith('Supplementary')?'<small>Supplementary topic · Check the latest textbook for exact coverage.</small>':''}</article>`);
  // Ten economics chapters have standalone pages outside the React resource route.
  if(m.seo_path.startsWith('/gseb/class-12/economics/')) {
    for(const suffix of ['.html','/index.html']){
      const out=new URL('.'+m.seo_path+suffix,dist);
      if(!existsSync(out)) continue;
      let html=await readFile(out,'utf8');
      if(html.includes('data-en-practice'))continue;
      const body=`<section class="card" data-en-practice><h2>Try it yourself</h2><p>${esc(en.question)}</p><details><summary>Show worked answer</summary><p>${esc(en.answer)}</p></details><p><a data-medium-link lang="gu-IN" href="${esc(pair.seo_path)}">ગુજરાતી માધ્યમ · ${esc(pair.chapter)}</a> · <a href="${page}#${m.notebookId}">Bilingual practice</a></p></section>`;
      html=html.replace(/Revision page based on the uploaded GSEB Class 12 Economics Chapter [0-9]+ notes\./g,esc(en.label+' · Free English-medium notes and practice.'));
      const where=html.includes('<!-- economics-access-start -->')?'<!-- economics-access-start -->':'</main>';
      html=html.replace(where,body+where);
      assert(html.includes('data-en-practice'),m.seo_path);
      await writeFile(out,html);
    }
  }
}
const cards=[...groups].map(([name,parts])=>`<section data-group="${esc(name)}"><h2>${esc(name)}</h2>${parts.join('')}</section>`).join('');
const options=[...groups.keys()].map(s=>'<option>'+esc(s)+'</option>').join('');
const title='GSEB Commerce Practice | Class 11 & 12 English and Gujarati';
const html=`<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="Print GSEB Commerce worksheets with worked answers in English and Gujarati for Accountancy, Economics, Statistics and Business Administration.">
<link rel="canonical" href="${base+page}"><meta name="robots" content="index, follow"><meta property="og:title" content="${title}"><meta property="og:url" content="${base+page}"><meta property="og:type" content="website">
<style>
*{box-sizing:border-box}body{margin:0;background:#faf8ef;color:#173c36;font:17px/1.6 system-ui,sans-serif;overflow-wrap:anywhere}header{background:#073f35;color:#fffbed;padding:22px 0 30px}main,header>div,footer{margin:auto;width:min(94%,1060px)}nav{display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center}nav a,header b{color:#ffda80;font-size:.9rem;letter-spacing:.04em}h1{font:normal clamp(2.25rem,6vw,4rem)/1.05 Georgia,serif;margin:.55em 0 .25em}header p{max-width:680px;margin:.4rem 0}a{color:#095b49;text-underline-offset:4px}form{margin:18px auto;display:flex;gap:12px;flex-wrap:wrap;align-items:end}label{font-size:.85rem;font-weight:bold;flex:1 1 210px;min-width:0}button,select,input{display:block;font:normal 1rem system-ui,sans-serif;border:1px solid #96afa0;padding:11px;border-radius:9px;color:#123c32;background:white;max-width:100%;width:100%;margin-top:4px}button{width:auto;cursor:pointer;background:#124b40;color:white}h2{font:normal 1.65rem/1.25 Georgia,serif;margin:1.4em 0 .6em}article{border-radius:14px;border:1px solid #dce4d8;background:white;padding:18px 22px;margin:0 0 17px;scroll-margin-top:1rem}article:target{outline:3px solid #dbab40}h3{font-size:.88rem;color:#64501c;margin:0 0 12px}h3 a{margin-left:6px}.pair{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,325px),1fr));gap:20px}.pair a{font-weight:650}.pair p{margin:.6em 0}.pair [lang=gu-IN]{line-height:1.85}details{background:#e9f5ed;border-radius:9px;padding:10px 14px}summary{cursor:pointer;font-weight:650}body[data-medium="en"] [lang="gu-IN"],body[data-medium="gu"] .pair [lang="en-IN"]{display:none}footer{margin:28px auto}output{font-weight:650}small{display:block;margin-top:10px}
@media print{body{background:white;color:black;font-size:11pt}header{background:white;color:black;padding:0}header b{color:black}header p,nav a,form,footer,output,h3 a,details:not([open]){display:none}h1{font-size:20pt}.pair{grid-template-columns:repeat(auto-fit,minmax(42%,1fr))}article{break-inside:avoid;outline:none!important}h2{break-after:avoid}a{text-decoration:none;color:black}details{padding:0}details summary{display:none}.pair>div:has(details:not([open])){padding-bottom:3em}}
</style></head>
<body><header><div><nav><b>SMIT SIR COMMERCE</b><a href="/study-material">Notes &amp; PDF library ↗</a></nav><h1>GSEB Commerce practice</h1>
<p>Class 11 &amp; 12 · ${chapters.length} chapter pairs · ${chapters.length*2} questions</p><p>Pick a subject and try the question before opening its answer. The two languages offer separate exercises on the same chapter. Tap a chapter title for notes.</p>
<p lang="gu-IN">ધોરણ અને વિષય પસંદ કરો. પહેલાં જાતે જવાબ લખો, પછી સમજૂતી તપાસો.</p></div></header>
<main><form id="tools" hidden style="display:none"><label>Class and subject<select id="subject"><option value="">All subjects</option>${options}</select></label><label>Medium<select id="medium"><option value="">Both languages</option><option value="en">English</option><option value="gu">ગુજરાતી</option></select></label><label>Find a topic<input type="search" id="search" placeholder="Demand, માંગ…"></label><button id="answers" type="button">Show answers</button><button type="button" id="print">Print selection</button><button type="reset">Reset</button></form>
<output id="result" aria-live="polite"></output><small>For a blank worksheet, close the answers before printing. To share one chapter, copy its # link.</small>${cards}</main>
<footer>Original practice by Smit Sir Commerce · <a href="/study-material">Free chapter notes</a> · <a href="/contact">Report a correction</a></footer>
<script>
const byId=id=>document.getElementById(id),form=byId('tools'),groups=[...document.querySelectorAll('section[data-group]')];
form.hidden=false;form.style.display='';
function refresh(){
  const medium=byId('medium').value,subject=byId('subject').value,term=byId('search').value.trim().normalize().toLowerCase();
  document.body.dataset.medium=medium;
  let count=0;
  for(const group of groups){
    let hits=0;
    for(const row of group.querySelectorAll('article')){
      const cols=[...row.querySelectorAll('.pair>div')].filter(d=>!medium||d.lang.startsWith(medium));
      const text=[group.dataset.group,row.querySelector('h3').textContent,...cols.map(d=>d.textContent)].join(' ').normalize().toLowerCase();
      row.hidden=Boolean((subject&&group.dataset.group!==subject)||!text.includes(term));
      if(!row.hidden)hits++;
    }
    group.hidden=hits===0;count+=hits;
  }
  byId('result').textContent=count?count+' chapter'+(count===1?'':'s')+' selected':'No matches. Try another topic or reset the filters.';
  updateLabel();
}
function shown(){return [...document.querySelectorAll('details')].filter(d=>!d.closest('article').hidden&&(!document.body.dataset.medium||d.parentElement.lang.startsWith(document.body.dataset.medium)))}
function updateLabel(){const all=shown();byId('answers').disabled=byId('print').disabled=!all.length;byId('answers').textContent=all.every(d=>d.open)?'Hide answers':'Show answers'}
form.oninput=refresh;form.onchange=refresh;form.onsubmit=e=>e.preventDefault();
form.onreset=()=>{for(const d of document.querySelectorAll('details'))d.open=false;setTimeout(refresh,0)};
byId('answers').onclick=()=>{const all=shown(),open=all.some(d=>!d.open);for(const d of all)d.open=open;updateLabel()};
document.addEventListener('toggle',updateLabel,true);byId('print').onclick=()=>window.print();refresh();
</script></body></html>`;
await writeFile(new URL('.'+page+'.html',dist),html);
console.log('[bilingual] Rendered '+chapters.length+' chapter pairs in '+groups.size+' groups.');
