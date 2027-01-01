import assert from 'node:assert/strict';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {seoMaterials} from '../src/data/seoMaterials.js';
import {gsebMaterials} from '../src/data/gsebMaterials.js';
import {englishLesson} from '../src/data/gsebEnglishPractice.js';
import {gujaratiLesson} from '../src/data/gujaratiPractice.js';
import {revisionGuides} from '../src/data/revisionGuides.js';
import {freePracticePapers} from '../src/data/freePracticePapers.js';
import {checks,tests} from './exam-content.mjs';

export const root='/board-exam-2027';
const base='https://www.smitsircommerce.in';
export const tracks=Object.keys(tests).sort((a,b)=>Number(b.slice(1))-Number(a.slice(1))||a.localeCompare(b)).map(id=>{
 const grade=+id.slice(1),gu=id.startsWith('u'),cb=id.startsWith('c'),board=cb?'CBSE':'GSEB';
 return {id,grade,gu,cb,board,label:gu?'GSEB · ધોરણ '+grade+' · ગુજરાતી':board+' · Class '+grade+' · English',url:root+'/'+board.toLowerCase()+'-class-'+grade+(cb?'':gu?'-gujarati':'-english')};
});
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const link=(url,text)=>`<a href="${esc(url)}">${esc(text)}</a>`;
const guSubjects={Economics:'અર્થશાસ્ત્ર','Business Administration':'વાણિજ્ય વ્યવસ્થા અને સંચાલન',Accountancy:'નામાનાં મૂળતત્ત્વો',Statistics:'આંકડાશાસ્ત્ર'};
function lessons({cb,grade,gu}){
 if(!cb)return gsebMaterials.filter(m=>m.class_level==grade&&m.notebookId&&m.is_free&&m.available!==false&&m.medium===(gu?'gujarati':'english')).map(m=>{
  const {question,answer}=gu?gujaratiLesson(m):englishLesson(m);
  return {group:(gu?guSubjects[m.subject]:m.subject)+(m.part?(gu?' · ભાગ ':' · Part ')+m.part:''),title:m.chapter,num:m.chapterNumber,q:question,a:answer,pdf:m.file_url,path:m.seo_path,extra:m.collectionLabel?.startsWith('Supplementary')};
 });
 const groups={'class-11-microeconomics':'Microeconomics','class-12-indian-economic-development':'Indian Economic Development','class-12-macroeconomics':'Macroeconomics'};
 const list=seoMaterials.filter(m=>m.class_level==grade&&m.is_free&&m.available!==false).map(m=>{
 const check=checks[m.hubId]?.[m.chapterNumber-1],task=m.questions?.at(-1);
 return {group:groups[m.hubId]||m.subject,title:m.chapter,num:m.chapterNumber,q:check?.[0]||task?.question,a:check?.[1]||task?.answer,pdf:m.file_url,path:m.seo_path};
 });
 return list.concat(revisionGuides.filter(m=>m.classLevel===grade).map(m=>({group:m.group,title:m.title,num:m.chapterNumber,q:checks[grade][m.chapterNumber-1][0],a:checks[grade][m.chapterNumber-1][1],pdf:m.pdf,path:m.path})));
}
const css=await readFile(new URL('./exam-hub.css',import.meta.url),'utf8');
const script=await readFile(new URL('./exam-hub-client.js',import.meta.url),'utf8');
const dist=new URL('../dist/',import.meta.url);
const choices=tracks.map(t=>`<a class="tile" lang="${t.gu?'gu':'en'}" href="${t.url}"><span>${t.grade===12?(t.gu?'બોર્ડ પરીક્ષા':'Board exams'):(t.gu?'વાર્ષિક પરીક્ષા':'School finals')}</span><strong>${t.label}</strong><small>${lessons(t).length} ${t.gu?'અભ્યાસના વિષયો':'revision topics'} &nbsp; ↗</small></a>`).join('');
async function writePage(path,title,desc,heading,intro,body,id=''){
 const gu=id.startsWith('u'),lang=gu?'gu-IN':'en-IN';
 const url=base+path;
 const schema={'@context':'https://schema.org','@type':'CollectionPage',url,name:title,description:desc,inLanguage:lang,isAccessibleForFree:true,publisher:{'@type':'Organization',name:'Smit Sir Commerce',url:base+'/'}};
 const html=`<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)} | Smit Sir Commerce</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${url}"><meta name="robots" content="index,follow"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:type" content="website"><script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','&lt;')}</script><style>${css}</style></head>
<body data-track="${id}"><header><div class="wrap"><nav><a href="/" class="brand">SMIT SIR COMMERCE</a><a href="${id?root:'/study-material'}">${id?(gu?'બધા વર્ગો':'All classes'):'Free PDF library'} ↗</a></nav>
<div class="hero"><div><b class="eyebrow">${id?(gu?'પુનરાવર્તન · 2026–27':'REVISION · 2026–27'):'CLASS 11 &amp; 12  /  COMMERCE'}</b><h1>${esc(heading)}</h1><p>${esc(intro)}</p></div>
<svg class="art" aria-hidden="true" viewBox="0 0 260 185"><g transform="rotate(-8 130 90)"><rect x="30" y="15" width="181" height="150" rx="14" fill="#8bcdb1"/><rect x="37" y="10" width="181" height="148" rx="13" fill="#fff8e1"/><path d="M65 11V157" stroke="#d98057"/><path d="M82 49H194M82 80H194M82 111H194M82 139H194" stroke="#c3d3c1" stroke-width="2"/><path d="M89 126L118 94 141 106 185 58M168 58H185V75" stroke="#175b4e" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M23 39H47M23 72H47M23 105H47M23 137H47" stroke="#efaf45" stroke-width="8" stroke-linecap="round"/></g><circle cx="203" cy="134" r="39" fill="#ffd26e"/><path d="M185 134L199 148 222 119" stroke="#134939" stroke-width="8" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg></div></div></header>
<main class="wrap">${body}</main><footer class="wrap">${link('/','Smit Sir Commerce')} · ${link('/study-material',gu?'મફત નોટ્સ':'Free notes')} · ${link('/contact',gu?'સુધારો સૂચવો':'Report a correction')}<p>${gu?'સ્વતંત્ર અભ્યાસસામગ્રી. શાળાએ આપેલા અભ્યાસક્રમ સાથે પ્રકરણો તપાસો.':'Independent revision material. Check your school syllabus for the topics you need. Practice questions are not exam predictions.'}</p></footer>${id?'<script>'+script+'</script>':''}</body></html>`;
 await writeFile(new URL('.'+path+'.html',dist),html);
}
const cbsePapers=`<div class="paper"><h3>CBSE Class 12 · 2026–27</h3><p>Choose a sample paper and attempt it before opening the matching marking scheme.</p>${['Accountancy','Economics','BusinessStudies'].map(subject=>{
 const folder='https://cbseacademic.nic.in/web_material/SQP/ClassXII_2026_27/'+subject;
 return `<p><strong>${subject==='BusinessStudies'?'Business Studies':subject}</strong><br>${link(folder+'-SQP.pdf','Sample paper')} · ${link(folder+'-MS.pdf','Marking scheme')}</p>`;
}).join('')}<hr>${link('https://www.cbse.gov.in/CBSENew/question-paper.html','Previous years’ papers')} · ${link('https://www.cbse.gov.in/CBSENew/marking-scheme.html','Past marking schemes')}<p><small>Match the subject, year and paper code before marking.</small></p></div>`;
const gsebPapers=`<div class="paper"><h3>GSEB · English and Gujarati</h3><p>${link('https://questionbank.gseb.org/','Official GSEB question bank')} requires a school login. Ask your teacher for the relevant set.</p><p lang="gu">સત્તાવાર પ્રશ્નબેંક માટે શાળાનું લૉગિન જરૂરી છે. શિક્ષક પાસે તમારા વિષયનું પ્રશ્નપત્ર માગો.</p><p>${link('/gseb-commerce-practice','Print a bilingual worksheet')} without signing in. Select the subject and language, then print with answers closed.</p><p lang="gu">${link('/gseb-commerce-practice','ગુજરાતી અભ્યાસપત્રક બનાવો')}</p></div>`;
const help=`<aside class="help"><div><h3>Stuck on one question?</h3><p>Bring it to a free Economics or Business Studies demo. Class 11 &amp; 12 in Mehsana or online, subject to availability.</p></div><a class="btn" href="/admissions-2027-28">Request a demo ↗</a></aside>`;
await mkdir(new URL('.'+root+'/',dist),{recursive:true});
await writePage(root,'Board Exam 2027 · GSEB & CBSE Commerce Revision','Choose CBSE or GSEB Class 12 board revision or Class 11 school finals. Find English and Gujarati notes, practice tests, worked answers and a personal study plan.','Commerce exams 2027','Pick your class and medium. Try a six-question test, check your answers and build a revision plan around the chapters you find hardest.',`
<section><h2>Class 12 board exams &amp; Class 11 finals</h2><p><a href="/downloads/commerce-2027-mini-mocks.pdf">Download all six mini tests with worked answers · 13-page PDF</a></p><div class="tiles">${choices}</div></section>
<section><h2>Try one before you start</h2><div class="duo"><article class="paper"><b class="eyebrow">ACCOUNTANCY</b><h3>Can a shop pay its bills?</h3><p>A store has ₹84,000 in current assets, including inventory of ₹36,000. It owes ₹40,000 in current liabilities. There are no other exclusions. Find its quick ratio.</p><details><summary>Check the working</summary><p>Quick assets = ₹84,000 − ₹36,000 = ₹48,000. Divide by ₹40,000 to get 1.2 to 1. That is ₹1.20 in quick assets per ₹1 owed. Collection dates still matter.</p></details></article><article class="paper" lang="gu"><b class="eyebrow">અર્થશાસ્ત્ર</b><h3>ભાવ વધ્યો કે ઉત્પાદન?</h3><p>બેકરીએ બંને વર્ષે 100 પૅકેટ વેચ્યાં. એક પૅકેટનો ભાવ ₹20થી વધીને ₹25 થયો. વેચાણની રકમ વધી એટલે પૅકેટની સંખ્યા પણ વધી?</p><details><summary>જવાબ સમજો</summary><p>વેચાણની રકમ ₹2,000થી વધીને ₹2,500 થઈ. પૅકેટની સંખ્યા 100 જ રહી. રકમમાં 25% વધારો માત્ર ભાવ વધવાથી થયો છે.</p></details></article></div></section>
<section id="papers"><h2>Official papers &amp; answer keys</h2><div class="duo">${cbsePapers}${gsebPapers}</div></section>
<section><h2>Last-minute revision</h2><div class="links">${link('/class-12-commerce-formula-sheet','Class 12 formulas')}${link('/accountancy-ratio-formulas-class-12','Accounting ratios')}${link('/gseb/class-12/economics-formula-diagram-sheet','GSEB Economics diagrams')}${link('/class-12-commerce-one-day-revision-plan','One-day revision plan')}</div></section>${help}`);

for(const t of tracks){
 const {id,grade,gu,cb,label,url}=t, tr=(e,g)=>gu?g:e;
 const list=lessons(t).sort((a,b)=>a.group.localeCompare(b.group)||a.num-b.num);
 const groups=[...new Set(list.map(m=>m.group))];
 assert(list.length>20&&new Set(list.map(m=>m.path)).size===list.length,id);
 const topics=list.map((m,i)=>{
   assert(m.title&&m.q&&m.a&&m.group&&m.pdf.startsWith('/')&&m.path.startsWith('/'),JSON.stringify(m).slice(0,120));
   const title=esc(m.title);
   return `<article class="topic" data-group="${esc(m.group)}" id="t${i+1}"><div class="cap">${esc(m.group)} · ${tr('Topic','વિષય')} ${m.num}${m.extra?tr(' · Supplementary',' · પૂરક'):''}</div><h3>${title}</h3>
    <p>${esc(m.q)}</p><details><summary>${tr('See worked answer','જવાબ અને સમજૂતી')}</summary><p>${esc(m.a)}</p></details>
    <div class="links">${link(m.path,tr('Study guide','સમજૂતી'))}${link(m.pdf,tr('Free PDF','મફત PDF'))}<label class="pick js"><input type="checkbox" value="${i}" aria-label="${tr('Revise','પુનરાવર્તન')} · ${title}"> ${tr('Add to plan','યોજનામાં ઉમેરો')}</label></div></article>`;
 }).join('');
 const quiz=tests[id].map(([q,right,x,y,why],i)=>{
   const pos=([1,2,0,2,1,0][i]+(grade===11?1:0)+(cb?1:0))%3;
   const choices=[x,y];choices.splice(pos,0,right);
   return `<fieldset data-key="${pos}"><legend>${i+1}. ${esc(q)}</legend><div class="options">${choices.map((a,j)=>`<label><input name="q${i}" value="${j}" type="radio"> ${esc(a)}</label>`).join('')}</div><p hidden class="solution"><b>${esc(right)}</b> · ${esc(why)}</p></fieldset>`;
 }).join('');
 const route=t.url.split('/').at(-1);
 const exam=grade===12?tr('board','બોર્ડ'):tr('school final','વાર્ષિક');
 const sheet=grade===12?[
 [tr('Liquid assets','ત્વરિત મિલકતો'),tr('Current assets − inventory − prepaid expenses','ચાલુ મિલકતો − સ્ટૉક − અગાઉથી ચૂકવેલા ખર્ચ'),tr('Divide by current liabilities for the quick ratio.','ત્વરિત ગુણોત્તર માટે ચાલુ દેવાં વડે ભાગો.')],
 [tr('Sacrificing share','ત્યાગનો હિસ્સો'),tr('Old share − new share','જૂનો હિસ્સો − નવો હિસ્સો'),tr('Reverse the order to find the gain.','લાભ શોધવા ક્રમ ઉલટાવો.')],
 cb?['Investment multiplier','1 ÷ (1 − MPC)','In the simple two-sector model, MPC of 0.8 gives a multiplier of 5.']:[tr('Percentage change','ટકાવારી ફેરફાર'),tr('(New − old) ÷ old × 100','(નવી કિંમત − જૂની કિંમત) ÷ જૂની કિંમત × 100'),tr('Use a non-zero base.','આધાર શૂન્ય ન હોવો જોઈએ.')]
 ]:[
 [tr('Accounting equation','હિસાબી સમીકરણ'),tr('Assets = capital + liabilities','મિલકતો = મૂડી + દેવાં'),tr('Paying a creditor reduces both assets and liabilities.','લેણદારને રકમ ચૂકવવાથી મિલકતો અને દેવાં બંને ઘટે છે.')],
 [tr('Simple arithmetic mean','સાદો સમાંતર મધ્યક'),tr('Sum of values ÷ count','કિંમતોનો સરવાળો ÷ અવલોકનોની સંખ્યા'),tr('Check that the answer lies between the minimum and maximum.','જવાબ લઘુતમ અને મહત્તમ કિંમતની વચ્ચે અથવા તેમની બરાબર હશે.')],
 cb?['Average cost','(TFC + TVC) ÷ output','At zero output, average cost is undefined.']:[tr('Range','વિસ્તાર'),tr('Maximum − minimum','મહત્તમ કિંમત − લઘુતમ કિંમત'),tr('A range cannot be negative.','વિસ્તાર ઋણ ન હોઈ શકે.')]
 ];
 const support=cb?`<aside class="help"><div><h3>Try a full PremiumBooks chapter</h3><p>Compare the illustrated workbook with the free notes. The sample opens without sign-in.</p><div class="links">${grade===12?link('/premium/demos/bst-principles-of-management.pdf','Ch 2 · Principles of Management')+' '+link('/premium/demos/bst-financial-management.pdf','Ch 9 · Financial Management'):link('/premium/demos/cbse-11-microeconomics-chapter-01.pdf','Microeconomics · Ch 1')+' '+link('/premium/demos/cbse-11-bst-chapter-01.pdf','Business Studies · Ch 1')}</div></div>${link(grade===12?'/premium?subject=bst':'/premium','Compare editions ↗')}</aside>`:gu&&grade===11?`<p>${link('/gseb-class-11-gujarati-accountancy-premium.html#samples','નામાનાં મૂળતત્ત્વો · પ્રીમિયમ પુસ્તકનાં બે મફત પ્રકરણ વાંચો')}</p>`:'';
 const focus=tr('Choose the chapters you want to revisit below. The plan rotates your selection, then asks you to retry mistakes.','નીચે પુનરાવર્તન માટે પ્રકરણો પસંદ કરો. યોજનામાં પસંદ કરેલાં પ્રકરણો અને ભૂલો ફરી ચકાસવાનો સમય મળશે.');
 const plan=`<section id="plan" class="paper js"><h2>${tr('My revision plan','મારી અભ્યાસ યોજના')}</h2><p>${focus}</p><div class="links"><label>${tr('Days available','દિવસો')} <select id="days"><option>1</option><option selected>3</option><option>7</option><option>14</option><option>30</option></select></label><label>${tr('Minutes a day','રોજની મિનિટ')} <select id="minutes"><option>15</option><option selected>30</option><option>60</option></select></label><button id="make">${tr('Build my plan','યોજના બનાવો')}</button></div>
 <div id="schedule" aria-live="polite"></div><p id="saved"></p><div class="links"><button class="soft" id="printPlan" hidden>${tr('Print plan','યોજના છાપો')}</button><button class="soft" id="clear">${tr('Clear selection','પસંદગી રદ કરો')}</button><a href="#topics">${tr('Choose chapters','પ્રકરણો પસંદ કરો')}</a></div></section>`;
 const markup=`<nav class="rail"><a class="js" href="#test">${tr('Mini mock','કસોટી')}</a><a href="#topics">${tr('Questions & PDFs','પ્રશ્નો અને PDF')}</a><a href="#formulas">${tr('Formulas','સૂત્રો')}</a><a class="js" href="#plan">${tr('My plan','યોજના')}</a><a href="#papers">${tr('Papers','પ્રશ્નપત્રો')}</a></nav>
 <p><a href="/downloads/commerce-2027-mini-mocks.pdf#page=${({c12:2,g12:4,u12:6,c11:8,g11:10,u11:12})[id]}">${tr('Open this practice set in the printable booklet · PDF','કસોટી અને જવાબો ધરાવતી PDF ખોલો')}</a></p><section id="test" class="paper js"><b class="eyebrow">${tr('ORIGINAL PRACTICE · 6 MARKS','મહાવરો · 6 ગુણ')}</b><h2>${tr('Six questions in six minutes','છ મિનિટમાં છ પ્રશ્નો')}</h2><p>${tr('Use a timer if you like. Each correct answer earns one point. Skip a question to see what to revisit.','દરેક સાચા જવાબનો એક ગુણ. કઠિન પ્રશ્ન છોડી શકો છો. પરિણામ સાથે સમજૂતી મળશે.')}</p>
 <form id="quiz">${quiz}<div class="links"><button type="submit">${tr('Check my answers','જવાબ તપાસો')}</button><button type="reset" class="soft">${tr('Try again','ફરી પ્રયાસ કરો')}</button><button type="button" class="soft" id="printTest">${tr('Print test','કસોટી છાપો')}</button></div><output tabindex="-1" id="result"></output></form></section>
 <section id="formulas" class="paper"><h2>${tr('Last-minute formula sheet','ઝડપી પુનરાવર્તન માટેનાં સૂત્રો')}</h2>${sheet.map(([title,f,line])=>`<div class="formula"><b>${title}</b><strong>${f}</strong><span>${line}</span></div>`).join('')}
 <h3>${tr('How to check a numerical answer','દાખલાનો જવાબ કેવી રીતે તપાસશો?')}</h3><p class="map">${tr('Identify the base → Write the formula → Substitute values → Check units → Explain the result','આધાર ઓળખો → સૂત્ર લખો → કિંમતો મૂકો → એકમ તપાસો → પરિણામ સમજાવો')}</p><button class="js soft" id="printSheet">${tr('Print or save sheet as PDF','છાપો અથવા PDF તરીકે સાચવો')}</button></section>
 ${plan}<section id="topics"><h2>${tr('Chapter-wise questions & free PDFs','પ્રકરણવાર પ્રશ્નો અને મફત PDF')}</h2>
 <div class="filters js"><label>${tr('Subject','વિષય')} <select id="subject"><option value="">${tr('All subjects','બધા વિષયો')}</option>${groups.map(g=>'<option>'+esc(g)+'</option>').join('')}</select></label><label>${tr('Find a chapter','પ્રકરણ શોધો')} <input type="search" id="search" placeholder="${tr('Chapter or keyword','પ્રકરણ અથવા શબ્દ')}"></label>
 <a class="btn" href="#plan" id="planLink"></a><output id="matches"></output></div>
 <div class="duo">${topics}</div></section>${support}
 <section id="papers"><h2>${tr('Papers & practice','પ્રશ્નપત્રો અને મહાવરો')}</h2>
 ${cb?`<div class="paper"><h3>Original Smit Sir Commerce papers</h3>${freePracticePapers.filter(p=>p.classLevel===grade).map(p=>`<p>${link(p.pdf,p.title+' · '+p.marks+' marks')}</p>`).join('')}</div>${grade===12?cbsePapers:''}`:gsebPapers}</section>
 ${gu?'<aside class="help"><div><h3>અર્થશાસ્ત્ર કે બિઝનેસ સ્ટડીઝમાં પ્રશ્ન છે?</h3><p>મહેસાણા અથવા ઑનલાઇન મફત ડેમો માટે વિષય, માધ્યમ અને સમયની ઉપલબ્ધતા પૂછો.</p></div>'+link('/admissions-2027-28?class='+grade,'ડેમો માટે પૂછો ↗')+'</aside>':help.replace('"/admissions-2027-28"','"/admissions-2027-28?class='+grade+'"')}
 <section><h2>${tr('Other classes and mediums','અન્ય ધોરણ અને માધ્યમ')}</h2><div class="links">${tracks.filter(x=>x.id!==id).map(x=>link(x.url,x.label)).join('')}</div></section>`;
 const title=tr(label.replaceAll(' · ',' ')+' Commerce '+(grade===12?'Board':'Final')+' Revision 2027','GSEB ધોરણ '+grade+' વાણિજ્ય · ગુજરાતી માધ્યમ '+exam+' પરીક્ષા 2027');
 const intro=tr(list.length+' topics for your '+exam+' exams. Try a mini mock, revise formulas and choose chapters for your own plan.',exam+' પરીક્ષા માટે '+list.length+' વિષયમુદ્દા. કસોટી આપો, સૂત્રો સમજો અને તમારી યોજના બનાવો.');
 await writePage(url,title,title+'. '+intro,label+(gu?' · વાણિજ્ય પુનરાવર્તન 2027':' · Commerce revision 2027'), intro,markup,id);
 console.log('[exam] '+route+' '+list.length+' checked topics, '+tests[id].length+' test items');
}

