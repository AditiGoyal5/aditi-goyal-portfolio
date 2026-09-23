import { experience } from '../data/portfolio.ts'
import { containerClass, sectionClass } from '../lib/layout.ts'
import { ExperienceCard } from '../components/ExperienceCard.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-heading" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title="Experience"
            titleId="experience-heading"
            description="Product engineering at BeeHyv Software Solutions, from internship through a full-time software developer role."
          />
        </Reveal>

        <ol className="mt-12">
          {experience.map((role, index) => (
            <li key={role.id} className="relative pb-12 pl-8 last:pb-0">
              <span aria-hidden="true" className="absolute top-1.5 left-0 size-2.5 rounded-full border border-accent bg-bg" />
              {index < experience.length - 1 ? (
                <span aria-hidden="true" className="absolute top-5 bottom-0 left-[4px] w-px bg-line" />
              ) : null}
              <Reveal delay={index * 0.05}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-xl font-semibold tracking-tight text-ink">{role.role}</h3>
                  <p className="font-mono text-xs text-accent">{role.period}</p>
                </div>
                <p className="mt-1 text-sm text-muted">{role.company}</p>
                <div className="mt-5 space-y-3">
                  {role.projects.map((project) => (
                    <ExperienceCard key={project.name} project={project} />
                  ))}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
