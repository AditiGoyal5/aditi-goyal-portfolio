import { useId, useState } from 'react'
import { cn } from '../lib/layout.ts'

type Tone = 'kw' | 'plain' | 'mute'

type Token = {
  v: string
  t?: Tone
}

const tabs = [
  {
    id: 'java',
    file: 'MetricsController.java',
    lines: [
      [{ v: '@RestController', t: 'kw' }],
      [{ v: '@RequestMapping', t: 'kw' }, { v: '(' }, { v: '"/api/metrics"', t: 'plain' }, { v: ')' }],
      [{ v: 'class ', t: 'mute' }, { v: 'MetricsController' }],
      [{ v: '' }],
      [{ v: '  @GetMapping', t: 'kw' }],
      [{ v: '  List<Kpi> list(Filter filter) {' }],
      [{ v: '    return service.query(filter);', t: 'plain' }],
      [{ v: '  }', t: 'mute' }],
    ] as Token[][],
  },
  {
    id: 'tsx',
    file: 'Dashboard.tsx',
    lines: [
      [{ v: 'export function ', t: 'mute' }, { v: 'Dashboard', t: 'kw' }, { v: '() {' }],
      [{ v: '  const data = useMetrics();', t: 'plain' }],
      [{ v: '' }],
      [{ v: '  return (', t: 'mute' }],
      [{ v: '    <KpiGrid items={data.kpis} />' }],
      [{ v: '  );', t: 'mute' }],
      [{ v: '}', t: 'mute' }],
    ] as Token[][],
  },
  {
    id: 'sql',
    file: 'metrics.sql',
    lines: [
      [{ v: 'select ', t: 'kw' }, { v: 'period,' }],
      [{ v: '       ticket_count,' }],
      [{ v: '       story_points' }],
      [{ v: 'from ', t: 'kw' }, { v: 'sprint_metrics' }],
      [{ v: 'where ', t: 'kw' }, { v: 'team = :team;' }],
    ] as Token[][],
  },
]

const toneClass: Record<Tone, string> = {
  kw: 'text-accent',
  plain: 'text-ink',
  mute: 'text-faint',
}

export function HeroVisual() {
  const [active, setActive] = useState(0)
  const baseId = useId()
  const current = tabs[active] ?? tabs[0]

  function move(next: number) {
    const index = (next + tabs.length) % tabs.length
    setActive(index)
    document.getElementById(`${baseId}-tab-${index}`)?.focus()
  }

  return (
    <div className="max-w-full min-w-0 overflow-hidden rounded-xl border border-line bg-card shadow-[var(--shadow)]">
      <div className="flex items-center gap-3 border-b border-line px-3 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
        </div>
        <div role="tablist" aria-label="Illustrative stack files" className="flex min-w-0 gap-1 overflow-x-auto">
          {tabs.map((tab, index) => {
            const selected = index === active
            return (
              <button
                key={tab.id}
                id={`${baseId}-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${baseId}-panel`}
                tabIndex={selected ? 0 : -1}
                className={cn(
                  'shrink-0 rounded-md px-2 py-1 font-mono text-[11px] transition-colors',
                  selected ? 'bg-accent-soft text-ink' : 'text-faint hover:text-muted',
                )}
                onClick={() => setActive(index)}
                onKeyDown={(event) => {
                  if (event.key === 'ArrowRight') {
                    event.preventDefault()
                    move(index + 1)
                  }
                  if (event.key === 'ArrowLeft') {
                    event.preventDefault()
                    move(index - 1)
                  }
                }}
              >
                {tab.file}
              </button>
            )
          })}
        </div>
      </div>

      <div
        id={`${baseId}-panel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-tab-${active}`}
        className="code-fade min-h-[248px] overflow-x-auto px-4 py-4 sm:px-5"
        key={current.id}
      >
        <div className="font-mono text-[12.5px] leading-6">
          {current.lines.map((line, lineIndex) => (
            <div key={`${current.id}-${lineIndex}`} className="whitespace-pre">
              {line.length === 0 ? '\u00a0' : null}
              {line.map((token, tokenIndex) => (
                <span key={`${lineIndex}-${tokenIndex}`} className={toneClass[token.t ?? 'plain']}>
                  {token.v}
                </span>
              ))}
              {lineIndex === current.lines.length - 1 ? <span className="caret" aria-hidden="true" /> : null}
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-line px-4 py-2.5 font-mono text-[10px] tracking-wide text-faint uppercase">
        <span>Illustrative stack preview</span>
        <span className="hidden sm:inline">React · Spring Boot · PostgreSQL</span>
      </div>
    </div>
  )
}
