import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

const styles = {
  solid: 'bg-plum text-cream hover:bg-plum/85 dark:bg-violet dark:text-plum dark:hover:bg-violet/85',
  outline: 'border-[1.5px] border-current text-ink hover:bg-ink hover:text-page',
  /** For use on the always-dark bands. */
  peach: 'bg-peach text-plum hover:bg-peach/85',
}
export const buttonClass = (variant: keyof typeof styles = 'solid') =>
  `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors ${styles[variant]}`

interface Props {
  to: string
  variant?: keyof typeof styles
  className?: string
  label?: string
  children: ReactNode
}

/** Internal paths use the router. Anything with a protocol opens safely in a new tab. */
export function ButtonLink({ to, variant, className = '', label, children }: Props) {
  const cls = `${buttonClass(variant)} ${className}`
  return to.startsWith('/') ? (
    <Link to={to} className={cls} aria-label={label}>{children}</Link>
  ) : (
    <a href={to} className={cls} aria-label={label} target="_blank" rel="noopener noreferrer">{children}</a>
  )
}
