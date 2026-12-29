import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { whatsappUrl } from '../data/site'
import { WhatsappIcon } from './icons'

export function FloatingActions() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 900)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const base = 'grid size-13 place-items-center rounded-full border-2 border-plum text-plum shadow-lg transition-transform hover:-translate-y-0.5'
  return (
    <aside aria-label="Quick actions" className="fixed right-4 bottom-4 z-30 grid gap-2.5 md:right-6 md:bottom-6">
      {scrolled && (
        <button type="button" aria-label="Back to top" className={`${base} bg-cream`} onClick={() => window.scrollTo({ top: 0 })}>
          <ArrowUp className="size-5" aria-hidden />
        </button>
      )}
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`${base} bg-mint`}>
        <WhatsappIcon className="size-6" />
      </a>
    </aside>
  )
}
