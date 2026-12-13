import { useEffect, useRef, useState } from 'react';
import { content } from '../content/content';
import { useMotionPreference } from '../lib/useSiteMotion';
import type { HeroSceneHandle } from './HeroScene';

export function HeroVisual() {
  const { hero } = content.home;
  const reduced = useMotionPreference();
  const hostRef = useRef<HTMLDivElement | null>(null);
  // WebGL is an enhancement: opt-in keeps first paint fast and works everywhere.
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (reduced) setEnabled(false);
  }, [reduced]);

  useEffect(() => {
    if (!enabled || reduced || !hostRef.current) return;
    let handle: HeroSceneHandle | undefined;
    let cancelled = false;

    import('./HeroScene')
      .then(({ mountHeroScene }) => {
        if (cancelled || !hostRef.current) return;
        try {
          handle = mountHeroScene(hostRef.current);
        } catch {
          /* WebGL unavailable — the CSS composition remains fully intact. */
        }
      })
      .catch(() => { /* the scene is an enhancement, never a requirement */ });

    return () => {
      cancelled = true;
      handle?.destroy();
    };
  }, [enabled, reduced]);

  const onParallax = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const py = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    event.currentTarget.style.setProperty('--px', px.toFixed(3));
    event.currentTarget.style.setProperty('--py', py.toFixed(3));
  };

  return (
    <div className="hero-visual" onMouseMove={onParallax}>
      <div className="hero-visual__orbits" aria-hidden="true">
        <span className="hero-visual__orbit hero-visual__orbit--one" />
        <span className="hero-visual__orbit hero-visual__orbit--two" />
        <span className="hero-visual__orbit hero-visual__orbit--three" />
        <span className="hero-visual__grid" />
      </div>
      <div className="hero-visual__scene" ref={hostRef} aria-hidden="true" />
      <img className="hero-visual__portrait" src="/portrait-cutout.webp" alt={hero.visualCaption} />
      <div className="hero-visual__badge" aria-hidden="true">
        <svg viewBox="0 0 100 100">
          <defs>
            <path id="badge-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
          </defs>
          <text>
            <textPath href="#badge-circle">ENGINEER • BUILDER • STRATEGIST • </textPath>
          </text>
        </svg>
        <span className="hero-visual__badge-star">✦</span>
      </div>
      <button
        className="hero-visual__toggle"
        type="button"
        aria-pressed={enabled && !reduced}
        disabled={reduced}
        onClick={() => setEnabled((value) => !value)}
      >
        {reduced ? '3D off · reduced motion' : enabled ? content.motion.toggleOff : `✦ ${content.motion.toggleOn}`}
      </button>
    </div>
  );
}
