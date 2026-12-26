import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText } from 'lucide-react';
import { verifiedFreePdfStats as stats } from '../../data/verifiedFreePdfStats.js';

const number = value => Number(value).toLocaleString('en-IN');
const destinations = [
  ['GSEB Study Material', '/study-material?board=GSEB'],
  ['CBSE Study Material', '/study-material?board=CBSE'],
  ['Gujarati Medium Notes', '/study-material?board=GSEB&medium=gujarati'],
  ['English Medium Notes', '/study-material?medium=english'],
  ['Premium Study Material', '/premium'],
];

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
  return <span ref={ref} className="block tabular-nums font-black leading-none text-5xl sm:text-7xl" style={{ color: '#193d36', minHeight: '1em' }}><span aria-hidden="true">{number(display)}</span><span className="sr-only">{number(value)}</span></span>;
}

export default function FreeLibraryShowcase() {
  return <section aria-labelledby="free-library-heading" className="my-5 rounded-2xl border border-[#dfd9c7] bg-[#fffaf0] p-5 sm:p-7" style={{ color: '#172033' }}>
    <div className="flex flex-col sm:flex-row gap-5 sm:items-center sm:justify-between">
      <div>
        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider" style={{ color: '#805a14' }}><FileText size={16} aria-hidden="true" /> THE FREE PDF LIBRARY</span>
        <h2 id="free-library-heading" className="mt-2 text-xl font-bold">Commerce resources, ready to study.</h2>
        {stats ? <div className="mt-3"><CountUp value={stats.total} /><p className="mt-2 font-bold text-lg">Free educational PDFs</p><p className="mt-1 text-xs leading-5" style={{ color: '#665e52' }}>{number(stats.school)} school notes &amp; workbooks · {number(stats.mocks)} practice papers · {number(stats.net)} NET/GSET PDFs</p></div> : <p className="mt-3 text-sm">Explore our published free notes and workbooks.</p>}
      </div>
      <Link to="/study-material" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 font-bold text-white" style={{ background: '#193d36', color: '#fff' }}><BookOpen size={19} aria-hidden="true" /> Explore Free Notes <ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
    {stats && <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-2 border-t border-[#e5ddcf] pt-4">
      {[[number(stats.chapters), 'School chapters'], [number(stats.subjects), 'School subjects'], [stats.boards.join(' + '), 'Boards'], [stats.classes.join(' & '), 'Classes']].map(([value,label]) => <div key={label} className="rounded-xl p-3 bg-white border border-[#e5ddcf]"><strong className="block text-lg font-black" style={{ color:'#193d36' }}>{value}</strong><span className="text-xs" style={{ color:'#665e52' }}>{label}</span></div>)}
    </div>}
    <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
      {destinations.map(([label,to]) => <Link key={to} to={to} className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-[#dfd9c7] px-3 py-2 text-sm font-bold" style={{ color:'#193d36', background:'#fff' }}>{label}<ArrowRight size={15} className="shrink-0" aria-hidden="true" /></Link>)}
      <a href="/net-gset-commerce" className="flex min-h-[44px] items-center justify-between gap-2 rounded-xl border border-[#dfd9c7] px-3 py-2 text-sm font-bold" style={{ color:'#193d36', background:'#fff' }}>NET/GSET Notes<ArrowRight size={15} aria-hidden="true" /></a>
    </div>
    <p className="mt-3 text-xs leading-5" style={{ color:'#665e52' }}>No login required for free PDFs. Counts include unique verified local files in these public learning catalogues; Premium is separate.</p>
  </section>;
}
