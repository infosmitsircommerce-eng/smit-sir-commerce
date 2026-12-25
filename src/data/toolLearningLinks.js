import { gsebMaterials } from './gsebMaterials.js';
const byNotebook = id => {
  const item = gsebMaterials.find(row => row.notebookId === id && row.available !== false);
  return item ? {label:`GSEB Class ${item.class_level} ${item.subject}: ${item.chapter}`,href:item.seo_path} : null;
};
const ratio = new Set(['proprietary-ratio-calculator','debt-equity-ratio-calculator','current-ratio-calculator','quick-ratio-calculator','inventory-turnover-ratio-calculator','operating-ratio-calculator']);
const national = new Set(['nfia-calculator','net-indirect-tax-calculator','factor-cost-from-market-price-calculator','market-price-from-factor-cost-calculator','gdp-to-ndp-calculator']);
export function calculatorStudyLinks(slug) {
  if (ratio.has(slug)) return [{label:'Class 12 Accounting Ratios formula sheet',href:'/accountancy-ratio-formulas-class-12'},byNotebook('acc12p2-05')].filter(Boolean);
  if (national.has(slug)) return [{label:'CBSE Class 12 National Income common mistakes',href:'/cbse/class-12/national-income-common-mistakes'},byNotebook('eco11-09')].filter(Boolean);
  if (slug === 'cost-curves-calculator') return [{label:'CBSE Class 11 Concepts of Cost notes',href:'/cbse/class-11/microeconomics/concepts-of-cost-notes'},byNotebook('eco11-05')].filter(Boolean);
  if (['mpc-mps-calculator','apc-aps-calculator'].includes(slug)) return [{label:'CBSE Class 12 Determination of Income and Employment notes',href:'/cbse/class-12/macroeconomics-notes'}, {label:'Class 12 Economics study material',href:'/study-material?board=CBSE&class=12&subject=Macroeconomics'}];
  return [];
}
