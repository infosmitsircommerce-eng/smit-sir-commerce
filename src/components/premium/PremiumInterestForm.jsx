import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { trackEvent } from '../../lib/analytics';
import { captureAcquisition } from '../../lib/acquisition';

export default function PremiumInterestForm({ product, status, retry }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [state, setState] = useState('idle');
  const [error, setError] = useState('');
  const submitting = useRef(false);
  const startedAt = useRef(Date.now());
  async function submit(event) {
    event.preventDefault();
    if (submitting.current || state === 'saved' || website) return;
    const digits = phone.replace(/\D/g, '').replace(/^91(?=[6-9]\d{9}$)/, '');
    if (name.trim().length < 2 || !/^[6-9]\d{9}$/.test(digits) || !consent) {
      setError('Enter your name, a valid Indian contact number and contact permission.');
      return;
    }
    if (Date.now() - startedAt.current < 1200) { setError('Please review your details before submitting.'); return; }
    submitting.current = true;
    setState('saving');
    setError('');
    const first = captureAcquisition(window.location.pathname, window.location.search)?.first || {};
    const classLevel = Number(product.classLevel);
    const allowedSubjects = ['Economics','Business Studies','Accountancy','Entrepreneurship','Physical Education'];
    const subject = product.subject === 'Microeconomics' ? 'Economics' : product.subject;
    try {
      const { error: insertError } = await supabase.from('lead_submissions').insert({
        full_name: name.trim(), mobile: '+91' + digits,
        class_level: [11,12].includes(classLevel) ? classLevel : null,
        board: ['GSEB','CBSE'].includes(product.board) ? product.board : null,
        subjects: allowedSubjects.includes(subject) ? [subject] : [],
        study_mode: 'Online', preferred_contact_time: 'Any time',
        source: ['Google','Instagram','WhatsApp','Referral','Direct','Other'].includes(first.source) ? first.source : 'Direct',
        intent: 'General Enquiry', consent: true,
        landing_context: ('premium:' + product.id).slice(0,160),
        message: ('Premium availability request | ' + product.id + ' | ' + (product.name || product.id) + ' | No payment or access created.').slice(0,1000),
        first_path: first.path || window.location.pathname, utm_source: first.utmSource || null, utm_medium: first.utmMedium || null, utm_campaign: first.utmCampaign || null,
      });
      if (insertError) throw insertError;
      setState('saved');
      void trackEvent('premium_interest_saved', { productId: product.id });
      // A saved availability request is a lead, never a completed sale.
      // Only fixed catalogue identifiers are sent; never form inputs.
      try {
        window.gtag?.('event', 'premium_interest_saved', { product_id: product.id });
        window.gtag?.('event', 'generate_lead', { lead_type: 'premium_availability', product_id: product.id });
      } catch { /* The saved enquiry must still succeed. */ }
    } catch { setState('idle'); setError('We could not save your request. Please try again or use the contact page.'); }
    finally { submitting.current = false; }
  }
  if (state === 'saved') return <div className="mt-5 rounded-xl p-4 bg-green-50 text-green-900" role="status">Your availability request was saved. No payment was taken and no Premium access was granted. Smit Sir may contact you about the pack.</div>;
  if (status === 'checking') return <p role="status" className="mt-5 text-sm">Checking secure checkout availability…</p>;
  return <div className="mt-5">
    <p className="text-sm font-semibold" role="status">{status === 'unknown' ? 'We could not verify checkout availability right now.' : 'Online payment is not available right now.'} No payment is required to request an update.</p>
    <button type="button" className="mt-2 underline text-sm font-semibold" onClick={retry}>Check again</button>
    <form onSubmit={submit} className="mt-4 space-y-3" aria-busy={state === 'saving'}>
      <h3 className="font-bold text-lg">Request Premium availability</h3>
      <label className="block text-sm font-semibold">Student name<input required minLength={2} maxLength={80} autoComplete="name" value={name} onChange={e => setName(e.target.value)} className="input-field w-full mt-1" /></label>
      <label className="block text-sm font-semibold">Parent / guardian contact number<input required type="tel" autoComplete="tel" maxLength={18} value={phone} onChange={e => setPhone(e.target.value)} className="input-field w-full mt-1" /></label>
      <div className="sr-only" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={website} onChange={e => setWebsite(e.target.value)} /></label></div>
      <label className="flex items-start gap-3 text-sm leading-5"><input type="checkbox" required checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-1 w-4 h-4 shrink-0" /><span>I am the parent/guardian or have their permission to share this number. Contact me only about availability of this pack.</span></label>
      {error && <p role="alert" className="text-sm font-semibold text-red-700">{error}</p>}
      <button type="submit" disabled={state === 'saving'} className="btn-primary w-full py-3">{state === 'saving' ? 'Saving request…' : 'Request update — no payment'}</button>
      <p className="text-xs">No account required. <Link to="/privacy" className="underline">Privacy policy</Link> · <Link to="/contact" className="underline">Contact Smit Sir</Link></p>
    </form>
  </div>;
}
