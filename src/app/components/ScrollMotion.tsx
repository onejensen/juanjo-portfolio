"use client";

import { useEffect } from 'react';

export default function ScrollMotion() {
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        if (mediaQuery.matches) return;

        let frame = 0;

        const updateScrollPosition = () => {
            frame = 0;
            document.documentElement.style.setProperty('--scroll-position', `${window.scrollY}`);
        };

        const onScroll = () => {
            if (!frame) frame = window.requestAnimationFrame(updateScrollPosition);
        };

        updateScrollPosition();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => {
            window.removeEventListener('scroll', onScroll);
            if (frame) window.cancelAnimationFrame(frame);
        };
    }, []);

    return <div className="motion-grid" aria-hidden="true" />;
}
