import { projects } from '../data/portfolio.ts'
import { containerClass, sectionClass } from '../lib/layout.ts'
import { ProjectCard } from '../components/ProjectCard.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Projects"
            title="Featured Projects"
            titleId="projects-heading"
            description="Selected work across AI-assisted products and full-stack applications."
          />
        </Reveal>
        <div className="mt-10 space-y-6">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.08}>
              <ProjectCard project={project} reverse={index % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
