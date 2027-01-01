import { trackEvent } from '../../lib/analytics';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { fetchBst11Pdf } from '../../lib/bst11Download.js';
import { shelf, subjects } from '../../data/premiumShelf';

const qr = '/bookshelf/phonepe-smit-sir-commerce.png';
const paid = shelf.filter(book => !book.demo);
const title = book => subjects[book.subject] + ' · Ch ' + book.n + ' · ' + book.title;

export default function PremiumBookCheckout({ item, user, close }) {
  // No identities, reference numbers, amounts or API messages in analytics.
  const seen = useRef(new Set());
  function stage(step, once = false) {
    if (once && seen.current.has(step)) return;
    seen.current.add(step);
    const meta = { pack: item === 'collection' ? 'collection' : 'chapter' };
    void trackEvent('pb_' + step, meta);
    try { window.gtag?.('event', 'pb_' + step, meta); } catch { /* optional */ }
  }
  const dialog = useRef(null);
  const [received, setReceived] = useState(false);
  const [order, setOrder] = useState(null);
  const [reference, setReference] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [attempt, retry] = useState(0);
  const [downloadId, selectDownload] = useState(item === 'collection' ? paid[0].id : item);
  const name = item === 'collection' ? 'The complete collection' : title(paid.find(book => book.id === item));
  useEffect(() => {
    const node = dialog.current;
    node.showModal();
    return () => node.close();
  }, []);
  useEffect(() => {
    if (!user?.id) { stage('signin_prompt', true); return; }
    stage('order_lookup', true);
    let current = true;
    setError('');
    supabase.rpc('quote_premiumbook', { p_item: item }).then(({ data, error: problem }) => {
      if (!current) return;
      if (problem || !data?.id) {
        stage('lookup_error');
        setError('Your order could not load. Try again before paying.');
      } else {
        setOrder(data);
        stage(({ approved: 'access_ready', pending: 'pending_view', rejected: 'rejected_view' })[data.status] || 'quote_view', true);
      }
    }).catch(() => { if (current) { stage('lookup_error'); setError('Connection interrupted. Reopen your order before paying.'); } });
    return () => { current = false; };
  }, [user?.id, item, attempt]);

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError('');
    try {
      const { error: problem } = await supabase.rpc('submit_premiumbook_reference', { p_id: order.id, p_reference: reference.trim() });
      if (problem) throw new Error(problem.code === '23505' ? 'This reference has already been submitted. Check the 12 digits or contact Smit Sir.' : 'Could not confirm submission. Refresh the status before trying again.');
      stage('reference_sent');
      setOrder({ ...order, status: 'pending' });
    } catch (problem) { stage('reference_error'); setError(problem.message); }
    finally { setBusy(false); }
  }

  async function downloadBook() {
    setReceived(false);
    const book = paid.find(b => b.id === downloadId);
    setBusy(true);
    setError('');
    try {
      const { data } = await supabase.auth.getSession();
      if (!data.session) throw new Error('Please sign in again to download.');
      let pdf;
      if (book.subject === 'bst11') {
        pdf = await fetchBst11Pdf(supabase, book.n);
      } else {
        const micro = book.subject === 'micro';
        const response = await fetch(micro ? '/api/premium-study' : '/api/premium-business-studies', {
          method: 'POST',
          headers: { Authorization: 'Bearer ' + data.session.access_token, 'Content-Type': 'application/json' },
          body: JSON.stringify(micro ? { microChapter: book.n } : { resourceKey: 'chapter-' + book.n }),
        });
        if (!response.ok || !response.headers.get('content-type')?.includes('application/pdf')) throw new Error('Your PDF could not open. Please try again.');
        pdf = await response.blob();
      }
      if (await pdf.slice(0,5).text() !== '%PDF-') throw new Error('Incomplete PDF. Retry the download without paying again.');
      const url = URL.createObjectURL(pdf);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'PremiumBooks-' + book.id + '.pdf';
      document.body.append(link);
      link.click();
      link.remove();
      setReceived(true);
      stage('pdf_received');
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch (problem) { stage('pdf_error'); setError(problem.message); }
    finally { setBusy(false); }
  }

  return <dialog className="pb-dialog pb-checkout" ref={dialog} aria-labelledby="checkout-title" onCancel={e => { e.preventDefault(); close(); }}>
    <header className="pb-toolbar"><span>PremiumBooks checkout</span><button aria-label="Close checkout" onClick={close}><X/></button></header>
    <div className="pb-order-body">
      <h2 id="checkout-title">{name}</h2>
      {!user ? <>
        <p>Sign in with the account you want to use for your books. Your order and downloads stay with that account.</p>
        <Link className="pb-button" to={'/login?next=' + encodeURIComponent('/premium?checkout=' + item)}>Sign in to continue</Link>
      </> : !order ? <>{!error && <p role="status">Loading your order…</p>}<button className="pb-link" onClick={() => retry(attempt + 1)}>Retry order lookup</button></> :
      order.status === 'approved' ? <>
        <p>Your payment is verified. Your PDF is ready.</p>
        {item === 'collection' && <label>Choose a paid chapter<select value={downloadId} disabled={busy} onChange={e => {setReceived(false);selectDownload(e.target.value);}}>{paid.map(book => <option key={book.id} value={book.id}>{title(book)}</option>)}</select></label>}
        <button className="pb-button" disabled={busy} onClick={downloadBook}>{busy ? 'Opening…' : 'Download chapter PDF'}</button>
        {received && <p role="status">The PDF reached your browser. Check Downloads or your browser’s save prompt. You can reopen it from My Purchases.</p>}
      </> : order.status === 'pending' ? <>
        <p role="status"><strong>Payment reference received.</strong> Smit Sir will match your ₹{order.amount_inr} credit in PhonePe. Please don’t pay again. After approval, sign in with the same account and open Your PremiumBooks to download.</p>
        <button className="pb-button" onClick={() => retry(attempt + 1)}>Refresh payment status</button>
      </> : order.status === 'rejected' ? (
        <p role="status">This reference was rejected. If you paid, contact Smit Sir before trying again.</p>
      ) : order.status !== 'quoted' ? <p role="alert">We couldn’t verify this order status. Open My Purchases before paying.</p> : <>
        <p>Pay <strong>₹{order.amount_inr.toLocaleString('en-IN')}</strong> once to Smit Sir Commerce. This is the amount reserved for this order.</p>
        <div className="pb-pay-grid"><div><img className="pb-qr" src={qr} width="720" height="960" alt="Smit Sir Commerce PhonePe merchant payment QR" />
        <a className="pb-link" href={qr} download="Smit-Sir-Commerce-PhonePe.png">Save QR for this phone</a></div>
        <form onSubmit={submit}><p>Scan the QR in your UPI app, or save it and select it from your gallery. After paying, enter the UPI reference from your receipt.</p>
          <label htmlFor="pb-utr">12-digit UPI reference</label><input id="pb-utr" type="text" inputMode="numeric" pattern="[0-9]{12}" maxLength={12} required value={reference} onChange={e => setReference(e.target.value)} />
          <button className="pb-button" disabled={busy}>{busy ? 'Submitting…' : 'Submit for verification'}</button>
          <p className="pb-fine">Your book unlocks after Smit Sir confirms the credit. Already paid? Submit the reference once.</p>
        </form></div>
      </>}
      {error && <p role="alert">{error}</p>}
      {user && <div className="pb-row" style={{marginTop:18}}>
        <Link className="pb-link" to="/my-purchases">My Purchases</Link>
        <a href="https://wa.me/916353709585?text=Hello%20Smit%20Sir%2C%20I%20need%20help%20with%20my%20PremiumBooks%20order." className="pb-link" target="_blank" rel="noopener noreferrer">Ask for help</a>
      </div>}
    </div>
  </dialog>;
}
