import { personal } from '../data/portfolio.ts'
import { containerClass } from '../lib/layout.ts'
import { Button } from '../components/Button.tsx'
import { HeroVisual } from '../components/HeroVisual.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { SocialLinks } from '../components/SocialLinks.tsx'

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-heading" className="relative">
      <div className="hero-wash pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className={`${containerClass} relative grid grid-cols-1 items-center gap-12 py-16 sm:py-20 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-14 lg:py-24`}>
        <Reveal immediate className="min-w-0">
          <p className="font-mono text-[11px] tracking-[0.2em] text-accent uppercase">{personal.hero.label}</p>
          <h1
            id="hero-heading"
            className="mt-4 max-w-xl text-[2.15rem] leading-[1.12] font-semibold tracking-[-0.03em] text-balance text-ink sm:text-5xl sm:leading-[1.08]"
          >
            {personal.hero.heading}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted">{personal.hero.summary}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#projects" className="w-full sm:w-auto">
              View Projects
            </Button>
            <Button href="#experience" variant="secondary" className="w-full sm:w-auto">
              View Experience
            </Button>
            <Button href={personal.resumePath} variant="secondary" download className="w-full sm:w-auto">
              Download Resume
            </Button>
          </div>
          <SocialLinks className="mt-6" />
        </Reveal>
        <Reveal immediate delay={0.08} className="min-w-0">
          <HeroVisual />
        </Reveal>
      </div>
    </section>
  )
}
