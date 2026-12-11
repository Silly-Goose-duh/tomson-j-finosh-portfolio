import { content } from '../content/content';
import { MetaTag } from '../components/ui';
import '../styles/skills.css';

export default function SkillsPage() {
  const { skills } = content;

  return (
    <div className="skills-page section-wrap">
      <header className="skills-head">
        <div className="skills-head__meta">
          <MetaTag>{skills.index}</MetaTag>
          <MetaTag>{skills.eyebrow}</MetaTag>
        </div>
        <h1 className="skills-head__title display-heading">
          {skills.heading.split('\n').map((line, i) => (
            <span key={i}>{line}</span>
          ))}
        </h1>
        <p className="skills-head__lead">{skills.lead}</p>
      </header>

      <section className="capability" aria-label="Capability map">
        <ol className="capability__grid" data-reveal>
          {skills.categories.map((category) => (
            <li className="capability__item" key={category.id}>
              <span className="capability__index">{category.index}</span>
              <h2 className="capability__title display-heading">{category.title}</h2>
              <p className="capability__description">{category.description}</p>
              <ul className="capability__skills" aria-label={`${category.title} skills`}>
                {category.skills.map((skill) => (
                  <li className="capability__skill" key={skill}>{skill}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="evidence" aria-label={skills.evidenceLabel}>
        <div className="evidence__row" data-reveal>
          <div className="evidence__intro">
            <MetaTag>{skills.evidenceLabel}</MetaTag>
            <p className="evidence__note">{skills.evidenceNote}</p>
          </div>
          <ul className="evidence__tools" aria-label={skills.evidenceLabel}>
            {skills.evidenceTools.map((tool) => (
              <li className="evidence__tool" key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
