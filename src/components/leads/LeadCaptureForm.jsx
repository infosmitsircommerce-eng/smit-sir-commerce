import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Check, Loader2, Send, ShieldCheck } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { trackEvent } from '../../lib/analytics';
import { emitLeadLifecycle } from '../../lib/leadLifecycle.js';
import { captureAcquisition } from '../../lib/acquisition';
import { useAuth } from '../../context/AuthContext';
import { ANY_SUBJECT, TAUGHT_SUBJECTS as SUBJECTS, NOTES_CONTEXT, demoPreference, demoSubjectFor } from '../../lib/notesEnquiry.js';

const DEMO_SUBJECTS = [...SUBJECTS, ANY_SUBJECT];

export default function LeadCaptureForm({
  intent = 'Free Demo',
  heading = 'Book your free demo',
  compact = false,
  parentFirst = false,
  demoSlot = null,
  defaults = {},
  landingContextOverride = '',
}) {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const attribution = captureAcquisition(location.pathname, location.search);
  const firstTouch = parentFirst && attribution?.last?.utmCampaign === 'admissions-2027-28' ? attribution.last : (attribution?.first || {});
  const initialSource = ['Google','Instagram','WhatsApp','Referral','Direct','Other'].includes(firstTouch.source) ? firstTouch.source : 'Direct';
  const queryParams = new URLSearchParams(location.search);
  const landingContext = (landingContextOverride || queryParams.get('from') || '').trim().slice(0, 160);
  const requestedBoard = ['CBSE', 'GSEB', 'Other'].includes(defaults.board)
    ? defaults.board
    : ['CBSE', 'GSEB', 'Other'].includes(queryParams.get('board')) ? queryParams.get('board') : 'CBSE';
  const requestedClass = ['11', '12'].includes(String(defaults.classLevel))
    ? String(defaults.classLevel)
    : ['11', '12'].includes(queryParams.get('class')) ? queryParams.get('class') : '12';
  const fromLibrary = !compact && intent === 'Free Demo' && landingContext === NOTES_CONTEXT;
  const requestedSubject = SUBJECTS.includes(defaults.subject)
    ? defaults.subject
    : fromLibrary ? demoSubjectFor(queryParams.get('subject'))
    : SUBJECTS.includes(queryParams.get('subject')) ? queryParams.get('subject') : 'Economics';
  const requestedMode = ['Online', 'Offline', 'Either'].includes(defaults.studyMode)
    ? defaults.studyMode
    : ['Online', 'Offline', 'Either'].includes(queryParams.get('mode')) ? queryParams.get('mode') : 'Either';
  const startedAt = useRef(Date.now());
  const trackedStart = useRef(false);
  const submitting = useRef(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [form, setForm] = useState({
    fullName: '', mobile: '', parentMobile: '', classLevel: requestedClass, board: requestedBoard, subjects: requestedSubject ? [requestedSubject] : [],
    studyMode: requestedMode, preferredTime: 'Any time', source: initialSource, demoSubject: requestedSubject || ANY_SUBJECT,
    message: fromLibrary ? demoPreference(queryParams) : '', consent: false,
  });

  const formRef = useRef(null);
  const viewed = useRef(false);
  const markVisible = () => {
    if (viewed.current) return;
    viewed.current = true;
    trackEvent('lead_form_view', { intent, source: initialSource, landingContext, hasSlot: Boolean(demoSlot?.id) }, user?.id || null);
    emitLeadLifecycle(window.gtag, 'view', { intent, classLevel: form.classLevel, board: form.board, mode: form.studyMode, hasSlot: Boolean(demoSlot?.id) });
  };

  useEffect(() => {
    const element = formRef.current;
    if (!element || viewed.current) return;
    if (typeof IntersectionObserver === 'undefined') { markVisible(); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting && entry.intersectionRatio >= .05)) {
        markVisible();
        observer.disconnect();
      }
    }, { threshold: .05 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [intent, initialSource, user?.id, demoSlot?.id]);

  useEffect(() => {
    if (!demoSlot) return;
    const focus = SUBJECTS.includes(demoSlot.subject_focus) ? demoSlot.subject_focus : null;
    setForm((previous) => ({
      ...previous,
      studyMode: demoSlot.mode || previous.studyMode,
      demoSubject: focus || previous.demoSubject,
      subjects: focus ? [...new Set([...previous.subjects, focus])] : previous.subjects,
    }));
  }, [demoSlot?.id]);

  const startTracking = () => {
    markVisible();
    if (trackedStart.current) return;
    trackedStart.current = true;
    trackEvent('lead_form_start', { intent, source: form.source, landingContext, hasSlot: Boolean(demoSlot?.id) }, user?.id || null);
    emitLeadLifecycle(window.gtag, 'start', { intent, classLevel: form.classLevel, board: form.board, mode: form.studyMode, hasSlot: Boolean(demoSlot?.id) });
  };

  const set = (key) => (event) => {
    startTracking();
    setForm((previous) => ({ ...previous, [key]: event.target.value }));
  };

  const chooseDemoSubject = (event) => {
    startTracking();
    const demoSubject = event.target.value;
    setForm(previous => {
      const others = previous.subjects.filter(item => item !== previous.demoSubject);
      const subjects = SUBJECTS.includes(demoSubject)
        ? [...new Set([...others, demoSubject])] : previous.subjects;
      return { ...previous, demoSubject, subjects };
    });
  };

  const toggleSubject = (subject) => {
    startTracking();
    setForm((previous) => ({
      ...previous,
      demoSubject: previous.demoSubject === subject ? ANY_SUBJECT : previous.demoSubject,
      subjects: previous.subjects.includes(subject)
        ? previous.subjects.filter((item) => item !== subject)
        : [...previous.subjects, subject],
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (submitting.current) return;
    setError('');

    if (honeypot) {
      navigate('/demo-success', { replace: true });
      return;
    }
    startTracking();
    function invalid(field) {
      void trackEvent('lead_validation_error', { intent, field });
    }
    if (Date.now() - startedAt.current < 1200) {
      invalid('speed');
      setError('Please review the form once and submit again.');
      return;
    }
    const digits = form.mobile.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      invalid('mobile');
      setError('Please enter a valid mobile number.');
      return;
    }
    const parentDigits = form.parentMobile.replace(/\D/g, '');
    if (form.parentMobile.trim() && (parentDigits.length < 10 || parentDigits.length > 15)) {
      invalid('parent');
      setError('Please enter a valid parent or guardian mobile number.');
      return;
    }
    if (form.fullName.trim().length < 2) {
      invalid('name');
      setError('Enter the student name (at least two characters).');
      return;
    }
    if (!form.subjects.length) {
      invalid('subject');
      setError('Choose at least one subject.');
      return;
    }
    if (!form.consent) {
      invalid('consent');
      setError('Please confirm that we may contact you about this enquiry.');
      return;
    }

    submitting.current = true;
    setBusy(true);
    const lifecycleDetails = { intent, classLevel: form.classLevel, board: form.board, mode: demoSlot?.mode || form.studyMode, hasSlot: Boolean(demoSlot?.id), source: form.source };
    emitLeadLifecycle(window.gtag, 'attempt', lifecycleDetails);
    trackEvent('lead_submit_attempt', { intent, source: form.source, landingContext, classLevel: Number(form.classLevel), board: form.board, mode: form.studyMode, hasSlot: Boolean(demoSlot?.id) }, user?.id || null);

    const payload = {
      full_name: form.fullName.trim(),
      mobile: form.mobile.trim(),
      parent_mobile: form.parentMobile.trim() || null,
      class_level: Number(form.classLevel),
      board: form.board,
      subjects: form.subjects,
      study_mode: demoSlot?.mode || form.studyMode,
      preferred_contact_time: form.preferredTime,
      source: form.source,
      intent,
      demo_slot_id: demoSlot?.id || null,
      demo_subject: intent === 'Free Demo' ? form.demoSubject : null,
      message: form.message.trim() || null,
      consent: true,
      first_path: firstTouch.path || location.pathname,
      utm_source: firstTouch.utmSource || null,
      utm_medium: firstTouch.utmMedium || null,
      utm_campaign: firstTouch.utmCampaign || null,
      landing_context: landingContext || null,
    };

    let submitError;
    try {
      ({ error: submitError } = await supabase.from('lead_submissions').insert(payload));
    } catch (error) {
      submitError = error || new Error('Enquiry request failed');
    }

    if (submitError) {
      submitting.current = false;
      setBusy(false);
      emitLeadLifecycle(window.gtag, 'error', lifecycleDetails);
      const slotProblem = /slot|full|available/i.test(submitError.message || '');
      setError(slotProblem ? 'That slot is no longer available. Refresh the slots and choose another time.' : 'We could not save the enquiry right now. Please try again or call Smit Sir on 63537 09585.');
      trackEvent('lead_submit_error', { intent, source: form.source, landingContext, hasSlot: Boolean(demoSlot?.id) }, user?.id || null);
      return;
    }

    // A lead is counted only after the database confirms the insert, even if email later fails.
    const successMetadata = { intent, source: form.source, landingContext, classLevel: Number(form.classLevel), board: form.board, mode: demoSlot?.mode || form.studyMode, bookedSlot: Boolean(demoSlot?.id) };
    trackEvent('lead_submit_success', successMetadata, user?.id || null);
    emitLeadLifecycle(window.gtag, 'saved', { ...lifecycleDetails, bookedSlot: Boolean(demoSlot?.id) });
    if (intent === 'Free Demo') trackEvent('funnel_demo_submit', successMetadata, user?.id || null);

    try {
      const emailResponse = await fetch('/api/enquiry-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          mobile: form.mobile.trim(),
          parentMobile: form.parentMobile.trim() || null,
          classLevel: Number(form.classLevel),
          board: form.board,
          subjects: form.subjects,
          studyMode: demoSlot?.mode || form.studyMode,
          preferredTime: form.preferredTime,
          source: form.source,
          intent,
          message: form.message.trim() || null,
          firstPath: firstTouch.path || location.pathname,
          consent: true,
          landingContext: landingContext || null,
        }),
      });

      if (emailResponse.ok) {
        trackEvent('lead_email_notification_success', { intent, source: form.source }, user?.id || null);
      } else {
        trackEvent('lead_email_notification_error', { intent, source: form.source }, user?.id || null);
      }
    } catch {
      trackEvent('lead_email_notification_error', { intent, source: form.source }, user?.id || null);
    }

    setBusy(false);

    navigate('/demo-success', { replace: true, state: { intent, booked: Boolean(demoSlot?.id), slot: demoSlot || null, demoSubject: form.demoSubject } });
  };

  return (
    <form ref={formRef} onSubmit={submit} onFocus={startTracking} aria-busy={busy} className={compact ? 'space-y-4' : 'space-y-5'}>
      <div>
        <span className="eyebrow">Admission enquiry</span>
        <h2 className="text-3xl mt-2" style={{ fontFamily: 'var(--font-serif)', color: 'var(--ink)' }}>{heading}</h2>
        <p className="text-sm mt-2 leading-relaxed" style={{ color: 'var(--muted)' }}>{demoSlot ? 'Complete your details to reserve the selected slot. Capacity is re-checked when you submit.' : 'Takes about a minute. Tell us your class, board and weak subject. There is no payment and no admission commitment just to request the free paper analysis + demo.'}</p>
      </div>

      {demoSlot && <div className="rounded-xl p-3 text-sm" style={{ background: 'var(--gold-bg)', border: '1px solid rgba(184,135,47,.28)', color: 'var(--charcoal)' }}><strong>Selected:</strong> {new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'short', day: '2-digit', month: 'short', hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date(demoSlot.starts_at))} IST · {demoSlot.mode} · {demoSlot.duration_minutes} min</div>}

      {fromLibrary && !requestedSubject && <p className="text-sm" role="note">
        Choose a subject below for your demo. The available tuition subjects may differ from your free notes.
      </p>}
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block sm:col-span-2"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Student name *</span><input required maxLength={80} value={form.fullName} onChange={set('fullName')} className="input-field w-full mt-1.5" placeholder="Your name" autoComplete="name" /></label>
        <label className="block"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>{parentFirst ? "Parent / guardian contact number *" : "Mobile number *"}</span><input required value={form.mobile} onChange={set('mobile')} className="input-field w-full mt-1.5" placeholder="+91 XXXXX XXXXX" inputMode="tel" autoComplete="tel" /></label>
        {!compact && <label className="block"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Parent / guardian mobile <span className="font-normal">(optional)</span></span><input value={form.parentMobile} onChange={set('parentMobile')} className="input-field w-full mt-1.5" placeholder="+91 XXXXX XXXXX" inputMode="tel" autoComplete="tel" /></label>}
        <label className="block"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Class *</span><select value={form.classLevel} onChange={set('classLevel')} className="input-field w-full mt-1.5"><option value="11">Class 11</option><option value="12">Class 12</option></select></label>
        <label className="block"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Board *</span><select value={form.board} onChange={set('board')} className="input-field w-full mt-1.5"><option>CBSE</option><option>GSEB</option><option>Other</option></select></label>
        {!compact && <label className="block"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Learning mode</span><select disabled={Boolean(demoSlot)} value={demoSlot?.mode || form.studyMode} onChange={set('studyMode')} className="input-field w-full mt-1.5"><option>Either</option><option>Online</option><option>Offline</option></select></label>}
        {!compact && intent === 'Free Demo' && <label className="block"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Demo subject</span><select value={form.demoSubject} onChange={chooseDemoSubject} className="input-field w-full mt-1.5">{DEMO_SUBJECTS.map((subject) => <option key={subject} value={subject}>{subject === ANY_SUBJECT ? 'Any taught subject' : subject}</option>)}</select></label>}
      </div>

      {compact && intent === "Free Demo" && <label className="block"><span className="text-xs font-semibold" style={{ color: "var(--muted)" }}>Subject for demo *</span><select value={form.demoSubject} onChange={(event) => { startTracking(); const subject = event.target.value; setForm(previous => ({...previous, demoSubject: subject, subjects: [subject]})); }} className="input-field w-full mt-1.5">{SUBJECTS.map(subject => <option key={subject}>{subject}</option>)}</select></label>}

      {!compact && <fieldset>
        <legend className="text-xs font-semibold mb-2" style={{ color: 'var(--muted)' }}>Subjects you need help with *</legend>
        <div className="flex flex-wrap gap-2">
          {SUBJECTS.map((subject) => {
            const active = form.subjects.includes(subject);
            return <button type="button" aria-pressed={active} key={subject} onClick={() => toggleSubject(subject)} className="inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all" style={{ background: active ? 'var(--gold-bg)' : 'var(--bg-ivory)', border: active ? '1px solid rgba(184,135,47,.45)' : '1px solid var(--border)', color: 'var(--charcoal)' }}>{active && <Check className="w-3.5 h-3.5" />}{subject}</button>;
          })}
        </div>
      </fieldset>}

      {!compact && <div className="grid sm:grid-cols-2 gap-4">
        <label className="block sm:col-span-2"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Best time to contact</span><select value={form.preferredTime} onChange={set('preferredTime')} className="input-field w-full mt-1.5"><option>Any time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select></label>
      </div>}

      {!compact && <label className="block"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Anything you want help with? <span className="font-normal">(optional)</span></span><textarea maxLength={1000} rows={3} value={form.message} onChange={set('message')} className="input-field w-full mt-1.5 resize-none" placeholder="Example: I scored 38/80 in Economics and struggle with National Income numericals." /></label>}

      {compact && parentFirst && <label className="block"><span className="text-xs font-semibold">Best time for a callback</span>
        <select className="input-field w-full mt-1.5" value={form.preferredTime} onChange={set('preferredTime')}>
          {['Any time','Morning','Afternoon','Evening'].map(time=><option key={time}>{time}</option>)}
        </select></label>}
      {compact && <details className="rounded-xl p-3" style={{ background: 'var(--bg-ivory)', border: '1px solid var(--border)' }}>
        <summary className="cursor-pointer text-sm font-semibold" style={{ color: 'var(--ink)' }}>Add study preferences <span className="font-normal" style={{ color: 'var(--muted)' }}>(optional)</span></summary>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <label className="block"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Learning mode</span><select disabled={Boolean(demoSlot)} value={demoSlot?.mode || form.studyMode} onChange={set('studyMode')} className="input-field w-full mt-1.5"><option>Either</option><option>Online</option><option>Offline</option></select></label>

          <label className="block sm:col-span-2"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Parent / guardian mobile <span className="font-normal">(optional)</span></span><input value={form.parentMobile} onChange={set('parentMobile')} className="input-field w-full mt-1.5" placeholder="+91 XXXXX XXXXX" inputMode="tel" autoComplete="tel" /></label>
          <label className="block sm:col-span-2"><span className="text-xs font-semibold" style={{ color: 'var(--muted)' }}>Anything specific? <span className="font-normal">(optional)</span></span><textarea maxLength={1000} rows={2} value={form.message} onChange={set('message')} className="input-field w-full mt-1.5 resize-none" placeholder="Example: National Income numericals" /></label>
        </div>
      </details>}

      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input tabIndex="-1" autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label></div>

      <label className="flex items-start gap-3 rounded-xl p-3" style={{ background: 'var(--bg-ivory)', border: '1px solid var(--border)' }}>
        <input type="checkbox" checked={form.consent} onChange={(e) => { startTracking(); setForm((previous) => ({ ...previous, consent: e.target.checked })); }} className="mt-1" />
        <span className="text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{parentFirst ? "I am the parent/guardian, or I have their permission to share this contact number. I agree to be contacted only about this enquiry." : "I agree to be contacted about this enquiry. If I am under 18, my parent/guardian is aware that I am sharing this contact number."}</span>
      </label>

      {error && <div role="alert" aria-live="polite" className="rounded-xl p-3 text-sm" style={{ background: 'rgba(180,83,60,.08)', border: '1px solid rgba(180,83,60,.2)', color: '#B4533C' }}>{error}</div>}

      <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-semibold" style={{ color: 'var(--muted)' }}>
        <div className="tile-paper px-2 py-2">No payment</div>
        <div className="tile-paper px-2 py-2">No admission pressure</div>
        <div className="tile-paper px-2 py-2">Mehsana + online</div>
      </div>

      <button type="submit" disabled={busy} className="btn-primary w-full inline-flex items-center justify-center gap-2 py-3.5">{busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}{busy ? 'Checking availability…' : demoSlot ? 'Reserve This Demo Slot' : intent === 'Free Demo' ? (parentFirst ? 'Request free demo' : 'Get My Free Paper Analysis') : 'Send Enquiry'}</button>
      <div className="flex items-center justify-center gap-2 text-xs" style={{ color: 'var(--subtle)' }}><ShieldCheck className="w-3.5 h-3.5" /> Your contact details are not shown publicly.</div>
    </form>
  );
}
