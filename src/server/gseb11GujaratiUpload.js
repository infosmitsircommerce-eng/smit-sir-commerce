import { createHash } from 'node:crypto';
import {
  SUPABASE_URL, getAuthorization, serviceRequest, serviceRoleKey, verifyUser,
} from '../../api/_purchase-utils.js';

export const config = { api: { bodyParser: false } };
const BUCKET = 'gseb11-gujarati-accountancy-premiumbooks';
const TABLE = 'gseb11_gujarati_accountancy_premium_files';
const MAX_BYTES = 5 * 1024 * 1024;

// SHA-256 was calculated from the owner's audited 22-PDF release ZIP.
// An unrelated PDF or wrong chapter cannot silently replace a published edition.
const EXPECTED = {
  'part-1-chapter-01': {pages:63,sha256:'942c48c4b9fb9e351bcd06f443b55838435eedb6c436138865e91691f4904cb4'},
  'part-1-chapter-02': {pages:84,sha256:'0212a2c503ea930b11bd14d07623ad72ebbff0994b0d76a286336f7f5546eaef'},
  'part-1-chapter-03': {pages:64,sha256:'05729798666cf6d6ad5af54cce44b0c584a44f74ecdc029f7b8d949db3f543ba'},
  'part-1-chapter-04': {pages:88,sha256:'58decf6c0aceda90d8e23b44993b35878287714caf3e7d0b06c97de91b4923b9'},
  'part-1-chapter-05': {pages:79,sha256:'c0700b5d6be7ffc6f396d7d4fe9dcb918d9d01dc1c9b78c0ffe1a5642901dc50'},
  'part-1-chapter-06': {pages:76,sha256:'0e0043b85d92b1451c8cc329d2415515966d2a23ee685ab421db55dbf93815a9'},
  'part-1-chapter-07': {pages:81,sha256:'8e624ee1474b5dc612d33ee0ff4eec6ef8f05a94559597f42b66f53067266989'},
  'part-1-chapter-08': {pages:72,sha256:'0318f77b675905294362ac3dc154bd6e13fd2c9e7bd91c81b8ed1dbdf5efc533'},
  'part-1-chapter-09': {pages:89,sha256:'9c07bc6df0ffa32b980fcd5279af8a2ebbc2ad801ae12668c02060e5b4afc088'},
  'part-1-chapter-10': {pages:61,sha256:'cc2c828f1a176e7adfd1b447d7bd0072f069bd9ceebbc9e4fd2bdbc3f9b56c0b'},
  'part-1-chapter-11': {pages:77,sha256:'b43bbe6823aa0f23d8a8bd98f04a38350ae406b3bb78743dc10ce87a0271b036'},
  'part-2-chapter-01': {pages:65,sha256:'c3f6feb157ccc815072ce2f99365d49a2800eac1bc7894277c256d716e6bce7b'},
  'part-2-chapter-02': {pages:72,sha256:'c3a448c1d8d70f5bf9369e28f0cfddf4505f437b7d0759bcdba849e27c10d496'},
  'part-2-chapter-03': {pages:47,sha256:'ee633dda113b03368a14559b6ebb0069c64eed5f7b6ed46b8d9d532fdd57984b'},
  'part-2-chapter-04': {pages:70,sha256:'79eacd30006bc814678901baef91de61404247823c8ff341e813769e154e9992'},
  'part-2-chapter-05': {pages:74,sha256:'5ac0e5d8e5deeb2aa7ee38fee869757fef14a3be2f25a2401d9dbfc19c24da20'},
  'part-2-chapter-06': {pages:53,sha256:'022e7f8d2af5a4931a85f0641ff70eb4290f27abc4b16bd31fe5983cde8cf7e1'},
  'part-2-chapter-07': {pages:40,sha256:'18bc179b2d75a966354ca21032e38c3213b4478adcec42ff76bffb7d9686fc5e'},
  'part-2-chapter-08': {pages:52,sha256:'ce607e8e1274bbbf0dee770d7f561d5e0ce9c459067e6070d680eb1814ab05d8'},
  'part-2-chapter-09': {pages:57,sha256:'4428ea5dec71b81d2d03dd86302d12fe1380a397575a311e67e308f422967544'},
  'part-2-chapter-10': {pages:63,sha256:'669b9450b08e127c1e2f1b1b11a6afce6337a78a2db9d437ddfe03f68ff736ee'},
  'part-2-chapter-11': {pages:51,sha256:'3779ec4b7b16f57bc37df5c2e9c18471d75a39648aa2db3126cf7e8914fa9557'},
};

async function readBody(req) {
  const chunks = [];
  let bytes = 0;
  for await (const part of req) {
    const buf = Buffer.isBuffer(part) ? part : Buffer.from(part);
    bytes += buf.length;
    if (bytes > MAX_BYTES) throw Object.assign(new Error('File exceeds the 5 MB per-chapter limit.'), { status: 413 });
    chunks.push(buf);
  }
  return Buffer.concat(chunks);
}
async function ownerOnly(userId) {
  const rows = await serviceRequest('/rest/v1/profiles?id=eq.' + encodeURIComponent(userId) + '&select=is_admin,role');
  return Array.isArray(rows) && rows.length > 0 && (rows[0].is_admin === true || rows[0].role === 'admin');
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, nosnippet');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed.' });
  const key = String(req.query?.resourceKey || '').trim();
  const approved = EXPECTED[key];
  if (!approved) return res.status(404).json({ error: 'Unknown chapter.' });
  try {
    const auth = getAuthorization(req);
    const user = await verifyUser(auth);
    if (!user || !(await ownerOnly(user.id))) return res.status(403).json({ error: 'Owner sign-in required.' });
    const keyValue = serviceRoleKey();
    if (!keyValue) return res.status(503).json({ error: 'Private storage is not configured on the server.' });

    const pdf = await readBody(req);
    if (pdf.subarray(0,5).toString() !== '%PDF-' || !pdf.subarray(-2048).includes(Buffer.from('%%EOF'))) {
      return res.status(400).json({ error: 'This file is not a complete PDF.' });
    }
    const hash = createHash('sha256').update(pdf).digest('hex');
    if (hash !== approved.sha256) {
      return res.status(422).json({ error: 'This chapter does not match the verified 22-PDF collection. Select the original PremiumBooks ZIP.' });
    }
    const [ ,part,chapter ] = key.match(/^part-([12])-chapter-(0[1-9]|1[01])$/);
    const objectPath = 'part-' + part + '/chapter-' + chapter + '.pdf';
    const url = SUPABASE_URL + '/storage/v1/object/' + BUCKET + '/' + objectPath;
    const headers = {
      apikey: keyValue, Authorization: 'Bearer ' + keyValue,
      'Content-Type': 'application/pdf', 'Cache-Control': 'no-store',
      'x-upsert': 'true',
    };
    const put = await fetch(url, { method:'POST', headers, body:pdf });
    if (!put.ok) {
      const reason = await put.text().catch(()=>'');
      throw new Error('Private storage upload failed (' + put.status + '): ' + reason.slice(0,120));
    }
    // Re-read the private object; only then publish the metadata that enables access.
    const check = await fetch(SUPABASE_URL + '/storage/v1/object/authenticated/' + BUCKET + '/' + objectPath,
      { headers: { apikey:keyValue, Authorization:'Bearer ' + keyValue }, cache:'no-store' });
    if (!check.ok) throw new Error('Uploaded file could not be read back safely.');
    const downloaded = Buffer.from(await check.arrayBuffer());
    if (downloaded.length !== pdf.length || createHash('sha256').update(downloaded).digest('hex') !== hash) {
      throw new Error('Upload verification failed. The chapter will not be published.');
    }

    await serviceRequest('/rest/v1/' + TABLE + '?on_conflict=resource_key', {
      method: 'POST', prefer: 'resolution=merge-duplicates,return=minimal',
      body: {
        resource_key:key, part:Number(part), chapter:Number(chapter),
        pages:approved.pages, file_bytes:pdf.length, sha256:hash,
        storage_path:objectPath, uploaded_at:new Date().toISOString(),
      },
    });
    return res.status(200).json({ ok:true, resourceKey:key, pages:approved.pages, bytes:pdf.length, verified:true });
  } catch (e) {
    console.error('gseb11-gujarati-accountancy-upload', key, String(e?.message || e).slice(0,160));
    return res.status(e?.status || 503).json({ error: String(e?.message || 'Upload unavailable').slice(0,200) });
  }
}
