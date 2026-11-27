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
      'Full-stack Software Developer with 2+ years of experience building analytics dashboards, AI-integrated platforms, and microservices backends using Java, Spring Boot, React, and PostgreSQL.',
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
  'Software Developer with experience across analytics dashboards, AI-integrated platforms, microservices backends, REST APIs, authentication and role-based access, real-time systems, and web and mobile applications.'

export const aboutCards = [
  {
    title: 'Backend Engineering',
    text: 'Spring Boot services, REST APIs, microservices, Hibernate, and PostgreSQL-backed workflows.',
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
  period: 'August 2021 – June 2025',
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
        summary: 'Analytics dashboards, sprint velocity, and TFVC insights.',
        details: [
          'Engineered an end-to-end SnapLogic Analytics Dashboard with 4 analytical views, 15+ interactive charts and KPIs, multi-dimensional filtering, and Combo Dashboard integration.',
          'Created Sprint Velocity analytics on Jira Issue Source data — Ticket Count, Story Points, and Capacity Utilization — with Scrum team-level visualizations and hierarchical insights.',
          'Delivered TFVC Insights end-to-end: backend SQL metrics, REST APIs, KPI integration, and frontend visualizations for changeset trends and contributor activity.',
        ],
      },
      {
        name: 'Rate My Lab',
        summary: 'Admin portal for livestock lab ratings, a configurable scoring engine, and Flutter registration.',
        details: [
          'Developed the Admin Portal for central and state-level admins across India to design multi-section questionnaires that rate district-level livestock labs, with dashboards, reports, authentication, 3-tier RBAC (central, state, and district), and geo-based access control.',
          'Designed a configurable scoring engine supporting 15+ answer types, nested questions, conditional logic, and weighted scoring. Lab responses were evaluated via AI-driven prompts to generate objective, consistent lab ratings.',
          'Implemented the Flutter mobile registration workflow with multi-step signup, API integration, validation, and state management.',
        ],
      },
      {
        name: 'Allydin',
        summary: 'Multi-tenant AI chatbot (Genie) with evaluation, streaming chat, and media viewing.',
        details: [
          'Implemented a multi-tenant AI chatbot platform (Genie) with tenant-specific configurations and feature flags, and delivered features for Dasra, the product’s first client.',
          'Launched an Evaluation Dashboard that lets users train Genie on a file library and visualize accuracy, toxicity, and other performance metrics through charts and run comparisons.',
          'Integrated real-time streaming chat over WebSockets with Keycloak-based authentication, and shipped a reusable Media Viewer for PDF, audio, and video with zoom, deep linking, and secure presigned URLs.',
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
        summary: 'Microservices employee system for attendance, time tracking, appraisal, leave, and WFH.',
        details: [
          'Contributed backend features for Beesheets, a microservices-based employee management system with 10+ services, used by 300+ employees, delivering biometric attendance, time tracking, project mapping, appraisal, leave, and WFH workflows with Spring Boot, Hibernate, and PostgreSQL.',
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
      'An AI-powered nutrition platform with personalized meal plans, photo-based calorie estimation, progress tracking, subscription management, and an admin dashboard.',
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
  {
    slug: 'supportflow',
    title: 'SupportFlow',
    subtitle: 'Support Ticket Management System',
    description:
      'A full-stack support ticket management application built to streamline issue tracking and team collaboration. Users can create, manage, and track support requests, while administrators oversee ticket queues, manage priorities, assign or reassign tickets, and control workspace users.',
    technologies: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express',
      'PostgreSQL',
      'Axios',
      'Zod',
      'JWT',
      'bcrypt',
    ],
    features: [
      'JWT-based authentication and role-based access control',
      'Ticket creation, tracking, editing, and management',
      'Ticket assignment and reassignment',
      'Comments and ticket activity history',
      'Admin dashboard with ticket statistics',
      'User and role management',
      'Kanban board and list views',
      'Search, filtering, sorting, and pagination',
      'Priority and status management',
      'Light and dark themes',
    ],
    demo: 'https://supportflow-ticket-management-system.netlify.app/app',
    visual: 'supportflow',
  },
] as const satisfies readonly Project[]

export const skillFilters = ['All', 'Languages', 'Backend', 'Frontend', 'Database', 'Tools'] as const

export type SkillFilter = (typeof skillFilters)[number]

export const skillGroups = [
  {
    id: 'languages',
    tab: 'Languages',
    label: 'Languages',
    items: ['Java', 'TypeScript', 'JavaScript', 'SQL', 'Python'],
  },
  {
    id: 'backend',
    tab: 'Backend',
    label: 'Backend',
    items: ['Spring Boot', 'Spring Security', 'Hibernate', 'JPA', 'Node.js', 'REST APIs', 'Microservices', 'WebSockets'],
  },
  {
    id: 'frontend',
    tab: 'Frontend',
    label: 'Frontend',
    items: ['React', 'Redux', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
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
    items: ['Git', 'Docker', 'Keycloak', 'SonarQube', 'Flutter', 'Jira', 'Cursor', 'Claude Code', 'GitHub Copilot'],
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
    text: 'REST APIs, Spring Boot services, microservices, and database-driven applications.',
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
    text: 'Spring Boot services with Hibernate / JPA, including microservices and WebSockets.',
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
  'WebSockets',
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
    text: 'Working across analytics, AI platforms, full-stack applications, dashboards, and microservices backends',
  },
] as const satisfies readonly TimelineItem[]

export const footer = {
  copyright: '© 2026 Aditi Goyal. All rights reserved.',
  builtWith: 'Built with React + TypeScript',
}
