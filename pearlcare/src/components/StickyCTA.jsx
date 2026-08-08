import { Link } from 'react-router-dom'
import Icon from './Icons'
import { brand } from '../data/site'

// Mobile-only sticky bar with click-to-call + book appointment.
export default function StickyCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/5 bg-white/95 p-3 backdrop-blur lg:hidden">
      <div className="flex gap-2">
        <a
          href={`tel:${brand.phoneHref}`}
          className="btn flex-1 border-2 border-primary/20 px-4 py-3 text-sm text-primary"
        >
          <Icon name="phone" className="h-4 w-4" />
          Call
        </a>
        <Link to="/contact" className="btn-primary flex-[1.6] px-4 py-3 text-sm">
          Book Appointment
        </Link>
      </div>
    </div>
  )
}
