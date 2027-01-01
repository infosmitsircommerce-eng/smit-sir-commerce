// Only chapter preferences are kept on this device. No student details or quiz answers are stored.
(()=>{
 const $=id=>document.getElementById(id);
 const rows=Array.from(document.querySelectorAll('.topic')), key='ssc-plan-2027-'+document.body.dataset.track;
 const tr=(en,gu)=>document.documentElement.lang.startsWith('gu')?gu:en;
 const picks=rows.map(r=>r.querySelector('input'));
 const selected=()=>rows.filter((r,i)=>picks[i].checked);
 const quiz=$('quiz'),questions=Array.from(quiz.querySelectorAll('fieldset'));
 function resetScore(){
   $('result').textContent='';
   for(const el of questions){el.querySelector('.solution').hidden=true;el.classList.remove('miss')}
 }
 quiz.onreset=quiz.onchange=resetScore;
 quiz.onsubmit=e=>{
  e.preventDefault();
  let score=0;
  questions.forEach(el=>{
    const input=el.querySelector(':checked'),correct=input?.value===el.dataset.key;
    if(correct)score++;
    el.classList.toggle('miss',!correct);
    const sol=el.querySelector('.solution');sol.hidden=false;
    const b=sol.querySelector('b');b.dataset.original ||= b.textContent;
    b.textContent=(correct?tr('Correct','સાચો જવાબ'):input?tr('Review','ફરી જુઓ'):tr('Skipped','છોડી દીધો'))+' · '+b.dataset.original;
  });
  $('result').textContent=score+' / '+questions.length+' · '+tr('Read the working above. Add difficult chapters to your plan.','ઉપરની સમજૂતી વાંચો. કઠિન પ્રકરણો યોજનામાં ઉમેરો.');
  $('result').focus();
 };
 const filters=()=>{
   const q=$('search').value.trim().toLowerCase().normalize(),g=$('subject').value;
   let count=0;
   for(const row of rows){row.hidden=!!((g&&g!==row.dataset.group)||!row.textContent.toLowerCase().normalize().includes(q));if(!row.hidden)count++}
   $('matches').textContent=count?count+' / '+rows.length+tr(' topics',' વિષયમુદ્દા'):tr('No match. Clear the search or change subject.','શોધ બદલો અથવા બીજો વિષય પસંદ કરો.');
 };
 $('search').oninput=$('subject').onchange=filters;
 function save(){
  const list=selected().map(r=>r.querySelector('a').pathname+r.querySelector('a').hash);
  $('planLink').textContent=tr('My plan','યોજના')+' ('+list.length+')';
  $('schedule').replaceChildren();$('printPlan').hidden=true;
  try{
   localStorage.setItem(key,JSON.stringify({list,days:$('days').value,minutes:$('minutes').value}));
   $('saved').textContent=list.length+tr(' selected · Saved on this device.',' પસંદ કર્યાં · આ ઉપકરણમાં સાચવ્યાં.');
  }catch{$('saved').textContent=tr('This plan lasts until you leave.','આ યોજના પાનું બંધ થાય ત્યાં સુધી જ રહેશે.')}
 }
 const make=()=>{
   const list=selected(),days=Number($('days').value),minutes=Number($('minutes').value),out=$('schedule');
   out.replaceChildren();
   if(!list.length){out.textContent=tr('Select at least one chapter first.','પહેલાં ઓછામાં ઓછું એક પ્રકરણ પસંદ કરો.');return}
   const sessions=Math.min(list.length,Math.max(1,Math.floor(minutes/10))*days);
   if(sessions<list.length)out.textContent=tr('Time for '+sessions+' topics. Increase your days or minutes to fit all '+list.length+'.','આ સમયમાં '+sessions+' મુદ્દા સમાવી શકાય. બધા માટે વધુ દિવસ અથવા મિનિટ પસંદ કરો.');
   const n=Math.max(days,sessions);
   for(let day=0;day<days;day++){
     const line=document.createElement('p'),b=document.createElement('b');
     b.textContent=tr('Day ','દિવસ ')+(day+1)+' · '+minutes+tr(' min',' મિનિટ');line.append(b);
     const start=Math.floor(day*n/days),end=Math.floor((day+1)*n/days),work=Math.floor(minutes/(end-start));
     for(let i=start;i<end;i++){
       const row=list[i%list.length],a=document.createElement('a');
       a.href='#'+row.id;a.textContent=row.querySelector('h3').textContent;
       a.onclick=()=>{$('subject').value='';$('search').value='';filters()};
       const time=work+(i===end-1?minutes-work*(end-start):0);
       const check=Math.max(2,Math.round(time/4));
       line.append(document.createElement('br'),a,' · ',(time-check)+tr(' min ',' મિનિટ '),i>=list.length?tr('retry without notes','નોંધ વિના ફરી પ્રયાસ'):tr('study and solve','વાંચન અને મહાવરો'),' + '+check+tr(' min correct mistakes',' મિનિટ ભૂલ સુધારો'));
     }
     out.append(line);
   }
   $('printPlan').hidden=false;
 };
 $('clear').onclick=()=>{picks.forEach(e=>e.checked=false);save()};
 $('make').onclick=make;
 [...picks,$('days'),$('minutes')].forEach(el=>el.onchange=save);
 try{
   const data=JSON.parse(localStorage.getItem(key)||'{}');
   if(Array.isArray(data.list)){
     for(const id of ['minutes','days'])if([...$(id).options].some(o=>o.value===data[id]))$(id).value=data[id];
     rows.forEach((r,i)=>{const a=r.querySelector('a');picks[i].checked=data.list.includes(a.pathname+a.hash)});
   }
 }catch{}
 for(const [button,target] of [['printTest','test'],['printPlan','plan'],['printSheet','formulas']]){
   $(button).onclick=()=>{document.body.dataset.print=target;$(target).classList.add('printing');window.print()};
 }
 window.onafterprint=()=>{delete document.body.dataset.print;document.querySelectorAll('.printing').forEach(s=>s.classList.remove('printing'))};
 save();filters();if(selected().length)make();
 document.querySelectorAll('.js').forEach(el=>el.classList.add('ready'));
})();
