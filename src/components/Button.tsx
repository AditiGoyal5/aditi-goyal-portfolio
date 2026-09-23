import { ArrowUpRight, Download } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../lib/layout.ts'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  external?: boolean
  download?: boolean
  label?: string
  className?: string
}

export function Button({
  href,
  children,
  variant = 'primary',
  external = false,
  download = false,
  label,
  className,
}: ButtonProps) {
  return (
    <a
      href={href}
      aria-label={label}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors',
        variant === 'primary'
          ? 'bg-button text-on-button hover:bg-button-hover'
          : 'border border-line bg-transparent text-ink hover:border-line-strong hover:bg-raised',
        className,
      )}
      {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      {...(download ? { download: 'Aditi-Goyal-Resume.pdf' } : {})}
    >
      {download ? <Download className="size-4" aria-hidden="true" /> : null}
      {children}
      {external ? <ArrowUpRight className="size-4" aria-hidden="true" /> : null}
    </a>
  )
}
