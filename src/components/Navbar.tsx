import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { navItems, personal } from '../data/portfolio.ts'
import { useActiveSection } from '../hooks/useActiveSection.ts'
import { cn, containerClass } from '../lib/layout.ts'

function getTheme(): 'dark' | 'light' {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'
}

export function Navbar() {
  const active = useActiveSection()
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>(getTheme)
  const menuId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    firstLinkRef.current?.focus()
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    document.documentElement.dataset.theme = next
    localStorage.setItem('theme', next)
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', next === 'light' ? '#f6f6f7' : '#0b0c0f')
  }

  const menu = (
    <ul className="flex flex-col px-5 py-2 lg:hidden">
      {navItems.map((item, index) => (
        <li key={item.id}>
          <a
            ref={index === 0 ? firstLinkRef : undefined}
            href={item.href}
            aria-current={active === item.id ? 'true' : undefined}
            className={cn(
              'block rounded-md py-3 text-base text-muted hover:text-ink',
              active === item.id && 'text-ink',
            )}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  )

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b transition-colors',
        scrolled || open
          ? 'border-line bg-bg/90 backdrop-blur-md'
          : 'border-transparent bg-bg/55 backdrop-blur-sm',
      )}
    >
      <div className={cn(containerClass, 'flex h-16 items-center justify-between gap-4')}>
        <a href="#home" className="flex min-w-0 items-center gap-2.5 rounded-md">
          <span className="grid size-8 shrink-0 place-items-center rounded-md border border-line font-mono text-[11px] text-accent">
            AG
          </span>
          <span className="truncate text-sm font-semibold tracking-tight text-ink sm:text-base">
            {personal.name}
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = active === item.id
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative rounded-md px-2.5 py-2 text-sm text-muted transition-colors hover:text-ink',
                      isActive && 'text-ink',
                    )}
                  >
                    {item.label}
                    {isActive ? (
                      <span aria-hidden="true" className="absolute inset-x-2.5 -bottom-0.5 h-px bg-accent" />
                    ) : null}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={toggleTheme}
            aria-pressed={theme === 'light'}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="inline-flex size-11 items-center justify-center rounded-lg text-muted transition-colors hover:bg-raised hover:text-ink"
          >
            {theme === 'dark' ? <Sun className="size-4" aria-hidden="true" /> : <Moon className="size-4" aria-hidden="true" />}
          </button>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-lg text-ink lg:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={menuId}>
        {reduce ? (
          open ? menu : null
        ) : (
          <AnimatePresence initial={false}>
            {open ? (
              <motion.div
                key="mobile-menu"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] as const }}
                className="overflow-hidden border-t border-line lg:hidden"
              >
                {menu}
              </motion.div>
            ) : null}
          </AnimatePresence>
        )}
      </div>
    </header>
  )
}
