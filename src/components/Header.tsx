import { Menu, Moon, Sun, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { nav, site } from '../data/site'
import { ButtonLink } from './Button'
import { Logo } from './icons'

const iconButton = 'grid size-11 place-items-center rounded-full border-[1.5px] border-line transition-colors hover:border-current'

function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle('dark')
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      // The choice simply won't be remembered if storage is blocked.
    }
  }
  return (
    <button type="button" onClick={toggle} className={iconButton} aria-label="Switch between light and dark theme">
      <Moon className="size-5 dark:hidden" aria-hidden />
      <Sun className="hidden size-5 dark:block" aria-hidden />
    </button>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      menuButton.current?.focus()
    }
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onPointer)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onPointer)
    }
  }, [open])

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-line bg-page">
      <div className="wrap flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link to="/#home" onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-2.5 font-display text-xl font-bold" aria-label={`${site.name}, home`}>
          <Logo className="h-7" />
          {site.name}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="py-2 font-medium decoration-violet decoration-[3px] underline-offset-8 hover:underline">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <ButtonLink to="/#contact" className="max-lg:hidden">Let’s Talk</ButtonLink>
          <button ref={menuButton} type="button" className={`${iconButton} md:hidden`} aria-expanded={open} aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-line bg-page shadow-xl md:hidden">
        <ul className="wrap py-4">
          {nav.map((n) => (
            <li key={n.to} className="border-b border-line">
              <Link to={n.to} onClick={() => setOpen(false)} className="block py-4 font-display text-2xl font-semibold">{n.label}</Link>
            </li>
          ))}
          <li className="pt-5">
            <Link to="/#contact" onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-center rounded-full bg-violet font-semibold text-plum">Let’s Talk</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}
