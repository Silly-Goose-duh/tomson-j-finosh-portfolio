import { useEffect, useState } from 'react';
import { content } from '../content/content';

export function IntroLoader() {
  // Always start false so server and first client render match exactly.
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      if (sessionStorage.getItem('tjf-intro-seen') === '1') return;
    } catch { /* storage may be blocked */ }

    setVisible(true);
    const timer = window.setTimeout(() => {
      setVisible(false);
      try { sessionStorage.setItem('tjf-intro-seen', '1'); } catch { /* storage may be blocked */ }
    }, 900);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="intro-loader" aria-hidden="true">
      <div className="intro-loader__inner">
        <span className="intro-loader__mark">{content.brand.mark}</span>
        <span className="intro-loader__name">{content.identity.name}</span>
        <span className="intro-loader__role">{content.brand.descriptor}</span>
        <span className="intro-loader__bar"><i /></span>
      </div>
    </div>
  );
}
