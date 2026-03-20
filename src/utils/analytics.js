/**
 * GA4 Conversion Tracking Utility
 * Tracks high-value user actions for Google Analytics 4
 * Usage: import { trackEvent } from '../utils/analytics';
 */

const GA_ID = 'G-XXXXXXXXXX'; // Replace with your actual GA4 Measurement ID

function gtag(...args) {
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag(...args);
    }
}

/**
 * Track a custom GA4 event
 * @param {string} eventName - GA4 event name
 * @param {object} params - Event parameters
 */
export function trackEvent(eventName, params = {}) {
    gtag('event', eventName, {
        send_to: GA_ID,
        ...params,
    });
}

// ── High-Value Conversion Events ──────────────────────────────────────────

/** Track WhatsApp button click */
export function trackWhatsAppClick(source = 'unknown') {
    trackEvent('whatsapp_click', {
        event_category: 'conversion',
        event_label: source,
        value: 1,
    });
}

/** Track phone call button click */
export function trackCallClick(source = 'unknown') {
    trackEvent('call_click', {
        event_category: 'conversion',
        event_label: source,
        value: 1,
    });
}

/** Track lead form submission */
export function trackFormSubmit(formType = 'contact', area = '') {
    trackEvent('form_submit', {
        event_category: 'lead',
        event_label: formType,
        form_type: formType,
        area_name: area,
        value: 5,
    });
}

/** Track property listing view */
export function trackPropertyView(propertyType, area, price = '') {
    trackEvent('property_view', {
        event_category: 'engagement',
        property_type: propertyType,
        area_name: area,
        price_range: price,
    });
}

/** Track "Post Requirement" button click */
export function trackPostRequirement() {
    trackEvent('post_requirement', {
        event_category: 'lead',
        value: 3,
    });
}

/** Track page view explicitly (useful after SPA navigation) */
export function trackPageView(pagePath, pageTitle) {
    gtag('event', 'page_view', {
        page_path: pagePath,
        page_title: pageTitle,
        send_to: GA_ID,
    });
}
