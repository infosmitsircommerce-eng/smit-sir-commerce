import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText } from 'lucide-react';
import { verifiedFreePdfStats as stats } from '../../data/verifiedFreePdfStats.js';

const number = value => Number(value).toLocaleString('en-IN');
const boards = ['GSEB', 'CBSE'];

function CountUp({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let frame, observer, started = false;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = () => {
      if (started) return;
      started = true;
      observer?.disconnect();
      if (reduce) { setDisplay(value); return; }
      const beginning = performance.now();
      const tick = now => {
        const progress = Math.min((now - beginning) / 950, 1);
        setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    if (reduce || !('IntersectionObserver' in window)) start();
    else {
      observer = new IntersectionObserver(entries => { if (entries.some(entry => entry.isIntersecting)) start(); }, { threshold: 0.15 });
      if (ref.current) observer.observe(ref.current);
    }
    return () => { observer?.disconnect(); if (frame != null) cancelAnimationFrame(frame); };
  }, [value]);
  return <span ref={ref} className="ssc-free-pdf-count"><span aria-hidden="true">{number(display)}</span><span className="sr-only">{number(value)}</span></span>;
}

export default function FreeLibraryShowcase() {
  return <section aria-labelledby="free-library-heading" className="ssc-home-library section-light">
    <div className="ssc-home-library-heading">
      <div>
        <p className="ssc-home-eyebrow"><FileText size={16} aria-hidden="true" /> THE FREE PDF LIBRARY</p>
        <h2 id="free-library-heading">Choose your board and class.</h2>
        <p>Open the chapter you need. Free PDFs require no login.</p>
        <Link className="ssc-home-library-all" to="/study-material">Explore Free Notes <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
      {stats && <div className="ssc-home-library-total"><CountUp value={stats.total} /><p className="ssc-free-pdf-label">Free educational PDFs</p><p>{number(stats.school)} school notes &amp; workbooks · {number(stats.mocks)} practice papers · {number(stats.net)} NET/GSET PDFs</p></div>}
    </div>
    <div className="ssc-home-board-grid">
      {boards.map(board => <div key={board} className="ssc-home-board">
        <h3>{board}</h3><p>English-medium notes &amp; guides</p>
        <div>{['11', '12'].map(classLevel => <Link key={classLevel} to={`/study-material?board=${board}&class=${classLevel}&medium=english`} aria-label={`${board} Class ${classLevel} English-medium free notes`}>Class {classLevel}<ArrowRight size={16} aria-hidden="true" /></Link>)}</div>
      </div>)}
    </div>
    <div className="ssc-home-medium">
      <p><strong>Gujarati-medium resources</strong><span>Check current free-PDF availability or view the separate SPCC Premium collection.</span></p>
      <div><Link to="/study-material?board=GSEB&class=11&medium=gujarati">Class 11 availability</Link><Link to="/study-material?board=GSEB&class=12&medium=gujarati">Class 12 availability</Link><Link to="/premium#spcc-premium">Gujarati SPCC Premium</Link></div>
    </div>
    <p className="ssc-home-count-note">The count covers unique verified public files across the school, practice-paper and NET/GSET catalogues. Premium resources are separate.</p>
  </section>;
}
