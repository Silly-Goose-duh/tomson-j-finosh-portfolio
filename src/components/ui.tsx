import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type { SiteLink } from '../content/types';

export function MetaTag({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`meta-tag ${className}`.trim()}>{children}</span>;
}

export function ArrowLink({ link, className = '', children }: { link: SiteLink; className?: string; children?: ReactNode }) {
  const classes = `arrow-link ${className}`.trim();
  const content = (
    <>
      <span>{children ?? link.label}</span>
      <span className="arrow-link__glyph" aria-hidden="true">↗</span>
    </>
  );
  if (link.kind === 'internal' || link.href.startsWith('/')) {
    return <Link className={classes} to={link.href}>{content}</Link>;
  }
  const external = /^https?:\/\//i.test(link.href);
  return (
    <a className={classes} href={link.href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {content}
    </a>
  );
}

export function PageIntro({
  index,
  eyebrow,
  heading,
  lead,
}: {
  index: string;
  eyebrow: string;
  heading: string;
  lead: string;
}) {
  return (
    <header className="page-intro" data-reveal>
      <div className="page-intro__meta">
        <MetaTag>{index}</MetaTag>
        <MetaTag>{eyebrow}</MetaTag>
      </div>
      <h1 className="page-intro__heading display-heading">
        {heading.split('\n').map((line, i) => (
          <span key={i}>{line}</span>
        ))}
      </h1>
      <p className="page-intro__lead">{lead}</p>
    </header>
  );
}

export function SectionBlock({
  index,
  eyebrow,
  title,
  children,
  className = '',
  id,
}: {
  index?: string;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section className={`section-block ${className}`.trim()} id={id}>
      {(index || eyebrow || title) && (
        <div className="section-block__head" data-reveal>
          <div className="section-block__meta">
            {index && <MetaTag>{index}</MetaTag>}
            {eyebrow && <MetaTag>{eyebrow}</MetaTag>}
          </div>
          {title && <h2 className="section-block__title display-heading">{title}</h2>}
          <span className="section-block__rule" aria-hidden="true" />
        </div>
      )}
      {children}
    </section>
  );
}

export function Stat({ value, label, detail }: { value: string; label: string; detail?: string }) {
  return (
    <div className="stat" data-reveal>
      <strong className="stat__value">{value}</strong>
      <span className="stat__label">{label}</span>
      {detail && <span className="stat__detail">{detail}</span>}
    </div>
  );
}

export function Rule() {
  return <span className="rule" aria-hidden="true" />;
}

export function PageEnd({ title, body, link }: { title: string; body: string; link: SiteLink }) {
  return (
    <section className="page-end" data-reveal>
      <div className="page-end__inner">
        <p className="page-end__kicker"><MetaTag>NEXT / CONNECT</MetaTag></p>
        <h2 className="page-end__title display-heading">
          {title.split('\n').map((line, i) => <span key={i}>{line}</span>)}
        </h2>
        <p className="page-end__body">{body}</p>
        <ArrowLink link={link} className="arrow-link--large" />
      </div>
    </section>
  );
}

export function ExternalLink({ link }: { link: SiteLink }) {
  return (
    <a className="text-link" href={link.href} target="_blank" rel="noopener noreferrer">
      {link.label}
      <span aria-hidden="true">↗</span>
    </a>
  );
}
