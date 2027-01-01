// Google Analytics events for real customer contact.
// The gtag queue is set up in src/app/layout.tsx.
export type LeadForm = 'contact' | 'measurement' | 'order' | 'estimate';

export function trackEvent(name: string, params: Record<string, string> = {}) {
  if (typeof window === 'undefined') return;
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('event', name, params);
}

/** Call only after a form has actually been accepted. */
export function trackLead(form: LeadForm) {
  trackEvent('generate_lead', { form });
}
