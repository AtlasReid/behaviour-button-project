(() => {
  'use strict';

  function initializeLoopPreviews() {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const previews = [];
    let pageActive = true;

    function wantsPlayback(state) {
      return pageActive && !document.hidden && state.visible && !state.manuallyPaused &&
        !state.blocked && (!motion.matches || state.manuallyStarted);
    }

    function updateButton(state) {
      const active = !state.video.paused || (state.pending && state.wanted);
      const action = active ? 'Pause animation' : 'Play animation';
      state.button.textContent = action;
      const description = state.video.getAttribute('aria-label');
      state.button.setAttribute('aria-label', description ? `${action}: ${description}` : action);
    }

    function synchronize(state) {
      const wanted = wantsPlayback(state);
      if (wanted !== state.wanted) {
        state.wanted = wanted;
        state.version += 1;
      }

      if (!wanted) {
        if (!state.video.paused) state.video.pause();
        updateButton(state);
        return;
      }
      if (state.pending || !state.video.paused) {
        updateButton(state);
        return;
      }

      state.pending = true;
      const version = state.version;
      let attempt;
      try {
        attempt = state.video.play();
      } catch (error) {
        attempt = Promise.reject(error);
      }
      updateButton(state);

      Promise.resolve(attempt).then(() => {
        if (!wantsPlayback(state)) state.video.pause();
      }, () => {
        // A rejected automatic play keeps the poster and an explicit Play control.
        // A request interrupted by scrolling away must not prevent a later resume.
        if (version === state.version && wantsPlayback(state)) state.blocked = true;
      }).then(() => {
        state.pending = false;
        updateButton(state);
        if (version !== state.version && wantsPlayback(state) && state.video.paused) synchronize(state);
      });
    }

    function isVisible(video) {
      const box = video.getBoundingClientRect();
      if (!box.width || !box.height || !video.getClientRects().length) return false;
      const width = Math.max(0, Math.min(box.right, window.innerWidth) - Math.max(box.left, 0));
      const height = Math.max(0, Math.min(box.bottom, window.innerHeight) - Math.max(box.top, 0));
      return width * height / (box.width * box.height) >= 0.2;
    }

    document.querySelectorAll('video[data-loop-preview]').forEach((video, index) => {
      if (video.dataset.loopInitialized) return;
      const button = video.closest('figure')?.querySelector('[data-loop-toggle]');
      if (!button) return;

      video.dataset.loopInitialized = 'true';
      video.defaultMuted = true;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.autoplay = false;
      video.setAttribute('muted', '');
      video.removeAttribute('autoplay');
      video.controls = false;
      if (!video.id) {
        let id = `history-loop-preview-${index + 1}`;
        while (document.getElementById(id)) id += '-video';
        video.id = id;
      }

      const state = {
        video, button, visible: isVisible(video), manuallyPaused: false,
        manuallyStarted: false, blocked: false, pending: false, wanted: false, version: 0
      };
      previews.push(state);
      button.type = 'button';
      button.setAttribute('aria-controls', video.id);
      button.hidden = false;
      updateButton(state);

      button.addEventListener('click', () => {
        if (!video.paused || (state.pending && state.wanted)) {
          state.manuallyPaused = true;
          state.manuallyStarted = false;
        } else {
          state.manuallyPaused = false;
          state.manuallyStarted = true;
          state.blocked = false;
          state.visible = isVisible(video);
          if (video.error) video.load();
        }
        synchronize(state);
      });

      video.addEventListener('play', () => {
        video.muted = true;
        if (!wantsPlayback(state)) video.pause();
        updateButton(state);
      });
      video.addEventListener('pause', () => updateButton(state));
      video.addEventListener('error', () => {
        state.blocked = true;
        synchronize(state);
      });
    });

    if (!previews.length) return;

    function refreshVisibility() {
      previews.forEach(state => {
        state.visible = isVisible(state.video);
        synchronize(state);
      });
    }

    if ('IntersectionObserver' in window) {
      const states = new Map(previews.map(state => [state.video, state]));
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          const state = states.get(entry.target);
          state.visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
          synchronize(state);
        });
      }, { threshold: [0, 0.2] });
      previews.forEach(state => observer.observe(state.video));
    } else {
      let scheduled = false;
      const scheduleRefresh = () => {
        if (scheduled) return;
        scheduled = true;
        window.requestAnimationFrame(() => {
          scheduled = false;
          refreshVisibility();
        });
      };
      window.addEventListener('scroll', scheduleRefresh, { passive: true });
      window.addEventListener('resize', scheduleRefresh);
    }

    document.addEventListener('visibilitychange', refreshVisibility);
    window.addEventListener('pagehide', () => {
      pageActive = false;
      previews.forEach(synchronize);
    });
    window.addEventListener('pageshow', () => {
      pageActive = true;
      refreshVisibility();
    });
    const motionChanged = () => {
      if (motion.matches) previews.forEach(state => { state.manuallyStarted = false; });
      previews.forEach(synchronize);
    };
    if (motion.addEventListener) motion.addEventListener('change', motionChanged);
    else if (motion.addListener) motion.addListener(motionChanged);

    refreshVisibility();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeLoopPreviews, { once: true });
  } else {
    initializeLoopPreviews();
  }
})();
