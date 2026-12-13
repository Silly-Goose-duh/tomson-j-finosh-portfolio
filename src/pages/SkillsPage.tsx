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
      </header>

      <section aria-label="Capability map">
        <ol className="capability__rows">
          {skills.categories.map((category) => (
            <li className="capability__row" key={category.id}>
              <span className="capability__index">{category.index}</span>
              <h2 className="capability__title display-heading">{category.title}</h2>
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
        <div className="evidence__row">
          <MetaTag>{skills.evidenceLabel}</MetaTag>
          <p className="evidence__tools-line">
            {skills.evidenceTools.join(' · ')}
          </p>
          <p className="evidence__note">{skills.evidenceNote}</p>
        </div>
      </section>
    </div>
  );
}
