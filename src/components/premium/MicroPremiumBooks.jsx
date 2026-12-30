import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, LockKeyhole } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { supabase } from '../../lib/supabase';
import { microBooks, MICRO_DEMO, MICRO_LIBRARY, MICRO_PRODUCT } from '../../data/microPremiumBooks';

const packPath = '/board-booster-packs?pack=' + MICRO_PRODUCT;
const signIn = '/login?next=' + encodeURIComponent(MICRO_LIBRARY);

export default function MicroPremiumBooks() {
  const { user, hasProductEntitlement, legacyPremium } = useAuth();
  const [pending, setPending] = useState(null);
  const [error, setError] = useState(null);
  const owned = hasProductEntitlement(MICRO_PRODUCT) || legacyPremium;

  async function download(chapter) {
    if (pending !== null) return;
    setPending(chapter);
    setError(null);
    try {
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      if (!token) throw new Error('Please sign in again.');
      const response = await fetch('/api/premium-study', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
        body: JSON.stringify({ microChapter: chapter }),
      });
      if (!response.ok || !response.headers.get('content-type')?.includes('application/pdf')) {
        const problem = await response.json().catch(() => null);
        throw new Error(problem?.error || 'Download unavailable. Please try again.');
      }
      const href = URL.createObjectURL(await response.blob());
      const link = document.createElement('a');
      link.href = href;
      link.download = 'PremiumBooks-Microeconomics-Ch' + String(chapter).padStart(2, '0') + '.pdf';
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(href), 60000);
    } catch (e) {
      setError({ chapter, message: e.message });
    } finally {
      setPending(null);
    }
  }

  return <section className="mt-7 mb-8" aria-labelledby="micro-books-title">
    <div className="rounded-3xl p-5 sm:p-8" style={{ background: '#12483f', color: '#fff' }}>
      <p className="text-xs font-bold tracking-widest" style={{ color: '#f8db75' }}>PREMIUMBOOKS · CBSE CLASS 11 · 2026–27</p>
      <h2 id="micro-books-title" className="text-3xl mt-3 font-bold" style={{ color: '#fff' }}>Microeconomics</h2>
      <p className="mt-2 leading-7">13 illustrated chapter PDFs · 515 pages · English</p>
      <p className="mt-4 max-w-2xl leading-7">Read the complete first chapter, Economics and Economy, including its workbook and answer key. No sign-in needed.</p>
      <div className="flex flex-wrap gap-3 mt-5">
        <a href={MICRO_DEMO} target="_blank" rel="noopener noreferrer" className="rounded-xl px-4 py-3 font-bold" style={{ background: '#f9da73', color: '#14352f' }}>Read Chapter 1 free · 35 pages</a>
        <a href={MICRO_DEMO} download="PremiumBooks-01-Economics-and-Economy.pdf" className="rounded-xl inline-flex items-center gap-2 px-4 py-3 font-bold" style={{ border: '1px solid #b9d5c9', color: '#fff' }}><Download size={17} /> Download free PDF</a>
      </div>
    </div>
    <div className="mt-5 card-paper p-4 sm:p-6">
      <h3 className="text-xl font-bold">Chapters 2–13 · Premium</h3>
      <p className="mt-2 leading-6">Included in the Class 11 Microeconomics Foundation Pack and Complete Commerce.</p>
      {!owned && <div className="flex flex-wrap gap-4 mt-3">
        <Link to={packPath} className="font-bold underline">View the Microeconomics pack</Link>
        {!user && <Link to={signIn} className="font-bold underline">Already purchased? Sign in</Link>}
      </div>}
      <ol start={2} className="mt-4">
        {microBooks.slice(1).map(({ chapter, title, pages }) => <li key={chapter} className="py-3" style={{ borderTop: '1px solid #dce4df' }}>
          <div className="flex gap-3 items-center">
            <span className="text-sm font-bold" style={{ color: '#175248' }}>{String(chapter).padStart(2, '0')}</span>
            <div className="flex-1 min-w-0"><p className="font-bold">{title}</p><p className="text-sm">{pages} pages</p></div>
            {user ? <button type="button" disabled={pending !== null} className="btn-secondary text-sm" onClick={() => download(chapter)} aria-label={'Download or check access for chapter ' + chapter}>
              {pending === chapter ? 'Checking…' : owned ? 'Download' : 'Check access'}
            </button> : <Link to={packPath} className="inline-flex gap-1 items-center font-bold text-sm" aria-label={'Premium access for chapter ' + chapter}><LockKeyhole size={15} /> Premium</Link>}
          </div>
          {error?.chapter === chapter && <p role="alert" className="mt-2 text-sm" style={{ color: '#922b15' }}>{error.message} <Link className="underline" to={packPath}>View pack</Link></p>}
        </li>)}
      </ol>
    </div>
    <h2 className="mt-8 text-2xl font-bold">Interactive study guides</h2>
  </section>;
}
