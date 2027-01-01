import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, BookOpen, ChevronLeft, ChevronRight, LockKeyhole, Search, X, ZoomIn } from 'lucide-react';
import SEO from '../components/ui/SEO';
import { useAuth } from '../context/AuthContext';
import { trackEvent } from '../lib/analytics';
import { subjects, shelf, demos, totalPages } from '../data/premiumShelf';
import SpccPremiumCatalogue from '../components/premium/SpccPremiumCatalogue';
import PremiumInterestForm from '../components/premium/PremiumInterestForm';
import useCheckoutAvailability from '../lib/useCheckoutAvailability';
import { PREMIUM_MEGA_PACK } from '../data/premiumMegaPack';
import SubjectSampler from '../components/premium/SubjectSampler';
import PremiumBookOrders from '../components/premium/PremiumBookOrders';
import PremiumBookCheckout from '../components/premium/PremiumBookCheckout';
import { bookPrices, offerEnds } from '../data/premiumBookOffer';
import './premiumShelf.css';

const featured = [shelf.find(b=>b.id==='bst11-1'),shelf[4],shelf[14],shelf.find(b=>b.id==='bst11-8')];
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
function Introduction({open, pricing}) {
  const [which,pick] = useState(0);
  const book = featured[which];
  return <section className="pb-hero">
    <div className="pb-shell pb-split">
      <div>
        <div className="pb-small"><BookOpen size={19}/> Smit Sir Commerce · English medium</div>
        <h1>The <em>PremiumBooks</em><br/>Collection</h1>
        <p className="pb-deck">Illustrated chapter notes for Class 11 Microeconomics and Class 11 &amp; 12 Business Studies. Study a worked example, draw the diagram, then test yourself with the chapter workbook.</p>
        <div className="pb-row"><button className="pb-button gold" onClick={()=>jump('samples')}>Read a free chapter <ArrowUpRight size={18}/></button>
          <button className="pb-link" onClick={()=>jump('chapters')}>Explore the bookshelf <ArrowRight size={17}/></button></div>
        <p className="pb-muted"><a className="pb-link" href="/premium?subject=bst11#chapters">New: Class 11 Business Studies · 11 books · 594 pages <ArrowUpRight size={16}/></a></p>
        <button className="pb-hero-offer" onClick={()=>jump('prices')}>
          <span>{pricing.onOffer ? 'New Year offer · through 10 Jan 2027' : 'Collection pricing'}</span>
          <strong>One chapter {price(pricing.chapter)} <i> / </i> All {shelf.length} books {price(pricing.collection)}</strong>
        </button>
      </div>
      <div className="pb-stage">
        <div className="pb-display" aria-hidden="true"><img src={featured[(which+1)%featured.length].cover} alt=""/><img src={featured[(which+2)%featured.length].cover} alt=""/></div>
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
          <span className="pb-note"><LockKeyhole size={14}/> Full PDF unlocks after payment verification</span>
        </>}
      </div>
    </div>
  </dialog>;
}
function Prices({selected,open,pricing,buy,select}) {
  const { chapter: chapterPrice, collection: collectionPrice, onOffer } = pricing;
  const [count,setCount]=useState(4);
  const amount=chapterPrice*count;
  return <section id="prices" className="pb-pricing"><div className="pb-shell">
    <div className="pb-small">{onOffer ? 'New Year offer · through 10 January 2027 (IST)' : 'Choose your edition'}</div>
    <h2>One chapter or the collection?</h2>
    <p className="pb-muted">One payment. Read {demos.length} complete chapters free, then choose the books you want to keep.</p>
    <div className="pb-plans">
      <article><span className="pb-small">Single chapter</span>{onOffer && <div className="pb-discount"><span>65% off</span><small>From 11 Jan · ₹854</small></div>}<h3>{price(chapterPrice)} <small>once</small></h3>
        <p>One paid chapter from any listed subject, with detailed notes, worked examples and a revision map.</p>
        <label className="pb-plan-select">Choose your chapter<select value={selected.id} onChange={e=>select(findBook(e.target.value))}>{Object.entries(subjects).map(([id,name])=><optgroup key={id} label={name}>{shelf.filter(b=>b.subject===id&&!b.demo).map(b=><option key={b.id} value={b.id}>Ch {number(b.n)} · {b.title}</option>)}</optgroup>)}</select></label>
        <button className="pb-choice" onClick={()=>open(selected)}>
          <Cover book={selected}/><span><small>{subjects[selected.subject]} · Ch {number(selected.n)}</small>{selected.title}</span><ZoomIn size={18}/></button>
        <button className="pb-button pb-buy" onClick={()=>buy(selected.id)}>Get this chapter <ArrowRight size={17}/></button>
      </article>
      <article className="pb-full"><span className="pb-small">Mega Pack &nbsp; / &nbsp; Full collection</span>{onOffer && <div className="pb-discount"><span>69% off</span><small>From 11 Jan · ₹3,223</small></div>}<h3>{price(collectionPrice)} <small>once</small></h3>
        <p>All {shelf.length} PremiumBooks titles in this collection, including {demos.length} full free demos. {totalPages} original pages in English.</p>
        <ul>{Object.entries(subjects).map(([key,label])=><li key={key}>{label} <b>{shelf.filter(b=>b.subject===key).length} PDFs</b></li>)}</ul>
        <button className="pb-button gold pb-buy" onClick={()=>buy('collection')}>Get the collection <ArrowRight size={17}/></button>
      </article>
    </div>
    <p className="pb-fine">Both options include the chapter’s practice questions and solutions. Practice questions and solutions are included inside the chapter PDFs. Separate SPCC packs and unpublished titles are excluded.</p>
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
      <Link to="/premium/cbse-12-accountancy">CBSE Accountancy</Link><a href="/gseb-class-11-gujarati-accountancy-premium.html">GSEB 11 Gujarati Accountancy PremiumBooks</a><Link to="/board-booster-packs">Subject packs</Link>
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
  const requestedSubject = params.get('subject');
  const [subject,setSubject]=useState(initial?.subject || (Object.prototype.hasOwnProperty.call(subjects,requestedSubject)?requestedSubject:'micro'));
  const [filter,setFilter]=useState('');
  const [expanded,expand]=useState(false);
  const [selected,select]=useState(initial&&!initial.demo?initial:shelf[4]);
  const {hash,key}=useLocation();
  const legacy = useRef(null);
  const [showLegacy,setLegacy]=useState(hash==='#spcc-premium');
  useEffect(()=>{
    if(hash!=='#spcc-premium')return;
    legacy.current.open=true;
    setLegacy(true);
    const frame=requestAnimationFrame(()=>{
      const target=document.getElementById('spcc-premium');
      target?.scrollIntoView({block:'start'});
      target?.focus({preventScroll:true});
    });
    return ()=>cancelAnimationFrame(frame);
  },[hash,key]);
  const book=findBook(params.get('book'));
  const requested = params.get('checkout');
  const checkout = requested === 'collection' || shelf.some(b => !b.demo && b.id === requested) ? requested : null;
  const [pricing, setPricing] = useState(() => bookPrices());
  useEffect(() => {
    const refresh = () => setPricing(bookPrices());
    const remaining = offerEnds - Date.now();
    const timer = remaining >= 0 && remaining < 2147483646 ? setTimeout(refresh, remaining + 1) : null;
    window.addEventListener('focus', refresh);
    return () => { clearTimeout(timer); window.removeEventListener('focus', refresh); };
  }, []);
  function buy(item) {
    const next = new URLSearchParams(params);
    next.delete('book');
    if (item) next.set('checkout',item); else next.delete('checkout');
    setParams(next,{replace:true,preventScrollReset:true});
  }
  const query=filter.trim().toLowerCase();
  const visible=shelf.filter(b=>b.subject===subject&&(!query||b.title.toLowerCase().includes(query)||String(b.n)===query||number(b.n)===query));
  const list=expanded||query?visible:visible.slice(0,4);
  useEffect(()=>{
    void trackEvent('premium_page_view',{source:params.get('from')||'direct'},user?.id||null);
    if(hash==='#spcc-premium')return;
    const section=['#samples','#subject-preview','#chapters','#class11-business-studies'].includes(hash)?hash.slice(1):params.get('plan')==='999'?'prices':params.has('subject')&&!params.has('book')?'chapters':null;
    if(!section)return;
    const frame=requestAnimationFrame(()=>jump(section));
    return ()=>cancelAnimationFrame(frame);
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
    <SEO title="PremiumBooks • CBSE Commerce previews and prices" description={`Explore ${shelf.length} CBSE Class 11 and 12 Commerce PremiumBooks across Microeconomics and Business Studies. ${totalPages} pages, ${demos.length} full free PDF samples, and protected downloads after PhonePe payment verification.`} path="/premium"/>
    <Introduction open={open} pricing={pricing}/>
    <div className="pb-ribbon"><span>{shelf.length} illustrated chapters</span><i/><span>{totalPages} pages</span><i/><span>{demos.length} full demos</span></div>
    <aside className="pb-shell" style={{paddingTop:20}}>
      <details className="pb-other"><summary>Already paid? Find your order or download</summary>
        <p className="pb-muted">Sign in with the same account. If you have paid but have not submitted your 12-digit reference, reopen that chapter or collection and enter it once. A pending order needs manual verification. Please don’t pay again.</p>
        <Link className="pb-link" to="/my-purchases">Check My Purchases →</Link>
      </details>
    </aside>
    {user && <PremiumBookOrders key={user.id} userId={user.id} open={buy} revision={checkout}/>}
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
    <aside className="pb-excerpt"><div className="pb-shell"><span className="pb-small">Inside the notes · Class 11 Microeconomics</span><blockquote>When did a free lunch cost you a cricket match?</blockquote><p>If the canteen queue takes your entire break, the game you gave up is your <strong>opportunity cost</strong>.</p><button className="pb-link" onClick={()=>open(shelf[0])}>Open the lesson <ArrowUpRight size={16}/></button></div></aside>
    <Prices selected={selected} select={select} open={open} pricing={pricing} buy={buy}/>
    <section className="pb-shell pb-section" id="samples">
      <div className="pb-small">03 &nbsp; / &nbsp; Full PDF demos</div><h2>Read a complete chapter.</h2>
      <p className="pb-muted">No sign-in required. Each PDF opens in a new tab.</p>
      {demos.map(b=><article key={b.id} className="pb-sample"><Cover book={b}/><div><div className="pb-small">{subjects[b.subject]} · Ch {number(b.n)}</div>
        <h3>{b.title}</h3><p>{b.question}</p></div><DemoLink book={b}/></article>)}
      <div className="pb-row"><Link className="pb-link" to="/my-purchases">My purchases</Link><Link className="pb-link" to="/study-material">Free study material</Link></div>
      <details ref={legacy} className="pb-other" onToggle={e=>setLegacy(e.currentTarget.open)}><summary>Other subjects, SPCC and existing packs</summary>{showLegacy&&<ExistingCatalogue/>}</details>
    </section>
    <SubjectSampler/>
    {checkout && <PremiumBookCheckout key={(user?.id || 'guest') + checkout} item={checkout} user={user} close={()=>buy(null)}/>}
    {book&&!checkout&&<BookDialog key={book.id} book={book} close={close} choose={choose}/>}
  </main>;
}

