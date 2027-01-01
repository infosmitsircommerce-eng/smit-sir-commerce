import { bookPrices } from './premiumBookOffer.js';

// Separate GSEB Gujarati Accountancy product. Not automatically bundled into
// older Complete Commerce purchases; prior offers remain unchanged.
export const GSEB11_GUJARATI_ACCOUNTANCY_PRODUCT = {
  id: 'gseb-11-gujarati-accountancy-premiumbooks',
  name: 'GSEB Std. 11 Gujarati Accountancy PremiumBooks (Parts 1 & 2)',
  shortName: 'GSEB 11 Gujarati Accountancy',
  board: 'GSEB',
  classLevel: 11,
  subject: 'Accountancy',
  get price() { return bookPrices().collection; },
  accessPath: '/gseb-class-11-gujarati-accountancy-premium.html',
  previewPath: '/gseb-class-11-gujarati-accountancy-premium.html#samples',
  badge: 'PREMIUMBOOKS',
};
