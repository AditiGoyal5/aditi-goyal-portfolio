import type { Certification } from '../types/portfolio.ts'
import { Button } from './Button.tsx'

export function CertificationCard({ certification }: { certification: Certification }) {
  return (
    <article className="flex h-full flex-col justify-between gap-8 rounded-xl border border-line bg-card p-6 sm:p-7">
      <div>
        <p className="font-mono text-[11px] tracking-[0.16em] text-faint uppercase">Certificate</p>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-pretty text-ink">{certification.title}</h3>
        <p className="mt-2 text-sm text-muted">{certification.provider}</p>
      </div>
      <div>
        <Button href={certification.url} variant="secondary" external label={`Verify certificate: ${certification.title}`}>
          Verify Certificate
        </Button>
      </div>
    </article>
  )
}
