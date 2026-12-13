import { useEffect, useRef } from 'react';

/**
 * Trailing-ring cursor (pointer-fine devices only).
 * The native cursor stays visible; the ring is a blend-mode accent that
 * expands over interactive elements. Disabled for touch and reduced motion.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const ringRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;
    document.body.classList.add('has-cursor');

    let x = -100;
    let y = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;
    let pressed = false;

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest('a, button, [data-cursor]');
      ring.dataset.active = interactive ? 'true' : 'false';
    };
    const onDown = () => { pressed = true; };
    const onUp = () => { pressed = false; };

    const tick = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      dot.style.transform = `translate(${x}px, ${y}px)`;
      const scale = pressed ? 0.7 : ring.dataset.active === 'true' ? 2.1 : 1;
      ring.style.transform = `translate(${rx}px, ${ry}px) scale(${scale})`;
      raf = window.requestAnimationFrame(tick);
    };
    raf = window.requestAnimationFrame(tick);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    return () => {
      document.body.classList.remove('has-cursor');
      window.cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <>
      <span className="cursor-ring" ref={ringRef} aria-hidden="true" />
      <span className="cursor-dot" ref={dotRef} aria-hidden="true" />
    </>
  );
}
