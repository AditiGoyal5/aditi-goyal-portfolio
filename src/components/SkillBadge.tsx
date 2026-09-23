export function SkillBadge({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-raised px-2.5 py-1 font-mono text-[12px] leading-5 text-muted">
      {children}
    </span>
  )
}
