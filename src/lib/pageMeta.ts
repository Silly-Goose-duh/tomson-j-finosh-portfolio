import { content } from '../content/content';

export interface PageMeta {
  title: string;
  description: string;
}

const { seo, about, projects, events, research, education, skills, contact } = content;

const meta: Record<string, PageMeta> = {
  '/': { title: seo.title, description: seo.description },
  '/about': { title: `About — ${seo.title}`, description: about.lead },
  '/projects': { title: `Projects — ${seo.title}`, description: projects.lead },
  '/events': { title: `Events & Leadership — ${seo.title}`, description: events.lead },
  '/research': { title: `Research — ${seo.title}`, description: research.lead },
  '/education': { title: `Education — ${seo.title}`, description: education.lead },
  '/skills': { title: `Skills — ${seo.title}`, description: skills.lead },
  '/contact': { title: `Contact — ${seo.title}`, description: contact.lead },
};

for (const project of projects.details) {
  meta[`/projects/${project.slug}`] = {
    title: `${project.title} — ${seo.title}`,
    description: project.summary,
  };
}

export function getPageMeta(pathname: string): PageMeta {
  return meta[pathname] ?? { title: `Page not found — ${seo.title}`, description: seo.description };
}
