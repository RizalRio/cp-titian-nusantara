import { useEffect } from 'react';
import { router } from '@inertiajs/react';

// Analytics configuration - replace with your actual IDs
const ANALYTICS_CONFIG = {
    // Google Analytics 4
    GA_MEASUREMENT_ID: import.meta.env.VITE_GA_MEASUREMENT_ID || '',
    
    // Enable/disable analytics
    enabled: import.meta.env.PROD, // Only in production
};

// Track page view
export function trackPageView(url) {
    if (!ANALYTICS_CONFIG.enabled || !ANALYTICS_CONFIG.GA_MEASUREMENT_ID) return;
    
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('config', ANALYTICS_CONFIG.GA_MEASUREMENT_ID, {
            page_path: url,
        });
    }
}

// Track custom event
export function trackEvent(action, category, label, value) {
    if (!ANALYTICS_CONFIG.enabled) return;
    
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', action, {
            event_category: category,
            event_label: label,
            value: value,
        });
    }
}

// Hook to auto-track page views on navigation
export function useAnalytics() {
    useEffect(() => {
        // Track initial page view
        trackPageView(window.location.pathname);
        
        // Track on Inertia navigation
        const removeListener = router.on('navigate', (event) => {
            trackPageView(event.detail.page.url);
        });
        
        return () => {
            removeListener();
        };
    }, []);
}

// Analytics initialization script (add to head)
export function getAnalyticsScript() {
    if (!ANALYTICS_CONFIG.GA_MEASUREMENT_ID) return null;
    
    return `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${ANALYTICS_CONFIG.GA_MEASUREMENT_ID}');
    `;
}
