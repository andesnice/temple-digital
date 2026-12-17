/* Decorative, one-shot motion only. No hidden content, dependencies or data requests. */
(() => {
  'use strict';
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!('IntersectionObserver' in window) || !Element.prototype.animate) return;
  const running = new Set();
  function play(element, frames, options) {
    if (preference.matches) return;
    const animation = element.animate(frames, options);
    running.add(animation);
    const forget = () => running.delete(animation);
    animation.onfinish = forget;
    animation.oncancel = forget;
  }
  preference.addEventListener('change', () => {
    if (preference.matches) {
      for (const animation of running) animation.cancel();
      running.clear();
    }
  });
  const observer = new IntersectionObserver(entries => {
    const visible = entries.filter(entry => entry.isIntersecting);
    visible.forEach((entry, index) => {
      observer.unobserve(entry.target);
      play(entry.target, [
        { opacity: 0.25, translate: '0 16px' },
        { opacity: 1, translate: '0 0' }
      ], { duration: 520, delay: Math.min(index, 3) * 65,
        easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  }, { threshold: 0.08 });
  document.querySelectorAll([
    '.hero-intro > *', '.flow-preview', '.section-head', '.solution-card',
    '.demo-panel', '.case-story', '.journey', '.profile-grid > *',
    '.process-card', '.service-box', '.notes-preview', '#contact h2'
  ].join(',')).forEach(element => observer.observe(element));
  // Status text is updated by the existing demo logic; do not change its behaviour.
  const feedback = new MutationObserver(records => {
    const updated = new Set(records.map(record => record.target.nodeType === Node.TEXT_NODE
      ? record.target.parentElement : record.target));
    for (const element of updated) {
      play(element, [{ backgroundColor: '#d9e9cc' }, { backgroundColor: 'transparent' }],
        { duration: 600, easing: 'ease-out' });
    }
  });
  document.querySelectorAll('.demo-status').forEach(element => {
    feedback.observe(element, { childList: true, characterData: true, subtree: true });
  });
})();
