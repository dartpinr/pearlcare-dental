import { Link } from 'react-router-dom'
import Icon from './Icons'
import { brand, navLinks } from '../data/site'

export default function Footer() {
  return (
    <footer className="bg-forest text-white/80">
      <div className="container-px grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        {/* Brand */}
        <div className="sm:col-span-2 lg:col-span-1">
          <p className="font-heading text-lg font-extrabold text-white">PearlCare Dental Studio</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/70">
            Modern dental care in Indiranagar, Bengaluru.
          </p>
        </div>

        {/* Quick links */}
        <nav aria-label="Footer">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">Quick Links</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/80 transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="text-white/80">100 Feet Road, Indiranagar, Bengaluru</span>
            </li>
            <li>
              <a href={`tel:${brand.phoneHref}`} className="flex items-center gap-2.5 text-white/80 transition-colors hover:text-white">
                <Icon name="phone" className="h-4 w-4 shrink-0 text-primary" />
                {brand.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${brand.email}`} className="flex items-center gap-2.5 break-all text-white/80 transition-colors hover:text-white">
                <Icon name="mail" className="h-4 w-4 shrink-0 text-primary" />
                {brand.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Hours */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/50">Hours</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {brand.hours.map((h) => (
              <li key={h.days} className="flex items-center gap-2.5">
                <Icon name="clock" className="h-4 w-4 shrink-0 text-primary" />
                <span className="text-white/80">
                  {h.days}: {h.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-px flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/60 sm:flex-row">
          <p>© 2026 PearlCare Dental Studio</p>
          <div className="flex gap-6">
            <Link to="/contact" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/contact" className="transition-colors hover:text-white">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
