import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Icon from '../components/Icons'
import { treatmentGroups } from '../data/site'

export default function Treatments() {
  const categories = ['All', ...treatmentGroups.map((g) => g.title)]
  const [active, setActive] = useState('All')

  const allItems = useMemo(() => {
    if (active === 'All') return treatmentGroups.flatMap((g) => g.items)
    return treatmentGroups.find((g) => g.title === active)?.items || []
  }, [active])

  return (
    <>
      <PageHero
        badge="Treatments"
        title="Dental treatments designed around you"
        sub="Explore the range of care available at PearlCare — from everyday preventive dentistry to advanced implant and cosmetic procedures."
      />

      {/* Filter tabs */}
      <section className="pt-12">
        <div className="container-px">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setActive(c)}
                aria-pressed={active === c}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  active === c
                    ? 'border-primary bg-primary text-white'
                    : 'border-ink/15 bg-white text-ink hover:border-primary hover:text-primary'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cards */}
      <section className="py-12 sm:py-16">
        <div className="container-px">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {allItems.map((t, i) => (
              <Reveal key={`${active}-${t.title}`} delay={(i % 3) * 60}>
                <Link
                  to="/contact"
                  className="group flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon name={t.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-heading text-lg font-bold text-forest">{t.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{t.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-primary">
                    Learn More
                    <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          {/* Grouped listing for accessibility when filter is "All" */}
          {active === 'All' && (
            <div className="mt-16">
              <h2 className="section-title text-2xl sm:text-3xl">Care categories</h2>
              <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {treatmentGroups.map((g, gi) => (
                  <Reveal key={g.title} delay={gi * 60}>
                    <div className="rounded-2xl bg-white p-6 ring-1 ring-ink/10">
                      <h3 className="font-heading text-lg font-bold text-primary">{g.title}</h3>
                      <ul className="mt-3 space-y-2 text-sm text-muted">
                        {g.items.map((item) => (
                          <li key={item.title} className="flex items-center gap-2">
                            <Icon name="check" className="h-4 w-4 shrink-0 text-primary" />
                            {item.title}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 sm:pb-24">
        <div className="container-px">
          <Reveal>
            <div className="rounded-3xl bg-primary px-6 py-12 text-center sm:px-12">
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Not sure which treatment is right for you?
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-white/80">
                Book a consultation and our team will help you find the right approach for your smile.
              </p>
              <Link to="/contact" className="btn-white mt-7 px-8 py-3.5 text-base">
                Book a Consultation
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
