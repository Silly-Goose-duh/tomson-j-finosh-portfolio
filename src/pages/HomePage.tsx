import { content } from '../content/content';
import { HeroVisual } from '../components/HeroVisual';
import { ArrowLink, MetaTag } from '../components/ui';
import '../styles/home.css';

export default function HomePage() {
  const { home, identity } = content;
  const nameParts = home.hero.name.split(' ');

  return (
    <section className="hero" id="top">
      <span className="hero__rail" aria-hidden="true">{home.hero.kicker}</span>

      <div className="section-wrap hero__inner">
        <div className="hero__top">
          <MetaTag>{home.hero.index}</MetaTag>
          <MetaTag>{identity.location}</MetaTag>
        </div>

        <HeroVisual />

        <h1 className="hero__name display-heading">
          <span className="hero__line hero__line--solid">
            <span className="hero__line-inner">{nameParts[0]} {nameParts[1]}</span>
          </span>
          <span className="hero__line hero__line--outline">
            <span className="hero__line-inner">{nameParts[2]}</span>
          </span>
        </h1>

        <div className="hero__foot">
          <p className="hero__role">
            <span className="hero__role-line" aria-hidden="true" />
            <span>{home.hero.role}</span>
          </p>

          <p className="hero__statement">{home.hero.statement}</p>

          <div className="hero__actions">
            <ArrowLink link={home.hero.primary} className="arrow-link--large" />
            <ArrowLink link={home.hero.secondary} />
          </div>

          <div className="hero__socials">
            {identity.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">
                {social.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="hero__marquee" aria-hidden="true">
        <div className="hero__marquee-track">
          {[0, 1].map((chunk) => (
            <span className="hero__marquee-chunk" key={chunk}>
              {Array.from({ length: 3 }).map((_, i) => (
                <span key={i}>Tomson J. Finosh <i>✦</i> Engineer <i>✦</i> Builder <i>✦</i> Strategist <i>✦</i>&nbsp;</span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
