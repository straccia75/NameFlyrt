'use client';

import { useEffect } from 'react';

/**
 * One rAF loop drives every motion effect on the page through CSS variables:
 *  - :root  --mx / --my   smoothed pointer position (-1..1)
 *  - :root  --hero        0..1 progress of scrolling past the first screen
 *  - :root  --scroll      raw scrollY in px
 *  - [data-speed]   --py  vertical parallax offset, relative to its parent section
 *  - [data-progress] --prog 0..1 progress through a tall (sticky) section
 *  - [data-reveal]  gets .is-in once it enters the viewport
 */
export function useParallax() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el));

    if (reduce) {
      document.querySelectorAll<HTMLElement>('[data-progress]').forEach((el) =>
        el.style.setProperty('--prog', '1'),
      );
      return () => io.disconnect();
    }

    root.classList.add('motion');

    const speedEls = Array.from(document.querySelectorAll<HTMLElement>('[data-speed]')).map((el) => ({
      el,
      speed: parseFloat(el.dataset.speed || '0'),
      anchor: el.parentElement as HTMLElement,
    }));
    const progressEls = Array.from(document.querySelectorAll<HTMLElement>('[data-progress]'));

    let tx = 0, ty = 0, mx = 0, my = 0;
    let raf = 0;

    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onOrient = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      tx = Math.max(-1, Math.min(1, e.gamma / 30));
      ty = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
    };

    const tick = () => {
      const vh = window.innerHeight;
      mx += (tx - mx) * 0.07;
      my += (ty - my) * 0.07;
      root.style.setProperty('--mx', mx.toFixed(4));
      root.style.setProperty('--my', my.toFixed(4));
      root.style.setProperty('--scroll', String(Math.round(window.scrollY)));
      root.style.setProperty('--hero', Math.min(1, window.scrollY / vh).toFixed(4));

      for (const { el, speed, anchor } of speedEls) {
        const r = anchor.getBoundingClientRect();
        if (r.bottom < -vh || r.top > vh * 2) continue;
        const offset = (r.top + r.height / 2 - vh / 2) * speed;
        el.style.setProperty('--py', `${offset.toFixed(1)}px`);
      }

      for (const el of progressEls) {
        const r = el.getBoundingClientRect();
        const span = Math.max(1, r.height - vh);
        const p = Math.min(1, Math.max(0, -r.top / span));
        el.style.setProperty('--prog', p.toFixed(4));
      }

      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('deviceorientation', onOrient, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('deviceorientation', onOrient);
      root.classList.remove('motion');
    };
  }, []);
}
