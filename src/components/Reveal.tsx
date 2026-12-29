import { m } from 'framer-motion'
import type { ReactNode } from 'react'

/** Fades content up the first time it scrolls into view. MotionConfig handles reduced motion. */
export const Reveal = ({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) => (
  <m.div
    data-reveal
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -8% 0px' }}
    transition={{ duration: 0.5, delay, ease: 'easeOut' }}
  >
    {children}
  </m.div>
)
