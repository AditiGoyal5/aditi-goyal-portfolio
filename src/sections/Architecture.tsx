import { ArrowDown, ArrowRight } from 'lucide-react'
import { architectureSteps, architectureTechnologies } from '../data/portfolio.ts'
import { containerClass, sectionClass } from '../lib/layout.ts'
import { Reveal } from '../components/Reveal.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'
import { SkillBadge } from '../components/SkillBadge.tsx'

export function Architecture() {
  return (
    <section id="architecture" aria-labelledby="architecture-heading" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            index="07"
            eyebrow="Engineering"
            title="How I Build"
            titleId="architecture-heading"
            description="A portfolio-level view of the stack I work with. This is not a claim about the architecture of every project."
          />
        </Reveal>

        <ol className="mt-10 grid gap-3 lg:grid-cols-4 lg:gap-4">
          {architectureSteps.map((step, index) => (
            <li key={step.title} className="relative">
              <div className="h-full rounded-xl border border-line bg-card p-5">
                <p className="font-mono text-xs text-accent">0{index + 1}</p>
                <h3 className="mt-3 text-base font-semibold tracking-tight text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </div>
              {index < architectureSteps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="mt-3 flex justify-center text-faint lg:absolute lg:top-1/2 lg:right-0 lg:mt-0 lg:translate-x-1/2 lg:-translate-y-1/2"
                >
                  <ArrowDown className="size-4 lg:hidden" />
                  <ArrowRight className="hidden size-4 lg:block" />
                </span>
              ) : null}
            </li>
          ))}
        </ol>

        <ul className="mt-6 flex flex-wrap gap-2">
          {architectureTechnologies.map((technology) => (
            <li key={technology}>
              <SkillBadge>{technology}</SkillBadge>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
