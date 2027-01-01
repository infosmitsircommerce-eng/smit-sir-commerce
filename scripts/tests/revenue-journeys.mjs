import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import checkout from '../../api/create-checkout.js';
const read = p => readFile(new URL('../../' + p, import.meta.url), 'utf8');
const keys = ['CASHFREE_CLIENT_ID','CASHFREE_CLIENT_SECRET','CASHFREE_ENV','SUPABASE_SERVICE_ROLE_KEY'];
const old = Object.fromEntries(keys.map(key => [key,process.env[key]]));
const previousFetch = globalThis.fetch;
globalThis.fetch = () => { throw new Error('Readiness GET must never call a remote system'); };
async function check(expected) {
  let status, payload;
  const headers = {};
  const response = { setHeader(k,v) { headers[k] = v; }, status(n) { status = n; return this; }, json(body) { payload = body; return this; } };
  await checkout({method:'GET',headers:{}}, response);
  assert.equal(status,200);
  assert.deepEqual(payload,{available:expected});
  assert.match(headers['Cache-Control'],/no-store/);
}
try {
  keys.forEach(key => delete process.env[key]);
  await check(false);
  process.env.CASHFREE_CLIENT_ID = 'fake-test-id';
  process.env.CASHFREE_CLIENT_SECRET = 'fake-test-secret';
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'fake-test-role';
  process.env.CASHFREE_ENV = 'sandbox';
  await check(false);
  process.env.CASHFREE_ENV = 'production';
  await check(true);
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  await check(false);
} finally {
  for (const key of keys) { if (old[key] === undefined) delete process.env[key]; else process.env[key] = old[key]; }
  globalThis.fetch = previousFetch;
}
const form = await read('src/components/leads/LeadCaptureForm.jsx');
const payload = form.slice(form.indexOf('const payload = {'), form.indexOf('let submitError'));
assert(/landing_context\s*:/.test(payload), 'Preserve notes-library attribution in the CRM');
assert(form.includes('ANY_SUBJECT'), 'Use the shared allowed demo-subject value');
const interest = await read('src/components/premium/PremiumInterestForm.jsx');
assert(interest.includes("landing_context: ('premium:' + product.id)"), 'Keep product enquiries separate from tuition in CRM');
assert(interest.indexOf('if (insertError) throw insertError') < interest.indexOf("'premium_interest_saved'"));
assert(!interest.includes('/api/create-checkout'), 'Interest must never create checkout');
assert(interest.indexOf('if (insertError) throw insertError') < interest.indexOf("'generate_lead'"), 'Report a lead only after successful save');
assert(!interest.includes("gtag?.('event', 'purchase'"), 'Availability is not a purchase');
for (const p of ['src/components/leads/StudyRevenueBridge.jsx','scripts/study-support-html.mjs']) {
  const bridge = await read(p);
  assert(bridge.includes('MICRO_LIBRARY') && bridge.includes('MICRO_DEMO'), 'Route Microeconomics offers to the correct catalogue and free sample');
}
for (const p of ['src/pages/Premium.jsx','src/pages/BoardBoosterPacks.jsx']) {
  const content = await read(p);
  assert(content.includes('PremiumInterestForm'));
  assert(content.includes('useCheckoutAvailability'));
  assert(content.includes("availability.status !== "));
}
console.log('Revenue journey contracts passed (read-only checkout readiness, preserved context, separate interest).');
