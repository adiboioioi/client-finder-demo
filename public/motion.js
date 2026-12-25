(() => {
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  const easeOut = 'cubic-bezier(0.22, 1, 0.36, 1)';
  const easeSpring = 'cubic-bezier(0.32, 0.72, 0, 1)';
  const active = new WeakMap();

  function run(el, keyframes, options) {
    if (!el || reduced?.matches || typeof el.animate !== 'function') return null;
    active.get(el)?.cancel();
    const anim = el.animate(keyframes, { easing: easeOut, ...options });
    active.set(el, anim);
    anim.onfinish = () => {
      if (active.get(el) === anim) active.delete(el);
    };
    return anim;
  }

  function animateBars() {
    if (reduced?.matches) return;
    document.querySelectorAll('.ledger-track > span').forEach((bar, i) => {
      run(
        bar,
        [
          { transform: 'scaleX(0)' },
          { transform: 'scaleX(1)' }
        ],
        { duration: 520, delay: 160 + i * 50, easing: easeSpring, fill: 'backwards' }
      );
    });
  }

  function bindScrollChrome() {
    const bar = document.querySelector('.topbar');
    if (!bar) return;
    const sync = () => {
      bar.dataset.scrolled = globalThis.scrollY > 8 ? 'true' : 'false';
    };
    sync();
    globalThis.addEventListener('scroll', sync, { passive: true });
  }

  globalThis.clientFinderMotion = {
    enter(targets) {
      if (!targets || reduced?.matches) return;
      const list = targets.length !== undefined ? Array.from(targets) : [targets];
      list.slice(0, 6).forEach((el, index) => {
        run(
          el,
          [
            { opacity: 0, transform: 'translateY(10px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          { duration: 400, delay: index * 45, easing: easeSpring, fill: 'backwards' }
        );
      });
      animateBars();
    },
    feedback(target) {
      if (!target || reduced?.matches) return;
      run(
        target,
        [
          { opacity: 0.72, transform: 'translateY(4px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ],
        { duration: 220, easing: easeSpring }
      );
    },
    settleCards(grid) {
      if (!grid || reduced?.matches) return;
      const visible = Array.from(grid.querySelectorAll('.lead-card:not([hidden])')).slice(0, 6);
      visible.forEach((card, index) => {
        run(
          card,
          [
            { opacity: 0.75, transform: 'translateY(6px) scale(0.99)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' }
          ],
          { duration: 260, delay: index * 24, easing: easeSpring }
        );
      });
    }
  };

  bindScrollChrome();
  const demo = document.querySelector('[data-demo-entrance]');
  if (demo) globalThis.clientFinderMotion.enter(demo.closest('main')?.children);
})();
