'use client';

// Helper to track custom events
export const trackEvent = (eventName, params = {}) => {
    if (typeof window !== 'undefined') {
        // Log to console for local testing and QA validation
        console.log(`[Analytics Event] ${eventName}`, params);

        // GA4 tracking
        if (window.gtag) {
            window.gtag('event', eventName, params);
        }

        // Clarity tracking
        if (window.clarity) {
            window.clarity("event", eventName);
        }
    }
};

// Global event handlers for phone, email, and external links
export const setupGlobalListeners = () => {
    if (typeof window === 'undefined') return;

    const handleDocumentClick = (e) => {
        const target = e.target.closest('a');
        if (!target) return;

        const href = target.getAttribute('href') || '';
        
        if (href.startsWith('tel:')) {
            trackEvent('phone_click', { number: href.replace('tel:', '') });
        } else if (href.startsWith('mailto:')) {
            trackEvent('email_click', { email: href.replace('mailto:', '') });
        } else if (href.includes('calendly.com')) {
            trackEvent('calendly_booking_click', { url: href });
        }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
};
