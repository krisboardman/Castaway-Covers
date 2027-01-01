'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

// Counts taps on any phone (tel:) or text (sms:) link on the site.
export default function ContactClickTracking() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="tel:"], a[href^="sms:"]');
      if (!link) return;
      trackEvent(link.getAttribute('href')!.startsWith('sms:') ? 'text_click' : 'phone_click');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
  return null;
}
