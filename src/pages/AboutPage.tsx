import '../styles/about.css';

import { MetaTag } from '../components/ui';
import { content } from '../content/content';

export default function AboutPage() {
  const { about, identity } = content;
  const headingLines = about.heading.split('\n');

  return (
    <div className="about-page">
      <div className="about-frame section-wrap">
        <header className="about-head">
          <div className="about-head__meta">
            <MetaTag>{about.index}</MetaTag>
            <MetaTag>{about.eyebrow}</MetaTag>
          </div>
          <h1 className="about-head__title display-heading">
            {headingLines.map((line, index) => (
              <span key={index}>{line}</span>
            ))}
          </h1>
        </header>

        <div className="about-body">
          <aside className="about-rail" aria-label="Identity">
            <span className="about-rail__accent" aria-hidden="true" />
            <dl className="about-rail__facts">
              <div className="about-rail__fact">
                <dt>Name</dt>
                <dd>{identity.name}</dd>
              </div>
              <div className="about-rail__fact">
                <dt>Role</dt>
                <dd>{identity.title}</dd>
              </div>
              <div className="about-rail__fact">
                <dt>Based in</dt>
                <dd>{identity.location}</dd>
              </div>
            </dl>
            <p className="about-rail__tagline">{identity.tagline}</p>
          </aside>

          <div className="about-prose">
            {about.narrative.map((paragraph, index) => (
              <p className="about-prose__p" key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
