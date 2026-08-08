import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { navLinks } from '../data/site'

function Logo() {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5"
      aria-label="PearlCare Dental Studio — home"
    >
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-white">
        {/* tooth mark */}
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 4c-2.4 0-3.7 1.5-4.7 3.2-1 1.7-1.5 3.3-1.9 5.2-.3 1.6-.5 4.1.2 5.6.7 1.4 1.8 1.9 2.9 1.9 1 0 1.5-.7 2-1.8.5-1 .7-2.3 1.5-2.3s1 .3 1.5 2.3c.5 1.1 1 1.8 2 1.8 1.1 0 2.2-.5 2.9-1.9.7-1.5.5-4 .2-5.6-.4-1.9-.9-3.5-1.9-5.2C15.7 5.5 14.4 4 12 4z" />
        </svg>
      </span>
      <span className="leading-tight">
        <span className="block font-heading text-[15px] font-extrabold text-forest">PearlCare</span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">Dental Studio</span>
      </span>
    </Link>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-shadow ${
        scrolled ? 'bg-white/95 shadow-card backdrop-blur' : 'bg-white/80 backdrop-blur'
      }`}
    >
      <nav className="container-px flex h-16 items-center justify-between gap-4 sm:h-[72px]" aria-label="Main">
        <Logo />

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive ? 'bg-primary/10 text-primary' : 'text-ink hover:text-primary'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="btn-primary hidden px-5 py-2.5 text-sm sm:inline-flex"
          >
            Book Appointment
          </Link>
          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 text-forest lg:hidden"
          >
            <span className="relative block h-3.5 w-5" aria-hidden="true">
              <span className={`absolute left-0 top-0 h-0.5 w-full rounded bg-current transition-all ${open ? 'top-1.5 rotate-45' : ''}`} />
              <span className={`absolute left-0 top-1.5 h-0.5 w-full rounded bg-current transition-all ${open ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 top-3 h-0.5 w-full rounded bg-current transition-all ${open ? 'top-1.5 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden border-t border-ink/5 bg-white transition-[max-height,opacity] duration-300 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="container-px flex flex-col py-3">
          {navLinks.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-3 text-base font-semibold ${
                    isActive ? 'text-primary' : 'text-ink'
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li className="pt-2">
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary w-full px-5 py-3 text-sm">
              Book Appointment
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}
