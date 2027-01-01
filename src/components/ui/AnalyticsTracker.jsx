import { entrySignal } from '../../lib/entrySignal.js';
import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { trackEvent } from '../../lib/analytics';
import { captureAcquisition } from '../../lib/acquisition';

import { funnelEventForPath, isMehsanaLanding, isPdfResourceHref } from '../../lib/funnelPath.js';

function sendGoogleEvent(name, metadata = {}) {
  if (typeof window.gtag === 'function') window.gtag('event', name, metadata);
}

export default function AnalyticsTracker() {
  const { pathname, search } = useLocation();
  const { user } = useAuth();
  const previousRoute = useRef(null);

  useEffect(() => {
    const attribution = captureAcquisition(pathname, search);
    // Login refresh and same-page filtering do not start a new visit.
    if (previousRoute.current === pathname) return;
    const entry = previousRoute.current === null ? entrySignal(document.referrer, search, window.location.origin) : 'internal';
    previousRoute.current = pathname;
    const source = attribution?.first?.source || 'Direct';
    const pagePath = pathname;
    const baseMetadata = { route: pathname, source, entry_source: entry };

    trackEvent('page_view', { ...baseMetadata, page_path: pagePath }, user?.id || null);
    sendGoogleEvent('page_view', {
      page_path: pagePath,
      page_location: window.location.origin + pathname,
      entry_source: entry,
      page_title: document.title,
      route: pathname,
      source,
    });

    const funnelEvent = funnelEventForPath(pathname);
    if (funnelEvent) {
      trackEvent(funnelEvent, baseMetadata, user?.id || null);
      sendGoogleEvent(funnelEvent, baseMetadata);
    }
  }, [pathname, search, user?.id]);

  useEffect(() => {
    const emit = (name, metadata = {}) => {
      trackEvent(name, metadata, user?.id || null);
      sendGoogleEvent(name, metadata);
    };

    const onClick = (event) => {
      const button = event.target.closest('button');
      if (button && /^\/tools\/[^/]+$/.test(window.location.pathname)) {
        const label = (button.textContent || '').trim().toLowerCase();
        if (label.includes('try example') || label.includes('load this example')) {
          emit('example_loaded', { tool_path: window.location.pathname });
        }
      }

      const link = event.target.closest('a[href]');
      if (!link) return;
      const href = link.getAttribute('href') || '';
      const from = window.location.pathname;

      if (href.startsWith('tel:')) {
        emit('contact_click', { channel: 'phone', from });
        if (isMehsanaLanding(from)) emit('local_contact_click', { channel: 'phone', from });
        return;
      }
      if (href.startsWith('mailto:')) {
        emit('contact_click', { channel: 'email', from });
        return;
      }

      if (href.includes('wa.me/')) {
        if (link.dataset.sscContactTracked === 'true') return;
        emit('contact_click', { channel: 'whatsapp', from });
        if (isMehsanaLanding(from)) emit('local_contact_click', { channel: 'whatsapp', from });
        if (from === '/premium') emit('premium_help_click', { channel: 'whatsapp', from });
        return;
      }

      const metadata = { destination: href.split(/[?#]/)[0].slice(0, 160), from };

      if (href === '/board-exam-2027') emit('exam_hub_click', metadata);
      if (href.split(/[?#]/)[0] === '/gseb-commerce-practice') emit('worksheet_click', metadata);
      if (link.dataset.januaryDemo === 'home') emit('january_demo_click', { placement:'home', campaign:'admissions-2027-28' });

      if ((href === '/book-demo' || href.startsWith('/book-demo?')) && isMehsanaLanding(from)) {
        emit('local_demo_click', metadata);
      }

      if (href === '/premium' || href.startsWith('/premium?')) emit('premium_cta_click', metadata);
      // QR downloads are recorded once by conversionTracking.

      if (/^\/tools\/[^/]+$/.test(from)) {
        if (href === '/cbse-notes' || href.includes('-notes')) emit('notes_clicked_from_tool', metadata);
        else if (href === '/test-series' || href.startsWith('/test-series?')) emit('test_clicked_from_tool', metadata);
        else if (href === '/book-demo' || href.startsWith('/book-demo?')) emit('demo_clicked_from_tool', metadata);
        else if (href === '/marks-recovery' || href.startsWith('/marks-recovery?')) emit('marks_recovery_clicked_from_tool', metadata);
      }

      let eventName = '';
      if (isPdfResourceHref(href)) {
        eventName = 'funnel_pdf_click';
        metadata.destination = href.split(/[?#]/)[0].slice(0, 160);
        metadata.action = link.dataset.pdfAction || (link.hasAttribute('download') ? 'pdf_download' : 'pdf_open');
      } else if (href === '/book-demo' || href.startsWith('/book-demo?')) eventName = 'funnel_demo_click';
      else if (href === '/marks-recovery' || href.startsWith('/marks-recovery?')) eventName = 'marks_recovery_click';
      else if (href === '/cbse-pyq' || href.startsWith('/cbse-pyq?')) eventName = 'funnel_exam_prep_click';
      else if (href === '/cbse-notes' || href.includes('-notes')) eventName = 'funnel_notes_click';
      else if (href === '/daily-practice' || href === '/exam-mode' || href === '/cbse-practice' || href.includes('/practice/')) eventName = 'funnel_practice_click';
      else if (href.startsWith('/tools/')) eventName = 'calculator_link_click';

      if (eventName) emit(eventName, metadata);
    };

    const onSubmit = (event) => {
      if (!/^\/tools\/[^/]+$/.test(window.location.pathname)) return;
      const form = event.target.closest('form');
      if (!form) return;
      emit('calculator_used', { tool_path: window.location.pathname });
    };

    const onAuxClick = event => {
      if (event.button === 1 && isPdfResourceHref(event.target.closest('a[href]')?.getAttribute('href'))) onClick(event);
    };
    document.addEventListener('auxclick', onAuxClick, true);
    document.addEventListener('click', onClick, { capture: true });
    document.addEventListener('submit', onSubmit, { capture: true });
    return () => {
      document.removeEventListener('auxclick', onAuxClick, true);
      document.removeEventListener('click', onClick, { capture: true });
      document.removeEventListener('submit', onSubmit, { capture: true });
    };
  }, [user?.id]);

  return null;
}
