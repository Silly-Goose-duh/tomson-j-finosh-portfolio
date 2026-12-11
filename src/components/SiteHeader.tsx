import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { content } from '../content/content';

export function SiteHeader() {
  const { brand, navigation } = content;
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0);
      frame = 0;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <header className={`site-header${open ? ' site-header--open' : ''}`}>
      <div className="site-header__inner">
        <Link className="brand-lockup" to="/">
          <span className="brand-lockup__mark" aria-hidden="true">{brand.mark}</span>
          <span className="brand-lockup__text">
            <strong>{brand.name}</strong>
            <small>{brand.codename}</small>
          </span>
          <span className="sr-only">{navigation.homeLabel}</span>
        </Link>

        <nav className={`primary-nav${open ? ' primary-nav--open' : ''}`} aria-label={navigation.ariaLabel}>
          <span className="primary-nav__label">{navigation.homeLabel} / {brand.descriptor}</span>
          {navigation.links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `primary-nav__link${isActive ? ' is-active' : ''}`}
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? navigation.closeLabel : navigation.menuLabel}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="menu-toggle__bars" aria-hidden="true"><i /><i /></span>
          <span className="menu-toggle__text">{open ? 'Close' : 'Menu'}</span>
        </button>
      </div>
      <div className="nav-progress" role="progressbar" aria-label="Page progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <span style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </header>
  );
}
