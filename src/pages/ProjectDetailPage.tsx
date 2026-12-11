import { Link, useParams } from 'react-router-dom';
import { content } from '../content/content';
import { ArrowLink, MetaTag } from '../components/ui';
import '../styles/project-detail.css';

const pad = (value: number) => String(value).padStart(2, '0');

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const details = content.projects.details;
  const project = details.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="pd-missing section-wrap" data-reveal>
        <MetaTag>PROJECT / NOT FOUND</MetaTag>
        <h1 className="display-heading">NO CASE STUDY.</h1>
        <p>
          No case study is published for “{slug ?? 'this project'}”. The rest of the work is still
          here to explore.
        </p>
        <Link className="arrow-link" to="/projects">
          Back to all projects <span className="arrow-link__glyph" aria-hidden="true">↗</span>
        </Link>
      </section>
    );
  }

  const index = pad(details.indexOf(project) + 1);

  return (
    <article className="pd section-wrap">
      <header className="pd__head" data-reveal>
        <div className="pd__head-main">
          <p className="pd__eyebrow">
            <MetaTag>{`${content.projects.index} / ${index}`}</MetaTag>
            <MetaTag>{project.category}</MetaTag>
          </p>
          <h1 className="pd__title display-heading">{project.displayTitle}</h1>
        </div>

        <figure className="pd__accent">
          <div className={`pd-visual pd-visual--${project.visual}`} aria-hidden="true">
            <span className="pd-visual__field" />
            <span className="pd-visual__arc" />
            <span className="pd-visual__block" />
            <span className="pd-visual__line" />
            <span className="pd-visual__dot" />
          </div>
          <figcaption className="pd__accent-caption">{project.signature}</figcaption>
        </figure>
      </header>

      <div className="pd__grid">
        <aside className="pd__facts" aria-label="Project facts" data-reveal>
          <dl className="pd__fact-list">
            <div className="pd__fact">
              <dt>Status</dt>
              <dd>{project.status}</dd>
            </div>
            <div className="pd__fact">
              <dt>Discipline</dt>
              <dd>{project.discipline}</dd>
            </div>
            <div className="pd__fact">
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>

          <div className="pd__stack">
            <span className="pd__label">Stack</span>
            <ul className="pd__stack-list">
              {project.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <nav className="pd__links" aria-label={`${project.title} links`}>
            <span className="pd__label">Links</span>
            <ul className="pd__link-list">
              {project.links.map((link) => (
                <li key={`${link.label}-${link.href}`}>
                  <ArrowLink link={link} />
                </li>
              ))}
            </ul>
          </nav>
        </aside>

        <div className="pd__body" data-reveal>
          <p className="pd__summary">{project.summary}</p>
          {project.notes && <p className="pd__note">{project.notes}</p>}

          <section className="pd__brief" aria-label="The brief">
            <div className="pd__brief-grid">
              <article className="pd__brief-item">
                <h2 className="pd__brief-label">
                  <span className="pd__brief-num">01</span> Context
                </h2>
                <p>{project.context}</p>
              </article>
              <article className="pd__brief-item">
                <h2 className="pd__brief-label">
                  <span className="pd__brief-num">02</span> Solution
                </h2>
                <p>{project.solution}</p>
              </article>
              <article className="pd__brief-item">
                <h2 className="pd__brief-label">
                  <span className="pd__brief-num">03</span> My role
                </h2>
                <p>{project.role}</p>
              </article>
            </div>
          </section>

          <section className="pd__caps" aria-label="Capabilities">
            <h2 className="pd__label">Capabilities</h2>
            <ul className="pd__caps-list">
              {project.capabilities.map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </section>

          <section className="pd__arch" aria-label="Architecture">
            <div className="pd__arch-head">
              <h2 className="pd__label">Architecture</h2>
              <p className="pd__arch-title">{project.architecture.title}</p>
            </div>
            <p className="pd__arch-body">{project.architecture.body}</p>
            <ol className="pd__flow" aria-label={`${project.title} architecture flow`}>
              {project.architecture.nodes.map((node, i) => (
                <li className="pd__flow-item" key={node}>
                  {i > 0 && (
                    <span className="pd__flow-arrow" aria-hidden="true">
                      →
                    </span>
                  )}
                  <span className="pd__flow-node">
                    <span className="pd__flow-num">{pad(i + 1)}</span>
                    <span className="pd__flow-label">{node}</span>
                  </span>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </article>
  );
}
