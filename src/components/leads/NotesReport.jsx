import { Link } from 'react-router-dom';

export default function NotesReport({ clicks, history, busy }) {
  const metrics = [
    ['PDF clicks', clicks?.pdf],
    ['Premium clicks', clicks?.premium],
    ['Personalised PDF clicks', clicks?.personalised_notes],
    ['Demo clicks', clicks?.demo],
    ['Saved demo forms', history?.saved],
    ['Distinct contacts', history?.requests],
    ['Eligible contacts', history?.eligible],
    ['First admissions', history?.joined],
  ];
  const incomplete = metrics.some(([, value]) => value == null);
  const rate = history?.eligible ? (100 * history.joined / history.eligible).toFixed(1) + '%' : '—';
  return (
    <section className="card-paper p-5 sm:p-6" aria-labelledby="notes-report-title" aria-busy={busy}>
      <span className="eyebrow">Notes library · Last 30 days</span>
      <div className="flex flex-wrap gap-3 justify-between items-center mt-2">
        <h2 id="notes-report-title" className="text-2xl" style={{ fontFamily: 'var(--font-serif)' }}>From free notes to tuition</h2>
        <Link className="text-sm font-semibold underline" to="/study-material">View library</Link>
      </div>
      <dl className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-5">
        {metrics.map(([label, value]) => <div key={label} className="tile-paper p-4">
          <dt className="text-xs" style={{ color: 'var(--muted)' }}>{label}</dt>
          <dd className="mt-1 text-2xl font-bold">{busy ? '…' : value ?? '—'}</dd>
        </div>)}
      </dl>
      {!busy && incomplete && <p role="alert" className="mt-3 text-sm">Some data could not be loaded. Refresh to retry.</p>}
      <p className="mt-4 font-semibold">Eligible contacts who joined · {busy ? '…' : rate}</p>
      <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
        Clicks can repeat. Check WhatsApp for received messages. Saved forms come from the library demo link.
        Admissions count the first Joined status after a request. Previously joined contacts and mixed orders are excluded.
        {history?.review > 0 && ' Mixed contacts to review: ' + history.review + '.'}
      </p>
    </section>
  );
}
