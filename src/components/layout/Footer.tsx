import { Clock, Globe, Mail, MapPin, Phone } from 'lucide-react'
import { IMAGES } from '../../data/images'
import { NAV_LINKS, SCHOOL } from '../../data/site'
import Container from '../ui/Container'
import TreeMark from '../ui/TreeMark'

const linkClass = 'transition-colors duration-200 hover:text-white'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-900 text-white/75">
      <TreeMark className="-bottom-20 -right-16 hidden w-96 text-white/[0.05] md:block" />
      <Container className="relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.4fr] lg:gap-16 lg:py-20">
        <div>
          <a href="#home" aria-label={`${SCHOOL.fullName} — back to top`} className="inline-block">
            <img src={IMAGES.logoWhite} alt="" width={700} height={248} className="h-14 w-auto" />
          </a>
          <p className="mt-6 max-w-xs text-sm leading-relaxed">
            {SCHOOL.tagline}. A co-educational CBSE school managed by {SCHOOL.managedBy}.
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Explore
          </h2>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a href={`#${link.id}`} className={linkClass}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Visit & Contact
          </h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {SCHOOL.address.street}, {SCHOOL.address.area}, {SCHOOL.address.city}
              </address>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
              <span>
                {SCHOOL.phones.map((phone, index) => (
                  <span key={phone.href}>
                    {index > 0 && ' / '}
                    <a href={phone.href} className={linkClass}>
                      {phone.display}
                    </a>
                  </span>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
              <a href={`mailto:${SCHOOL.email}`} className={linkClass}>
                {SCHOOL.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Globe className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
              <a href={SCHOOL.website.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {SCHOOL.website.display}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-saffron-500" aria-hidden="true" />
              <span>Admission Office: {SCHOOL.officeHours}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="relative border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {SCHOOL.fullName}. Managed by {SCHOOL.managedBy}.
          </p>
          <p>
            {SCHOOL.affiliationNote} · Affiliation No. {SCHOOL.cbseAffiliation}
          </p>
        </Container>
      </div>
    </footer>
  )
}
