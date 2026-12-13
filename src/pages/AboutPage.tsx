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

        <ol className="about-lines">
          {about.narrative.map((line, index) => (
            <li className="about-line" key={index}>
              <span className="about-line__num" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="about-line__text">{line}</p>
            </li>
          ))}
        </ol>

        <footer className="about-foot">
          <span>{identity.name}</span>
          <span aria-hidden="true">✦</span>
          <span>{identity.title}</span>
          <span aria-hidden="true">✦</span>
          <span>{identity.location}</span>
          <span className="about-foot__tagline">{identity.tagline}</span>
        </footer>
      </div>
    </div>
  );
}
