import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { buttonClass } from '../components/Button'
import { GithubIcon } from '../components/icons'
import { Reveal } from '../components/Reveal'
import { Screenshot } from '../components/Screenshot'
import { findProject, projects } from '../data/projects'
import { tones } from '../lib/tones'
import { NotFound } from './NotFound'

export function CaseStudy() {
  const p = findProject(useParams().slug)
  if (!p) return <NotFound />
  const next = projects[(projects.indexOf(p) + 1) % projects.length]!
  const [cover, ...rest] = p.shots

  return (
    <article>
      <header className={`text-plum ${tones[p.tone]}`}>
        <div className="wrap pt-8">
          <Link to="/#work" className="inline-flex min-h-11 items-center gap-2 font-semibold underline-offset-4 hover:underline"><ArrowLeft className="size-4" aria-hidden /> All projects</Link>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="font-medium">{p.category} · {p.kind}</p>
              <h1 className="mt-3 text-[clamp(2.6rem,7vw,5.25rem)] leading-none font-bold">{p.name}</h1>
            </div>
            <div>
              <p className="text-xl leading-relaxed">{p.summary}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-plum px-6 font-semibold text-cream hover:bg-plum/85">Open live demo <ArrowUpRight className="size-5" aria-hidden /></a>
                <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-plum px-5 font-semibold hover:bg-plum hover:text-cream"><GithubIcon className="size-5" /> GitHub</a>
              </div>
            </div>
          </div>
          <Screenshot shot={cover} eager sizes="(min-width: 1280px) 1184px, 92vw" className="mt-12 h-auto w-full rounded-t-3xl shadow-[0_-8px_48px_#17152533]" />
        </div>
      </header>

      <div className="wrap section grid gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="grid gap-12">
          <section>
            <h2 className="text-3xl md:text-4xl">The problem</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-soft">{p.problem}</p>
          </section>
          <section>
            <h2 className="text-3xl md:text-4xl">What I built</h2>
            <p className="mt-4 max-w-prose text-lg leading-relaxed text-soft">{p.solution}</p>
            <ul className="mt-7 border-t-[1.5px] border-ink">
              {p.features.map((f) => <li key={f} className="flex gap-3 border-b border-line py-3.5 text-lg"><Check className="mt-1 size-5 shrink-0" aria-hidden />{f}</li>)}
            </ul>
          </section>
        </div>
        <aside className="grid content-start gap-10">
          <section>
            <h2 className="text-2xl">Technologies</h2>
            <ul className="mt-4 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full border-[1.5px] border-line px-4 py-1.5 font-medium">{t}</li>)}</ul>
          </section>
          <section className="rounded-3xl bg-card p-6">
            <h2 className="text-2xl">About the demo</h2>
            <p className="mt-3 leading-relaxed text-soft">{p.demoNote}</p>
          </section>
        </aside>
      </div>

      <section aria-label="Screenshots" className="wrap grid items-start gap-6 pb-20 md:grid-cols-6">
        {rest.map((s, i) => (
          <Reveal key={s.file} className={i === 0 ? (p.mobile ? 'md:col-span-4' : 'md:col-span-6') : 'md:col-span-3'}>
            <a href={`/projects/${s.file}-1440.webp`} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size image: ${s.alt}`} className="block">
              <Screenshot shot={s} className="h-auto w-full rounded-3xl border border-line" />
            </a>
          </Reveal>
        ))}
        {p.mobile && (
          <Reveal className="mx-auto w-full max-w-[17rem] md:col-span-2 md:col-start-5 md:row-start-1">
            <Screenshot shot={p.mobile} mobile sizes="272px" className="aspect-[9/16] w-full rounded-[2rem] border-4 border-ink object-cover object-top" />
          </Reveal>
        )}
      </section>

      <section className="bg-band text-cream">
        <div className="wrap flex flex-wrap items-center justify-between gap-10 py-16">
          <div>
            <h2 className="title max-w-[16ch]">Need something like this?</h2>
            <Link to="/#contact" className={`${buttonClass('peach')} mt-7`}>Start a Project</Link>
          </div>
          <Link to={`/work/${next.slug}`} className="group">
            <span className="block text-cream/80">Next project</span>
            <span className="mt-1 flex items-center gap-3 font-display text-3xl font-semibold underline-offset-8 group-hover:underline">{next.name} <ArrowRight className="size-7" aria-hidden /></span>
          </Link>
        </div>
      </section>
    </article>
  )
}
