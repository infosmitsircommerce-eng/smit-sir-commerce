// Publication is separate from entitlement. A chapter list or purchase flag is
// not proof that a deliverable exists. Change these states only after uploading
// the protected files and checking an entitled open/download end to end.
export const PREMIUM_PUBLICATION_CHECKED_ON = '2026-12-27';

export const PREPARING_PREMIUM_LIBRARIES = {
  'gseb-11-accountancy-part1': {
    title: 'GSEB Class 11 Accountancy — Part 1',
    path: '/premium/accountancy',
    medium: 'English medium',
    freeResources: [{ href: '/gseb-class-11-accountancy-notes', label: 'Open free Accountancy concept notes' }],
  },
  'cbse-12-accountancy': {
    title: 'CBSE Class 12 Accountancy — Parts I & II',
    path: '/premium/cbse-12-accountancy',
    medium: 'English medium',
    freeResources: [{ href: '/cbse-class-12-accountancy-financial-ratios-notes', label: 'Read the free Financial Ratios web guide' }],
  },
  'cbse-12-business-studies': {
    title: 'CBSE Class 12 Business Studies',
    enquiryOnly: true,
    path: '/premium/cbse-12-business-studies',
    medium: 'English medium',
    freeResources: [{ href: '/cbse/class-12/business-studies-notes', label: 'Open free Business Studies chapter guides' }],
  },
};

export const PREMIUM_PURCHASE_DISCLOSURE = 'SPCC English and Gujarati PDF packs are sold separately through WhatsApp and are not included in the ₹999 checkout. The GSEB Class 11 and CBSE Class 12 Accountancy PDFs are in preparation. Read two full CBSE Class 12 Business Studies Premium demos for free. The other ten chapters are open for enquiries only and are not included in any current purchase.';

export const isPremiumPdfPreparing = (productId) => Boolean(PREPARING_PREMIUM_LIBRARIES[productId]);
