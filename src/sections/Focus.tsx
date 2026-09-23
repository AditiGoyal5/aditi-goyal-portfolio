import { focusItems } from '../data/portfolio.ts'
import { containerClass, sectionClass } from '../lib/layout.ts'
import { Reveal } from '../components/Reveal.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Focus() {
  return (
    <section id="focus" aria-labelledby="focus-heading" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading index="06" eyebrow="Focus" title="What I Build" titleId="focus-heading" />
        </Reveal>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2">
          {focusItems.map((item, index) => (
            <li key={item.index}>
              <Reveal delay={index * 0.05} className="h-full">
                <article className="h-full rounded-xl border border-line bg-card p-6">
                  <p className="font-mono text-sm text-accent">{item.index}</p>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-ink">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
