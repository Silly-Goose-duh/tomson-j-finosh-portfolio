import { Link } from 'react-router-dom';
import { content } from '../content/content';

export function SiteFooter() {
  const { footer, navigation, identity } = content;
  return (
    <footer className="site-footer">
      <div className="section-wrap site-footer__inner">
        <div className="site-footer__lead">
          <span className="site-footer__mark" aria-hidden="true">{content.brand.mark}</span>
          <p>{footer.note}</p>
        </div>
        <nav className="site-footer__nav" aria-label="Footer navigation">
          {navigation.links.map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
        </nav>
        <div className="site-footer__meta">
          <span><Link to="/contact">{identity.email}</Link></span>
          <span>{identity.location}</span>
          <span>{footer.copyright}</span>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            {footer.topLabel} ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
