import { createHash } from 'node:crypto';
import {
  SUPABASE_URL, getAuthorization, hasProductAccess, serviceRequest,
  serviceRoleKey, verifyUser,
} from '../../api/_purchase-utils.js';

const BUCKET = 'gseb11-gujarati-accountancy-premiumbooks';
const PRODUCT = 'gseb-11-gujarati-accountancy-premiumbooks';
const TABLE = 'gseb11_gujarati_accountancy_premium_files';
const keyPattern = /^part-([12])-chapter-(0[1-9]|1[01])$/;

const isSample = (part, chapter) => part === 1 && (chapter === 1 || chapter === 2);

function noIndex(res) {
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, nosnippet');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

export default async function handler(req, res) {
  noIndex(res);
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('Vary', 'Authorization');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed.' });

  try {
    if (req.query?.manifest === '1') {
      const files = await serviceRequest('/rest/v1/' + TABLE + '?select=resource_key,part,chapter,pages,file_bytes&order=part.asc,chapter.asc');
      return res.status(200).json({
        productId: PRODUCT,
        total: 22,
        uploaded: Array.isArray(files) ? files.length : 0,
        allReady: Array.isArray(files) && files.length === 22,
        freeSamples: ['part-1-chapter-01', 'part-1-chapter-02'],
        files: Array.isArray(files) ? files : [],
      });
    }

    const key = String(req.query?.resourceKey || '').trim();
    const match = key.match(keyPattern);
    if (!match) return res.status(404).json({ error: 'Chapter not found.' });
    const part = Number(match[1]);
    const chapter = Number(match[2]);

    if (!isSample(part, chapter)) {
      const authorization = getAuthorization(req);
      if (!authorization) return res.status(401).json({ error: 'Please sign in to open this PremiumBook.', productId: PRODUCT });
      const user = await verifyUser(authorization);
      if (!user) return res.status(401).json({ error: 'Please sign in again.', productId: PRODUCT });
      if (!(await hasProductAccess(authorization, PRODUCT))) {
        return res.status(403).json({ error: 'This chapter requires verified GSEB Gujarati Accountancy PremiumBooks access.', productId: PRODUCT });
      }
    }

    const entries = await serviceRequest('/rest/v1/' + TABLE + '?resource_key=eq.' + encodeURIComponent(key) + '&select=resource_key,storage_path,file_bytes,sha256,pages');
    const item = Array.isArray(entries) ? entries[0] : null;
    if (!item) return res.status(404).json({ error: 'This PremiumBook PDF has not been uploaded yet.' });

    const accessKey = serviceRoleKey();
    if (!accessKey) throw new Error('Premium Storage service unavailable');
    const storageResponse = await fetch(
      SUPABASE_URL + '/storage/v1/object/authenticated/' + BUCKET + '/' + item.storage_path,
      { headers: { apikey: accessKey, Authorization: 'Bearer ' + accessKey }, cache: 'no-store' },
    );
    if (!storageResponse.ok) throw new Error('Storage read failed: ' + storageResponse.status);
    const pdf = Buffer.from(await storageResponse.arrayBuffer());
    if (
      pdf.subarray(0,5).toString() !== '%PDF-' ||
      pdf.length !== item.file_bytes ||
      createHash('sha256').update(pdf).digest('hex') !== item.sha256
    ) {
      console.error('gseb11-gujarati-accountancy-pdf-integrity', key);
      return res.status(503).json({ error: 'This PDF could not be verified. Please contact Smit Sir Commerce.' });
    }
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'inline; filename="Smit-Sir-Commerce-PremiumBooks-' + key + '.pdf"');
    res.setHeader('Content-Length', String(pdf.length));
    return res.status(200).send(pdf);
  } catch (error) {
    console.error('gseb11-gujarati-accountancy', String(error?.message || error).slice(0,200));
    return res.status(503).json({ error: 'The PremiumBooks library is temporarily unavailable. Please retry.' });
  }
}
