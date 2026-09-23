export const containerClass = 'mx-auto w-full min-w-0 max-w-6xl px-5 sm:px-8'

export const sectionClass = 'scroll-mt-24 border-t border-line py-20 sm:py-28'

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}
