import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, ArrowUpRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { BUNDLE, SINGLES, WORKBOOK_TABLE, workbookWindowOpen } from '../../data/gsebWorkbooks';
import { supabase } from '../../lib/supabase';
import { localTuitionService } from '../../data/localTuitionService';
import './GsebWorkbooks.css';

function useOffer() {
  const [active, set] = useState(() => workbookWindowOpen());
  useEffect(() => {
    const check = () => set(workbookWindowOpen());
    const timer = setInterval(check, 1000);
    window.addEventListener('focus',check);
    return () => { clearInterval(timer); window.removeEventListener('focus',check); };
  }, []);
  return active;
}

export function GsebWorkbooks({ user, loading, buy }) {
  const active = useOffer();
  const [online,setOnline] = useState(false);
  useEffect(()=>{
    const ctrl=new AbortController();
    if(active) fetch('/api/create-checkout?workbookStatus=1',{signal:ctrl.signal,cache:'no-store'})
      .then(r=>r.ok?r.json():null).then(data=>{if(!ctrl.signal.aborted)setOnline(data?.available===true);}).catch(()=>{});
    return ()=>ctrl.abort();
  },[active]);
  const [grade,setGrade] = useState(12);
  const [subject,choose] = useState('Accountancy');
  const [access,update] = useState(null);
  const [busy,working] = useState('');
  const [error,report] = useState('');
  const [round,retry] = useState(0);
  const [opened,expand] = useState(false);
  const options = SINGLES.filter(b=>b.classLevel === grade);
  const item = options.find(b=>b.subject === subject);
  const owned = user && access?.uid === user.id ? access.books : [];
  const checking = loading || (user && access?.uid !== user.id);
  const ready = !checking && !access?.failed;
  const all = owned.length === SINGLES.length;
  useEffect(()=>{
    let gone=false;
    update(null);
    if (user) {
      supabase.from(WORKBOOK_TABLE).select('product_id').then(({data,error})=>{
        if (!gone) update({uid:user.id, books: SINGLES.filter(b=>data?.some(d=>d.product_id===b.id)), failed:!!error});
      },()=>{ if (!gone) update({uid:user.id,books:[],failed:true}); });
    }
    return ()=>{gone=true};
  },[user?.id,round]);
  useEffect(()=>{
    if (new URLSearchParams(window.location.search).get('section')==='gseb-workbooks')
      document.getElementById('gseb-workbooks')?.scrollIntoView({block:'start'});
  },[]);
  async function download(b) {
    report(''); working(b.id);
    try {
      const {data,error}=await supabase.from(WORKBOOK_TABLE).select('pdf_base64').eq('product_id',b.id).single();
      if(error || !data) throw new Error();
      const bytes = Uint8Array.from(atob(data.pdf_base64),v=>v.charCodeAt(0));
      const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),v=>v.toString(16).padStart(2,'0')).join('');
      if(digest!==b.sha || bytes.length!==b.bytes) throw new Error();
      const a=document.createElement('a');
      const url=URL.createObjectURL(new Blob([bytes],{type:'application/pdf'}));
      a.href=url; a.download='GSEB_'+b.classLevel+'_'+b.subject+'.pdf';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),60000);
    } catch { report('Could not verify this download. Sign in with the purchasing account and retry.'); }
    finally {working('');}
  }
  const enquiry = b => 'https://wa.me/' + localTuitionService.phone.replace(/\D/g,'') + '?text=' + encodeURIComponent('Hi Smit Sir, I would like to buy ' + b.name + ' at ₹' + b.price + ' in the New Year offer. Please confirm the order and share payment and PDF delivery details.');
  return <section id="gseb-workbooks" className="gw27 page-container" aria-label="GSEB exam workbooks">
    {active && <div className="gw27-frame">
      <div className="gw27-feature">
        <div className="gw27-badge">NEW YEAR 2027 &nbsp; / &nbsp; GSEB</div>
        <div className="gw27-books" aria-hidden="true"><i>11</i><i>12</i></div>
        <h2>Commerce<br/>Mega Combo</h2>
        <p>Classes 11 &amp; 12 · All 10 exam workbooks</p>
        <div className="gw27-price">₹799 <span>one-time</span></div>
        <strong className="gw27-save">Save ₹1,191 vs 10 singles at ₹199 each</strong>
        <p>235 pages · 128 chapter cases · 30 extended workshops · 10 timed tests with solutions</p>
        {owned.length>0 && !all && <p>You already have {owned.length} of these books. The bundle price includes them with no credit for past orders.</p>}
        {all ? <b>All ten books are in your library below.</b> : !online ? <a className="gw27-buy" href={enquiry(BUNDLE)} target="_blank" rel="noreferrer">Order all 10 on WhatsApp · ₹799 <ArrowUpRight size={19}/></a> : <button className="gw27-buy" disabled={!ready} onClick={()=>buy(BUNDLE)}>Get all 10 for ₹799 <ArrowUpRight size={19}/></button>}
        {online && <a href={enquiry(BUNDLE)} target="_blank" rel="noreferrer">Ask about the combo on WhatsApp</a>}
      </div>
      <div className="gw27-single">
        <div className="gw27-label">ONE SUBJECT  /  ONE CLASS</div>
        <h3>Pick a workbook</h3>
        <div className="gw27-grades">{[11,12].map(g=><button key={g} aria-pressed={grade===g} onClick={()=>setGrade(g)}>Class {g}</button>)}</div>
        <label htmlFor="gw27-select">Subject</label>
        <select id="gw27-select" value={subject} onChange={e=>choose(e.target.value)}>{options.map(b=><option key={b.id}>{b.subject}</option>)}</select>
        <p key={item.id} className="gw27-count" aria-live="polite"><BookOpen size={18}/> {item.pages} pages · {item.topics} chapter cases</p>
        <p>{grade===12?'Adapted past-paper tasks with question references.':'Original school-exam practice with worked answers.'} Includes one 10-mark test.</p>
        {owned.some(b=>b.id===item.id)? <b>In your library below</b> : !online ? <a className="gw27-buy" href={enquiry(item)} target="_blank" rel="noreferrer">Order on WhatsApp · ₹199 <ArrowUpRight size={18}/></a> : <button className="gw27-buy" disabled={!ready} onClick={()=>buy(item)}>Get {subject} for ₹199 <ArrowUpRight size={18}/></button>}
        {online && <a href={enquiry(item)} target="_blank" rel="noreferrer">Ask about this workbook</a>}
      </div>
      <div className="gw27-foot"><b>Ends 7 Jan 2027 at 11:59 pm IST</b><p>WhatsApp opens a draft order. Send it to Smit Sir for payment instructions. For WhatsApp orders, Smit Sir confirms payment and sends the PDFs manually.</p>English worked solutions with Gujarati concept explanations. These are focused revision PDFs, separate from Complete Commerce, Board Boosters and the longer SPCC packs.
       <button className="gw27-sample" aria-expanded={opened} onClick={()=>expand(!opened)}>{opened?'Hide example':'See a worked example before buying'}</button>
       {opened && <div className="gw27-demo"><b>Class 12 · Accountancy · Admission</b><p>A and B share 3:2. C takes one fifth, equally from both. C pays ₹12,000 for goodwill. How is it divided?</p>
       <p>Each partner gives up 1/10. A keeps 6/10 − 1/10 = 5/10. B keeps 4/10 − 1/10 = 3/10. C has 2/10. The new ratio is 5:3:2. Both sacrificed equally, so each gets ₹6,000.</p>
       <p lang="gu">પાઘડીની રકમ ત્યાગના પ્રમાણમાં વહેંચો. બંનેએ સરખો ત્યાગ કર્યો છે, એટલે બંનેને ₹6,000 મળે.</p></div>}
      </div>
    </div>}
    {checking && <p role="status">Checking your workbooks…</p>}
    {access?.failed && online && <p role="alert">We could not check your access. <button onClick={()=>retry(r=>r+1)}>Retry</button></p>}
    {error && <p role="alert">{error}</p>}
    {!!owned.length && <div className="gw27-library"><h3>Your exam workbooks</h3>
      {owned.map(b=><button key={b.id} disabled={!!busy} onClick={()=>download(b)}><CheckCircle2 size={17}/>{b.shortName} · {busy===b.id?'Opening…':b.pages+' pages'}<Download size={16}/></button>)}
    </div>}
    {!active && !owned.length && !checking && <p>The New Year offer has ended. <Link to="/my-purchases">View past purchases</Link></p>}
  </section>;
}
