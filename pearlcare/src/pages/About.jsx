import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Icon from '../components/Icons'
import { images, dentist, whyPoints, brand } from '../data/site'

export default function About() {
  return (
    <>
      <PageHero
        badge="About Us"
        title="Modern, patient-focused dental care"
        sub="PearlCare Dental Studio is a modern dental practice in Indiranagar, Bengaluru, built around comfort, clear communication and long-term oral health."
      />

      {/* Story + image */}
      <section className="py-16 sm:py-20">
        <div className="container-px grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative">
              <img
                src={images.clinicInterior}
                alt="Modern interior of the PearlCare clinic"
                loading="lazy"
                className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft"
              />
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="label">Our Story</p>
            <h2 className="section-title mt-3">Care that puts you first</h2>
            <p className="mt-5 text-muted">
              PearlCare Dental Studio provides modern, patient-focused dental care in
              Indiranagar, Bengaluru. From routine dental care to implants, Invisalign and
              cosmetic dentistry, our team focuses on comfortable treatment and long-term
              oral health.
            </p>
            <p className="mt-4 text-muted">
              We believe every patient deserves to understand their options, feel at ease in
              the chair, and leave with a clear plan for a healthier smile.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {['Professional', 'Friendly', 'Trustworthy'].map((v) => (
                <div key={v} className="flex items-center gap-2 rounded-xl bg-mist px-4 py-3 text-sm font-bold text-forest">
                  <Icon name="check" className="h-4 w-4 text-primary" />
                  {v}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Why choose us */}
      <section className="border-y border-ink/5 bg-white py-16 sm:py-20">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label">Our Approach</p>
            <h2 className="section-title mt-3">Why patients choose PearlCare</h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {whyPoints.map((p, i) => (
              <Reveal key={p.num} delay={(i % 2) * 80}>
                <div className="flex h-full gap-4 rounded-2xl border border-ink/10 bg-white p-6">
                  <span className="font-heading text-xl font-extrabold text-primary/40">{p.num}</span>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-forest">{p.title}</h3>
                    <p className="mt-1 text-muted">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Dentist / team */}
      <section className="py-16 sm:py-20">
        <div className="container-px grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <img
              src={dentist.image}
              alt="Portrait of Dr. Ananya Rao"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-3xl object-cover shadow-soft"
            />
          </Reveal>
          <Reveal delay={100}>
            <p className="label">Meet the Dentist</p>
            <h2 className="section-title mt-3">{dentist.name}</h2>
            <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-primary">
              {dentist.credentials}
            </p>
            <p className="mt-5 text-muted">{dentist.bio}</p>
            <div className="mt-7">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest/70">
                Areas of focus
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {dentist.focus.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-ink">
                    <Icon name="check" className="h-4 w-4 shrink-0 text-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/contact" className="btn-primary mt-8 px-6 py-3 text-sm">
              Book with Dr. Rao
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Clinic gallery */}
      <section className="border-t border-ink/5 bg-white py-16 sm:py-20">
        <div className="container-px">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label">Our Clinic</p>
            <h2 className="section-title mt-3">A comfortable, modern space</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[images.hero, images.why, images.smilingPatient, images.equipment].map((src, i) => (
              <Reveal key={i} delay={i * 60}>
                <img
                  src={src}
                  alt="PearlCare clinic demonstration image"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-muted">Demonstration imagery shown for practice purposes.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 pt-16 sm:pb-24">
        <div className="container-px">
          <Reveal>
            <div className="rounded-3xl bg-forest px-6 py-12 text-center sm:px-12">
              <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
                Experience PearlCare for yourself
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-white/75">
                Visit us at {brand.address}. Call {brand.phone} or book online.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link to="/contact" className="btn-white px-8 py-3.5 text-base">
                  Book an Appointment
                </Link>
                <a
                  href={`tel:${brand.phoneHref}`}
                  className="btn border-2 border-white/25 px-8 py-3.5 text-base text-white hover:bg-white/10"
                >
                  Call the Clinic
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
