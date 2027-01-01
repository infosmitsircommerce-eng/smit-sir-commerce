import {readFile, writeFile} from 'node:fs/promises';
import {strict as assert} from 'node:assert';
import {revisionGuides, revisionPaths} from '../src/data/revisionGuides.js';
import {lessons} from './revision-lessons.mjs';

const dist = new URL('../dist/',import.meta.url);
const base = 'https://www.smitsircommerce.in';
const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const styles = `
*{box-sizing:border-box}html{scroll-padding-top:1rem}body{margin:0;background:#fbf8ee;color:#163c37;font:1.06rem/1.65 system-ui,sans-serif;overflow-wrap:anywhere}
header,main,footer{max-width:920px;margin:auto;padding:1.5rem clamp(1rem,4vw,3rem)}
header,footer,.row{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.65rem}
header a:first-child{font-weight:850;letter-spacing:.06em;text-decoration:none;font-size:.9rem}a{color:#055c4e;text-underline-offset:.2em}a:focus-visible,summary:focus-visible{outline:3px solid #a74a20;outline-offset:3px}
.hero{background:#07463d;color:#fff9e9;border-radius:1.3rem;padding:clamp(1.1rem,4vw,2rem)}small{font-size:.84rem;letter-spacing:.05em;font-weight:700}.hero small{color:#ffe192}
h1,h2{font:700 clamp(2rem,4.5vw,3.1rem)/1.13 Georgia,serif;margin:.65rem 0}h2{font-size:clamp(1.65rem,4vw,2.25rem)}h3{font-size:1.12rem;margin:1.25rem 0 .4rem}p{margin:.65rem 0 1rem}
nav ol{columns:2;column-gap:2rem;padding-left:1.5rem}li{break-inside:avoid;margin:.38rem 0}nav a{display:block;padding:.24rem}
article{background:white;margin:2rem 0;padding:clamp(1rem,4vw,2rem);border:1px solid #d4e0d8;border-radius:1.2rem}
article:target{border-color:#19806b}.action{padding:.6rem .94rem;background:#095349;color:#fff;text-decoration:none;border-radius:.7rem;font-size:.95rem;font-weight:650}
table{border-collapse:collapse;table-layout:fixed;width:100%;font-variant-numeric:tabular-nums;margin:1rem 0;font-size:clamp(.875rem,2vw,1rem)}td,th{padding:.58rem;border-bottom:1px solid #cfded9;text-align:left}th{background:#e5f3ea}tr:nth-child(even){background:#f4f8fa}
aside,details{padding:1rem;border-radius:.8rem;background:#fff3cd;margin:1rem 0}details{background:#eaf4fb}summary{cursor:pointer;font-weight:650}summary span{display:block;color:#314c62;font-weight:400;margin-top:.5rem}.link{font-size:.9rem}.links{display:flex;gap:1rem;flex-wrap:wrap}
@media(max-width:620px){nav ol{columns:1}th,td{padding:.41rem}main{padding-top:0}}
@media print{article{break-before:page}header,footer,article .row:last-child{display:none}details>*{display:block}}
`;
const pdfmap = await readFile(new URL('pdf-sitemap.xml',dist),'utf8');
const sitemap = await readFile(new URL('sitemap.xml',dist),'utf8');
const inventory = JSON.parse(await readFile(new URL('free-pdf-inventory.json',dist),'utf8'));
const school = inventory.verified.filter(v=>v.collection==='school');
for(const entry of school) assert(pdfmap.includes('<loc>'+base+entry.path+'</loc>'),'School PDF missing in PDF sitemap: '+entry.path);
for(const grade of [11,12]){
  const rows=revisionGuides.filter(g=>g.classLevel===grade && g.available);
  const path=revisionPaths[grade], url=base+path, subject=rows[0].group;
  assert(sitemap.includes('<loc>'+url+'</loc>'), 'No sitemap entry for '+path);
  assert.equal(rows.length,lessons[grade].length);
  const intro=grade===11?'What changes when a single lunch bill doubles? Compare the mean, median and mode, then try sampling, frequency tables, correlation and index numbers.':'Follow the working from partnership adjustments to company accounts, ratios and cash flows. Check each debit, credit and sign before opening the answer.';
  const desc=grade===11?'Free CBSE Class 11 Statistics for Economics notes. Work through seven examples with tables, try practice questions and download each chapter PDF.':'Free CBSE Class 12 Accountancy revision notes with 12 chapter PDFs, solved partnership and company accounts examples, ratios and cash flow practice.';
  const title='Class '+grade+' '+subject+' Notes PDF | CBSE Revision';
  const html=rows.map((g,i)=>{
    const l=lessons[grade][i];
    assert.equal(l.title,g.title);
    assert.equal(g.chapterNumber,i+1);
    assert(l.table.every(row=>row.length===3));
    const table=l.table.map((row,j)=>'<tr>'+row.map(cell=>j?'<td>'+esc(cell)+'</td>':'<th scope="col">'+esc(cell)+'</th>').join('')+'</tr>').join('');
    return `<article id="chapter-${i+1}"><div class="row"><small>CHAPTER ${i+1} / ${rows.length}</small><a class="action" href="${esc(g.pdf)}" aria-label="Open ${esc(g.title)} PDF">Open 3-page PDF</a></div>
    <h2>${esc(l.title)}</h2><p><strong>${esc(l.hook)}</strong></p><p>${esc(l.definition)}</p><p>${esc(l.rule)}</p>
    <h3>Worked example</h3><p>${esc(l.example)}</p><table aria-label="${esc(l.title)} worked example">${table}</table>
    <ol>${l.steps.map(s=>'<li>'+esc(s)+'</li>').join('')}</ol>
    <aside><strong>Exam reminder</strong><br>${esc(l.trap)}</aside>
    <details><summary>Try it and check your answer<span>${esc(l.practice)}</span></summary><p>${esc(l.answer)}</p></details>
    <div class="row link"><a href="${esc(g.pdf)}" download>Download ${esc(g.title)} PDF</a><a href="#chapters">All chapters ↑</a></div></article>`;
  }).join('');
  const schema={'@context':'https://schema.org','@type':'CollectionPage',url,name:title,description:desc,inLanguage:'en-IN',
    mainEntity:{'@type':'ItemList',numberOfItems:rows.length,itemListElement:rows.map((g,i)=>({'@type':'ListItem',position:i+1,item:{'@type':'LearningResource',name:g.title,url:base+g.path,isAccessibleForFree:true,educationalLevel:'CBSE Class '+grade,associatedMedia:{'@type':'MediaObject',contentUrl:base+g.pdf,encodingFormat:'application/pdf'}}}))}};
  const other=grade===11?'/cbse/class-11/microeconomics-notes':'/accountancy-ratio-formulas-class-12';
  const page=`<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)} | Smit Sir Commerce</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}">
  <meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${base}/og-image.jpg"><meta property="og:type" content="website"><meta name="twitter:card" content="summary_large_image">
  <style>${styles}</style><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script></head>
  <body><header><a href="/">SMIT SIR COMMERCE</a><a href="/study-material">Notes library</a></header>
  <main><div class="hero"><small>CBSE · CLASS ${grade} · ENGLISH MEDIUM</small><h1>Class ${grade} ${subject} notes</h1><p>${intro}</p>
  <small>${rows.length} free revision PDFs · 3 pages each</small></div>
  <nav id="chapters" aria-label="Chapters"><h2>Choose a chapter</h2><ol>${rows.map(g=>'<li><a href="#chapter-'+g.chapterNumber+'">'+esc(g.title)+'</a></li>').join('')}</ol></nav>
  <div class="links"><a href="${other}">${grade===11?'Class 11 Microeconomics notes':'Class 12 accounting ratio formulas'}</a><a href="/quizzes">Practice quizzes</a></div>
  ${html}<p>Original revision material by Smit Sir Commerce. Use alongside your prescribed textbook. These examples are for practice.</p></main>
  <footer><a href="/study-material">All CBSE &amp; GSEB notes</a><a href="/contact">Report a correction</a></footer></body></html>`;
  await writeFile(new URL('.'+path+'.html',dist),page);
}
console.log('[discovery] All '+school.length+' school PDFs in sitemap. Rendered '+revisionGuides.length+' lessons in two subject guides.');
