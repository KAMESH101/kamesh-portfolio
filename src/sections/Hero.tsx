import { Link } from 'react-router-dom'
import { ButtonLink } from '../components/Button'
import { Screenshot } from '../components/Screenshot'
import { projects } from '../data/projects'

const shot = (slug: string) => projects.find((p) => p.slug === slug)!
const cafe = shot('og-box-cafe')
const shop = shot('shivora')
const shopTile = { file: 'shivora-tile', alt: 'Two fashion products with prices from the Shivora shop page' }
const tile = 'settle block overflow-hidden rounded-[8%] '
const image = 'size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]'

/** Real project screens set into the same quarter circles that form the logo. */
const Mosaic = () => (
  <div className="grid aspect-square w-full grid-cols-4 grid-rows-4 gap-2 sm:gap-3">
    <span className="settle rounded-br-full bg-violet" style={{ animationDelay: '60ms' }} />
    <Link to={`/work/${cafe.slug}`} aria-label={`View ${cafe.name}`} className="settle group col-span-3 row-span-2 block overflow-hidden rounded-3xl bg-plum">
      <Screenshot shot={cafe.shots[0]} eager sizes="(min-width: 1024px) 36vw, 75vw" className={image} />
    </Link>
    <span className="settle rounded-full bg-mint" style={{ animationDelay: '120ms' }} />
    <Link to={`/work/${shop.slug}`} aria-label={`View ${shop.name}`} className="settle group col-span-2 row-span-2 block overflow-hidden rounded-3xl border-[1.5px] border-line" style={{ animationDelay: '160ms' }}>
      <Screenshot shot={shopTile} square eager sizes="(min-width: 1024px) 24vw, 50vw" className={image} />
    </Link>
    <span className="settle rounded-tl-full bg-peach" style={{ animationDelay: '200ms' }} />
    <Link to={`/work/${cafe.slug}`} aria-label={`View ${cafe.name} on a phone`} className={`${tile}group row-span-2 rounded-3xl! border-[3px] border-ink bg-plum`} style={{ animationDelay: '240ms' }}>
      <Screenshot shot={cafe.mobile!} mobile eager sizes="(min-width: 1024px) 12vw, 25vw" className={`${image} object-top`} />
    </Link>
    <span className="settle rounded-bl-full bg-violet" style={{ animationDelay: '280ms' }} />
  </div>
)

export const Hero = () => (
  <section id="home" className="wrap grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:py-20">
    <div>
      <h1 className="text-[clamp(2.35rem,1.3rem+5.2vw,4.75rem)] leading-[1.02] font-bold">Your Business Deserves More Than Just a Website.</h1>
      <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-soft md:text-xl">
        I create beautiful, functional and responsive websites that help businesses build their online presence and connect with more customers.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to="/#work">Explore My Work</ButtonLink>
        <ButtonLink to="/#contact" variant="outline">Start a Project</ButtonLink>
      </div>
    </div>
    <div className="mx-auto w-full max-w-xl lg:max-w-none"><Mosaic /></div>
  </section>
)
