import { timeline } from '../data/portfolio.ts'
import { containerClass, sectionClass } from '../lib/layout.ts'
import { Reveal } from '../components/Reveal.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Timeline() {
  return (
    <section id="timeline" aria-labelledby="timeline-heading" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading index="08" eyebrow="Path" title="Career Timeline" titleId="timeline-heading" />
        </Reveal>
        <ol className="mt-10 border-t border-line">
          {timeline.map((item, index) => (
            <li key={item.id} className="border-b border-line">
              <Reveal delay={index * 0.04}>
                <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-6">
                  <p className="font-mono text-sm text-accent">{item.year}</p>
                  <p className="text-sm leading-relaxed text-ink sm:text-base">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
