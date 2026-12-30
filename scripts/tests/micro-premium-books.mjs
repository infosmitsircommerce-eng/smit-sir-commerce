import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import handler from '../../api/premium-study.js';
import { microBooks, MICRO_DEMO, MICRO_PRODUCT } from '../../src/data/microPremiumBooks.js';

const demo = await readFile('public' + MICRO_DEMO);
assert.equal(demo.subarray(0,5).toString(), '%PDF-');
assert.equal(microBooks.length, 13);
assert.equal(microBooks.reduce((s, x) => s + x.pages, 0), 515);
const originalFetch = globalThis.fetch;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
process.env.SUPABASE_SERVICE_ROLE_KEY = 'test-only';
const localFiles = process.env.MICRO_TEST_PDF_DIR;
const fixture = Buffer.from('%PDF-1.4\nfixture\n%%EOF');

async function test(chapter, status, mode = 'direct', bytes = fixture) {
  let reads = 0;
  globalThis.fetch = async (url, opts) => {
    if (url.includes('/auth/v1/user')) return Response.json({ id: 'student' });
    if (url.includes('/rpc/has_product_entitlement')) {
      const id = JSON.parse(opts.body).p_product_id;
      assert.ok([MICRO_PRODUCT, 'commerce-mega-699'].includes(id));
      return Response.json(id === MICRO_PRODUCT ? mode === 'direct' : mode === 'mega');
    }
    assert.ok(url.includes('/premium_cbse_11_microeconomics?chapter=eq.' + chapter + '&'));
    assert.equal(opts.headers.apikey, 'test-only');
    reads++;
    return Response.json(bytes.toString('base64').match(/.{1,200000}/g).map((payload, chunk_index) => ({ chunk_index, payload })));
  };
  const res = { headers: {}, setHeader(k,v){ this.headers[k] = v; }, status(n){ this.code = n; return this; }, json(b){ this.body = b; }, send(b){ this.body = b; } };
  await handler({ method:'POST', headers: mode === 'guest' ? {} : { authorization: 'Bearer test' }, body: {microChapter:chapter} }, res);
  assert.equal(res.code, status);
  assert.equal(res.headers['Cache-Control'], 'private, no-store');
  assert.equal(reads, [200,503].includes(status) ? 1 : 0);
  if (status === 200) {
    assert.equal(res.headers['Content-Type'], 'application/pdf');
    assert.deepEqual(res.body, bytes);
  }
}

try {
  await test(2,401,'guest');
  await test(2,403,'denied');
  for (const bad of [1,14,2.5,null,'2','2&select=*']) await test(bad,404);
  await test(2,503);
  for (const book of microBooks.slice(1)) {
    const hash = book.sha256;
    try {
      const pdf = localFiles ? await readFile(localFiles + '/' + String(book.chapter).padStart(2,'0') + '.pdf') : fixture;
      if (!localFiles) book.sha256 = createHash('sha256').update(pdf).digest('hex');
      for (const mode of ['direct', 'mega']) await test(book.chapter,200,mode,pdf);
    } finally { book.sha256 = hash; }
  }
  console.log('Microeconomics demo and protected access checks passed.');
} finally {
  globalThis.fetch = originalFetch;
  if (serviceKey === undefined) delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  else process.env.SUPABASE_SERVICE_ROLE_KEY = serviceKey;
}
