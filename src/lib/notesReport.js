import { NOTES_CONTEXT } from './notesEnquiry.js';
import { isMehsanaLanding } from './funnelPath.js';

export function localContext(context) {
  return context === 'mehsana-hub' || (typeof context === 'string' && isMehsanaLanding('/' + context.replace(/^\//, '')));
}

export function enquiryKind({ landing_context: context, intent }) {
  if (/^(teacher-service|board-booster|premium|personalised[-_]notes|custom-pdf|spcc)(?:$|[:/-])/i.test(context || '')) return 'order';
  return ['Free Demo', 'Admission Enquiry'].includes(intent) ? 'tuition' : 'other';
}

// One CRM record can be reused for several requests. Keep the original enquiry
// context and the first Joined transition instead of relying on the latest edit.
export function contactHistory(rows, since) {
  const contacts = new Map();
  let saved = 0;
  for (const row of rows) {
    const key = row.lead_id;
    const contact = contacts.get(key) || { kinds: new Set(), requested: Infinity, joined: Infinity };
    contacts.set(key, contact);
    const time = Date.parse(row.created_at);
    if (row.event_type === 'enquiry_received') {
      const kind = enquiryKind(row);
      if (kind !== 'other') contact.kinds.add(kind);
      if (row.intent === 'Free Demo' && row.landing_context === NOTES_CONTEXT && time >= Date.parse(since)) {
        saved++;
        contact.requested = Math.min(time, contact.requested);
      }
    } else if (row.event_type === 'owner_update' && row.new_status === 'Joined') {
      contact.joined = Math.min(time, contact.joined);
    }
  }
  let joined = 0, eligible = 0, requests = 0, review = 0;
  const mixed = new Set(), everJoined = new Set();
  for (const [key, c] of contacts) {
    if (Number.isFinite(c.joined)) everJoined.add(key);
    if (c.kinds.size > 1) mixed.add(key);
    if (!Number.isFinite(c.requested)) continue;
    requests++;
    if (mixed.has(key)) { review++; continue; }
    if (c.joined < c.requested) continue;
    eligible++;
    if (Number.isFinite(c.joined)) joined++;
  }
  return { saved, requests, review, mixed, everJoined, eligible, joined };
}

export async function readHistory(db, since, until) {
  const rows = [];
  // Select only the classification fields. Owner notes and contact details stay out.
  for (;;) {
    const { data, error, count } = await db.from('lead_activity')
      .select('lead_id,event_type,created_at,intent:details->>intent,landing_context:details->>landing_context,new_status:details->>new_status', { count: 'exact' })
      .in('event_type', ['enquiry_received', 'owner_update']).lt('created_at', until)
      .order('created_at').order('id').range(rows.length, rows.length + 499);
    if (error || !data || count == null) throw new Error('CRM history unavailable');
    rows.push(...data);
    if (rows.length >= count) break;
    if (!data.length) throw new Error('Incomplete CRM history');
  }
  return contactHistory(rows, since);
}

// Count at the server to avoid clipping high-volume PDF traffic at the row limit.
export async function libraryCounts(db, since, until) {
  const metrics = ['pdf', 'premium', 'personalised_notes', 'demo'];
  const result = await Promise.all(metrics.map(async action => {
    let query = db.from('learning_events').select('id', { count: 'exact', head: true })
      .gte('created_at', since).lt('created_at', until).eq('path', '/study-material');
    if (action === 'pdf') query = query.eq('event_name', 'funnel_pdf_click');
    else query = query.eq('event_name', 'notes_library_cta')
      .eq('metadata->>placement', NOTES_CONTEXT).eq('metadata->>action', action);
    const { error, count } = await query;
    return [action, error ? null : count];
  }));
  return Object.fromEntries(result);
}
