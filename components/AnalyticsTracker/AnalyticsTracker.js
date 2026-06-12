'use client';

import { useEffect } from 'react';
import { setupGlobalListeners, trackEvent } from '../../lib/analytics';
import { usePathname, useSearchParams } from 'next/navigation';

export default function AnalyticsTracker() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        // Setup global click listeners for tel: and mailto: links
        const cleanup = setupGlobalListeners();

        // Track page view on route changes
        const url = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '');
        trackEvent('page_view', { page_path: url });

        return () => {
            if (cleanup) cleanup();
        };
    }, [pathname, searchParams]);

    return null;
}
