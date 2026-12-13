(() => {
  const gsap = globalThis.gsap;
  if (!gsap) return;

  const media = gsap.matchMedia();
  let enabled = false;
  let entrance;
  let response;
  media.add('(prefers-reduced-motion: no-preference)', () => {
    enabled = true;
    return () => {
      enabled = false;
      entrance?.revert();
      response?.revert();
    };
  });

  globalThis.clientFinderMotion = {
    enter(targets) {
      if (!enabled || !targets) return;
      entrance?.revert();
      entrance = gsap.fromTo(targets, { opacity: 0.55, y: 8 }, {
        opacity: 1, y: 0, duration: 0.32, stagger: 0.04, ease: 'power2.out',
        clearProps: 'opacity,transform', onComplete: () => { entrance = undefined; }
      });
    },
    feedback(target) {
      if (!enabled || !target) return;
      response?.revert();
      response = gsap.fromTo(target, { opacity: 0.78 }, {
        opacity: 1, duration: 0.18, ease: 'power2.out',
        clearProps: 'opacity', onComplete: () => { response = undefined; }
      });
    }
  };

  const demo = document.querySelector('[data-demo-entrance]');
  if (demo) globalThis.clientFinderMotion.enter(demo.closest('main').children);
})();
