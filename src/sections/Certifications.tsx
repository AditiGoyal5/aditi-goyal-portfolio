import { certifications } from '../data/portfolio.ts'
import { containerClass, sectionClass } from '../lib/layout.ts'
import { CertificationCard } from '../components/CertificationCard.tsx'
import { Reveal } from '../components/Reveal.tsx'
import { SectionHeading } from '../components/SectionHeading.tsx'

export function Certifications() {
  return (
    <section id="certifications" aria-labelledby="certifications-heading" className={sectionClass}>
      <div className={containerClass}>
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Credentials"
            title="Certifications & Achievements"
            titleId="certifications-heading"
          />
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {certifications.map((certification, index) => (
            <Reveal key={certification.url} delay={index * 0.06}>
              <CertificationCard certification={certification} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
