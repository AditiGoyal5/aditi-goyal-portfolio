import { footer, personal } from '../data/portfolio.ts'
import { containerClass } from '../lib/layout.ts'
import { SocialLinks } from './SocialLinks.tsx'

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className={`${containerClass} flex flex-col gap-8 py-12 sm:flex-row sm:items-end sm:justify-between`}>
        <div>
          <p className="text-base font-semibold tracking-tight text-ink">{personal.name}</p>
          <p className="mt-1 text-sm text-muted">{personal.title}</p>
        </div>
        <SocialLinks />
      </div>
      <div className={`${containerClass} flex flex-col gap-2 border-t border-line py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between`}>
        <p>{footer.copyright}</p>
        <p>{footer.builtWith}</p>
      </div>
    </footer>
  )
}
