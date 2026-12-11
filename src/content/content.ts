import type { SiteContent } from './types';

/**
 * Single source of truth for the portfolio.
 *
 * All biographical facts, metrics, roles, projects, research, education,
 * skills and certifications below are transcribed from Tomson J. Finosh's
 * resume. Additional open-source entries come from verified public GitHub
 * repositories. Editorial copy frames those facts; it never adds new claims.
 */
export const content: SiteContent = {
  seo: {
    title: 'Tomson J. Finosh — Brand Engineer, Builder & Strategist',
    description:
      'Tomson J. Finosh is a brand engineer and computer science student in Trivandrum building event platforms, AI agents and brands — with 300+ registrations, 12,000+ people reached and 7 sponsors secured.',
    keywords: [
      'Tomson J Finosh',
      'brand engineer',
      'portfolio',
      'AI agent',
      'event platform',
      'Computer Science',
      'Trivandrum',
    ],
    siteName: 'Tomson J. Finosh',
    personJobTitle: 'Brand Engineer',
    siteUrl: 'https://tomson-j-finosh.vercel.app',
    ogImage: '/og-card.png',
  },
  brand: {
    name: 'SILLY GOOSE',
    mark: 'SG',
    codename: 'Tomson J. Finosh',
    descriptor: 'ENGINEER × BUILDER × STRATEGIST',
    credit: 'Made with intention. And a little overthinking.',
  },
  navigation: {
    ariaLabel: 'Primary navigation',
    skipLabel: 'Skip to content',
    menuLabel: 'Open menu',
    closeLabel: 'Close menu',
    homeLabel: 'Home',
    links: [
      { label: 'Home', to: '/', index: '01' },
      { label: 'About', to: '/about', index: '02' },
      { label: 'Projects', to: '/projects', index: '03' },
      { label: 'Events & Leadership', to: '/events', index: '04' },
      { label: 'Research', to: '/research', index: '05' },
      { label: 'Education', to: '/education', index: '06' },
      { label: 'Skills', to: '/skills', index: '07' },
      { label: 'Contact', to: '/contact', index: '08' },
    ],
  },
  identity: {
    name: 'TOMSON J. FINOSH',
    shortName: 'Tomson',
    alias: 'Silly Goose',
    title: 'Brand Engineer',
    tagline: 'Engineering the system. Building the thing. Telling the story.',
    pitch:
      'I work where brand, product and people meet — building platforms, writing the story and bringing the room together.',
    location: 'Trivandrum, Kerala',
    email: 'tjj5279@gmail.com',
    phone: '+91 9895329319',
    intro:
      'I’m a brand engineer and computer science student in Trivandrum. I lead marketing and branding for IEDC events, build software for real campus problems, and run media for a college community.',
    availability: 'Open to projects, collaborations and good conversations',
    socials: [
      { label: 'GitHub', href: 'https://github.com/Silly-Goose-duh', kind: 'github' },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/tomson-j-finosh-4495b9345/',
        kind: 'linkedin',
      },
      { label: 'Email', href: 'mailto:tjj5279@gmail.com', kind: 'email' },
      { label: 'Instagram', href: 'https://www.instagram.com/me_nosmot/?hl=en', kind: 'instagram' },
    ],
  },
  home: {
    hero: {
      index: '01 / INTRODUCTION',
      kicker: 'ENGINEER × BUILDER × STRATEGIST',
      name: 'TOMSON J. FINOSH',
      role: 'BRAND ENGINEER',
      statement:
        'A CS engineer from TVM, Kerala — delusional enough to think outside the box, disciplined enough to make it happen.',
      description:
        'For three years I’ve been a builder, brand engineer, entrepreneur, innovator, strategist, content creator and developer. A jack of all trades and master of none.',
      primary: { label: 'Explore the work', href: '/projects', kind: 'internal' },
      secondary: { label: 'About me', href: '/about', kind: 'internal' },
      visualLabel: 'PORTRAIT / IDENTITY',
      visualCaption: 'Tomson J. Finosh — Brand Engineer · Trivandrum, Kerala',
      dimensions: [
        { label: '01', title: 'ENGINEER', body: 'Systems & code' },
        { label: '02', title: 'BUILDER', body: 'Products & experiments' },
        { label: '03', title: 'STRATEGIST', body: 'Brand & growth' },
      ],
      scrollLabel: 'Scroll to explore',
    },
    metricsIntro: 'What the work has added up to so far.',
    highlights: [
      { value: '300+', label: 'Registrations', detail: 'Latest IEDC event, via branding & outreach' },
      { value: '12,000+', label: 'People reached', detail: 'Wellness Without Walls · Instagram + WhatsApp' },
      { value: '7', label: 'Sponsors secured', detail: 'Eden 4.0 · through negotiation' },
      { value: '20', label: 'Students mentored', detail: 'Lumen Space · brand engineering' },
    ],
    dimensionsIntro: 'Three practices. One way of working.',
    dimensions: [
      {
        index: '01',
        title: 'ENGINEER',
        line: 'Understand the system before changing it.',
        body: 'Computer science at Marian Engineering College, and a habit of shipping things that work. React, TypeScript, Python and a serious curiosity about AI systems.',
        evidence: ['MakeYourPass', 'NyāyaAI', 'NeuroAd'],
      },
      {
        index: '02',
        title: 'BUILDER',
        line: 'Turn the idea into something people can use.',
        body: 'A ticketing platform with QR entry, an agent that reads legal PDFs, and an in-progress model of viewer attention. Built to be used, not just described.',
        evidence: ['QR check-in', 'FIR analysis', 'Attention curves'],
      },
      {
        index: '03',
        title: 'STRATEGIST',
        line: 'Make the story travel as far as the product.',
        body: 'Marketing and branding for IEDC, a young brand-engineering cohort, sponsor negotiations and statewide outreach with measurable reach.',
        evidence: ['300+ registrations', '7 sponsors', '12,000+ reached'],
      },
    ],
    featuredIntro: 'Selected work, with the receipts.',
    featuredProjects: ['makeyourpass', 'nyayaai', 'neuroad'],
    closing: {
      title: 'LET’S MAKE SOMETHING MATTER.',
      body: 'A project, an event, a strange little idea — I’d like to hear what you’re thinking.',
      link: { label: 'Start a conversation', href: '/contact', kind: 'internal' },
    },
  },
  about: {
    index: '02 / ABOUT',
    eyebrow: 'THE PERSON BEHIND THE WORK',
    heading: 'ONE PERSON.\nTHREE PRACTICES.',
    lead:
      'I’m Tomson J. Finosh — a brand engineer in Trivandrum, studying computer science and working where technology, storytelling and community meet.',
    narrative: [
      'I’m Tomson J. Finosh — a CS engineer from Trivandrum who has spent the last three years moving between engineering, brand and people. I build software, write the story around it, and bring the room together.',
      'At Inspira Marian IEDC I’ve led marketing and branding since 2023 — driving 300+ registrations at the latest event. I lead the college media team, mentor 20 students in brand engineering at Lumen Space, and helped organise a statewide challenge that reached 12,000+ people.',
      'On the engineering side, I built MakeYourPass, NyāyaAI and NeuroAd. A jack of all trades and master of none — the kind who ships anyway.',
    ],
    dimensions: [
      { title: 'Engineering', body: 'Software, systems thinking and research — grounded in computer science and shipped in public.' },
      { title: 'Building', body: 'Products and prototypes that turn a question into something a person can actually use.' },
      { title: 'Strategy', body: 'Brand, marketing, growth and the communication that makes an idea land.' },
    ],
    facts: [
      { label: 'Studying', value: 'B.Tech, Computer Science and Engineering' },
      { label: 'Institution', value: 'Marian Engineering College, Trivandrum' },
      { label: 'Based in', value: 'Trivandrum, Kerala' },
      { label: 'Online as', value: 'github.com/Silly-Goose-duh' },
    ],
    interests: [
      'Creative direction',
      'Photography & media coverage',
      'Copywriting & public speaking',
      'Community building',
      'Research & structured thinking',
    ],
    closing: {
      title: 'GOOD WORK STARTS WITH A CONVERSATION.',
      body: 'If you’re building something that crosses disciplines, we’ll probably get along.',
      link: { label: 'Get in touch', href: '/contact', kind: 'internal' },
    },
  },
  projects: {
    index: '03 / PROJECTS',
    eyebrow: 'ENGINEERING & EXPERIMENTS',
    heading: 'PROOF,\nNOT PROMISES.',
    lead:
      'Three engineering projects from my resume, each solving a concrete problem. Below them, a wider archive of public experiments and prototypes.',
    featuredLabel: 'SELECTED ENGINEERING',
    archiveLabel: 'PUBLIC ARCHIVE',
    archiveIntro:
      'Additional repositories shared publicly. Descriptions reflect what is published; no outcomes are claimed beyond the source.',
    note: 'Every project link opens its live build or public source.',
    details: [
      {
        slug: 'makeyourpass',
        title: 'MakeYourPass',
        displayTitle: 'MAKE YOUR PASS',
        category: 'CAMPUS EVENTS PLATFORM',
        discipline: 'Engineering · Product',
        status: 'Built',
        year: 'MEC',
        summary: 'A mobile-first ticketing platform built for campus events at Marian Engineering College.',
        context:
          'Ticketing, entry and live registrant management for a campus event platform.',
        solution:
          'Built a mobile-first ticketing platform for MEC with unique ticket IDs, QR-based entry scanning, email delivery, live registrant dashboards and certificate generation.',
        role: 'Built the platform.',
        stack: ['React', 'TypeScript', 'Supabase', 'Vercel'],
        capabilities: [
          'Unique ticket IDs',
          'QR-based entry scanning',
          'Email delivery',
          'Live registrant dashboards',
          'Certificate generation',
        ],
        architecture: {
          title: 'One pass, from signup to certificate',
          body: 'A single mobile-first flow carries a participant from a unique ticket to QR entry, a live dashboard and a generated certificate.',
          nodes: ['Register', 'Unique ticket ID', 'QR check-in', 'Live dashboard', 'Certificate'],
        },
        links: [
          { label: 'Visit live platform', href: 'https://makeyourpass.vercel.app', kind: 'live' },
          {
            label: 'View source',
            href: 'https://github.com/Silly-Goose-duh/MakeYourPass',
            kind: 'github',
          },
        ],
        visual: 'events',
        signature: 'ADMIT ONE',
      },
      {
        slug: 'nyayaai',
        title: 'NyāyaAI',
        displayTitle: 'NYĀYA AI',
        category: 'AI LEGAL REASONING AGENT',
        discipline: 'Engineering · AI',
        status: 'Built',
        year: 'AI',
        summary: 'An agent that explains Indian criminal law and works through uploaded legal documents.',
        context: 'Indian criminal law and legal PDFs are dense material to navigate.',
        solution:
          'Built an AI agent that explains Indian criminal law (BNS, BNSS, IPC, CrPC) and analyzes uploaded FIRs and legal PDFs, with Kerala High Court document templates.',
        role: 'Built the agent.',
        stack: ['Next.js', 'Vercel'],
        capabilities: [
          'Explains BNS, BNSS, IPC and CrPC',
          'Analyzes uploaded FIRs and legal PDFs',
          'Kerala High Court document templates',
        ],
        architecture: {
          title: 'Documents in, clarity out',
          body: 'An agent layer connects uploaded documents and statutes to plain-language explanations and reusable court templates.',
          nodes: ['Upload FIR / PDF', 'Statute reasoning', 'Plain-language answer', 'Court templates'],
        },
        links: [{ label: 'Visit live agent', href: 'https://ny-ya-ai.vercel.app', kind: 'live' }],
        visual: 'legal',
        signature: 'THE LAW, EXPLAINED',
      },
      {
        slug: 'neuroad',
        title: 'NeuroAd',
        displayTitle: 'NEUROAD',
        category: 'AGENTIC NEUROMARKETING PLATFORM',
        discipline: 'Research · AI · Marketing',
        status: 'In progress',
        year: 'WIP',
        summary: 'An experiment in predicting how viewers pay attention to an ad creative.',
        context: 'Viewer attention is a central question in creative performance.',
        solution:
          'Building a pipeline that predicts viewer attention curves for ad creatives using Meta’s TRIBE v2 brain encoder and DINOv3, calibrated against real Instagram Insights data.',
        role: 'Building the pipeline.',
        stack: ['Meta TRIBE v2', 'DINOv3', 'Instagram Insights'],
        capabilities: [
          'Attention-curve prediction',
          'Brain-encoder modeling',
          'Vision features with DINOv3',
          'Calibration against real Insights data',
        ],
        architecture: {
          title: 'From creative to attention curve',
          body: 'An ad creative passes through a brain encoder and a vision model; the output is calibrated against real Instagram Insights data into an attention curve.',
          nodes: ['Ad creative', 'TRIBE v2', 'DINOv3', 'Attention curve', 'Insights calibration'],
        },
        notes: 'The platform is in progress. The linked repository is the public NeuroAd project.',
        links: [
          {
            label: 'View repository',
            href: 'https://github.com/Silly-Goose-duh/neuroad',
            kind: 'github',
          },
        ],
        visual: 'attention',
        signature: 'ATTENTION, MODELED',
      },
    ],
    archive: [
      {
        slug: 'refro',
        title: 'Refro',
        description: 'Web dashboard for DeepSeek Harness with chat, tasks, skills, apps and local automations.',
        stack: 'Vite · React · TypeScript',
        href: 'https://github.com/Silly-Goose-duh/Refro',
      },
      {
        slug: 'dot',
        title: 'DOT',
        description: 'Android-first personal productivity AI agent, local-first with typed tools and controlled actions.',
        stack: 'Kotlin',
        href: 'https://github.com/Silly-Goose-duh/DOT',
      },
      {
        slug: 'echo',
        title: 'echo',
        description: 'Voice and chat companion with local speech-to-text/text-to-speech, retrieval-augmented responses and crisis rails.',
        stack: 'Voice · RAG',
        href: 'https://github.com/Silly-Goose-duh/echo',
        live: 'https://sheleftme.vercel.app',
      },
      {
        slug: 'agent-vault',
        title: 'Agent Vault',
        description: 'Local-first personal memory for coding agents with a quiet watcher and a /vault dashboard.',
        stack: 'Python · MIT',
        href: 'https://github.com/Silly-Goose-duh/agent-vault',
      },
      {
        slug: 'sharon-weds-amala',
        title: 'Sharon Weds Amala',
        description: 'Wedding RSVP website with event details, venue maps, Google Calendar support and Supabase-backed responses.',
        stack: 'React · Supabase',
        href: 'https://github.com/Silly-Goose-duh/sharon-weds-amala',
        live: 'https://sharonwedsamala.vercel.app',
      },
      {
        slug: 'the-life-of-tommy',
        title: 'The Life of Tommy',
        description: 'Personal blog on perspective, solitude and reflection.',
        stack: 'Static site',
        href: 'https://github.com/Silly-Goose-duh/Blog.github.io',
        live: 'https://tommysblog.vercel.app',
      },
      {
        slug: 'figma-plugin-dev-intro',
        title: 'Figma Plugin Dev Intro',
        description: 'An introduction to Figma plugin manifests, APIs and plugin UI.',
        stack: 'Figma · Plugin APIs',
        href: 'https://github.com/Silly-Goose-duh/figma-plugin-dev-intro',
      },
    ],
    cta: { label: 'Discuss a project', href: '/contact', kind: 'internal' },
    closing: {
      title: 'HAVE SOMETHING IN MIND?',
      body: 'Tell me about it — I like problems that span more than one discipline.',
      link: { label: 'Discuss a project', href: '/contact', kind: 'internal' },
    },
  },
  events: {
    index: '04 / EVENTS & LEADERSHIP',
    eyebrow: 'ORGANISATIONS, ROLES & ROOMS',
    heading: 'THE ROOM\nDOESN’T RUN\nITSELF.',
    lead:
      'I’ve spent the last few years on both sides of the room — organising it, branding it, and standing in front of it.',
    rolesLabel: 'LEADERSHIP & EXPERIENCE',
    eventsLabel: 'EVENTS ORGANISED',
    metricsLabel: 'THE NUMBERS',
    roles: [
      {
        title: 'Marketing and Branding Officer',
        organization: 'Inspira Marian IEDC',
        period: '2023 – Present',
        description:
          'Led marketing and branding for IEDC events via Instagram, posters and outreach, driving 300+ registrations at the latest event.',
        kind: 'leadership',
      },
      {
        title: 'Branding Lead',
        organization: 'Lumen Space · creative community, Marian Engineering College',
        period: '2025 – Present',
        description:
          'Mentored 20 students in brand engineering, covering branding, content and growth fundamentals.',
        kind: 'leadership',
      },
      {
        title: 'Media Team Lead and Photographer',
        organization: 'Marian Engineering College',
        period: '2023 – Present',
        description:
          'Lead the team that records all campus events and runs the college Instagram page, publishing event coverage and content.',
        kind: 'leadership',
      },
      {
        title: 'FOSS Club Lead',
        organization: 'Marian Engineering College',
        period: '2025 – 2026',
        description: 'Organized 4 open-source workshops and sessions for 50+ participants.',
        kind: 'leadership',
      },
      {
        title: 'Marketing Intern',
        organization: 'MuLearn Foundation · remote',
        period: '2024 · 3 months',
        description: 'Supported marketing and coordination for 5 community events.',
        kind: 'internship',
      },
      {
        title: 'Under25 Fellow',
        organization: 'Under25',
        period: '2025 – 2026',
        description: 'Ran campus activities and built a youth community on campus over the fellowship year.',
        kind: 'fellow',
      },
      {
        title: 'Student Council and Association Member',
        organization: 'Marian Engineering College',
        period: '2023 – Present',
        description:
          'Planned and executed the college’s annual festivals and celebrations with a diverse team.',
        kind: 'member',
      },
    ],
    organized: [
      {
        id: 'wellness-without-walls',
        name: 'Wellness Without Walls',
        type: 'All-Kerala eight-day health awareness challenge',
        date: 'September 2026',
        scale: '300+ participants · 14 districts',
        description:
          'Organized a statewide challenge with 300+ participants from all 14 districts; Instagram and WhatsApp reached 12,000+ people.',
        metrics: [
          { value: '300+', label: 'Participants' },
          { value: '14', label: 'Districts' },
          { value: '12,000+', label: 'People reached' },
        ],
        contribution: 'Organised the challenge and ran the Instagram and WhatsApp outreach.',
      },
      {
        id: 'tpt-4',
        name: 'The Perfect Trajectory 4.0',
        type: 'All-Kerala IEDC leads meetup',
        date: 'July 2026',
        scale: '51 leads · 25 institutions',
        description:
          'Organized a meetup of 51 IEDC leads from 25 institutions, running marketing, branding and content with 30 volunteers.',
        metrics: [
          { value: '51', label: 'IEDC leads' },
          { value: '25', label: 'Institutions' },
          { value: '30', label: 'Volunteers' },
        ],
        contribution: 'Ran marketing, branding and content with a 30-person volunteer team.',
      },
      {
        id: 'forge',
        name: 'F.O.R.G.E',
        type: 'All-Kerala IEDC nodal officers meetup',
        date: 'June 2025',
        scale: '30+ officers · 15+ colleges',
        description:
          'Contributed to a meetup of 30+ nodal officers from 15+ colleges, handling marketing, branding and outreach.',
        metrics: [
          { value: '30+', label: 'Nodal officers' },
          { value: '15+', label: 'Colleges' },
        ],
        contribution: 'Handled marketing, branding and outreach.',
      },
      {
        id: 'eden-4',
        name: 'Eden 4.0',
        type: 'State-level hackathon',
        date: 'June 2025',
        scale: '100 participants · 25 teams',
        description:
          'Secured 7 sponsors through negotiation for a 100-participant, 25-team hackathon; marketing content drove 150+ registrations.',
        metrics: [
          { value: '7', label: 'Sponsors' },
          { value: '150+', label: 'Registrations' },
          { value: '25', label: 'Teams' },
        ],
        contribution: 'Secured sponsorships and drove registrations through marketing content.',
      },
    ],
    summary: [
      { value: '300+', label: 'Registrations at latest IEDC event' },
      { value: '12,000+', label: 'People reached in one statewide challenge' },
      { value: '7', label: 'Sponsors secured for Eden 4.0' },
      { value: '50+', label: 'Participants across 4 open-source sessions' },
    ],
    note: 'All events listed here were organised with Inspira Marian IEDC, as recorded on the resume.',
  },
  research: {
    index: '05 / RESEARCH',
    eyebrow: 'QUESTIONS WORTH WORKING ON',
    heading: 'IDEAS IN\nPROGRESS.',
    lead:
      'Two lines of investigation that come straight out of the work: how people get hired, and how a brand actually works as a system.',
    works: [
      {
        id: 'brand-engineering-framework',
        title: 'Brand Engineering: A Unified Operational Framework for Integrating Branding, Marketing, Sales, PR and Growth',
        status: 'In progress',
        abstract:
          'A framework proposing “Brand Engineer” as a role that runs branding, marketing, sales, PR and growth as one connected system.',
        objective: 'Define a unified operational role for five functions that are usually handled separately.',
        methodology: 'Conceptual framework built on a structured qualitative literature review.',
        contribution: 'Author of the proposed framework.',
        terms: ['Brand engineering', 'Growth', 'Marketing', 'Sales', 'PR'],
      },
      {
        id: 'portfolio-based-hiring',
        title: 'Beyond the Resume: A Framework for Portfolio-Based Hiring and Skills-Driven Talent Acquisition',
        status: 'In progress',
        abstract:
          'An examination of the shift from qualification-based hiring to portfolio-based hiring, where projects and proof of work carry more weight than credentials.',
        objective: 'Examine how practical skills, real projects and proof of work can outweigh academic credentials.',
        methodology: 'Ongoing conceptual work; no method has been published yet.',
        contribution: 'Author of the proposed framework.',
        terms: ['Portfolio hiring', 'Skills', 'Proof of work', 'Talent'],
      },
    ],
    note: 'Both works are in progress. No publications or findings are claimed here.',
  },
  education: {
    index: '06 / EDUCATION',
    eyebrow: 'ACADEMIC BACKGROUND',
    heading: 'THE\nFOUNDATION.',
    lead: 'Computer science training, a Kerala education, and certifications in applied AI.',
    timelineLabel: 'ACADEMIC TIMELINE',
    certificationsLabel: 'CERTIFICATIONS',
    timeline: [
      {
        qualification: 'B.Tech, Computer Science and Engineering',
        institution: 'Marian Engineering College',
        location: 'Trivandrum',
        period: '2023 – 2027',
        field: 'Computer Science and Engineering',
      },
      {
        qualification: 'Higher Secondary',
        institution: 'St. Joseph’s HSS',
        location: 'Trivandrum',
        period: '2021 – 2023',
      },
    ],
    certifications: [
      { name: 'AI Fluency', issuer: 'Anthropic' },
      { name: 'AI Foundations', issuer: 'OpenAI' },
      { name: 'Generative AI Academy', issuer: 'Higgsfield' },
    ],
    note: 'No grades or academic distinctions were listed on the resume, so none are shown.',
  },
  skills: {
    index: '07 / SKILLS',
    eyebrow: 'WHAT I ACTUALLY USE',
    heading: 'TOOLS,\nNOT TROPHIES.',
    lead:
      'Capabilities grouped the way the work actually happens: marketing, communication, creative practice, events and engineering.',
    categories: [
      {
        id: 'marketing',
        title: 'Marketing & Brand',
        index: '01',
        description: 'Positioning, campaigns and the words that make a brand legible.',
        skills: ['Branding', 'Campaign planning', 'Sales', 'Content creation'],
      },
      {
        id: 'communication',
        title: 'Communication',
        index: '02',
        description: 'From a sponsor conversation to a room of 300 people.',
        skills: ['Public speaking', 'Sponsor outreach', 'Copywriting', 'Stakeholder coordination'],
      },
      {
        id: 'creative',
        title: 'Creative',
        index: '03',
        description: 'The visual and editorial side of the work.',
        skills: ['Creative direction', 'Photography', 'Media coverage'],
      },
      {
        id: 'events',
        title: 'Events & Leadership',
        index: '04',
        description: 'Building the team and the room, not just the agenda.',
        skills: ['Event planning', 'Team leadership', 'Community building'],
      },
      {
        id: 'technical',
        title: 'Technical',
        index: '05',
        description: 'Software, systems and applied AI.',
        skills: ['Python', 'C/C++', 'JavaScript', 'React', 'Next.js', 'GitHub', 'AI tools & prompting'],
      },
    ],
    evidenceLabel: 'TOOLS SEEN IN PUBLIC PROJECTS',
    evidenceNote:
      'The core list comes from the resume. These additional tools appear in publicly shared repositories. Neither list is a proficiency rating.',
    evidenceTools: ['TypeScript', 'Supabase', 'Vercel', 'Kotlin', 'Figma', 'Vite'],
  },
  contact: {
    index: '08 / CONTACT',
    eyebrow: 'THE NEXT CHAPTER',
    heading: 'LET’S MAKE\nSOMETHING\nMATTER.',
    lead: 'A project, an event, a research question or a strange little idea — tell me what you’re thinking.',
    channels: [
      { label: 'Email', href: 'mailto:tjj5279@gmail.com', value: 'tjj5279@gmail.com', kind: 'email' },
      { label: 'Phone', href: 'tel:+919895329319', value: '+91 9895329319', kind: 'phone' },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/tomson-j-finosh-4495b9345/',
        value: 'linkedin.com/in/tomson-j-finosh-4495b9345',
        kind: 'linkedin',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/Silly-Goose-duh',
        value: 'github.com/Silly-Goose-duh',
        kind: 'github',
      },
      {
        label: 'Instagram',
        href: 'https://www.instagram.com/me_nosmot/?hl=en',
        value: '@me_nosmot',
        kind: 'instagram',
      },
      {
        label: 'Portfolio PDF',
        href: '/portfolio.pdf',
        value: 'Download the multi-page PDF',
        kind: 'internal',
      },
    ],
    note: 'Based in Trivandrum, Kerala. Usually quick to reply.',
    copyLabels: { copy: 'Copy email', copied: 'Copied', error: 'Select and copy the address above.' },
  },
  footer: {
    note: 'Designed and built with intention. And a little overthinking.',
    topLabel: 'Back to top',
    copyright: '© 2026 Tomson J. Finosh',
  },
  motion: {
    toggleOn: 'Enable 3D',
    toggleOff: 'Disable 3D',
    loading: 'Loading',
  },
};
