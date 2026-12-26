import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import handler from '../../api/premium-study.js';
import { verifiedQuizPacks } from '../../src/data/quizzes.js';
const originalFetch = globalThis.fetch;
const bytes = Buffer.from('%PDF-1.4\naccess-test\n%%EOF');
const payload = { file_base64: bytes.toString('base64'), sha256: createHash('sha256').update(bytes).digest('hex') };
let checked = 0;
async function test({ directAccess = true, megaAccess = false, body = { gsebChapter: 2 }, status = 200, method = 'POST', token = true, authStatus = 200, notes = [payload], notesStatus = 200 } = {}) {
  const payloadRequests = [];
  const entitlementRequests = [];
  globalThis.fetch = async (url, options) => {
    assert.equal(options.headers.Authorization, 'Bearer test-token');
    if (url.includes('/auth/v1/user')) return new Response(JSON.stringify({ id: 'test-user' }), { status: authStatus });
    if (url.includes('/rpc/has_product_entitlement')) {
      const productId = JSON.parse(options.body).p_product_id;
      entitlementRequests.push(productId);
      return new Response(JSON.stringify(productId === 'commerce-mega-699' ? megaAccess : directAccess));
    }
    if (url.includes('/premium_gseb_economics_notes?')) {
      payloadRequests.push(url);
      return new Response(JSON.stringify(notes), { status: notesStatus });
    }
    throw new Error('Unexpected API dependency: ' + url);
  };
  const result = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, status(s) { this.code = s; return this; }, json(b) { this.body = b; return this; }, send(b) { this.body = b; return this; } };
  await handler({ method, headers: token ? { authorization: 'Bearer test-token' } : {}, body }, result);
  assert.equal(result.code, status);
  assert.equal(result.headers['Cache-Control'], 'private, no-store');
  if ([401, 403, 405].includes(status)) assert.equal(payloadRequests.length, 0, 'Unauthorized requests must never load paid PDF bytes');
  if (status === 403) assert.deepEqual(entitlementRequests, ['gseb-12-economics', 'commerce-mega-699']);
  if (status === 200 && body.gsebChapter) {
    assert.equal(result.headers['Content-Type'], 'application/pdf');
    assert.deepEqual(result.body, bytes);
    assert.equal(payloadRequests.length, 1);
  }
  if (status === 200 && body.packId) {
    assert.equal(result.body.concepts.length, 20);
    assert.equal(result.body.worked.length, 20);
  }
  checked++;
}
try {
  await test({ token: false, status: 401 });
  await test({ method: 'GET', status: 405 });
  await test({ authStatus: 401, status: 401 });
  await test({ directAccess: false, megaAccess: false, status: 403 });
  await test({ directAccess: true });
  await test({ directAccess: false, megaAccess: true });
  for (const chapter of [1, 12, 2.5, '2', '2&select=*']) await test({ body: { gsebChapter: chapter }, status: 404 });
  await test({ notes: [], status: 404 });
  await test({ notes: [{ ...payload, sha256: '0'.repeat(64) }], status: 503 });
  await test({ notesStatus: 503, status: 503 });
  await test({ body: { packId: verifiedQuizPacks.find(p => p.board === 'CBSE' && p.subject === 'Economics').id } });
  console.log('Premium study access passed (' + checked + ' cases; focused/Mega access, denied payload fetches and byte integrity).');
} finally { globalThis.fetch = originalFetch; }
