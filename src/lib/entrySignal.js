// An initial browser signal, independent of historical first-touch attribution.
export function entrySignal(referrer, search, origin) {
  const query = new URLSearchParams(search);
  if (['gclid','wbraid','gbraid','msclkid'].some(k => query.has(k)) ||
    /^(?:cpc|ppc|paid|paid_search|display)$/i.test(query.get('utm_medium') || '')) return 'ad_tag';
  if (['utm_source','utm_medium','utm_campaign','source'].some(k => query.has(k))) return 'tagged';
  try {
    const url = new URL(referrer);
    if (url.origin === origin && /^\/board-exam-2027(?:\/|$)/.test(url.pathname)) return 'exam_hub';
    if (url.origin === origin) return url.pathname === '/gseb-commerce-practice' ? 'worksheet' : 'internal';
    if (/^https?:$/.test(url.protocol) && /^(www\.)?google\.(com|co\.in)$/.test(url.hostname)) return 'google_referral';
    return 'other_referral';
  } catch { return 'direct_or_unknown'; }
}
export function januaryWindow(now) {
  return now >= Date.parse('2027-01-01T00:00:00+05:30') && now < Date.parse('2027-02-01T00:00:00+05:30');
}
