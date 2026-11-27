import { motion, useReducedMotion } from 'framer-motion'
import type { Project } from '../types/portfolio.ts'
import { cn } from '../lib/layout.ts'
import { Button } from './Button.tsx'
import { SkillBadge } from './SkillBadge.tsx'

function NutriTrackPreview() {
  const meals = ['Breakfast', 'Lunch', 'Dinner']
  return (
    <div className="flex h-full min-h-[280px] flex-col bg-raised p-4 sm:p-6" aria-hidden="true">
      <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Interface preview</p>
      <div className="mt-3 flex flex-1 flex-col overflow-hidden rounded-lg border border-line bg-card">
        <div className="flex items-center justify-between border-b border-line px-3 py-2">
          <span className="text-xs font-medium text-ink">NutriTrack</span>
          <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[10px] text-accent">Photo analysis</span>
        </div>
        <div className="grid flex-1 grid-cols-[88px_1fr]">
          <div className="space-y-1 border-r border-line p-2">
            {['Plan', 'Track', 'Admin'].map((item, index) => (
              <div
                key={item}
                className={cn(
                  'rounded-md px-2 py-1.5 text-[11px]',
                  index === 0 ? 'bg-accent-soft text-ink' : 'text-faint',
                )}
              >
                {item}
              </div>
            ))}
          </div>
          <div className="space-y-2 p-3">
            <p className="text-xs font-medium text-ink">Meal plan</p>
            {meals.map((meal) => (
              <div key={meal} className="flex items-center gap-2 rounded-md border border-line px-2 py-2">
                <span className="size-7 shrink-0 rounded bg-accent-soft" />
                <span className="text-[11px] text-muted">{meal}</span>
              </div>
            ))}
            <div className="pt-1">
              <div className="mb-1 flex justify-between text-[10px] text-faint">
                <span>Progress</span>
                <span>Subscription</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-line">
                <div className="h-full w-2/3 bg-accent" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function SupportFlowPreview() {
  const columns = [
    { title: 'Queue', tickets: ['Ticket', 'Priority'] },
    { title: 'Assigned', tickets: ['Assignee'] },
    { title: 'Status', tickets: ['Comment'] },
  ]
  return (
    <div className="flex h-full min-h-[280px] flex-col bg-raised p-4 sm:p-6" aria-hidden="true">
      <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Interface preview</p>
      <div className="mt-3 flex flex-1 flex-col overflow-hidden rounded-lg border border-line bg-card">
        <div className="flex items-center justify-between border-b border-line px-3 py-2">
          <span className="text-xs font-medium text-ink">SupportFlow</span>
          <div className="flex gap-1">
            <span className="rounded-md bg-accent-soft px-2 py-0.5 text-[10px] text-ink">Board</span>
            <span className="rounded-md px-2 py-0.5 text-[10px] text-faint">List</span>
          </div>
        </div>
        <div className="grid flex-1 grid-cols-3 gap-2 p-3">
          {columns.map((column) => (
            <div key={column.title} className="min-w-0">
              <p className="text-[10px] font-medium text-ink">{column.title}</p>
              <ul className="mt-2 space-y-1.5">
                {column.tickets.map((ticket) => (
                  <li key={ticket} className="truncate rounded-md border border-line px-1.5 py-1.5 text-[10px] text-muted">
                    {ticket}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="border-t border-line px-3 py-2 font-mono text-[10px] text-faint">JWT · PostgreSQL</p>
      </div>
    </div>
  )
}

function TripWisePreview() {
  const stops = [
    { label: 'Stay', width: 'w-4/5' },
    { label: 'Transit', width: 'w-3/5' },
    { label: 'Activities', width: 'w-2/5' },
  ]
  return (
    <div className="flex h-full min-h-[280px] flex-col bg-raised p-4 sm:p-6" aria-hidden="true">
      <p className="font-mono text-[10px] tracking-[0.16em] text-faint uppercase">Interface preview</p>
      <div className="mt-3 flex flex-1 flex-col overflow-hidden rounded-lg border border-line bg-card">
        <div className="border-b border-line px-3 py-2 text-xs font-medium text-ink">TripWise</div>
        <div className="grid flex-1 gap-4 p-3 sm:grid-cols-2">
          <div>
            <p className="text-[11px] font-medium text-ink">Itinerary</p>
            <ul className="mt-2 space-y-2">
              {stops.map((stop) => (
                <li key={stop.label} className="rounded-md border border-line px-2 py-2 text-[11px] text-muted">
                  {stop.label}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[11px] font-medium text-ink">Budget</p>
            <ul className="mt-3 space-y-3">
              {stops.map((stop) => (
                <li key={stop.label}>
                  <div className="h-1.5 overflow-hidden rounded-full bg-line">
                    <div className={cn('h-full bg-accent', stop.width)} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[10px] text-faint">REST · PostgreSQL</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProjectCard({ project, reverse = false }: { project: Project; reverse?: boolean }) {
  const reduce = useReducedMotion()

  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ duration: 0.22 }}
      className="group overflow-hidden rounded-xl border border-line bg-card hover:border-line-strong hover:shadow-[var(--shadow)]"
    >
      <div className="grid lg:grid-cols-2">
        <div className={cn('border-b border-line lg:border-b-0', reverse ? 'lg:order-2 lg:border-l' : 'lg:border-r')}>
          {project.visual === 'nutritrack' ? (
            <NutriTrackPreview />
          ) : project.visual === 'tripwise' ? (
            <TripWisePreview />
          ) : (
            <SupportFlowPreview />
          )}
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <p className="text-sm text-accent">{project.subtitle}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-ink">{project.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">{project.description}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology}>
                <SkillBadge>{technology}</SkillBadge>
              </li>
            ))}
          </ul>
          <ul className="mt-5 grid gap-2 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="relative pl-4 text-sm text-muted">
                <span aria-hidden="true" className="absolute top-2 left-0 size-1 rounded-full bg-accent" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            {project.github ? (
              <Button href={project.github} external label={`${project.title} on GitHub`}>
                GitHub
              </Button>
            ) : null}
            {project.demo ? (
              <Button href={project.demo} variant="secondary" external label={`${project.title} demo`}>
                Demo
              </Button>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  )
}
