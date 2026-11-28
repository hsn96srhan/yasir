declare global {
  interface Window {
    dataLayer: any[];
    gtag?: (...args: any[]) => void;
  }
}

/**
 * Safe push to Google Tag Manager dataLayer and Google Tag (gtag)
 */
export function pushToDataLayer(event: string, payload: Record<string, any> = {}) {
  if (typeof window === 'undefined') return;

  window.dataLayer = window.dataLayer || [];
  const eventData = {
    event,
    timestamp: new Date().toISOString(),
    ...payload,
  };

  window.dataLayer.push(eventData);

  // Also call gtag if available for Google Ads
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, payload);
  }

  // Developer log in non-production or for verification
  if (import.meta.env.DEV) {
    console.log('[Analytics Event]', event, payload);
  }
}

/**
 * 1. Track WhatsApp Click
 * Fired when clicking floating WhatsApp, header button, contact page, or product CTA
 */
export function trackWhatsAppClick(source: string, service?: string) {
  pushToDataLayer('whatsapp_click', {
    event_category: 'engagement',
    event_label: source,
    source,
    service: service || 'general',
  });
}

/**
 * 2. Track Phone Call Click
 * Fired when clicking any tel: link or call button
 */
export function trackPhoneCall(source: string) {
  pushToDataLayer('phone_call_click', {
    event_category: 'contact',
    event_label: source,
    phone_number: '0566871640',
    source,
  });
}

/**
 * 3. Track Phone Number Copied / Saved
 * Fired when a user selects & copies the phone number to save or call later
 */
export function trackPhoneCopy(source: string = 'clipboard_copy') {
  pushToDataLayer('phone_number_copy', {
    event_category: 'contact_intent',
    event_label: 'copied_phone',
    phone_number: '0566871640',
    source,
  });
}

/**
 * 4. Track Location / Maps Click
 * Fired when user clicks floating map icon, address card, or directions button
 */
export function trackLocationClick(source: string) {
  pushToDataLayer('location_maps_click', {
    event_category: 'navigation',
    event_label: source,
    destination: 'مطبعة الأداء اليسير - حي طويق - الرياض',
    source,
  });
}

/**
 * 5. Track Quote Form Submission
 * Fired when user fills and submits the quote request modal
 */
export function trackQuoteSubmission(service: string, name: string) {
  pushToDataLayer('quote_form_submission', {
    event_category: 'lead_generation',
    event_label: service,
    service,
    customer_name: name,
  });
}
