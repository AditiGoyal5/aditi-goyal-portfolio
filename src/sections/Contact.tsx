import { personal } from '../data/portfolio.ts'
import { containerClass, sectionClass } from '../lib/layout.ts'
import { Button } from '../components/Button.tsx'
import { Reveal } from '../components/Reveal.tsx'

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <p className="font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
            <span className="mr-3">09</span>
            Contact
          </p>
          <h2
            id="contact-heading"
            className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl"
          >
            Let&apos;s build something useful.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            Interested in working together, discussing an opportunity, or talking about software engineering?
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={`mailto:${personal.email}`} className="w-full sm:w-auto" label="Email Aditi Goyal">
              Email Me
            </Button>
            <Button href={personal.linkedin} variant="secondary" external className="w-full sm:w-auto" label="Aditi Goyal on LinkedIn">
              LinkedIn
            </Button>
            <Button href={personal.github} variant="secondary" external className="w-full sm:w-auto" label="Aditi Goyal on GitHub">
              GitHub
            </Button>
          </div>
          <p className="mt-6">
            <a
              href={`mailto:${personal.email}`}
              className="font-mono text-sm text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {personal.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
