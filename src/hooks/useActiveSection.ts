import { useEffect, useState } from 'react'
import { sectionOrder } from '../data/portfolio.ts'

export function useActiveSection() {
  const [active, setActive] = useState<string>(sectionOrder[0])

  useEffect(() => {
    let frame = 0

    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) {
        setActive('contact')
        return
      }

      const marker = window.scrollY + Math.max(120, window.innerHeight * 0.35)
      let current: string = sectionOrder[0]
      for (const id of sectionOrder) {
        const element = document.getElementById(id)
        if (!element) continue
        const top = element.getBoundingClientRect().top + window.scrollY
        if (top <= marker) current = id
      }
      setActive(current)
    }

    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return active
}
