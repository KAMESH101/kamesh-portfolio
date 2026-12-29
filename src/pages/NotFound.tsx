import { ButtonLink } from '../components/Button'

export const NotFound = () => (
  <section className="wrap grid items-center gap-12 py-16 md:min-h-[70vh] md:grid-cols-2">
    <div>
      <h1 className="title">This page isn’t here.</h1>
      <p className="mt-5 max-w-prose text-lg text-soft">The link may be old or mistyped. My projects and contact details are still in their usual place.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink to="/#home">Go to the home page</ButtonLink>
        <ButtonLink to="/#work" variant="outline">See my work</ButtonLink>
      </div>
    </div>
    <div aria-hidden="true" className="grid grid-cols-3 gap-3 text-plum">
      <span className="grid aspect-square place-items-center rounded-tl-full bg-violet pt-[15%] pl-[15%] font-display text-6xl font-bold md:text-7xl">4</span>
      <span className="aspect-square rounded-full border-[1.25rem] border-peach md:border-[2rem]" />
      <span className="grid aspect-square place-items-center rounded-br-full bg-mint pr-[15%] pb-[15%] font-display text-6xl font-bold md:text-7xl">4</span>
    </div>
  </section>
)
