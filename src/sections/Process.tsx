import { Reveal } from '../components/Reveal'
import { journey, process } from '../data/content'

const tiles = [
  'bg-violet rounded-[2rem] rounded-tl-[6rem]', 'bg-peach rounded-[2rem] rounded-br-[6rem]', 'bg-mint rounded-[2rem] rounded-tr-[6rem]',
  'bg-mint rounded-[2rem] rounded-bl-[6rem]', 'bg-violet rounded-[2rem] rounded-br-[6rem]', 'bg-peach rounded-[2rem] rounded-tr-[6rem]',
]

export const Process = () => (
  <section id="process" className="section wrap">
    <h2 className="title max-w-[18ch]">From first call to finished website</h2>
    <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {process.map((s, i) => (
        <li key={s.title}>
          <Reveal className={`flex h-full min-h-60 flex-col justify-between gap-8 p-7 text-plum md:p-8 ${tiles[i]}`} delay={(i % 3) * 0.07}>
            <span aria-hidden="true" className={`font-display text-5xl font-bold ${i === 0 ? 'text-right' : ''}`}>{i + 1}</span>
            <div>
              <h3 className="text-2xl">{s.title}</h3>
              <p className="mt-2 leading-relaxed">{s.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>

    <div id="how-it-works" className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
      <div>
        <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] leading-tight">How it works for you</h2>
        <p className="mt-4 max-w-prose text-lg text-soft">Here’s who does what at each step, so you know when I’ll need your time.</p>
      </div>
      <ol className="border-t-[1.5px] border-ink">
        {journey.map((j) => (
          <li key={j.title} className="grid gap-x-6 gap-y-2 border-b border-line py-5 sm:grid-cols-[6.5rem_1fr]">
            <span className="pt-1 text-sm font-semibold text-soft">{j.who === 'Both' ? 'Together' : j.who}</span>
            <div>
              <h3 className="text-xl">{j.title}</h3>
              <p className="mt-1 leading-relaxed text-soft">{j.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
