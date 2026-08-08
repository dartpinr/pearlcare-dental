import { useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Icon from '../components/Icons'
import { testimonials, beforeAfter } from '../data/site'

export default function PatientStories() {
  const [idx, setIdx] = useState(0)
  const count = testimonials.length
  const go = (dir) => setIdx((i) => (i + dir + count) % count)

  return (
    <>
      <PageHero
        badge="Patient Stories"
        title="Stories from happy smiles"
        sub="Hear from patients about their experience at PearlCare. These are demo testimonials shared for practice purposes."
      />

      {/* Featured testimonial carousel */}
      <section className="pt-12">
        <div className="container-px max-w-3xl">
          <Reveal>
            <div className="rounded-3xl border border-ink/10 bg-white p-8 text-center shadow-card sm:p-12">
              <div className="flex justify-center gap-1 text-primary" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Icon key={j} name="star" className="h-5 w-5 fill-current" />
                ))}
              </div>
              <blockquote key={idx} className="animate-fadeUp mt-6 text-lg font-medium leading-relaxed text-ink sm:text-xl">
                "{testimonials[idx].quote}"
              </blockquote>
              <p className="mt-5 font-heading text-sm font-bold text-forest">— {testimonials[idx].name}</p>
              <p className="mt-1 text-xs text-muted">
                Patient {idx + 1} of {count} · demo testimonial
              </p>
              <div className="mt-7 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon name="arrow" className="h-5 w-5 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next testimonial"
                  className="grid h-11 w-11 place-items-center rounded-full border border-ink/15 text-ink transition-colors hover:border-primary hover:text-primary"
                >
                  <Icon name="arrow" className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6 flex justify-center gap-2" aria-hidden="true">
                {testimonials.map((_, j) => (
                  <span
                    key={j}
                    className={`h-2 rounded-full transition-all ${j === idx ? 'w-6 bg-primary' : 'w-2 bg-ink/15'}`}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* All reviews */}
      <section className="py-16">
        <div className="container-px">
          <Reveal>
            <h2 className="section-title text-center text-2xl sm:text-3xl">What our patients say</h2>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <figure className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6">
                  <div className="flex gap-0.5 text-primary" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Icon key={j} name="star" className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-4 font-heading text-sm font-bold text-forest">— {t.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted">
            Demo testimonials shown for practice purposes only.
          </p>
        </div>
      </section>

      {/* Before / after */}
      <section className="border-t border-ink/5 bg-white py-16 sm:py-20">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label">Smile Transformations</p>
            <h2 className="section-title mt-3">Transforming smiles, one patient at a time</h2>
            <p className="mt-3 text-muted">Representative demonstration images — not actual patient cases.</p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {beforeAfter.map((b, i) => (
              <Reveal key={b.title} delay={i * 80}>
                <div className="group overflow-hidden rounded-2xl border border-ink/10 bg-white">
                  <div className="relative overflow-hidden">
                    <img
                      src={b.image}
                      alt={`${b.title} — demonstration image`}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-forest/80 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">
                      Demonstration
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-heading text-lg font-bold text-forest">{b.title}</h3>
                    <p className="mt-1 text-sm text-muted">{b.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
