type SectionHeadingProps = {
  index: string
  eyebrow: string
  title: string
  description?: string
  titleId?: string
}

export function SectionHeading({ index, eyebrow, title, description, titleId }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-faint uppercase">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
        {eyebrow}
      </p>
      <h2 id={titleId} className="mt-4 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
        {title}
      </h2>
      {description ? <p className="mt-4 text-base leading-relaxed text-pretty text-muted">{description}</p> : null}
    </div>
  )
}
