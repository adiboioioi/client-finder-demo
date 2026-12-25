(() => {
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const animations = new WeakMap();

  function animate(el, keyframes, options) {
    if (!el || reduced?.matches || typeof el.animate !== 'function') return;
    animations.get(el)?.cancel();
    const anim = el.animate(keyframes, { easing, ...options });
    animations.set(el, anim);
    anim.onfinish = () => {
      if (animations.get(el) === anim) animations.delete(el);
    };
  }

  globalThis.clientFinderMotion = {
    enter(targets) {
      if (!targets || reduced?.matches) return;
      const list = targets.length !== undefined ? Array.from(targets) : [targets];
      list.slice(0, 6).forEach((el, index) => {
        animate(
          el,
          [
            { opacity: 0, transform: 'translateY(8px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          { duration: 360, delay: index * 40, fill: 'backwards' }
        );
      });
    },
    feedback(target) {
      if (!target || reduced?.matches) return;
      animate(
        target,
        [{ opacity: 0.72 }, { opacity: 1 }],
        { duration: 180 }
      );
    }
  };

  const demo = document.querySelector('[data-demo-entrance]');
  if (demo) globalThis.clientFinderMotion.enter(demo.closest('main')?.children);
})();
