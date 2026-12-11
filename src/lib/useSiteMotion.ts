import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export function useMotionPreference(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/** Route-aware reveal motion, loaded after first paint and skipped for reduced motion. */
export function useSiteMotion(): void {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;

    void Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(
      ([gsapModule, scrollTriggerModule, lenisModule]) => {
        if (disposed) return;
        const gsap = gsapModule.default;
        const ScrollTrigger = scrollTriggerModule.ScrollTrigger;
        const Lenis = lenisModule.default;
        gsap.registerPlugin(ScrollTrigger);

        const desktop = window.matchMedia('(min-width: 768px)').matches;
        let lenis: InstanceType<typeof Lenis> | undefined;
        let tick: ((time: number) => void) | undefined;

        if (desktop) {
          lenis = new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false });
          lenis.on('scroll', ScrollTrigger.update);
          tick = (time: number) => lenis?.raf(time * 1000);
          gsap.ticker.add(tick);
        }

        const context = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((element) => {
            gsap.fromTo(
              element,
              { y: 20, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
                ease: 'power3.out',
                immediateRender: false,
                scrollTrigger: { trigger: element, start: 'top 92%', once: true },
              },
            );
          });
          gsap.utils.toArray<HTMLElement>('[data-fill]').forEach((element) => {
            gsap.fromTo(
              element,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.9,
                ease: 'power3.out',
                transformOrigin: 'left center',
                scrollTrigger: { trigger: element, start: 'top 92%', once: true },
              },
            );
          });
        });

        const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 60);
        cleanup = () => {
          window.clearTimeout(refresh);
          context.revert();
          if (tick) gsap.ticker.remove(tick);
          lenis?.destroy();
        };
      },
    );

    return () => {
      disposed = true;
      cleanup?.();
    };
  }, [pathname]);
}
