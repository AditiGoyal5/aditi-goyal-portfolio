import { useRef, useState } from 'react'
import { skillFilters, skillGroups, type SkillFilter } from '../data/portfolio.ts'
import { cn, containerClass, sectionClass } from '../lib/layout.ts'
import { Reveal } from '../components/Reveal.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'
import { SkillBadge } from '../components/SkillBadge.tsx'

export function Skills() {
  const [filter, setFilter] = useState<SkillFilter>('All')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const visible = filter === 'All' ? skillGroups : skillGroups.filter((group) => group.tab === filter)

  function focusFilter(index: number) {
    const next = (index + skillFilters.length) % skillFilters.length
    const value = skillFilters[next]
    if (!value) return
    setFilter(value)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="skills" aria-labelledby="skills-heading" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            index="05"
            eyebrow="Skills"
            title="Technical Skills"
            titleId="skills-heading"
            description="Technologies used across backend services, interfaces, data, and product engineering."
          />
        </Reveal>

        <div role="tablist" aria-label="Skill categories" className="mt-8 flex flex-wrap gap-2">
          {skillFilters.map((item, index) => {
            const selected = filter === item
            return (
              <button
                key={item}
                ref={(node) => {
                  tabRefs.current[index] = node
                }}
                type="button"
                role="tab"
                id={`skill-tab-${item}`}
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                className={cn(
                  'min-h-11 rounded-lg border px-3 text-sm transition-colors',
                  selected
                    ? 'border-accent bg-accent-soft text-ink'
                    : 'border-line text-muted hover:border-line-strong hover:text-ink',
                )}
                onClick={() => setFilter(item)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowRight') {
                    event.preventDefault()
                    focusFilter(index + 1)
                  }
                  if (event.key === 'ArrowLeft') {
                    event.preventDefault()
                    focusFilter(index - 1)
                  }
                }}
              >
                {item}
              </button>
            )
          })}
        </div>

        <div role="tabpanel" aria-labelledby={`skill-tab-${filter}`} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((group) => (
            <article key={group.id} className="rounded-xl border border-line bg-card p-5">
              <h3 className="text-sm font-semibold tracking-tight text-ink">{group.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <SkillBadge>{item}</SkillBadge>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
