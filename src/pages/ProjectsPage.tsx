import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { content } from '../content/content';
import type { ProjectDetail } from '../content/types';
import { MetaTag } from '../components/ui';
import '../styles/projects.css';

const projects = content.projects;

/** CSS-drawn abstract motifs — one visual language per project subject. */
function ProjectMotif({ visual }: { visual: ProjectDetail['visual'] }) {
  return (
    <span className={`proj-motif proj-motif--${visual}`} aria-hidden="true">
      {visual === 'events' && (
        <span className="motif-ticket">
          <span className="motif-ticket__tear" />
          <span className="motif-ticket__qr" />
          <span className="motif-ticket__barcode" />
        </span>
      )}
      {visual === 'legal' && (
        <span className="motif-document">
          <span className="motif-document__head" />
          <span className="motif-document__lines" />
          <span className="motif-document__seal" />
        </span>
      )}
      {visual === 'attention' && (
        <span className="motif-wave">
          <span className="motif-wave__grid" />
          <span className="motif-wave__curve" />
          <span className="motif-wave__axis" />
        </span>
      )}
    </span>
  );
}

export default function ProjectsPage() {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const lastTrigger = useRef<string | null>(null);

  const open = (slug: string) => {
    lastTrigger.current = slug;
    setActiveSlug(slug);
  };

  const close = useCallback(() => setActiveSlug(null), []);

  useEffect(() => {
    if (!activeSlug) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        close();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSlug, close]);

  useEffect(() => {
    if (activeSlug) {
      closeRef.current?.focus();
    } else if (lastTrigger.current) {
      triggerRefs.current[lastTrigger.current]?.focus();
    }
  }, [activeSlug]);

  return (
    <div className="projects-page">
      <div className="projects-frame section-wrap">
        <header className="projects-frame__head">
          <div className="projects-frame__meta">
            <MetaTag>{projects.index}</MetaTag>
            <MetaTag>{projects.eyebrow}</MetaTag>
          </div>
          <div className="projects-frame__title-row">
            <h1 className="projects-frame__title display-heading">PROJECTS</h1>
            <p className="projects-frame__prompt">
              {projects.featuredLabel}
              <span aria-hidden="true"> · </span>
              HOVER TO PREVIEW
              <span aria-hidden="true"> · </span>
              SELECT TO EXPAND
            </p>
          </div>
        </header>

        <div className="gallery-stage">
          <div className="panel-gallery" role="group" aria-label={projects.featuredLabel}>
            {projects.details.map((project, index) => {
              const isOpen = activeSlug === project.slug;
              const number = String(index + 1).padStart(2, '0');
              const detailId = `project-detail-${project.slug}`;

              return (
                <div className="panel-shell" key={project.slug}>
                  <button
                    type="button"
                    ref={(element) => {
                      triggerRefs.current[project.slug] = element;
                    }}
                    className={`panel-card panel-card--${project.visual}`}
                    aria-expanded={isOpen}
                    aria-controls={detailId}
                    aria-label={`${project.title} — ${project.discipline}. Select to expand details.`}
                    onClick={() => open(project.slug)}
                  >
                    <span className="panel-card__wash" aria-hidden="true" />
                    <span className="panel-card__motif" aria-hidden="true">
                      <ProjectMotif visual={project.visual} />
                    </span>
                    <span className="panel-card__body">
                      <span className="panel-card__index">{number}</span>
                      <span className="panel-card__title display-heading">{project.displayTitle}</span>
                      <span className="panel-card__discipline">{project.discipline}</span>
                    </span>
                    <span className="panel-card__preview" aria-hidden="true">
                      <span className="panel-card__preview-label">{project.category}</span>
                      <span className="panel-card__summary">{project.summary}</span>
                      <span className="panel-card__tags">
                        {project.stack.map((item) => <span key={item}>{item}</span>)}
                      </span>
                      <span className="panel-card__signature display-heading">{project.signature}</span>
                    </span>
                    <span className="panel-card__cue" aria-hidden="true">SELECT +</span>
                  </button>

                  <div
                    className={`panel-detail panel-detail--${index + 1}${isOpen ? ' is-open' : ''}`}
                    id={detailId}
                    role="region"
                    aria-label={`${project.title} details`}
                    aria-hidden={!isOpen}
                  >
                    <button
                      type="button"
                      ref={isOpen ? closeRef : undefined}
                      className="panel-detail__close"
                      onClick={close}
                      aria-label={`Close ${project.title} details`}
                    >
                      <span aria-hidden="true">×</span> CLOSE
                    </button>

                    <div className="panel-detail__grid">
                      <section className="panel-detail__narrative">
                        <MetaTag>{`${number} / ${project.category}`}</MetaTag>
                        <h2 className="panel-detail__title display-heading">{project.displayTitle}</h2>
                        <p className="panel-detail__summary">{project.summary}</p>
                        <div className="panel-detail__copy">
                          <p>
                            <span className="panel-detail__label">CONTEXT</span>
                            {project.context}
                          </p>
                          <p>
                            <span className="panel-detail__label">SOLUTION</span>
                            {project.solution}
                          </p>
                        </div>
                      </section>

                      <section className="panel-detail__facts">
                        <dl>
                          <div>
                            <dt>ROLE</dt>
                            <dd>{project.role}</dd>
                          </div>
                          <div>
                            <dt>STATUS</dt>
                            <dd>{project.status}</dd>
                          </div>
                          <div>
                            <dt>CAPABILITIES</dt>
                            <dd>
                              <ul>
                                {project.capabilities.map((item) => <li key={item}>{item}</li>)}
                              </ul>
                            </dd>
                          </div>
                          <div>
                            <dt>STACK</dt>
                            <dd>
                              <span className="project-tags">
                                {project.stack.map((item) => <span key={item}>{item}</span>)}
                              </span>
                            </dd>
                          </div>
                        </dl>
                      </section>

                      <section className="panel-detail__system">
                        <div className="panel-detail__arch">
                          <MetaTag>{`ARCHITECTURE / ${project.architecture.title}`}</MetaTag>
                          <p>{project.architecture.body}</p>
                          <ol className="panel-detail__nodes" aria-label="Architecture flow">
                            {project.architecture.nodes.map((node) => <li key={node}>{node}</li>)}
                          </ol>
                        </div>
                        {project.notes && <p className="panel-detail__note">{project.notes}</p>}
                        <div className="panel-detail__links">
                          {project.links.map((link) => (
                            <a
                              key={`${link.kind ?? 'link'}-${link.href}`}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${link.label} — ${project.title} (opens in a new tab)`}
                            >
                              {link.label} <span aria-hidden="true">↗</span>
                            </a>
                          ))}
                          <Link className="panel-detail__case" to={`/projects/${project.slug}`}>
                            Open full case study <span aria-hidden="true">↗</span>
                          </Link>
                        </div>
                      </section>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        <nav className="archive-strip" aria-label={projects.archiveLabel} data-reveal>
          <span className="archive-strip__label">{projects.archiveLabel}</span>
          <ul className="archive-strip__list">
            {projects.archive.slice(0, 4).map((item) => (
              <li className="archive-strip__item" key={item.slug}>
                <a
                  className="archive-strip__link"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.title} source — ${item.stack} (opens in a new tab)`}
                >
                  <span>{item.title}</span>
                  <span className="archive-strip__stack">{item.stack}</span>
                  <span className="archive-strip__glyph" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
