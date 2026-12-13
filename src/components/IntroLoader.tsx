import { useEffect, useState } from 'react';
import { content } from '../content/content';

export function IntroLoader() {
  // Always start false so server and first client render match exactly.
  const [visible, setVisible] = useState(false);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    try {
      if (sessionStorage.getItem('tjf-intro-seen') === '1') return;
    } catch { /* storage may be blocked */ }

    setVisible(true);
    const started = performance.now();
    const tick = window.setInterval(() => {
      const elapsed = performance.now() - started;
      const progress = Math.min(1, elapsed / 1400);
      // Ease-out counter: fast start, settles at 100.
      setCount(Math.round((1 - (1 - progress) ** 3) * 100));
      if (progress >= 1) window.clearInterval(tick);
    }, 24);

    const timer = window.setTimeout(() => {
      setVisible(false);
      try { sessionStorage.setItem('tjf-intro-seen', '1'); } catch { /* storage may be blocked */ }
    }, 2100);

    return () => {
      window.clearInterval(tick);
      window.clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  const nameParts = content.identity.name.split(' ');

  return (
    <div className="intro-loader" aria-hidden="true">
      <div className="intro-loader__inner">
        <span className="intro-loader__row">
          {nameParts.map((part, i) => (
            <span className="intro-loader__word" key={i}>{part}</span>
          ))}
        </span>
        <span className="intro-loader__role">{content.brand.descriptor}</span>
        <span className="intro-loader__bar"><i /></span>
      </div>
      <span className="intro-loader__count">{count}<small>%</small></span>
      <span className="intro-loader__corner">TVM, KERALA ©2026</span>
    </div>
  );
}
