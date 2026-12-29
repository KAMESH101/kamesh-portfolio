import { Mail } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { ContactForm } from '../components/ContactForm'
import { GithubIcon, WhatsappIcon } from '../components/icons'
import { websiteTypes } from '../data/services'
import { site, whatsappUrl } from '../data/site'

const row = 'flex min-h-14 items-center gap-3.5 border-b border-plum/40 py-3 text-lg font-medium underline-offset-4 hover:underline'

export function Contact() {
  const { state, key } = useLocation()
  const wanted: unknown = state?.type
  const presetType = websiteTypes.find((t) => t === wanted)
  return (
    <section id="contact" className="section bg-violet text-plum">
      <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <h2 className="title">Have an idea? Let’s build something great.</h2>
          <p className="mt-5 max-w-prose text-lg">Tell me about your business and what you’d like the website to do. A few lines are enough to start.</p>
          <div className="mt-8 border-t-[1.5px] border-plum">
            <a className={row} href={`mailto:${site.email}`}><Mail className="size-6 shrink-0" aria-hidden /><span className="min-w-0 break-words">{site.email}</span></a>
            <a className={row} href={whatsappUrl()} target="_blank" rel="noopener noreferrer"><WhatsappIcon className="size-6 shrink-0" />{site.whatsappDisplay}</a>
            <a className={row} href={site.github} target="_blank" rel="noopener noreferrer"><GithubIcon className="size-6 shrink-0" />{site.github.replace('https://', '')}</a>
          </div>
        </div>
        <div className="relative rounded-[2rem] bg-card p-6 text-ink shadow-[0_24px_60px_#17152533] md:p-10">
          {/* Remounting applies the service picked from an Enquire link. */}
          <ContactForm key={presetType ? key : 'form'} presetType={presetType} />
        </div>
      </div>
    </section>
  )
}
