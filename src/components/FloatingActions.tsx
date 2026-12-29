import { ArrowUp } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { whatsappUrl } from '../data/site'
import { WhatsappIcon } from './icons'

/** Height of the corner the buttons occupy, measured from the bottom of the screen. */
const CORNER = 150

export function FloatingActions() {
  const [view, setView] = useState({ scrolled: false, wantsTop: false, overForm: false })
  const lastY = useRef(0)

  useEffect(() => {
    const update = () => {
      const y = window.scrollY
      const form = document.querySelector('#contact form')?.getBoundingClientRect()
      const next = {
        scrolled: y > 900,
        // Phones have little room, so "back to top" waits until someone scrolls up or reaches the end.
        wantsTop: y < lastY.current || y + window.innerHeight > document.documentElement.scrollHeight - 120,
        overForm: !!form && form.top < window.innerHeight && form.bottom > window.innerHeight - CORNER,
      }
      lastY.current = y
      setView((v) => (v.scrolled === next.scrolled && v.wantsTop === next.wantsTop && v.overForm === next.overForm ? v : next))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const base = 'size-12 place-items-center rounded-full border-2 border-plum text-plum shadow-lg transition-transform hover:-translate-y-0.5 md:size-13'
  return (
    <aside aria-label="Quick actions" className={`fixed right-3 bottom-3 z-30 gap-2.5 md:right-6 md:bottom-6 ${view.overForm ? 'hidden xl:grid' : 'grid'}`}>
      {view.scrolled && (
        <button type="button" aria-label="Back to top" className={`${base} bg-cream ${view.wantsTop ? 'grid' : 'hidden md:grid'}`} onClick={() => window.scrollTo({ top: 0 })}>
          <ArrowUp className="size-5" aria-hidden />
        </button>
      )}
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`${base} grid bg-mint`}>
        <WhatsappIcon className="size-6" />
      </a>
    </aside>
  )
}
