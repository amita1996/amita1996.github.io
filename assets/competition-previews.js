"use strict";

// Loop visible previews silently; pause offscreen and honor reduced-motion settings.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-preview]').forEach(element => {
    const video = element.querySelector('video');
    let isVisible = false;
    let playbackAttempt = 0;
    const sync = () => {
        const attempt = ++playbackAttempt;
        const shouldPlay = !reducedMotion.matches && isVisible && !document.hidden;
        element.dataset.playing = String(shouldPlay);
        if (!video) return;
        if (!shouldPlay) { video.pause(); return; }
        video.muted = true;
        video.play().catch(() => {
            if (attempt === playbackAttempt) element.dataset.playing = 'false';
        });
    };
    const observer = new IntersectionObserver(entries => {
        isVisible = entries[0].isIntersecting;
        sync();
    }, {threshold: 0});
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', sync);
    sync();
});
