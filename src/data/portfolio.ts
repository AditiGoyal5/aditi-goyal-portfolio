import type {
  AboutCard,
  ArchitectureStep,
  Certification,
  Education,
  ExperienceRole,
  FocusItem,
  NavItem,
  Project,
  SkillGroup,
  TimelineItem,
} from '../types/portfolio.ts'

/**
 * Portfolio content from the resume and the supplied brief.
 * Profile URLs are the hyperlinks embedded in the resume PDF.
 * Phone is kept here for reference and is not rendered on the page.
 */
export const personal = {
  name: 'Aditi Goyal',
  title: 'Software Developer',
  tagline:
    'Software Developer building scalable backend systems, intelligent products, and data-driven experiences.',
  email: 'aditi2003goyal@gmail.com',
  phone: '+91 8580990954',
  linkedin: 'https://www.linkedin.com/in/aditi-goyal-002706237',
  github: 'https://github.com/AditiGoyal5',
  resumePath: '/resume/Aditi-Goyal-Resume.pdf',
  hero: {
    label: 'Software Developer',
    heading: 'Building scalable software, intelligent products, and data-driven experiences.',
    summary:
      'Software Developer with 1.5+ years of experience building full-stack applications, analytics platforms, AI-powered products, dashboards, and backend services using Java, Spring Boot, React, TypeScript, and PostgreSQL.',
  },
}

export const navItems = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const satisfies readonly NavItem[]

/** Document order, used by the scroll spy. */
export const sectionOrder = [
  'home',
  'about',
  'experience',
  'projects',
  'certifications',
  'skills',
  'contact',
] as const

export const aboutIntro =
  'Software Developer with experience across backend engineering, full-stack development, analytics dashboards, AI-powered platforms, REST APIs, database-driven applications, and web and mobile applications.'

export const aboutCards = [
  {
    title: 'Backend Engineering',
    text: 'Spring Boot services, REST APIs, Hibernate, and database-driven workflows for product and employee systems.',
  },
  {
    title: 'Analytics & Data',
    text: 'Interactive dashboards, KPIs, charts, multi-dimensional filters, and SQL-backed metrics.',
  },
  {
    title: 'AI & Product Engineering',
    text: 'Multi-tenant AI chatbot platforms, evaluation dashboards, and AI-assisted product features.',
  },
  {
    title: 'Full-Stack Development',
    text: 'React and TypeScript interfaces, admin portals, and Flutter mobile application flows.',
  },
] as const satisfies readonly AboutCard[]

export const education = {
  degree: 'Bachelor of Engineering in Computer Science',
  school: 'Chitkara University, Rajpura',
  period: '2021 – 2025',
  cgpa: '9.9',
} as const satisfies Education

export const experience = [
  {
    id: 'developer',
    role: 'Software Developer',
    company: 'BeeHyv Software Solutions',
    period: 'July 2025 – Present',
    projects: [
      {
        name: 'Opsera',
        summary: 'Analytics dashboards, sprint and TFVC insights, and DevEx workflows.',
        details: [
          'Developed an end-to-end SnapLogic Analytics Dashboard with 4 analytical views, 15+ interactive charts and KPIs, multi-dimensional filtering, and Combo Dashboard integration.',
          'Built Issue Source analytics for Sprint Velocity with Ticket Count, Story Points, and Capacity Utilization KPIs, including Scrum Team-level visualizations and hierarchical Jira insights.',
          'Implemented TFVC Insights end-to-end, including backend SQL metrics, dashboard APIs, KPI integration, and frontend visualizations for changeset trends, contributor activity, and recent changesets.',
          'Enhanced DevEx analytics and notification workflows with feature-flagged capabilities, configurable file exclusions, and filters across projects, products, organizations, merge commits, and bot commits.',
        ],
      },
      {
        name: 'Rate My Lab',
        summary: 'Admin portal, configurable scoring engine, and Flutter registration workflow.',
        details: [
          'Developed the Admin Portal with dashboard, questionnaire, reports, authentication, RBAC, and geo-based access control.',
          'Built a configurable questionnaire and scoring engine supporting 15+ answer types, nested questions, conditional logic, dynamic validation, weighted scoring, and evidence rules.',
          'Developed the Flutter mobile registration workflow with multi-step signup, API integration, validation, state management, dependency injection, and routing.',
        ],
      },
      {
        name: 'Allydin',
        summary: 'Multi-tenant AI chatbot platform with evaluation, media, and authentication.',
        details: [
          'Developed a multi-tenant AI chatbot platform with tenant-specific configurations, feature flags, and reusable components.',
          'Developed an Evaluation Dashboard for AI model performance analysis with charts, evaluation metrics, run comparisons, API integration, and multi-step dataset/Q&A workflows.',
          'Built a reusable Media Viewer supporting PDF, audio, and video with zoom, thumbnails, deep linking, responsive rendering, secure presigned URLs, and download support across multiple portals.',
          'Implemented real-time streaming chat and embeddable chatbot integration.',
          'Implemented Keycloak-based authentication with subscription management, usage limits, and customer-specific theming.',
        ],
      },
    ],
  },
  {
    id: 'intern',
    role: 'Software Developer Intern',
    company: 'BeeHyv Software Solutions',
    period: 'April 2024 – June 2025',
    projects: [
      {
        name: 'Beesheets',
        summary: 'Backend features for appraisal, leave, and work-from-home management.',
        details: [
          'Contributed to the employee management system.',
          'Developed backend features for appraisal, leave, and WFH management.',
          'Worked with Spring Boot, Hibernate, and PostgreSQL.',
        ],
      },
    ],
  },
] as const satisfies readonly ExperienceRole[]

export const projects = [
  {
    slug: 'nutritrack',
    title: 'NutriTrack',
    subtitle: 'AI-Powered Nutrition & Meal Planning Platform',
    description:
      'An AI-powered nutrition and meal-planning platform focused on personalized meal plans, photo-based calorie estimation, progress tracking, subscriptions, and administrative management.',
    technologies: ['React', 'OpenAI', 'Razorpay', 'Tailwind CSS'],
    features: [
      'Personalized meal planning',
      'AI-powered food/photo analysis',
      'Calorie estimation',
      'Nutrition tracking',
      'Progress tracking',
      'Subscription management',
      'Admin dashboard',
    ],
    github: 'https://github.com/AditiGoyal5/nutri-track',
    visual: 'nutritrack',
  },
  {
    slug: 'tripwise',
    title: 'TripWise',
    subtitle: 'Travel Budget Planner',
    description:
      'Travel budget planner and itinerary application designed to help users organize trips and manage travel expenses.',
    technologies: ['React', 'Tailwind CSS', 'Spring Boot', 'Hibernate', 'PostgreSQL'],
    features: [
      'Travel planning',
      'Budget management',
      'Itinerary management',
      'Backend REST APIs',
      'PostgreSQL persistence',
    ],
    demo: 'https://tripwise-three.vercel.app/',
    visual: 'tripwise',
  },
] as const satisfies readonly Project[]

export const skillFilters = ['All', 'Languages', 'Backend', 'Frontend', 'Database', 'Tools'] as const

export type SkillFilter = (typeof skillFilters)[number]

export const skillGroups = [
  {
    id: 'languages',
    tab: 'Languages',
    label: 'Languages',
    items: ['Java', 'TypeScript', 'JavaScript', 'C++', 'SQL'],
  },
  {
    id: 'backend',
    tab: 'Backend',
    label: 'Backend',
    items: ['Spring Boot', 'Hibernate', 'JPA', 'Node.js', 'REST APIs'],
  },
  {
    id: 'frontend',
    tab: 'Frontend',
    label: 'Frontend',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    id: 'database',
    tab: 'Database',
    label: 'Database',
    items: ['PostgreSQL', 'MongoDB', 'SQL'],
  },
  {
    id: 'tools',
    tab: 'Tools',
    label: 'Tools & Technologies',
    items: ['Git', 'Docker', 'Keycloak', 'SonarQube', 'Flutter'],
  },
] as const satisfies readonly SkillGroup[]

export const certifications = [
  {
    title: 'Young Turks — Round 1 Achievement',
    provider: 'Naukri Campus',
    url: 'https://www.naukri.com/campus/certificates/young_turks_round_1_achievement/v0/6707f4bd5abe131f423e526d?utm_source=certificate&utm_medium=copy&utm_campaign=6707f4bd5abe131f423e526d',
  },
  {
    title: 'Placement Sprint — Quiz Competition',
    provider: 'Coding Blocks',
    url: 'https://certificate.givemycertificate.com/c/69e0583b-8f72-46eb-8ba2-7c5e155dfdbd',
  },
] as const satisfies readonly Certification[]

export const focusItems = [
  {
    index: '01',
    title: 'Backend Systems',
    text: 'REST APIs, Spring Boot services, database-driven applications and backend workflows.',
  },
  {
    index: '02',
    title: 'Data & Analytics',
    text: 'Interactive dashboards, KPIs, data visualization, filters and analytics workflows.',
  },
  {
    index: '03',
    title: 'AI-Powered Products',
    text: 'AI chatbot platforms, evaluation dashboards, AI-assisted workflows and intelligent applications.',
  },
  {
    index: '04',
    title: 'Full-Stack Applications',
    text: 'Modern React interfaces connected to scalable backend services and databases.',
  },
] as const satisfies readonly FocusItem[]

export const architectureSteps = [
  {
    title: 'Frontend',
    text: 'React and TypeScript interfaces for dashboards, admin portals, and product UI.',
  },
  {
    title: 'REST APIs',
    text: 'HTTP APIs connecting web and mobile clients to backend services.',
  },
  {
    title: 'Business Logic',
    text: 'Spring Boot services with Hibernate / JPA.',
  },
  {
    title: 'Database / External Services',
    text: 'PostgreSQL, MongoDB, and Keycloak.',
  },
] as const satisfies readonly ArchitectureStep[]

export const architectureTechnologies = [
  'React',
  'TypeScript',
  'Spring Boot',
  'Hibernate / JPA',
  'PostgreSQL',
  'MongoDB',
  'REST APIs',
  'Keycloak',
] as const

export const timeline = [
  {
    id: 'start-be',
    year: '2021',
    text: 'Started Bachelor of Engineering in Computer Science',
  },
  {
    id: 'intern',
    year: '2024',
    text: 'Joined BeeHyv Software Solutions as Software Developer Intern',
  },
  {
    id: 'graduated',
    year: '2025',
    text: 'Graduated with BE in Computer Science — CGPA 9.9',
  },
  {
    id: 'developer',
    year: '2025',
    text: 'Transitioned to Software Developer',
  },
  {
    id: 'present',
    year: 'Present',
    text: 'Working across analytics, AI platforms, full-stack applications, dashboards and backend systems',
  },
] as const satisfies readonly TimelineItem[]

export const footer = {
  copyright: '© 2026 Aditi Goyal. All rights reserved.',
  builtWith: 'Built with React + TypeScript',
}
