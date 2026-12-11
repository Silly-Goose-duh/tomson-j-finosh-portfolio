import { content } from '../content/content';
import { HeroVisual } from '../components/HeroVisual';
import { ArrowLink, MetaTag } from '../components/ui';
import '../styles/home.css';

export default function HomePage() {
  const { home, identity } = content;
  const nameParts = home.hero.name.split(' ');

  return (
    <section className="hero" id="top">
      <div className="section-wrap hero__inner">
        <div className="hero__copy">
          <div className="hero__top" data-reveal>
            <MetaTag>{home.hero.index}</MetaTag>
            <MetaTag>{identity.location}</MetaTag>
          </div>

          <h1 className="hero__name display-heading" data-reveal>
            <span>{nameParts[0]} {nameParts[1]}</span>
            <span>{nameParts[2]}</span>
          </h1>

          <p className="hero__role" data-reveal>
            <span className="hero__role-line" aria-hidden="true" />
            <span>{home.hero.role}</span>
            <span className="hero__role-dash">/</span>
            <span>{home.hero.kicker}</span>
          </p>

          <p className="hero__statement" data-reveal>{home.hero.statement}</p>
          <p className="hero__description" data-reveal>{home.hero.description}</p>

          <div className="hero__actions" data-reveal>
            <ArrowLink link={home.hero.primary} className="arrow-link--large" />
            <ArrowLink link={home.hero.secondary} />
          </div>

          <div className="hero__socials" data-reveal>
            {identity.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
