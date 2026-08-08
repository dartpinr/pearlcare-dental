import { useState } from 'react'
import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Icon from '../components/Icons'
import { brand, treatmentOptions } from '../data/site'

const inputCls =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-muted/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'
const labelCls = 'mb-1.5 block text-sm font-semibold text-forest'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    treatment: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      <PageHero
        badge="Contact"
        title="Let's get your smile started"
        sub="Book an appointment or reach out with any questions — our team is happy to help."
      />

      <section className="py-16 sm:py-20">
        <div className="container-px grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          {/* Contact details */}
          <Reveal>
            <div>
              <p className="label">Contact Details</p>
              <h2 className="section-title mt-3 text-2xl sm:text-3xl">PearlCare Dental Studio</h2>
              <ul className="mt-8 space-y-5">
                <li className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon name="pin" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-muted">Address</p>
                    <p className="mt-0.5 font-semibold text-ink">{brand.address}</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <a href={`tel:${brand.phoneHref}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon name="phone" className="h-5 w-5" />
                  </a>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-muted">Phone</p>
                    <a href={`tel:${brand.phoneHref}`} className="mt-0.5 block font-semibold text-ink hover:text-primary">
                      {brand.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <a href={`mailto:${brand.email}`} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon name="mail" className="h-5 w-5" />
                  </a>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-muted">Email</p>
                    <a href={`mailto:${brand.email}`} className="mt-0.5 block break-all font-semibold text-ink hover:text-primary">
                      {brand.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                    <Icon name="clock" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wide text-muted">Hours</p>
                    <ul className="mt-0.5 space-y-1">
                      {brand.hours.map((h) => (
                        <li key={h.days} className="font-semibold text-ink">
                          {h.days}: <span className="font-normal text-muted">{h.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              </ul>

              <div className="mt-9 overflow-hidden rounded-2xl border border-ink/10">
                <iframe
                  title="PearlCare Dental Studio location map"
                  src={brand.mapEmbed}
                  className="h-64 w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </Reveal>

          {/* Appointment form */}
          <Reveal delay={100}>
            <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-card sm:p-8">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center py-16 text-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-primary/10 text-primary">
                    <Icon name="check" className="h-8 w-8" />
                  </span>
                  <h2 className="section-title mt-5 text-2xl">Request received</h2>
                  <p className="mt-3 max-w-sm text-muted">
                    Thank you, {form.name || 'friend'}! This is a demonstration form, so no
                    appointment was actually booked.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setForm({ name: '', phone: '', email: '', date: '', treatment: '', message: '' })
                    }}
                    className="btn-outline mt-6 px-6 py-3 text-sm"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="font-heading text-2xl font-extrabold text-forest">Request an appointment</h2>
                  <p className="mt-2 text-sm text-muted">Fill in your details and we'll get back to you.</p>
                  <form onSubmit={onSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className={labelCls}>Full Name</label>
                      <input id="name" name="name" required value={form.name} onChange={update} className={inputCls} placeholder="Your full name" />
                    </div>
                    <div>
                      <label htmlFor="phone" className={labelCls}>Phone Number</label>
                      <input id="phone" name="phone" type="tel" required value={form.phone} onChange={update} className={inputCls} placeholder="+91 ..." />
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="email" className={labelCls}>Email</label>
                      <input id="email" name="email" type="email" required value={form.email} onChange={update} className={inputCls} placeholder="you@example.com" />
                    </div>
                    <div>
                      <label htmlFor="date" className={labelCls}>Preferred Date</label>
                      <input id="date" name="date" type="date" value={form.date} onChange={update} className={inputCls} />
                    </div>
                    <div>
                      <label htmlFor="treatment" className={labelCls}>Treatment</label>
                      <select id="treatment" name="treatment" required value={form.treatment} onChange={update} className={inputCls}>
                        <option value="" disabled>Select a treatment</option>
                        {treatmentOptions.map((o) => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                    <div className="sm:col-span-2">
                      <label htmlFor="message" className={labelCls}>Message</label>
                      <textarea id="message" name="message" rows={4} value={form.message} onChange={update} className={inputCls} placeholder="Anything you'd like us to know (optional)" />
                    </div>
                    <div className="sm:col-span-2">
                      <button type="submit" className="btn-primary w-full px-6 py-3.5 text-base">
                        Request an Appointment
                      </button>
                      <p className="mt-3 text-center text-xs text-muted">
                        This form is for demonstration purposes.
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
