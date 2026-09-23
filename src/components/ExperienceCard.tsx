import { ChevronDown } from 'lucide-react'
import { useId, useState } from 'react'
import type { ExperienceProject } from '../types/portfolio.ts'
import { cn } from '../lib/layout.ts'

export function ExperienceCard({ project }: { project: ExperienceProject }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <article className="rounded-xl border border-line bg-card">
      <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5">
        <div className="min-w-0">
          <h4 className="text-base font-semibold tracking-tight text-ink">{project.name}</h4>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{project.summary}</p>
        </div>
        <button
          type="button"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 self-start rounded-lg border border-line px-3 text-sm text-ink transition-colors hover:border-line-strong hover:bg-raised"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Hide details' : 'View details'}
          <ChevronDown className={cn('size-4 transition-transform', open && 'rotate-180')} aria-hidden="true" />
        </button>
      </div>
      <div className={cn('grid transition-[grid-template-rows] duration-300 ease-out', open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]')}>
        <div id={panelId} className="min-h-0 overflow-hidden" inert={!open} aria-hidden={!open}>
          <ul className="space-y-2.5 border-t border-line px-4 py-4 sm:px-5">
            {project.details.map((detail) => (
              <li key={detail} className="relative pl-4 text-sm leading-relaxed text-muted">
                <span aria-hidden="true" className="absolute top-2 left-0 size-1 rounded-full bg-accent" />
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  )
}
