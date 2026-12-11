import { useEffect, useState } from 'react';
import { content } from '../content/content';
import type { ResearchWork } from '../content/types';
import { MetaTag } from '../components/ui';
import '../styles/research.css';

const { research } = content;

/** A short one-line hook lifted faithfully from the work's own abstract. */
function hookFrom(abstract: string): string {
  const where = abstract.indexOf(', where ');
  if (where !== -1) return upperFirst(abstract.slice(where + 2));

  const runs = abstract.indexOf(' as a role that runs ');
  if (runs !== -1) return upperFirst(abstract.slice(runs + ' as a role that runs '.length));

  return abstract;
}

function upperFirst(value: string): string {
  return value ? value.charAt(0).toUpperCase() + value.slice(1) : value;
}

interface IdeaPanelProps {
  work: ResearchWork;
  position: string;
  open: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onToggle: () => void;
}

function IdeaPanel({ work, position, open, onEnter, onLeave, onToggle }: IdeaPanelProps) {
  const titleId = `research-title-${work.id}`;
  const detailId = `research-detail-${work.id}`;

  return (
    <article
      className="idea"
      data-open={open}
      aria-labelledby={titleId}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onToggle}
    >
      <div className="idea__top">
        <span className="idea__index" aria-hidden="true">{position}</span>
        <div className="idea__top-right">
          <MetaTag className="idea__status">{work.status}</MetaTag>
          <button
            type="button"
            className="idea__toggle"
            aria-label={`${open ? 'Collapse' : 'Expand'} details for ${work.title}`}
            aria-expanded={open}
            aria-controls={detailId}
            onClick={(event) => {
              event.stopPropagation();
              onToggle();
            }}
          >
            <span aria-hidden="true">+</span>
          </button>
        </div>
      </div>

      <h2 className="idea__title display-heading" id={titleId}>
        {work.title}
      </h2>

      <div className="idea__lower">
        <div className="idea__summary">
          <p className="idea__hook">{hookFrom(work.abstract)}</p>
          <ul className="idea__terms" aria-label="Key terms">
            {work.terms.slice(0, 3).map((term) => (
              <li className="idea__term" key={term}>{term}</li>
            ))}
          </ul>
          <span className="idea__prompt" aria-hidden="true">
            HOVER OR TAP TO EXPLORE <span>↗</span>
          </span>
        </div>

        <div
          className="idea__detail"
          id={detailId}
          role="region"
          aria-labelledby={titleId}
          aria-hidden={!open}
          onClick={(event) => event.stopPropagation()}
        >
          <p className="idea__detail-label">FULLER ABSTRACT</p>
          <p className="idea__abstract">{work.abstract}</p>
          <dl className="idea__fields">
            <div className="idea__field">
              <dt>Objective</dt>
              <dd>{work.objective}</dd>
            </div>
            <div className="idea__field">
              <dt>Methodology</dt>
              <dd>{work.methodology}</dd>
            </div>
            <div className="idea__field">
              <dt>Contribution</dt>
              <dd>{work.contribution}</dd>
            </div>
          </dl>
        </div>
      </div>
    </article>
  );
}

export default function ResearchPage() {
  const { index, eyebrow, heading, lead, works, note } = research;
  const [pinned, setPinned] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const openId = pinned ?? hovered;

  useEffect(() => {
    if (!openId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPinned(null);
        setHovered(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [openId]);

  return (
    <div className="research">
      <div className="research__frame section-wrap">
        <header className="research__head" data-reveal>
          <div className="research__meta">
            <MetaTag>{index}</MetaTag>
            <MetaTag>{eyebrow}</MetaTag>
            <span className="research__count">
              {String(works.length).padStart(2, '0')} WORKS / IN PROGRESS
            </span>
          </div>
          <div className="research__headline">
            <h1 className="research__title display-heading">{heading.split('\n').join(' ')}</h1>
            <p className="research__lead">{lead}</p>
          </div>
        </header>

        <section className="research__panels" aria-label={eyebrow} data-reveal>
          {works.map((work, i) => (
            <IdeaPanel
              key={work.id}
              work={work}
              position={String(i + 1).padStart(2, '0')}
              open={openId === work.id}
              onEnter={() => setHovered(work.id)}
              onLeave={() => setHovered((current) => (current === work.id ? null : current))}
              onToggle={() => {
                if (pinned === work.id) {
                  setPinned(null);
                  setHovered(null);
                } else {
                  setPinned(work.id);
                }
              }}
            />
          ))}
        </section>

        <footer className="research__foot">
          <span className="research__foot-mark" aria-hidden="true">∗</span>
          <p>{note}</p>
          <span className="research__foot-index">{index}</span>
        </footer>
      </div>
    </div>
  );
}
