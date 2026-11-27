import type {
  EducationRecord,
  ProjectItem,
  SkillItem,
} from '../utils/portfolioLogic';

export const PORTFOLIO_IDENTITY = {
  brandName: 'Mansura Mim',
  fullName: 'MANSURA MIM',
  roles: [
    'Web Developer',
    'Software Development Enthusiast',
    'AI-Assisted Builder',
  ],
  professionalTitle:
    'Web Developer | Software Development Enthusiast | AI-Assisted Builder',
  heroHeading: 'Turning Ideas Into Digital Experiences.',
  heroIntro:
    'I build modern digital experiences through creative thinking, problem-solving and technology.',
  aboutHeading: 'Curious Mind. Creative Builder.',
  aboutIntro:
    'Passionate developer transforming ideas into functional digital experiences by combining creative design, problem-solving, and modern web technologies.',
  aboutStatement: 'Always Learning. Always Building.',
  portraitImage: '/src/assets/images/hero_developer_portrait_1795783533192.jpg',
  aboutImage: '/src/assets/images/about_studio_workspace_1795783534078.jpg',
  email: 'mansuramim439@gmail.com',
  hasRealCv: false,
  cvUrl: '',
};

export interface SocialLinksState {
  githubUrl: string;
  linkedinUrl: string;
  email: string;
}

export const INITIAL_SOCIAL_LINKS: SocialLinksState = {
  githubUrl: 'https://github.com/mansura1723',
  linkedinUrl: 'https://www.linkedin.com/in/mansura-akter-mim-484578422',
  email: 'mansuramim439@gmail.com',
};

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'nova-care-hospital',
    index: '01',
    title: 'NOVA CARE HOSPITAL',
    category: 'Full-Stack Healthcare Platform',
    filterCategory: 'Healthcare',
    description:
      'A premium hospital management and healthcare platform designed to deliver modern digital healthcare experiences with AI-powered features.',
    image: '/src/assets/images/repo_novacare_campus.jpg',
    imageAlt:
      'Nova Care Hospital architectural campus view from the project repository',
    technologies: [
      'React',
      'TypeScript',
      'Firebase',
      'Google GenAI SDK',
      'Vite',
      'Tailwind CSS',
    ],
    liveDemoUrl: '',
    githubUrl: 'https://github.com/mansura1723/nova-care-hospital',
    accentTone: '#8B5CF6',
    caseStudySummary:
      'Nova Care Hospital is a full-stack multi-specialty hospital platform built with React, TypeScript, Firebase, and the Google GenAI SDK, combining patient workflows, clinical directories, and AI-powered assistance.',
    caseStudyFocus: [
      'Specialist directory, department pages, diagnostics, and health packages',
      'Appointment booking, patient portal, and admin dashboard backed by Firebase',
      'AI assistant drawer powered by Google GenAI SDK with global search and accessibility modal',
    ],
  },
  {
    id: 'noiraaa-perfume',
    index: '02',
    title: 'NOIRAAA PERFUME',
    category: 'E-commerce / Luxury Brand Website',
    filterCategory: 'E-commerce',
    description:
      'A premium perfume brand website featuring an elegant shopping experience, luxury-inspired branding, and product presentation.',
    image: '/src/assets/images/repo_noiraaa_campaign.jpg',
    imageAlt:
      'NOIRAAA luxury perfume campaign photography from the project repository',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Motion',
      'Lucide Icons',
    ],
    liveDemoUrl: '',
    githubUrl: 'https://github.com/mansura1723/noiraaa-perfume-website',
    accentTone: '#171717',
    caseStudySummary:
      'NOIRAAA is a luxury fragrance e-commerce web application built with React, TypeScript, and Tailwind CSS, offering curated scent discovery, interactive cart and wishlist drawers, and a complete checkout flow.',
    caseStudyFocus: [
      'Fragrance collection filtering by scent family, size, price range, and search overlay',
      'Persistent shopping cart drawer, wishlist drawer, quick-view modal, and checkout flow',
      'Dedicated product detail pages, brand story narrative, and customer account modal',
    ],
  },
  {
    id: 'aurelia-restaurant',
    index: '03',
    title: 'AURELIA RESTAURANT',
    category: 'Restaurant / Hospitality Website',
    filterCategory: 'Restaurant',
    description:
      'A modern restaurant website designed to showcase restaurant branding, dining experiences, food presentation, and customer engagement.',
    image: '/src/assets/images/repo_aurelia_dining.jpg',
    imageAlt:
      'AURELIA fine dining interior photography from the project repository',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Motion',
      'Lucide Icons',
    ],
    liveDemoUrl: '',
    githubUrl: 'https://github.com/mansura1723/aurelia-restaurant-website-Copy',
    accentTone: '#8A8178',
    caseStudySummary:
      'AURELIA is a fine-dining restaurant and hospitality website built with React, TypeScript, and Tailwind CSS, presenting multi-chapter menus, dining experiences, gallery photography, and interactive table reservation requests.',
    caseStudyFocus: [
      'Multi-view showcase spanning Home, Menu, Dining Experiences, Our Story, and Gallery',
      'Interactive table reservation experience with custom calendar date picker',
      'Dedicated Private Dining & Events and Contact inquiry workflows',
    ],
  },
];

export const INITIAL_SKILLS: SkillItem[] = [
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    confirmed: true,
    note: 'Semantic document structure & accessibility',
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    confirmed: true,
    note: 'Responsive layouts, typography & styling',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    confirmed: true,
    note: 'Interactive client-side behavior & logic',
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    confirmed: true,
    note: 'Version control & branching workflow',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    confirmed: true,
    note: 'Repository hosting & collaboration',
  },
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    category: 'tools',
    confirmed: true,
    note: 'Primary code editor & workspace',
  },
  {
    id: 'ai-studio',
    name: 'Google AI Studio',
    category: 'tools',
    confirmed: true,
    note: 'AI-assisted prototyping & building',
  },
];

export interface PhilosophyStep {
  number: string;
  title: string;
  description: string;
}

export const DEVELOPMENT_PHILOSOPHY: PhilosophyStep[] = [
  {
    number: '01',
    title: 'IDEATE',
    description: 'Turning ideas into meaningful concepts.',
  },
  {
    number: '02',
    title: 'DESIGN',
    description: 'Creating clean and intuitive experiences.',
  },
  {
    number: '03',
    title: 'DEVELOP',
    description: 'Building functional digital products.',
  },
  {
    number: '04',
    title: 'EVOLVE',
    description: 'Learning, improving and growing continuously.',
  },
];

export const INITIAL_EDUCATION: EducationRecord = {
  institution: 'Institute of Information Technology (IIT), University of Dhaka',
  department: 'Institute of Information Technology (IIT)',
  degree: 'Bachelor of Science (B.Sc.)',
  academicPeriod: '2025 – Present',
};

export const CONTACT_CONTENT = {
  headline: "Let's Create Something Meaningful.",
  supportingText:
    "Have an idea, collaboration opportunity or project in mind? I'd love to hear from you.",
};

export const FOOTER_CONTENT = {
  tagline: 'Designed with curiosity. Built with passion.',
};
