import assert from 'node:assert/strict';
import { isAllowedSiteOrigin } from '../../api/_request-guard.js';
const names = ['VERCEL_URL', 'VERCEL_BRANCH_URL', 'VERCEL_PROJECT_PRODUCTION_URL'];
const original = Object.fromEntries(names.map(name => [name, process.env[name]]));
const allowed = origin => isAllowedSiteOrigin({ headers: origin === undefined ? {} : { origin } });
try {
  for (const name of names) delete process.env[name];
  assert.equal(allowed('https://www.smitsircommerce.in'), true);
  assert.equal(allowed('https://smitsircommerce.in'), true);
  assert.equal(allowed(), true, 'Non-browser callers still require each API own authentication');
  for (const origin of ['https://unrelated-project.vercel.app', 'https://www.smitsircommerce.in.evil.example', 'null', 'http://www.smitsircommerce.in']) assert.equal(allowed(origin), false);
  process.env.VERCEL_URL = 'ssc-verified-preview.vercel.app';
  process.env.VERCEL_BRANCH_URL = 'ssc-verified-branch.vercel.app';
  assert.equal(allowed('https://ssc-verified-preview.vercel.app'), true);
  assert.equal(allowed('https://ssc-verified-branch.vercel.app'), true);
  assert.equal(allowed('https://unrelated-project.vercel.app'), false);
  assert.equal(allowed('https://ssc-verified-preview.vercel.app.evil.example'), false);
  console.log('Site origin guard passed: production and configured previews only.');
} finally {
  for (const name of names) {
    if (original[name] === undefined) delete process.env[name];
    else process.env[name] = original[name];
  }
}
