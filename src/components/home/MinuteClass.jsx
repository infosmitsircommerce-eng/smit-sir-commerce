import { Link } from 'react-router-dom';
import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, RotateCcw } from 'lucide-react';
import { trackEvent } from '../../lib/analytics';

const cases = {
  'micro-1': {
    answer: 1,
    en: ['The last ₹40', 'Asha has ₹40. She can buy a notebook or a fruit bowl. She picks the notebook.',
      'What is her opportunity cost?', ['The notebook she buys', 'The fruit bowl she gives up', 'Both items together'],
      'She gets to keep the notebook. The fruit bowl was her next best choice, and now she has to give it up.',
      'Opportunity cost is the value of the next best alternative forgone.'],
    gu: ['છેલ્લા ₹40', 'આશા પાસે ₹40 છે. તે એક નોટબુક અથવા એક વાટકી ફળ ખરીદી શકે છે. તે નોટબુક લે છે.',
      'આશાનો વૈકલ્પિક ખર્ચ શું છે?', ['તેણે ખરીદેલી નોટબુક', 'તેણે જતી કરેલી ફળની વાટકી', 'બંને વસ્તુઓ સાથે'],
      'આશાને નોટબુક મળે છે. તેનો બીજો શ્રેષ્ઠ વિકલ્પ ફળની વાટકી હતો, જે તેણે જતો કર્યો.',
      'પસંદગી કરતી વખતે જતા કરેલા બીજા શ્રેષ્ઠ વિકલ્પનું મૂલ્ય એટલે વૈકલ્પિક ખર્ચ.']
  },
  'bst-2': {
    answer: 0,
    en: ['Two bosses, one bag', 'At a schoolbag factory, one boss tells Riya to pack a bag. Another tells her to unpick its zip. Both want it done now.',
      'Which principle is being violated?', ['Unity of command', 'Unity of direction', 'Division of work'],
      'Count the people giving orders to Riya. There are two. Unity of direction concerns one plan for activities with the same goal.',
      'Under unity of command, each employee should receive orders from only one superior.'],
    gu: ['બે અધિકારી, એક બૅગ', 'એક અધિકારી રિયાને બૅગ પૅક કરવા કહે છે. બીજા તેની ચેઇન કાઢવા કહે છે. બંનેને કામ હમણાં જ જોઈએ છે.',
      'કયા સિદ્ધાંતનો ભંગ થાય છે?', ['હુકમની એકવાક્યતા', 'દિશાની એકવાક્યતા', 'શ્રમવિભાજન'],
      'રિયાને બે અધિકારી હુકમ આપે છે. દિશાની એકવાક્યતા એકસરખા હેતુવાળી પ્રવૃત્તિઓ માટે એક યોજના સાથે જોડાયેલી છે.',
      'હુકમની એકવાક્યતા મુજબ કર્મચારીને એક જ ઉપરી અધિકારી પાસેથી હુકમ મળવા જોઈએ.']
  },
  'bst-9': {
    answer: 2,
    en: ['A new packing machine', 'A snack company has picked an ₹8 lakh machine. Now the owners must choose between a bank loan and issuing shares.',
      'Which decision are they making now?', ['Investment decision', 'Dividend decision', 'Financing decision'],
      'Choosing the machine was the investment decision. Now the owners are deciding where the ₹8 lakh should come from.',
      'A financing decision determines the sources of funds and the proportion to raise from each source.'],
    gu: ['પૅકિંગ માટે નવું મશીન', 'નાસ્તો બનાવતી કંપનીએ ₹8 લાખનું મશીન પસંદ કર્યું છે. હવે માલિકો બૅન્કમાંથી લોન લેવી કે શેર બહાર પાડવા તે વિચારે છે.',
      'હવે કયો નિર્ણય લેવાઈ રહ્યો છે?', ['રોકાણનો નિર્ણય', 'ડિવિડન્ડનો નિર્ણય', 'નાણાં મેળવવાનો નિર્ણય'],
      'મશીન પસંદ કરવું એ રોકાણનો નિર્ણય હતો. હવે ₹8 લાખ ક્યાંથી મેળવવા તે નક્કી કરવાનું છે.',
      'નાણાં મેળવવાના નિર્ણયમાં કયા સ્રોતમાંથી કેટલા પ્રમાણમાં નાણાં મેળવવાં તે નક્કી થાય છે.']
  }
};

export default function MinuteClass({books,index,onChange,gu}) {
  const [attempts,record]=useState({});
  const panel=useRef(null);
  const book=books[index];
  if(!book || !cases[book.id])return null;
  const choose=(en,gj)=>gu?gj:en;
  const item=cases[book.id];
  const [title,story,question,answers,why,line]=gu?item.gu:item.en;
  const selected=attempts[book.id];
  const done=selected!=null;
  const admission = book.subject==='micro' ? 'class=11&subject=Economics' : 'class=12&subject=Business%20Studies';
  const today = Date.now();
  const january = today >= Date.parse('2027-01-01T00:00:00+05:30') && today < Date.parse('2027-02-01T00:00:00+05:30');
  const right=selected===item.answer;
  function show(n,reset=false) {
    if(reset)record({});
    onChange(n);
    requestAnimationFrame(()=>{
      panel.current?.focus({preventScroll:true});
      panel.current?.scrollIntoView({block:'start'});
    });
  }
  function answer(i) {
    record(prev=>({...prev,[book.id]:i}));
    void trackEvent('home_lesson_answer',{chapter:book.id,correct:i===item.answer});
  }
  const remaining=books.findIndex(b=>attempts[b.id]==null);
  return <section id="minute-class" tabIndex={-1} ref={panel} aria-labelledby="minute-title" className="ssc-minute section-light">
    <div className="minute-head">
      <div>
        <p className="ssc-home-eyebrow"><span className="ink-stroke"/>{choose('Smit Sir explains','સ્મિત સર સમજાવે છે')}</p>
        <h2 id="minute-title">{choose('Try a 60-second class','૬૦ સેકન્ડનો ક્લાસ અજમાવો')}</h2>
      </div>
      <div className="minute-picks" role="group" aria-label={choose('Choose a story','એક વાર્તા પસંદ કરો')}>
        {books.map((b,i)=><button type="button" key={b.id} onClick={()=>onChange(i)} aria-pressed={index===i}>
          {attempts[b.id]!=null && <Check size={15} aria-label={choose('Answered','જવાબ આપ્યો')}/>}
          {gu?['બજાર','ફૅક્ટરી','નાણાં'][i]:['At the market','At the factory','Money matters'][i]}
        </button>)}
      </div>
    </div>
    <div className="minute-sheet" key={book.id}>
      <div className="minute-story">
        <span className="minute-label">{book.subject==='micro'?choose('Class 11 · Economics','ધોરણ 11 · અર્થશાસ્ત્ર'):choose('Class 12 · Business Studies','ધોરણ 12 · બિઝનેસ સ્ટડીઝ')} &nbsp; / &nbsp; {choose('Ch.','પ્ર.')} {book.n}</span>
        <div className="minute-art"><img src={book.cover} alt="" width="816" height="1154"/></div>
        <h3>{title}</h3>
        <p>{story}</p>
      </div>
      <div className="minute-quiz">
        <div aria-live="polite" aria-atomic="true">
          {!done?<><span className="minute-label">{choose('Your turn','હવે તમારો વારો')} &nbsp; · &nbsp; {index+1} / {books.length}</span>
            <h3>{question}</h3></>:<>
            <span className={'minute-label '+(right?'correct':'retry')}>{right?choose('Correct','સાચો જવાબ'):choose('The correct answer','સાચો જવાબ')}</span>
            <h3>{answers[item.answer]}</h3>
            <p>{why}</p>
            <div className="minute-key"><strong>{choose('Write this in your exam','પરીક્ષામાં આ રીતે લખો')}</strong>{line}</div>
          </>}
        </div>
        {!done?<div className="minute-options" role="group" aria-label={question}>
          {answers.map((option,i)=><button key={option} type="button" onClick={()=>answer(i)}><b>{'ABC'[i]}</b>{option}<ArrowRight size={16}/></button>)}
        </div>:<div className="minute-result">
          <button type="button" onClick={()=>remaining<0?show(0,true):show(remaining)}>
            {remaining<0?choose('Try again','ફરી અજમાવો'):choose('Next story','આગળની વાર્તા')}
            {remaining<0?<RotateCcw size={16}/>:<ArrowRight size={16}/>}
          </button>
          <a href={book.demo} target="_blank" rel="noopener noreferrer">{choose('Free PDF','મફત PDF')} · {book.pages} {choose('pages','પાનાં')} <ArrowUpRight size={16}/></a>
        </div>}
        {done && <aside style={{borderTop:'1px solid #abc4b9',marginTop:18,paddingTop:16}}>
          <strong style={{display:'block',fontSize:'1rem',color:'#184c40'}}>
            {january ? choose('January demos · Mehsana & online','જાન્યુઆરી ડેમો · મહેસાણા અને ઑનલાઇન') : choose('Mehsana & online','મહેસાણા અને ઑનલાઇન')}
          </strong>
          <p style={{margin:'6px 0 10px',fontSize:'1rem'}}>{choose('Bring one question from your last test. We’ll work it out together.','છેલ્લી કસોટીનો એક પ્રશ્ન લાવો. આપણે સાથે મળીને ઉકેલીએ.')}</p>
          <Link data-lesson-demo={book.id} className="ssc-home-primary" to={'/admissions-2027-28?'+admission}
            onClick={()=>void trackEvent('home_demo_click',{placement:'minute-class',chapter:book.id,campaign:'admissions-2027-28'})}>
            {choose('Request a free demo','મફત ડેમો માગો')} <ArrowRight size={16} aria-hidden="true"/>
          </Link>
        </aside>}
      </div>
    </div>
  </section>;
}
