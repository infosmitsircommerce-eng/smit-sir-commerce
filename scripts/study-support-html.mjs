import { getStudyOffer } from '../src/data/studyOffers.js';
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
export function renderStudySupport(path, options = {}) {
  const offer = getStudyOffer(path, options);
  const isBst = /^\/cbse\/class-12\/business-studies(?:\/|-|$)/.test(path);
  if (!offer && !isBst) return '';
  const board = offer?.board || 'CBSE', level = offer?.classLevel || 12, subject = offer?.subject || 'Business Studies';
  const source = encodeURIComponent(path.replace(/^\//, ''));
  const product = offer?.product;
  const offerUrl = product ? `/board-booster-packs?pack=${product.id}&from=${source}#catalog` : '/premium/cbse-12-business-studies';
  const demoUrl = `/book-demo?from=${source}&board=${board}&class=${level}&subject=${encodeURIComponent(subject)}&mode=Either#demo-enquiry-form`;
  return `<aside aria-label="Optional study support"><p><strong>${esc(product?.name || 'Class 12 Business Studies Premium notebooks')}</strong> — Your free notes and practice stay free.</p><p><a href="${esc(offerUrl)}">${esc(product ? 'Explore ₹' + product.price + ' pack' : 'See 2 free Premium demos')}</a> · <a href="${esc(demoUrl)}">Request free demo</a></p></aside>`;
}
