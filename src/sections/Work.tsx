import { AnimatePresence, m } from 'framer-motion'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../components/Button'
import { GithubIcon } from '../components/icons'
import { Screenshot } from '../components/Screenshot'
import { categories, projects, type Project } from '../data/projects'
import { tones } from '../lib/tones'

function ProjectCard({ project: p, wide }: { project: Project; wide: boolean }) {
  return (
    <m.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} className={wide ? 'md:col-span-2' : ''}>
      <article className={`flex h-full flex-col overflow-hidden rounded-[2rem] text-plum ${tones[p.tone]} ${wide ? 'lg:grid lg:grid-cols-[1.45fr_1fr] lg:items-center' : ''}`}>
        <Link to={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" className={`group block pt-6 pl-6 md:pt-8 md:pl-8 ${wide ? 'lg:pb-8' : ''}`}>
          <Screenshot shot={p.shots[0]} sizes={wide ? '(min-width: 1024px) 55vw, 100vw' : '(min-width: 768px) 45vw, 100vw'}
            className={`aspect-[16/10] w-full rounded-l-2xl object-cover object-left-top shadow-[0_12px_32px_#17152540] transition-transform duration-500 group-hover:-translate-x-1.5 ${wide ? 'lg:rounded-2xl' : ''}`} />
        </Link>
        <div className="flex grow flex-col p-6 md:p-8">
          <p className="text-sm font-medium">{p.category} · {p.kind}</p>
          <h3 className="mt-2 text-3xl md:text-4xl">{p.name}</h3>
          <p className="mt-3 leading-relaxed">{p.summary}</p>
          <ul aria-label="Technologies" className="mt-5 mb-7 flex flex-wrap gap-x-2 gap-y-2 text-sm font-medium">
            {p.tech.slice(0, 5).map((t) => <li key={t} className="rounded-full border border-plum/50 px-3 py-1">{t}</li>)}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3">
            <Link to={`/work/${p.slug}`} aria-label={`View project: ${p.name}`} className="inline-flex min-h-12 items-center rounded-full bg-plum px-6 font-semibold text-cream transition-colors hover:bg-plum/85">View Project</Link>
            <a href={p.repo} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} source code on GitHub`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-[1.5px] border-plum px-5 font-semibold transition-colors hover:bg-plum hover:text-cream">
              <GithubIcon className="size-5" /> GitHub
            </a>
          </div>
        </div>
      </article>
    </m.li>
  )
}

export function Work() {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All')
  const shown = projects.filter((p) => filter === 'All' || p.category === filter)
  // A wide card opens the grid, and a second one closes it when a single card would be left on its own.
  const isWide = (i: number) => i === 0 || (i === shown.length - 1 && shown.length % 2 === 0)

  return (
    <section id="work" className="section wrap">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="title max-w-[16ch]">Websites and apps I’ve built</h2>
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)}
              className="min-h-11 rounded-full border-[1.5px] border-line px-4.5 font-medium transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-page">
              {c}
            </button>
          ))}
        </div>
      </div>
      <p role="status" className="sr-only">{shown.length} {shown.length === 1 ? 'project' : 'projects'} shown</p>
      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p, i) => <ProjectCard key={p.slug} project={p} wide={isWide(i)} />)}
        </AnimatePresence>
      </ul>
      {/* Stands in for testimonials until there is genuine client feedback to publish. */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-6 rounded-[2rem] border-[1.5px] border-line p-6 md:p-10">
        <div className="max-w-2xl">
          <h3 className="text-2xl md:text-3xl">Judge the work for yourself</h3>
          <p className="mt-2 text-lg text-soft">I haven’t published client reviews yet. Open the live demos, read the code and ask me anything about how a project was built.</p>
        </div>
        <ButtonLink to="/#contact" variant="outline">Ask me a question</ButtonLink>
      </div>
    </section>
  )
}
