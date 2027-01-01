import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { trackEvent } from '../../lib/analytics';
import { getStudyOffer } from '../../data/studyOffers';
import { MICRO_DEMO, MICRO_LIBRARY, MICRO_PRODUCT } from '../../data/microPremiumBooks';

export function trackStudyOfferClick(offer, productId, board, classLevel, subject, source) {
  const metadata = { offer, productId, board, classLevel, subject, source };
  // An offer click is an interaction, never a payment or lead conversion.
  void trackEvent('study_revenue_click', metadata);
  try { if (typeof window.gtag === 'function') window.gtag('event', 'study_offer_cta_click', metadata); } catch { /* never interrupt navigation */ }
}

export default function StudyRevenueBridge({ subject = '', classLevel = 12, source = 'study-resource', routeAware = false }) {
  const { pathname } = useLocation();
  const offer = getStudyOffer(pathname, { subject, classLevel });
  const resolvedSource = routeAware ? pathname.replace(/^\//, '') : source;
  // BST workbooks have a separate catalog with two public demos, not a board-booster SKU.
  const isBst = /^\/cbse\/class-12\/(?:business-studies(?:\/|-|$))/.test(pathname) || /^\/practice\/cbse\/class-12\/business-studies\//.test(pathname);
  if (!offer && !isBst) return null;
  const resolved = offer || { board: 'CBSE', classLevel: 12, subject: 'Business Studies', product: null };
  const { product, subject: resolvedSubject, classLevel: resolvedClass, board } = resolved;
  const productId = product?.id || 'cbse-12-business-studies-notebooks';
  const demoHref = `/book-demo?from=${encodeURIComponent(resolvedSource)}&board=${board}&class=${resolvedClass}&subject=${encodeURIComponent(resolvedSubject)}&mode=Either#demo-enquiry-form`;
  const isMicro = productId === MICRO_PRODUCT;
  const productHref = isMicro ? MICRO_LIBRARY : product
    ? `/board-booster-packs?pack=${product.id}&from=${encodeURIComponent(resolvedSource)}#catalog`
    : '/premium/cbse-12-business-studies';
  const onClick = action => trackStudyOfferClick(action, productId, board, resolvedClass, resolvedSubject, resolvedSource);
  return (
    <aside className="card-paper p-4 sm:p-5 mt-4" aria-label="Optional study support" data-study-offer={productId}>
      <p className="font-bold" style={{ color: 'var(--ink)' }}>{product ? product.name : 'Class 12 Business Studies Premium notebooks'}</p>
      <p className="text-sm leading-6 mt-2" style={{ color: 'var(--muted)' }}>
        {product ? product.focus : 'Explore two free sample notebooks before deciding whether the Premium collection is right for you.'} Your free notes and practice stay free.
      </p>
      <div className="flex flex-wrap gap-2 mt-4">
        <Link to={productHref} onClick={() => onClick('premium-preview')} className="btn-secondary inline-flex items-center justify-center gap-2">
          {isMicro ? 'Explore Microeconomics PremiumBooks' : product ? `Explore ₹${product.price} pack` : 'See 2 free Premium demos'} <ArrowRight className="w-4 h-4" />
        </Link>
        {isMicro && <a href={MICRO_DEMO} target="_blank" rel="noopener noreferrer" onClick={() => onClick('premium-free-sample')} className="btn-outline-ink inline-flex items-center justify-center gap-2">Read the free 35-page sample</a>}
        <Link to={demoHref} onClick={() => onClick('free-paper-analysis')} className="btn-outline-ink inline-flex items-center justify-center gap-2">Request free demo</Link>
      </div>
    </aside>
  );
}

export function RouteRevenueBridge() {
  const { pathname } = useLocation();
  // Chapter notes and authority hubs have an in-page placement near their resource actions.
  const highIntent = pathname.startsWith('/practice/cbse/');
  if (!highIntent) return null;
  return <div className="page-container pb-8"><StudyRevenueBridge routeAware /></div>;
}
