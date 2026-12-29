import { Plus } from 'lucide-react'
import { faqs } from '../data/content'

export const Faq = () => (
  <section id="faq" className="section wrap grid gap-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20">
    <h2 className="title">Questions people ask first</h2>
    <div className="border-t-[1.5px] border-ink">
      {faqs.map((f) => (
        <details key={f.q} className="border-b border-line">
          <summary className="flex min-h-16 items-center justify-between gap-6 py-4 font-display text-xl font-semibold">
            {f.q}
            <Plus className="faq-plus size-6 shrink-0 transition-transform" aria-hidden />
          </summary>
          <p className="max-w-prose pb-6 text-lg leading-relaxed text-soft">{f.a}</p>
        </details>
      ))}
    </div>
  </section>
)
