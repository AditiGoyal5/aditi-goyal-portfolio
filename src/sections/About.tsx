import { Cpu, Layers, LineChart, Server } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { aboutCards, aboutIntro, education, personal } from '../data/portfolio.ts'
import { containerClass, sectionClass } from '../lib/layout.ts'
import { Reveal } from '../components/Reveal.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

const icons: readonly LucideIcon[] = [Server, LineChart, Cpu, Layers]

const educationFacts = [
  { label: 'Degree', value: education.degree },
  { label: 'School', value: education.school },
  { label: 'Years', value: education.period },
  { label: 'CGPA', value: education.cgpa },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            title="About Me"
            titleId="about-heading"
            description={personal.tagline}
          />
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-pretty text-muted">{aboutIntro}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {aboutCards.map((card, index) => {
            const Icon = icons[index] ?? Server
            return (
              <Reveal key={card.title} delay={index * 0.06} className="h-full">
                <article className="h-full rounded-xl border border-line bg-card p-5 transition-colors hover:border-line-strong sm:p-6">
                  <div className="grid size-9 place-items-center rounded-md border border-line text-accent">
                    <Icon className="size-4" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{card.text}</p>
                </article>
              </Reveal>
            )
          })}
        </div>

        <Reveal>
          <div className="mt-4 rounded-xl border border-line bg-card">
            <h3 className="border-b border-line px-5 py-4 text-sm font-semibold tracking-tight text-ink sm:px-6">
              Education
            </h3>
            <dl className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
              {educationFacts.map((fact) => (
                <div key={fact.label} className="bg-card px-5 py-4 sm:px-6">
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-faint uppercase">{fact.label}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
