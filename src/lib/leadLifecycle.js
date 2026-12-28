// GA4 lead lifecycle: only controlled, non-personal values. No names, phone,
// email, form message, user IDs, query strings or database identifiers.
export function emitLeadLifecycle(send, stage, details = {}) {
  if (typeof send !== 'function') return;
  const { intent, classLevel, board, mode, bookedSlot, hasSlot, source } = details;
  const params = {
    intent: intent === 'Free Demo' ? 'Free Demo' : 'Enquiry',
    ...( [11, 12].includes(Number(classLevel)) ? { class_level: Number(classLevel) } : {} ),
    ...( ['CBSE', 'GSEB', 'Other'].includes(board) ? { board } : {} ),
    ...( ['Online', 'Offline', 'Either'].includes(mode) ? { study_mode: mode } : {} ),
    booked_slot: Boolean(bookedSlot ?? hasSlot),
    ...( ['Google', 'Instagram', 'WhatsApp', 'Referral', 'Direct', 'Other'].includes(source) ? { lead_source: source } : {} ),
  };
  const events = {
    view: ['lead_form_view'],
    start: ['lead_form_start'],
    attempt: ['lead_submit_attempt'],
    error: ['lead_submit_error'],
    saved: intent === 'Free Demo' ? ['generate_lead', 'funnel_demo_submit'] : ['generate_lead'],
  }[stage];
  if (!events) return;
  for (const name of events) {
    try { send('event', name, params); } catch { /* tracking must not block enquiries */ }
  }
}
