import { Link } from 'react-router-dom'
import { ButtonLink } from '../components/Button'
import { GithubIcon, LinkedinIcon } from '../components/icons'
import { Reveal } from '../components/Reveal'
import { technologies } from '../data/content'
import { findProject } from '../data/projects'
import { site } from '../data/site'

const skills = ['Responsive website design', 'Front-end development', 'Full-stack web applications', 'Sign-in, database and payment integration', 'Deployment and hosting setup']
const interests = ['Interactive 3D on the web', 'Online stores and booking systems', 'Practical uses of AI in web apps', 'Accessible, fast interfaces']

const Names = ({ slugs }: { slugs: string[] }) =>
  slugs.length === 6 ? (
    <>All six projects</>
  ) : (
    <>
      {slugs.map((slug, i) => (
        <span key={slug}>
          {i > 0 && ', '}
          <Link to={`/work/${slug}`} className="underline decoration-line underline-offset-4 hover:decoration-current">{findProject(slug)?.name}</Link>
        </span>
      ))}
    </>
  )

const List = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h3 className="text-xl">{title}</h3>
    <ul className="mt-3 grid gap-2 text-soft">{items.map((s) => <li key={s}>{s}</li>)}</ul>
  </div>
)

export const About = () => (
  <section id="about" className="section wrap">
    <div className="grid gap-12 lg:grid-cols-[0.85fr_1.2fr] lg:gap-20">
      <svg viewBox="0 0 24 28" role="img" aria-label="Kamesh logo, a letter K made from simple shapes" className="w-full max-w-sm self-center lg:max-w-none">
        <path d="M0 0h9v28H0z" fill="var(--ink)" />
        <path d="M10.5 13.25V0h13.25a13.25 13.25 0 0 1-13.25 13.25z" fill="#A78BFA" />
        <path d="M10.5 14.75V28h13.25a13.25 13.25 0 0 0-13.25-13.25z" fill="#FFB86B" />
        <circle cx="21.2" cy="14" r="2.3" fill="#B7E4C7" />
      </svg>
      <div>
        <h2 className="title">Hi, I’m Kamesh</h2>
        <p className="mt-6 text-xl leading-relaxed">I’m a freelance web developer passionate about creating modern digital experiences.</p>
        <p className="mt-4 text-lg leading-relaxed text-soft">
          I work with businesses and individuals to transform their ideas into functional, visually appealing websites. From business websites to advanced web applications, I focus on creating solutions that are useful, accessible and easy to use.
        </p>
        <div className="mt-9 grid gap-8 sm:grid-cols-2">
          <List title="What I do" items={skills} />
          <List title="What I enjoy" items={interests} />
        </div>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink to={site.github} variant="outline"><GithubIcon className="size-5" /> GitHub</ButtonLink>
          <ButtonLink to={site.linkedin} variant="outline"><LinkedinIcon className="size-5" /> LinkedIn</ButtonLink>
        </div>
      </div>
    </div>

    <div id="technologies" className="mt-24">
      <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] leading-tight">Technologies, and where I’ve used them</h2>
      <div className="mt-10 grid gap-x-12 gap-y-12 lg:grid-cols-3">
        {technologies.map((g) => (
          <Reveal key={g.group}>
            <h3 className="border-b-[1.5px] border-ink pb-3 text-xl">{g.group}</h3>
            <dl>
              {g.items.map((t) => (
                <div key={t.name} className="border-b border-line py-3">
                  <dt className="font-semibold">{t.name}</dt>
                  <dd className="mt-0.5 text-sm leading-relaxed text-soft"><Names slugs={t.usedIn} /></dd>
                </div>
              ))}
            </dl>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)
