import { Reveal } from '../components/Reveal'
import { reasons } from '../data/content'

export const Why = () => (
  <section id="why" className="section bg-band text-cream">
    <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
      <div className="lg:sticky lg:top-28 lg:self-start">
        <h2 className="title">Why work with me</h2>
        <p className="mt-5 max-w-prose text-lg text-cream/80">You deal directly with the person who designs and builds your website.</p>
        <div aria-hidden="true" className="mt-10 hidden w-56 grid-cols-3 gap-2 lg:grid">
          <span className="aspect-square rounded-tl-full bg-violet" /><span className="aspect-square rounded-full bg-peach" /><span className="aspect-square rounded-br-full bg-mint" />
          <span className="aspect-square rounded-full bg-mint" /><span className="aspect-square rounded-bl-full bg-violet" /><span className="aspect-square rounded-tr-full bg-peach" />
        </div>
      </div>
      <dl className="grid gap-x-12 sm:grid-cols-2">
        {reasons.map((r) => (
          <Reveal key={r.title} className="border-t border-cream/25 py-6 last:sm:col-span-2">
            <dt className="font-display text-2xl font-semibold">{r.title}</dt>
            <dd className="mt-2 leading-relaxed text-cream/80">{r.text}</dd>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
)
