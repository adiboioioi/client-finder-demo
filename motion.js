(() => {
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  const easeSilk = 'cubic-bezier(0.16, 1, 0.3, 1)';
  const easeSpring = 'cubic-bezier(0.32, 0.72, 0, 1)';
  const active = new WeakMap();
  let scrollFrame = 0;

  function run(el, keyframes, options) {
    if (!el || reduced?.matches || typeof el.animate !== 'function') return null;
    active.get(el)?.cancel();
    const anim = el.animate(keyframes, { easing: easeSilk, ...options });
    active.set(el, anim);
    anim.onfinish = () => {
      if (active.get(el) === anim) active.delete(el);
    };
    return anim;
  }

  /* Custom interruptible eased smooth scroll (quintic deceleration, ~820ms) */
  function cancelScroll() {
    if (scrollFrame) {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
    }
  }

  function smoothScrollTo(targetY, duration = 820) {
    cancelScroll();
    const startY = globalThis.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 2 || reduced?.matches) {
      globalThis.scrollTo(0, targetY);
      return;
    }
    const startTime = performance.now();
    const easeOutQuint = t => 1 - Math.pow(1 - t, 5);

    const step = now => {
      const progress = Math.min(1, (now - startTime) / duration);
      globalThis.scrollTo(0, startY + distance * easeOutQuint(progress));
      if (progress < 1) scrollFrame = requestAnimationFrame(step);
      else scrollFrame = 0;
    };
    scrollFrame = requestAnimationFrame(step);
  }

  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach(evt => {
    globalThis.addEventListener(evt, cancelScroll, { passive: true });
  });

  function bindSmoothAnchors() {
    document.addEventListener('click', event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target.closest?.('a[href]');
      if (!link) return;

      const href = link.getAttribute('href') || '';
      if (!href || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') return;

      // Same-page anchor smooth scroll
      let targetUrl;
      try {
        targetUrl = new URL(link.href, location.href);
      } catch {
        return;
      }

      if (targetUrl.origin === location.origin && targetUrl.pathname === location.pathname && targetUrl.hash) {
        const el = document.querySelector(targetUrl.hash);
        if (!el) return;
        event.preventDefault();
        const headerOffset = (document.querySelector('.topbar')?.offsetHeight || 56) + 20;
        const targetY = Math.max(0, el.getBoundingClientRect().top + globalThis.scrollY - headerOffset);
        smoothScrollTo(targetY, 820);
        history.pushState(null, '', targetUrl.hash);
        // Subtle arrival pulse on target section heading
        const heading = el.querySelector('h2, h1') || el;
        setTimeout(() => {
          run(heading, [{ opacity: 0.68, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 480 });
        }, 460);
        return;
      }

      // Cross-page internal link: silky exit glide before navigating
      if (targetUrl.origin === location.origin && !reduced?.matches && !document.startViewTransition) {
        const main = document.querySelector('main');
        if (!main || typeof main.animate !== 'function') return;
        event.preventDefault();
        const exit = main.animate(
          [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(-10px)' }
          ],
          { duration: 220, easing: 'cubic-bezier(0.4, 0, 1, 1)', fill: 'forwards' }
        );
        exit.onfinish = () => { location.href = targetUrl.href; };
      }
    });
  }

  /* Translucent topbar scroll-edge + hairline progress indicator */
  function bindScrollChrome() {
    const bar = document.querySelector('.topbar');
    if (!bar) return;
    let progress = bar.querySelector('.scroll-progress');
    if (!progress) {
      progress = document.createElement('span');
      progress.className = 'scroll-progress';
      progress.setAttribute('aria-hidden', 'true');
      bar.appendChild(progress);
    }

    const ledger = document.querySelector('.hero-ledger');
    const sync = () => {
      const y = globalThis.scrollY;
      bar.dataset.scrolled = y > 8 ? 'true' : 'false';
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - globalThis.innerHeight);
      const ratio = Math.max(0, Math.min(1, y / maxScroll));
      progress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
      if (ledger && !reduced?.matches) {
        const shift = Math.min(28, y * 0.06);
        ledger.style.transform = 'translate3d(0, ' + shift.toFixed(1) + 'px, 0)';
      }
    };
    sync();
    globalThis.addEventListener('scroll', sync, { passive: true });
    globalThis.addEventListener('resize', sync, { passive: true });
  }

  /* Silky count-up for hero/summary numbers */
  function animateCounters() {
    if (reduced?.matches) return;
    document.querySelectorAll('.metric-value').forEach((el, index) => {
      const raw = el.textContent.trim();
      const target = Number(raw);
      if (!Number.isInteger(target) || target <= 0 || target > 9999) return;
      const start = performance.now() + 180 + index * 80;
      const duration = 680;
      const easeOutExpo = t => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

      const tick = now => {
        if (now < start) {
          el.textContent = '0';
          return requestAnimationFrame(tick);
        }
        const t = Math.min(1, (now - start) / duration);
        el.textContent = String(Math.round(target * easeOutExpo(t)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function animateBars() {
    if (reduced?.matches) return;
    document.querySelectorAll('.ledger-track > span').forEach((bar, i) => {
      run(
        bar,
        [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }],
        { duration: 760, delay: 220 + i * 70, easing: easeSilk, fill: 'backwards' }
      );
    });
  }

  /* Scroll-triggered reveals for cards and evidence items */
  function bindScrollReveals() {
    if (reduced?.matches || typeof IntersectionObserver !== 'function') return;
    const targets = document.querySelectorAll('.lead-card, .findings > div');
    if (!targets.length) return;

    const io = new IntersectionObserver(entries => {
      let batchIndex = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        io.unobserve(el);
        const delay = Math.min(batchIndex * 55, 260);
        batchIndex += 1;
        run(
          el,
          [
            { opacity: 0, transform: 'translateY(16px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          { duration: 560, delay, easing: easeSilk, fill: 'backwards' }
        );
      }
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });

    targets.forEach(el => io.observe(el));
  }

  globalThis.clientFinderMotion = {
    smoothScrollTo,
    enter(targets) {
      if (!targets || reduced?.matches) return;
      const list = targets.length !== undefined ? Array.from(targets) : [targets];
      list.slice(0, 6).forEach((el, index) => {
        run(
          el,
          [
            { opacity: 0, transform: 'translateY(14px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ],
          { duration: 600, delay: index * 65, easing: easeSilk, fill: 'backwards' }
        );
      });
      animateBars();
      animateCounters();
    },
    feedback(target) {
      if (!target || reduced?.matches) return;
      run(
        target,
        [
          { opacity: 0.72, transform: 'translateY(6px)' },
          { opacity: 1, transform: 'translateY(0)' }
        ],
        { duration: 300, easing: easeSpring }
      );
    },
    settleCards(grid) {
      if (!grid || reduced?.matches) return;
      const visible = Array.from(grid.querySelectorAll('.lead-card:not([hidden])')).slice(0, 6);
      visible.forEach((card, index) => {
        run(
          card,
          [
            { opacity: 0.55, transform: 'translateY(10px) scale(0.985)' },
            { opacity: 1, transform: 'translateY(0) scale(1)' }
          ],
          { duration: 420, delay: index * 38, easing: easeSilk }
        );
      });
    }
  };

  function bindCardSpotlight() {
    if (reduced?.matches) return;
    document.querySelectorAll('.lead-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (event.clientX - rect.left).toFixed(0) + 'px');
        card.style.setProperty('--my', (event.clientY - rect.top).toFixed(0) + 'px');
      }, { passive: true });
    });
  }

  bindScrollChrome();
  bindSmoothAnchors();
  bindCardSpotlight();
  const demo = document.querySelector('[data-demo-entrance]');
  if (demo) {
    globalThis.clientFinderMotion.enter(demo.closest('main')?.children);
  } else {
    const main = document.querySelector('main');
    if (main) globalThis.clientFinderMotion.enter(main.children);
  }
  bindScrollReveals();
})();
