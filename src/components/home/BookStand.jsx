import { useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { demos } from '../../data/premiumShelf';
import { trackEvent } from '../../lib/analytics';

// The home collection uses only existing public, full-chapter demos.
const books = ['micro-1','bst-2','bst-9'].map(id => demos.find(book => book.id === id)).filter(Boolean);
export default function BookStand({ gu }) {
  const [index, setIndex] = useState(0);
  const [direction, turn] = useState(1);
  const touch = useRef(null);
  const current = books[index];
  if (!current) return null;
  const label = gu ? 'સંપૂર્ણ PDF વાંચો' : 'Read free PDF';
  const move = step => {
    turn(step);
    setIndex(n => (n + books.length + step) % books.length);
  };
  const logOpen = () => void trackEvent('home_sample_open', { placement:'home_books', chapter:current.id });
  function swipe(event) {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx)>48 && Math.abs(dx)>1.4*Math.abs(dy)) move(dx<0?1:-1);
  }
  return <figure className="ss-stand" aria-label={gu?'મફત પ્રકરણો':'Free chapter previews'}
      onKeyDown={e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}}}>
    <div className="ss-display" onTouchStart={e=>{touch.current=e.touches.length===1?e.touches[0]:null}} onTouchEnd={swipe}>
      <svg aria-hidden="true" className="ss-orbit" viewBox="0 0 480 480" fill="none">
        <circle cx="240" cy="240" r="219" stroke="currentColor" strokeOpacity=".32" strokeDasharray="3 6"/>
        <circle cx="240" cy="240" r="198" stroke="currentColor" strokeOpacity=".18"/>
        <path stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" d="M73 98 47 86m39 2-13-24m-8 49-22 2M409 355l22 5m-34 12 16 19m9-51 17-5"/>
        <path fill="currentColor" d="M411 60q2 19 17 21-15 2-17 21-3-19-18-21 15-2 18-21ZM55 321q2 16 15 18-13 2-15 18-2-16-15-18 13-2 15-18Z"/>
      </svg>
      <div className="ss-stack">
        {books.slice(1).map((_,i)=><img key={i} alt="" aria-hidden="true" className={'ss-leaf leaf-'+i}
          width="816" height="1154" decoding="async" src={books[(index+i+1)%books.length].cover}/>)}
        <a className="ss-book" href={current.demo} target="_blank" rel="noopener noreferrer" onClick={logOpen}
           aria-label={label+' · '+current.title}>
          <span key={current.id} className={'ss-turn '+(direction<0?'back':'forward')}>
            <img fetchpriority="high" draggable="false" width="816" height="1154" src={current.cover} alt={current.title}/>
          </span>
          <span className="ss-bookmark" aria-hidden="true"></span>
        </a>
      </div>
    </div>
    <figcaption>
      <button type="button" onClick={()=>move(-1)} aria-label={gu?'પાછલું પ્રકરણ':'Previous chapter'}><ChevronLeft size={21}/></button>
      <div aria-live="polite" aria-atomic="true">
        <a href={current.demo} target="_blank" rel="noopener noreferrer" onClick={logOpen}>{label} <ArrowUpRight size={17} aria-hidden="true"/></a>
        <span><span className="sr-only">{current.title} · </span>{index+1} / {books.length} &nbsp; · &nbsp; {current.pages} {gu?'પાનાં':'pages'}</span>
      </div>
      <button type="button" onClick={()=>move(1)} aria-label={gu?'આગલું પ્રકરણ':'Next chapter'}><ChevronRight size={21}/></button>
    </figcaption>
  </figure>;
}
