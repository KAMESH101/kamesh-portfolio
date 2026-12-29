import { ArrowRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from '../components/Reveal'
import { services } from '../data/services'

const shapes = ['rounded-br-full bg-violet', 'rounded-full bg-peach', 'rounded-tl-full bg-mint', 'rounded-tr-full bg-violet', 'rounded-full bg-mint', 'rounded-bl-full bg-peach', 'rounded-tl-full bg-violet']

export const Services = () => (
  <section id="services" className="section wrap">
    <div className="grid gap-5 lg:grid-cols-2 lg:items-end">
      <h2 className="title">What I can build for you</h2>
      <p className="max-w-prose text-lg text-soft">Pick the closest match. The scope is shaped around your business once we’ve talked.</p>
    </div>
    <ul className="mt-12 border-t-[1.5px] border-ink">
      {services.map((s, i) => (
        <li key={s.title} className="border-b border-line">
          <Reveal className="grid gap-x-8 gap-y-4 py-8 sm:grid-cols-[4.5rem_1fr] lg:grid-cols-[4.5rem_1.15fr_1fr_auto] lg:items-center">
            <span className={`grid size-16 place-items-center text-plum ${shapes[i]}`}><s.icon className="size-7" aria-hidden /></span>
            <div>
              <h3 className="text-2xl md:text-[1.75rem]">{s.title}</h3>
              <p className="mt-2 max-w-prose leading-relaxed text-soft">{s.description}</p>
            </div>
            <ul className="grid gap-2 sm:col-start-2 lg:col-start-auto">
              {s.benefits.map((b) => <li key={b} className="flex gap-2.5"><Check className="mt-0.5 size-5 shrink-0" aria-hidden />{b}</li>)}
            </ul>
            <Link to="/#contact" state={{ type: s.title }} aria-label={`Enquire about: ${s.title}`}
              className="inline-flex min-h-11 items-center gap-2 justify-self-start font-semibold underline decoration-violet decoration-[3px] underline-offset-8 hover:decoration-ink sm:col-start-2 lg:col-start-auto">
              Enquire <ArrowRight className="size-4" aria-hidden />
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
)
