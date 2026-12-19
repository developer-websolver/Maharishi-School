import { ArrowRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useActiveSection } from '../../hooks/useActiveSection'
import { IMAGES } from '../../data/images'
import { NAV_LINKS, SCHOOL, SECTION_IDS } from '../../data/site'
import { buttonStyles } from '../ui/buttonStyles'
import Container from '../ui/Container'

const desktopLink = (isActive: boolean) =>
  `relative py-2 text-[15px] font-medium transition-colors duration-200 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-forest-700 after:transition-transform after:duration-200 ${
    isActive
      ? 'text-forest-800 after:scale-x-100'
      : 'text-ink-soft hover:text-forest-800 after:scale-x-0 hover:after:scale-x-100'
  }`

const mobileLink = (isActive: boolean) =>
  `block border-b border-mist-200 py-3.5 text-base font-medium transition-colors ${
    isActive ? 'text-forest-800' : 'text-ink-soft hover:text-forest-800'
  }`

interface HeaderProps {
  onApply: () => void
}

export default function Header({ onApply }: HeaderProps) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="sticky top-0 z-50 border-b border-mist-200/70 bg-white/90 backdrop-blur">
      <Container className="flex h-[4.5rem] items-center justify-between gap-6 lg:h-24">
        <a href="#home" className="shrink-0" aria-label={`${SCHOOL.fullName} — back to top`}>
          <img
            src={IMAGES.logo}
            alt=""
            width={700}
            height={248}
            className="h-11 w-auto sm:h-12 lg:h-14"
          />
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'true' : undefined}
              className={desktopLink(active === link.id)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <button type="button" onClick={onApply} className={buttonStyles('primary')}>
              Apply Now
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-mist-300 text-forest-800 transition-colors hover:bg-mist-100 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-mist-200 bg-white lg:hidden">
          <Container className="pb-6 pt-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={active === link.id ? 'true' : undefined}
                className={mobileLink(active === link.id)}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                onApply()
              }}
              className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-saffron-500 px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-saffron-600 sm:hidden"
            >
              Apply Now
            </button>
          </Container>
        </nav>
      )}
    </header>
  )
}
