import { personal } from '../data/portfolio.ts'
import { containerClass, sectionClass } from '../lib/layout.ts'
import { Button } from '../components/Button.tsx'
import { Reveal } from '../components/Reveal.tsx'

export function Resume() {
  return (
    <section aria-labelledby="resume-heading" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <div className="rounded-xl border border-line bg-card px-6 py-8 sm:px-10 sm:py-12">
            <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">Resume</p>
            <h2 id="resume-heading" className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Want the complete picture?
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted">
              Explore my experience, projects, and technical background in detail.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={personal.resumePath} download className="w-full sm:w-auto">
                Download Resume
              </Button>
              <Button
                href={personal.resumePath}
                variant="secondary"
                external
                label="View resume PDF"
                className="w-full sm:w-auto"
              >
                View Resume
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
