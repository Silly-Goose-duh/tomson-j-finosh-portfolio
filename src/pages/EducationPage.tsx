import { useState } from 'react';
import { content } from '../content/content';
import type { EducationItem } from '../content/types';
import { MetaTag } from '../components/ui';
import '../styles/education.css';

type EducationTab = 'education' | 'certifications';

/** A year range from the content, split into semantic <time> elements. */
function PeriodRange({ period }: { period: string }) {
  const parts = period.split(/\s*[–—]\s*/).map((part) => part.trim());
  if (parts.length !== 2) return <time>{period}</time>;

  const dateTime = (value: string) => (/^\d{4}$/.test(value) ? value : undefined);

  return (
    <>
      <time dateTime={dateTime(parts[0])}>{parts[0]}</time>
      <span aria-hidden="true"> – </span>
      <span className="sr-only">to</span>
      <time dateTime={dateTime(parts[1])}>{parts[1]}</time>
    </>
  );
}

function EducationRow({ item }: { item: EducationItem }) {
  return (
    <li className="edu-row">
      <span className="edu-row__node" aria-hidden="true" />
      <span className="edu-row__period display-heading">
        <PeriodRange period={item.period} />
      </span>
      <div className="edu-row__copy">
        <h2 className="edu-row__qual">{item.qualification}</h2>
        <p className="edu-row__institution">{item.institution}</p>
      </div>
      <MetaTag className="edu-row__loc">{item.location}</MetaTag>
    </li>
  );
}

export default function EducationPage() {
  const { education } = content;
  const [tab, setTab] = useState<EducationTab>('education');
  const showCertifications = tab === 'certifications';

  return (
    <div className="education-page">
      <div className="section-wrap edu-shell">
        <div className="edu-frame">
          <header className="edu-head" data-reveal>
            <div className="edu-head__meta">
              <MetaTag>{education.index}</MetaTag>
              <MetaTag>{education.eyebrow}</MetaTag>
            </div>
            <h1 className="edu-head__title display-heading">
              {education.heading.replace(/\s*\n\s*/g, ' ')}
            </h1>
            <p className="edu-head__lead">{education.lead}</p>
          </header>

          <div className="edu-tabs" role="group" aria-label="Education content">
            <button
              type="button"
              className="edu-tab"
              aria-pressed={!showCertifications}
              aria-controls="edu-panel"
              onClick={() => setTab('education')}
            >
              <span className="edu-tab__index" aria-hidden="true">01</span>
              Education
            </button>
            <button
              type="button"
              className="edu-tab"
              aria-pressed={showCertifications}
              aria-controls="edu-panel"
              onClick={() => setTab('certifications')}
            >
              <span className="edu-tab__index" aria-hidden="true">02</span>
              {education.certificationsLabel}
            </button>
          </div>

          <section className="edu-panel" id="edu-panel">
            <div className="edu-panel__head">
              <MetaTag>
                {showCertifications ? education.certificationsLabel : education.timelineLabel}
              </MetaTag>
              <span className="edu-panel__rule" aria-hidden="true" />
            </div>

            {showCertifications ? (
              <ul className="edu-certs">
                {education.certifications.map((cert, index) => (
                  <li className="edu-cert" key={`${cert.name}-${cert.issuer}`}>
                    <span className="edu-cert__index" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="edu-cert__name">{cert.name}</span>
                    <MetaTag className="edu-cert__issuer">{cert.issuer}</MetaTag>
                  </li>
                ))}
              </ul>
            ) : (
              <ol className="edu-track">
                {education.timeline.map((item) => (
                  <EducationRow key={`${item.institution}-${item.period}`} item={item} />
                ))}
              </ol>
            )}
          </section>

          <footer className="edu-note" data-reveal>
            <span className="edu-note__mark" aria-hidden="true">∗</span>
            <span>{education.note}</span>
          </footer>
        </div>
      </div>
    </div>
  );
}
