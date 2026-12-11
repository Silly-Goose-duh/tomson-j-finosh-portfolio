export type LinkKind = 'github' | 'live' | 'email' | 'phone' | 'linkedin' | 'instagram' | 'internal';

export interface SiteLink {
  label: string;
  href: string;
  kind?: LinkKind;
  note?: string;
  value?: string;
}

export interface Metric {
  value: string;
  label: string;
  detail?: string;
}

export interface NavItem {
  label: string;
  to: string;
  index: string;
}

export interface ProjectDetail {
  slug: string;
  title: string;
  displayTitle: string;
  category: string;
  discipline: string;
  status: string;
  year: string;
  summary: string;
  context: string;
  solution: string;
  role: string;
  stack: string[];
  capabilities: string[];
  architecture: { title: string; body: string; nodes: string[] };
  notes?: string;
  links: SiteLink[];
  visual: 'events' | 'legal' | 'attention';
  signature: string;
}

export interface ArchiveProject {
  slug: string;
  title: string;
  description: string;
  stack: string;
  href: string;
  live?: string;
}

export interface LeadershipRole {
  title: string;
  organization: string;
  period: string;
  description: string;
  kind: 'leadership' | 'community' | 'internship' | 'fellow' | 'member';
}

export interface OrganizedEvent {
  id: string;
  name: string;
  type: string;
  date: string;
  scale: string;
  description: string;
  metrics: Metric[];
  contribution: string;
}

export interface ResearchWork {
  id: string;
  title: string;
  status: string;
  abstract: string;
  objective: string;
  methodology: string;
  contribution: string;
  terms: string[];
}

export interface EducationItem {
  qualification: string;
  institution: string;
  location: string;
  period: string;
  field?: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  index: string;
  description: string;
  skills: string[];
}

export interface SiteContent {
  seo: {
    title: string;
    description: string;
    keywords: string[];
    siteName: string;
    personJobTitle: string;
    siteUrl: string;
    ogImage: string;
  };
  brand: {
    name: string;
    mark: string;
    codename: string;
    descriptor: string;
    credit: string;
  };
  navigation: {
    ariaLabel: string;
    skipLabel: string;
    menuLabel: string;
    closeLabel: string;
    homeLabel: string;
    links: NavItem[];
  };
  identity: {
    name: string;
    shortName: string;
    alias: string;
    title: string;
    tagline: string;
    pitch: string;
    location: string;
    email: string;
    phone: string;
    intro: string;
    availability: string;
    socials: SiteLink[];
  };
  home: {
    hero: {
      index: string;
      kicker: string;
      name: string;
      role: string;
      statement: string;
      description: string;
      primary: SiteLink;
      secondary: SiteLink;
      visualLabel: string;
      visualCaption: string;
      dimensions: { label: string; title: string; body: string }[];
      scrollLabel: string;
    };
    metricsIntro: string;
    highlights: Metric[];
    dimensionsIntro: string;
    dimensions: { index: string; title: string; line: string; body: string; evidence: string[] }[];
    featuredIntro: string;
    featuredProjects: string[];
    closing: { title: string; body: string; link: SiteLink };
  };
  about: {
    index: string;
    eyebrow: string;
    heading: string;
    lead: string;
    narrative: string[];
    dimensions: { title: string; body: string }[];
    facts: { label: string; value: string }[];
    interests: string[];
    closing: { title: string; body: string; link: SiteLink };
  };
  projects: {
    index: string;
    eyebrow: string;
    heading: string;
    lead: string;
    featuredLabel: string;
    archiveLabel: string;
    archiveIntro: string;
    note: string;
    details: ProjectDetail[];
    archive: ArchiveProject[];
    cta: SiteLink;
    closing: { title: string; body: string; link: SiteLink };
  };
  events: {
    index: string;
    eyebrow: string;
    heading: string;
    lead: string;
    rolesLabel: string;
    eventsLabel: string;
    metricsLabel: string;
    roles: LeadershipRole[];
    organized: OrganizedEvent[];
    summary: Metric[];
    note: string;
  };
  research: {
    index: string;
    eyebrow: string;
    heading: string;
    lead: string;
    works: ResearchWork[];
    note: string;
  };
  education: {
    index: string;
    eyebrow: string;
    heading: string;
    lead: string;
    timelineLabel: string;
    certificationsLabel: string;
    timeline: EducationItem[];
    certifications: Certification[];
    note: string;
  };
  skills: {
    index: string;
    eyebrow: string;
    heading: string;
    lead: string;
    categories: SkillCategory[];
    evidenceLabel: string;
    evidenceNote: string;
    evidenceTools: string[];
  };
  contact: {
    index: string;
    eyebrow: string;
    heading: string;
    lead: string;
    channels: SiteLink[];
    note: string;
    copyLabels: { copy: string; copied: string; error: string };
  };
  footer: {
    note: string;
    topLabel: string;
    copyright: string;
  };
  motion: {
    toggleOn: string;
    toggleOff: string;
    loading: string;
  };
}
