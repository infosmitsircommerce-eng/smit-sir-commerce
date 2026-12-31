import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { localTuitionService } from '../../data/localTuitionService';
import { trackEvent } from '../../lib/analytics';

const phone = localTuitionService.phone.replace(/\D/g, '');
export const whatsappEnquiryUrl = 'https://wa.me/' + phone + '?text=' + encodeURIComponent('Hello Smit Sir! I am visiting Smit Sir Commerce and would like to enquire about Commerce study support.');

export function trackWhatsAppEnquiry(placement, pathname) {
  const metadata = { channel: 'whatsapp', placement, from: pathname };
  void trackEvent('contact_click', metadata);
  try { window.gtag?.('event', 'contact_click', metadata); } catch { /* Do not interrupt contact. */ }
}

export default function WhatsAppButton({ inline = false }) {
  const { pathname } = useLocation();
  if (pathname === "/" && !inline) return null;
  if (/^\/(?:pdf-viewer|exam-mode|purchase-status|my-purchases|student-dashboard)(?:\/|$)/.test(pathname)) return null;
  return (
    <a href={whatsappEnquiryUrl} target="_blank" rel="noopener noreferrer"
       data-ssc-contact-tracked="true"
       onClick={() => trackWhatsAppEnquiry(inline ? 'homepage-teacher' : 'floating-whatsapp', pathname)}
       className={inline ? "ss-whatsapp" : "fixed right-4 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] lg:bottom-6 lg:right-6 z-30 flex items-center gap-2 rounded-full bg-[#087C49] px-4 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#065F39] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087C49]"}
       aria-label="Chat with Smit Sir on WhatsApp (opens in a new tab)">
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
