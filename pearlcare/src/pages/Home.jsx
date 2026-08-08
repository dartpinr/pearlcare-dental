import { Link } from 'react-router-dom'
import Icon from '../components/Icons'
import Reveal from '../components/Reveal'
import Accordion from '../components/Accordion'
import {
  brand,
  stats,
  heroChecks,
  featuredTreatments,
  whyPoints,
  dentist,
  journey,
  testimonials,
  beforeAfter,
  faqs,
  images,
} from '../data/site'

function SectionHeading({ eyebrow, title, sub, center = true }) {
  return (
    <Reveal className={center ? 'mx-auto text-center' : 'max-w-2xl'}>
      {eyebrow && <p className="label">{eyebrow}</p>}
      <h2 className="section-title mt-3">{title}</h2>
      {sub && <p className="section-sub mx-auto">{sub}</p>}
    </Reveal>
  )
}

export default function Home() {
  return (
    <>
      {/* ============ 1. Hero ============ */}
      <section className="bg-white">
        <div className="container-px grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <p className="label">Trusted Dental Care in Indiranagar</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-forest sm:text-5xl lg:text-[3.4rem]">
              Modern dentistry. A healthier,{' '}
              <span className="text-primary">confident smile.</span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Personalized dental care designed around your comfort, your goals and your
              long-term oral health.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link to="/contact" className="btn-primary px-7 py-3.5 text-base">
                Book an Appointment
              </Link>
              <Link to="/treatments" className="btn-outline px-7 py-3.5 text-base">
                Explore Treatments
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>

            <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3">
              {heroChecks.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Icon name="checkCircle" className="h-5 w-5 text-primary" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="relative">
              <div className="absolute -left-4 -top-4 hidden h-24 w-24 rounded-tl-[2.5rem] border-l-4 border-t-4 border-primary/30 sm:block" aria-hidden="true" />
              <img
                src={images.hero}
                alt="Dentist consulting a patient in a modern PearlCare clinic"
                loading="eager"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
                width="1100"
                height="825"
              />
              <div className="absolute -bottom-5 right-5 flex items-center gap-3 rounded-2xl bg-white px-5 py-4 shadow-card">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/10 text-primary">
                  <Icon name="check" className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-heading text-sm font-extrabold text-forest">5,000+ Smiles</p>
                  <p className="text-xs text-muted">and counting</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ 2. Trust bar ============ */}
      <section className="bg-forest text-white">
        <div className="container-px grid grid-cols-2 gap-6 py-10 sm:py-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="text-center">
              <p className="font-heading text-3xl font-extrabold text-white sm:text-4xl">{s.value}</p>
              <p className="mt-1 text-sm text-white/70">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ 3. How can we help ============ */}
      <section className="py-16 sm:py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="Our Services"
            title="Complete dental care under one roof"
            sub="From preventive care to advanced restorative and cosmetic treatments, our team helps you find the right approach for your smile."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTreatments.map((t, i) => (
              <Reveal key={t.title} delay={(i % 3) * 80}>
                <Link
                  to="/treatments"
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
        </div>
      </section>

      {/* ============ 4. Why PearlCare ============ */}
      <section className="border-y border-ink/5 bg-white py-16 sm:py-24">
        <div className="container-px grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <img
                src={images.why}
                alt="PearlCare team in a modern dental clinic"
                loading="lazy"
                className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft sm:aspect-[5/6]"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Why PearlCare?"
              title="Why patients choose PearlCare"
              center={false}
            />
            <ol className="mt-8 space-y-6">
              {whyPoints.map((p) => (
                <Reveal key={p.num} delay={60}>
                  <li className="flex gap-4">
                    <span className="font-heading text-xl font-extrabold text-primary/40">{p.num}</span>
                    <div>
                      <h3 className="font-heading text-lg font-bold text-forest">{p.title}</h3>
                      <p className="mt-1 text-muted">{p.desc}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ============ 5. Dentist ============ */}
      <section className="py-16 sm:py-24">
        <div className="container-px grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <div className="rounded-3xl border border-ink/10 bg-white p-8 sm:p-10">
              <p className="label">Our Dentist</p>
              <h2 className="section-title mt-3">Meet your dentist</h2>
              <h3 className="mt-6 font-heading text-2xl font-extrabold text-forest">{dentist.name}</h3>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-primary">
                {dentist.credentials}
              </p>
              <p className="mt-4 text-muted">{dentist.bio}</p>
              <div className="mt-7">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest/70">
                  Areas of focus
                </p>
                <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {dentist.focus.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-ink">
                      <Icon name="check" className="h-4 w-4 shrink-0 text-primary" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link to="/about" className="btn-primary mt-8 px-6 py-3 text-sm">
                Meet Our Team
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={120} className="order-1 lg:order-2">
            <img
              src={dentist.image}
              alt="Portrait of Dr. Ananya Rao, PearlCare dentist"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
            />
          </Reveal>
        </div>
      </section>

      {/* ============ 6. First visit journey ============ */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="Your First Visit"
            title="What to expect at your first visit"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {journey.map((s, i) => (
              <Reveal key={s.num} delay={i * 80}>
                <div className="h-full rounded-2xl bg-mist p-6">
                  <p className="font-heading text-3xl font-extrabold text-primary/30">{s.num}</p>
                  <h3 className="mt-3 font-heading text-base font-bold text-forest">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ 7. Testimonials ============ */}
      <section className="py-16 sm:py-24">
        <div className="container-px">
          <SectionHeading eyebrow="Patient Reviews" title="What our patients say" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 80}>
                <figure className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-6">
                  <Icon name="quote" className="h-7 w-7 text-primary/30" />
                  <div className="mt-3 flex gap-0.5 text-primary" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Icon key={j} name="star" className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink">
                    "{t.quote}"
                  </blockquote>
                  <figcaption className="mt-4 font-heading text-sm font-bold text-forest">
                    — {t.name}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted">
            Demo testimonials shown for practice purposes only.
          </p>
        </div>
      </section>

      {/* ============ 8. Before / After ============ */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-px">
          <SectionHeading
            eyebrow="Our Work"
            title="Transforming smiles, one patient at a time"
            sub="Representative demonstration images — not actual patient cases."
          />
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

      {/* ============ 9. FAQ ============ */}
      <section className="py-16 sm:py-24">
        <div className="container-px max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <Reveal className="mt-10">
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>

      {/* ============ 10. Final CTA ============ */}
      <section className="pb-20 pt-4 sm:pb-28">
        <div className="container-px">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-forest px-6 py-14 text-center sm:px-12 sm:py-20">
              <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/30 blur-3xl" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <h2 className="mx-auto max-w-2xl text-3xl font-extrabold leading-tight text-white sm:text-4xl">
                  Ready to take the next step?
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-white/75">
                  Schedule a consultation with the PearlCare Dental Studio team.
                </p>
                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <Link to="/contact" className="btn-white px-8 py-3.5 text-base">
                    Book an Appointment
                  </Link>
                  <a
                    href={`tel:${brand.phoneHref}`}
                    className="btn px-8 py-3.5 text-base border-2 border-white/25 text-white hover:bg-white/10"
                  >
                    Call the Clinic
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
