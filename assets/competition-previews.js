"use strict";

// Keep card previews quiet, pause them offscreen, and honor reduced-motion settings.
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const previews = [...document.querySelectorAll('[data-preview]')].map(element => {
    const button = element.querySelector('.preview-toggle');
    const video = element.querySelector('video');
    const name = video ? 'MABe' : 'RealPDE';
    let wantsPlayback = !reducedMotion.matches;
    let isVisible = false;
    let playbackAttempt = 0;
    const setState = playing => {
        element.dataset.playing = String(playing);
        button.textContent = playing ? 'Pause' : 'Play';
        button.setAttribute('aria-label', `${playing ? 'Pause' : 'Play'} ${name} animation`);
    };
    const sync = () => {
        const attempt = ++playbackAttempt;
        const shouldPlay = wantsPlayback && isVisible && !document.hidden;
        setState(shouldPlay);
        if (!video) return;
        if (!shouldPlay) { video.pause(); return; }
        video.muted = true;
        video.play().catch(() => {
            if (attempt !== playbackAttempt) return;
            wantsPlayback = false;
            setState(false);
        });
    };
    button.addEventListener('click', () => { wantsPlayback = !wantsPlayback; sync(); });
    const observer = new IntersectionObserver(entries => {
        isVisible = entries[0].isIntersecting;
        sync();
    }, {threshold: 0});
    observer.observe(element);
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', () => { wantsPlayback = !reducedMotion.matches; sync(); });
    sync();
    return {element, sync};
});
