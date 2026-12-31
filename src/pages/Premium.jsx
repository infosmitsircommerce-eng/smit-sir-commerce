import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, LockKeyhole, Search, X, ZoomIn } from 'lucide-react';
import SEO from '../components/ui/SEO';
import { useAuth } from '../context/AuthContext';
import { trackEvent } from '../lib/analytics';
import { chapterPrice, collectionPrice, subjects, shelf, demos, totalPages } from '../data/premiumShelf';
import SpccPremiumCatalogue from '../components/premium/SpccPremiumCatalogue';
import PremiumInterestForm from '../components/premium/PremiumInterestForm';
import useCheckoutAvailability from '../lib/useCheckoutAvailability';
import { PREMIUM_MEGA_PACK } from '../data/premiumMegaPack';
import './premiumShelf.css';

const featured = [shelf[4],shelf[14],shelf[5],shelf[21]];
const number = n => String(n).padStart(2,'0');
const price = n => '₹' + n.toLocaleString('en-IN');
const findBook = id => shelf.find(b => b.id === id);
const jump = id => document.getElementById(id)?.scrollIntoView({block:'start'});

function Cover({book, priority=false}) {
  return <img width="816" height="1154" alt={book.title + ' · first page'} src={book.cover}
    loading={priority ? 'eager' : 'lazy'} decoding="async" />;
}
function DemoLink({book}) {
  return <a className="pb-button" href={book.demo} target="_blank" rel="noopener noreferrer"
    onClick={() => void trackEvent('premium_demo_open',{chapter:book.id})}>
    Read all {book.pages} pages free <ArrowUpRight size={18}/></a>;
}
function Introduction({open}) {
  const [which,pick] = useState(0);
  const book = featured[which];
  return <section className="pb-hero">
    <div className="pb-shell pb-split">
      <div>
        <div className="pb-small"><BookOpen size={19}/> PremiumBooks &nbsp; / &nbsp; CBSE 11 &amp; 12</div>
        <h1>Why <em>Premium?</em></h1>
        <blockquote>“There’s no such thing as a free lunch.”</blockquote>
        <p>Your canteen offers a free sandwich. The queue takes up your entire break. If you would have played cricket instead, <strong>the game you missed is your opportunity cost.</strong></p>
        <p>That’s how we teach. Start with a moment you know, learn the textbook term, then try an exam question and check the answer.</p>
        <div className="pb-row"><button className="pb-button gold" onClick={()=>jump('chapters')}>Browse {shelf.length} chapters <ArrowRight size={18}/></button>
          <button className="pb-link" onClick={()=>jump('prices')}>See prices</button></div>
      </div>
      <div className="pb-stage">
        <button className="pb-hardback" onClick={()=>open(book)} aria-label={'Preview '+book.title}>
          <span key={book.id} className="pb-page"><Cover book={book} priority/></span>
          <span className="pb-sticker"><ZoomIn size={17}/> Page 1</span>
        </button>
        <div className="pb-pager">
          <button aria-label="Previous featured book" onClick={()=>pick((which+featured.length-1)%featured.length)}><ChevronLeft/></button>
          <span aria-live="polite"><span className="sr-only">{book.title}</span>{number(which+1)} / {number(featured.length)}</span>
          <button aria-label="Next featured book" onClick={()=>pick((which+1)%featured.length)}><ChevronRight/></button>
        </div>
      </div>
    </div>
  </section>;
}
function BookDialog({book,close,choose}) {
  const ref = useRef(null);
  const [zoom,setZoom] = useState(false);
  useEffect(()=>{
    const node=ref.current, previous=document.body.style.overflow;
    node.showModal();
    document.body.style.overflow='hidden';
    return ()=>{node.close();document.body.style.overflow=previous};
  },[]);
  return <dialog ref={ref} className="pb-dialog" aria-labelledby="pb-title"
    onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===e.currentTarget)close()}}>
    <div className="pb-toolbar"><span>PAGE 01 &nbsp; / &nbsp; {book.pages}</span><button onClick={close} aria-label="Close preview"><X/></button></div>
    <div className="pb-reader">
      <div className="pb-zoom"><button className={zoom?'large':''} onClick={()=>setZoom(!zoom)} aria-label={zoom?'Fit page':'Enlarge page'} aria-pressed={zoom}>
        <Cover book={book} priority/></button></div>
      <div className="pb-lesson">
        <div className="pb-small">{subjects[book.subject]} · Ch {number(book.n)}</div>
        <h2 id="pb-title">{book.title}</h2>
        <p className="pb-muted">Tap the page to zoom. {book.demo?'The complete chapter is available below.':'The remaining pages are private.'}</p>
        <div className="pb-quiz"><span className="pb-small">Try it yourself</span>
          <p>{book.question}</p><details><summary>Show the answer</summary><p>{book.answer}</p></details>
        </div>
        {book.demo?<DemoLink book={book}/>:<>
          <button className="pb-button" onClick={()=>choose(book)}>Compare prices <ArrowRight size={17}/></button>
          <span className="pb-note"><LockKeyhole size={14}/> Full PDF locked · Purchases paused</span>
        </>}
      </div>
    </div>
  </dialog>;
}
function Prices({selected,open}) {
  const [count,setCount]=useState(4);
  const amount=chapterPrice*count;
  return <section id="prices" className="pb-pricing"><div className="pb-shell">
    <div className="pb-small">02 &nbsp; / &nbsp; Price guide</div>
    <h2>One chapter or the collection?</h2>
    <p className="pb-muted"><strong>Purchases are paused.</strong> These are one-time prices. You can preview every book and read three complete chapters now.</p>
    <div className="pb-plans">
      <article><span className="pb-small">Single chapter</span><h3>{price(chapterPrice)} <small>once</small></h3>
        <p>One paid chapter from either subject, with detailed notes, worked examples and a revision map.</p>
        <button className="pb-choice" onClick={()=>open(selected)}>
          <Cover book={selected}/><span><small>{subjects[selected.subject]} · Ch {number(selected.n)}</small>{selected.title}</span><ZoomIn size={18}/></button>
        <button className="pb-link" onClick={()=>jump('chapters')}>Browse other chapters</button>
      </article>
      <article className="pb-full"><span className="pb-small">Mega Pack &nbsp; / &nbsp; Full collection</span><h3>{price(collectionPrice)} <small>once</small></h3>
        <p>All {shelf.length} PremiumBooks titles in this collection, including the three demos. {totalPages} original pages in English.</p>
        <ul><li>Class 11 Microeconomics <b>13 PDFs</b></li><li>Class 12 Business Studies <b>12 PDFs</b></li></ul>
        <button className="pb-link" onClick={()=>jump('samples')}>Read the sample chapters</button>
      </article>
    </div>
    <p className="pb-fine">Both options include the chapter’s practice questions and solutions. A complimentary printable question book collects those same pages for revision. Separate SPCC packs and unpublished titles are excluded.</p>
    <div className="pb-math">
      <div><label htmlFor="pb-count">How many paid chapters do you need?</label>
        <div className="pb-calc"><input id="pb-count" type="range" min="1" max={shelf.length-demos.length} value={count} onChange={e=>setCount(Number(e.target.value))}/><output htmlFor="pb-count">{count}</output></div>
      </div>
      <div aria-live="polite"><b>{count} × {price(chapterPrice)} = {price(amount)}</b>
        <p>{amount>collectionPrice?'The collection costs '+price(amount-collectionPrice)+' less.':'Buying individually costs '+price(collectionPrice-amount)+' less.'}</p></div>
    </div>
  </div></section>;
}
// Preserve the existing enquiry route for the separate, older subject catalogue.
function ExistingCatalogue() {
  const availability=useCheckoutAvailability();
  return <div className="pb-legacy">
    <p>Existing subject packs and Complete Commerce access are unchanged. For downloads and practice, open your original library.</p>
    <div className="pb-row">
      <Link to="/premium/economics?board=CBSE">CBSE Economics</Link><Link to="/premium/economics?board=GSEB">GSEB Economics</Link>
      <Link to="/premium/cbse-12-business-studies">Business Studies</Link><Link to="/premium/accountancy">GSEB Accountancy</Link>
      <Link to="/premium/cbse-12-accountancy">CBSE Accountancy</Link><Link to="/board-booster-packs">Subject packs</Link>
    </div>
    {availability.status !== 'available' && <details><summary>Ask about existing Complete Commerce access</summary>
      <PremiumInterestForm product={PREMIUM_MEGA_PACK} status={availability.status} retry={availability.retry}/></details>}
    <SpccPremiumCatalogue/>
  </div>;
}
export default function Premium(){
  const {user}=useAuth();
  const [params,setParams]=useSearchParams();
  const initial=findBook(params.get('book'));
  const [subject,setSubject]=useState(initial?.subject || (params.get('subject')==='bst'?'bst':'micro'));
  const [filter,setFilter]=useState('');
  const [expanded,expand]=useState(false);
  const [selected,select]=useState(initial&&!initial.demo?initial:shelf[4]);
  const [showLegacy,setLegacy]=useState(false);
  const book=findBook(params.get('book'));
  const query=filter.trim().toLowerCase();
  const visible=shelf.filter(b=>b.subject===subject&&(!query||b.title.toLowerCase().includes(query)||String(b.n)===query||number(b.n)===query));
  const list=expanded||query?visible:visible.slice(0,4);
  useEffect(()=>{
    void trackEvent('premium_page_view',{source:params.get('from')||'direct'},user?.id||null);
    if(params.get('plan')==='999')jump('prices');
    else if(params.has('subject')&&!params.has('book'))jump('chapters');
  },[user?.id]);
  function open(b){
    void trackEvent('premium_preview_open',{chapter:b.id});
    const next=new URLSearchParams(params);next.set('book',b.id);next.delete('plan');
    setParams(next,{replace:true,preventScrollReset:true});
  }
  function close(){
    const next=new URLSearchParams(params);next.delete('book');
    setParams(next,{replace:true,preventScrollReset:true});
  }
  function choose(b){
    select(b);setSubject(b.subject);setFilter('');close();
    requestAnimationFrame(()=>jump('prices'));
  }
  return <main className="pb">
    <SEO title="PremiumBooks • CBSE Commerce previews and prices" description="Preview 25 illustrated chapters in Class 11 Microeconomics and Class 12 Business Studies. Read three complete PDFs free. ₹299 per paid chapter or ₹999 for the collection. Purchases paused." path="/premium"/>
    <Introduction open={open}/>
    <div className="pb-ribbon"><span>{shelf.length} illustrated chapters</span><i/><span>{totalPages} pages</span><i/><span>3 full demos</span></div>
    <section className="pb-shell pb-section" id="chapters">
      <div className="pb-small">01 &nbsp; / &nbsp; The bookshelf</div>
      <h2>Open a chapter.</h2>
      <p className="pb-muted">See the real first page, then try a question before you reveal the answer.</p>
      <div className="pb-tools">
        <div role="group" aria-label="Choose a subject">{Object.entries(subjects).map(([key,title])=>
          <button key={key} aria-pressed={subject===key} onClick={()=>{setSubject(key);setFilter('');expand(false)}}>{title}</button>)}</div>
        <label><Search size={18}/><input type="search" placeholder="Title or chapter number" aria-label="Find a chapter in this subject" value={filter} onChange={e=>setFilter(e.target.value)}/></label>
      </div>
      <div className="pb-grid">{list.map(b=><button className="pb-card" key={b.id} onClick={()=>open(b)}>
        <span className="pb-paper"><Cover book={b}/><span>{b.demo?'Full demo':'Page 1'} <ZoomIn size={14}/></span></span>
        <span className="pb-small">Ch {number(b.n)} &nbsp; / &nbsp; {b.pages} pages</span><strong>{b.title}</strong>
      </button>)}</div>
      <p className="sr-only" role="status">{list.length} chapters shown</p>
      {!list.length&&<p>No match in {subjects[subject]}. <button className="pb-link" onClick={()=>setFilter('')}>Clear search</button></p>}
      {!query&&<button className="pb-button outline" aria-expanded={expanded} onClick={()=>{expand(!expanded);if(expanded)jump('chapters')}}>{expanded?'Show fewer':'Show all '+visible.length+' chapters'}</button>}
    </section>
    <Prices selected={selected} open={open}/>
    <section className="pb-shell pb-section" id="samples">
      <div className="pb-small">03 &nbsp; / &nbsp; Full PDF demos</div><h2>Read a complete chapter.</h2>
      <p className="pb-muted">No sign-in required. Each PDF opens in a new tab.</p>
      {demos.map(b=><article key={b.id} className="pb-sample"><Cover book={b}/><div><div className="pb-small">{subjects[b.subject]} · Ch {number(b.n)}</div>
        <h3>{b.title}</h3><p>{b.question}</p></div><DemoLink book={b}/></article>)}
      <div className="pb-row"><Link className="pb-link" to="/my-purchases">My purchases</Link><Link className="pb-link" to="/study-material">Free study material</Link></div>
      <details className="pb-other" onToggle={e=>setLegacy(e.currentTarget.open)}><summary>Other subjects, SPCC and existing packs</summary>{showLegacy&&<ExistingCatalogue/>}</details>
    </section>
    {book&&<BookDialog key={book.id} book={book} close={close} choose={choose}/>}
  </main>;
}
