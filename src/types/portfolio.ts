export type AboutCard = {
  title: string
  text: string
}

export type Education = {
  degree: string
  school: string
  period: string
  cgpa: string
}

export type ExperienceProject = {
  name: string
  summary: string
  details: readonly string[]
}

export type ExperienceRole = {
  id: string
  role: string
  company: string
  period: string
  projects: readonly ExperienceProject[]
}

export type ProjectVisual = 'nutritrack' | 'tripwise' | 'supportflow'

export type Project = {
  slug: string
  title: string
  subtitle: string
  description: string
  technologies: readonly string[]
  features: readonly string[]
  github?: string
  demo?: string
  visual: ProjectVisual
}

export type SkillGroup = {
  id: string
  tab: string
  label: string
  items: readonly string[]
}

export type Certification = {
  title: string
  provider: string
  url: string
}

export type FocusItem = {
  index: string
  title: string
  text: string
}

export type ArchitectureStep = {
  title: string
  text: string
}

export type TimelineItem = {
  id: string
  year: string
  text: string
}

export type NavItem = {
  id: string
  label: string
  href: string
}
