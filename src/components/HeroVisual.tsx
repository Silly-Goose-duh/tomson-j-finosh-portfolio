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

  return (
    <div className="hero-visual">
      <div className="hero-visual__orbits" aria-hidden="true">
        <span className="hero-visual__orbit hero-visual__orbit--one" />
        <span className="hero-visual__orbit hero-visual__orbit--two" />
        <span className="hero-visual__orbit hero-visual__orbit--three" />
        <span className="hero-visual__grid" />
      </div>
      <div className="hero-visual__scene" ref={hostRef} aria-hidden="true" />
      <img className="hero-visual__portrait" src="/portrait-cutout.webp" alt={hero.visualCaption} />
      <div className="hero-visual__label">
        <span className="hero__visual-label">{hero.visualLabel}</span>
        <span>{hero.visualCaption}</span>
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
