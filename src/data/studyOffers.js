import { BOARD_BOOSTER_PRODUCTS } from './boardBoosterProducts.js';

export function getStudyOffer(pathname, { subject = '', classLevel = 12 } = {}) {
  const path = pathname.replace(/\/$/, '');
  if (!subject && !/^\/(?:cbse\/|gseb\/|practice\/cbse\/)/.test(path)) return null;
  const board = /(?:^|\/)gseb(?:\/|$)/.test(path) ? 'GSEB' : 'CBSE';
  const resolvedClass = Number(path.match(/class-(11|12)(?:\/|-|$)/)?.[1] || classLevel);
  const resolvedSubject = subject || (/business-studies/i.test(path) ? 'Business Studies' : /economics|microeconomics|macroeconomics|indian-economic-development|national-income/i.test(path) ? 'Economics' : '');
  // Class 11 Economics is sold as the Microeconomics Foundation Pack, not as an Economics-labelled SKU.
  const packSubject = board === "CBSE" && resolvedClass === 11 && /^(Economics|Microeconomics)$/.test(resolvedSubject) ? "Microeconomics" : resolvedSubject;
  const product = BOARD_BOOSTER_PRODUCTS.find(item => item.status === "ready" && item.board === board && item.classLevel === resolvedClass && item.subject === packSubject);
  // Only recommend a paid pack when its board, class and subject match the resource.
  if (!product) return null;
  return { product, board, classLevel: resolvedClass, subject: packSubject === "Microeconomics" ? "Economics" : resolvedSubject };
}
