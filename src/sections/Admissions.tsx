import { ArrowRight, CalendarDays, ClipboardList, Clock, Phone } from 'lucide-react'
import StatsBar, { type Stat } from '../components/sections/StatsBar'
import ButtonLink from '../components/ui/ButtonLink'
import { buttonPair, buttonStyles } from '../components/ui/buttonStyles'
import Container from '../components/ui/Container'
import CountUp from '../components/ui/CountUp'
import Eyebrow from '../components/ui/Eyebrow'
import LeafAccent from '../components/ui/LeafAccent'
import Reveal from '../components/ui/Reveal'
import { SCHOOL } from '../data/site'

const [yearStart, yearEnd] = SCHOOL.academicYear.split('–').map(Number)
// "10:00 AM – 4:00 PM" -> opening and closing hour, so the bar and SCHOOL.officeHours never disagree.
const [, openHour, openMinutes, openPeriod, closeHour, closeMinutes, closePeriod] =
  SCHOOL.officeHours.match(/(\d+):(\d+)\s*(AM|PM)\s*–\s*(\d+):(\d+)\s*(AM|PM)/) ?? []

const STATS: Stat[] = [
  {
    icon: CalendarDays,
    label: 'Admissions For',
    value: (
      <>
        <CountUp to={yearStart} /> – <CountUp to={yearEnd} />
      </>
    ),
  },
  {
    icon: Clock,
    label: 'Admission Office',
    value: openHour ? (
      <>
        <CountUp to={Number(openHour)} duration={1200} />:{openMinutes} {openPeriod} –{' '}
        <CountUp to={Number(closeHour)} duration={1200} />:{closeMinutes} {closePeriod}
      </>
    ) : (
      SCHOOL.officeHours
    ),
  },
  { icon: ClipboardList, label: 'Application Forms', value: 'At the Admission Office' },
]
const WHY = [
  'Co-educational, CBSE-affiliated school',
  'Stress-free learning environment',
  'Personalised attention',
  'Experienced and trained teachers',
  'Moderate fee structure',
  'School bus facility',
]

interface AdmissionsProps {
  onApply: () => void
}

export default function Admissions({ onApply }: AdmissionsProps) {
  return (
    <section
      id="admissions"
      className="relative overflow-hidden bg-gradient-to-b from-mist-200 to-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="admissions-title"
    >
      <LeafAccent variant="fan" className="-bottom-4 -left-6 hidden w-52 text-leaf-500/25 lg:block" />
      <Container className="relative">
        {/* Banner */}
        <Reveal className="relative isolate grid gap-10 overflow-hidden rounded-3xl bg-forest-800 px-7 pb-20 pt-12 text-white sm:px-12 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-16 lg:px-16 lg:pb-24 lg:pt-16">
          <div>
            <Eyebrow light>{`Admissions ${SCHOOL.academicYear.replace(/\s/g, '')}`}</Eyebrow>
            <h2
              id="admissions-title"
              className="mt-5 text-4xl font-semibold leading-tight text-white sm:text-5xl"
            >
              Admissions Open
            </h2>
            <p className="mt-3 font-display text-lg font-medium text-saffron-500 sm:text-xl">{SCHOOL.classes}</p>
            <p className="mt-4 max-w-md text-white/80">
              Give your child the right foundation for a brighter future.
            </p>
            <div className={`mt-8 ${buttonPair}`}>
              <Reveal delay={350}>
                <button type="button" onClick={onApply} className={buttonStyles('primary')}>
                  Apply Now
                  <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
              </Reveal>
              <Reveal delay={480}>
                <ButtonLink href="#contact" variant="outlineLight">
                  Request Callback
                </ButtonLink>
              </Reveal>
            </div>
          </div>

          <ul className="space-y-6 border-t border-white/15 pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <li className="flex items-start gap-4">
              <Phone className="mt-1 size-6 shrink-0 text-saffron-500" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-sm text-white/70">For admissions call</p>
                <p className="font-display text-lg font-semibold">
                  {SCHOOL.phones.map((phone, index) => (
                    <span key={phone.href} className="block sm:inline">
                      {index > 0 && <span className="hidden sm:inline"> | </span>}
                      <a href={phone.href} className="transition-colors hover:text-saffron-500">
                        {phone.display}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <CalendarDays className="mt-1 size-6 shrink-0 text-saffron-500" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-sm text-white/70">Working days</p>
                <p className="font-display text-lg font-semibold">{SCHOOL.workingDays}</p>
              </div>
            </li>
            <li className="flex items-start gap-4">
              <Clock className="mt-1 size-6 shrink-0 text-saffron-500" strokeWidth={1.6} aria-hidden="true" />
              <div>
                <p className="text-sm text-white/70">School timing</p>
                <p className="font-display text-lg font-semibold">{SCHOOL.schoolHours}</p>
              </div>
            </li>
          </ul>
        </Reveal>

        {/* Stats bar, overlapping the bottom of the banner */}
        <div className="relative z-10 -mt-10 px-4 sm:px-8 lg:px-12">
          <Reveal delay={200}>
            <StatsBar items={STATS} />
          </Reveal>
        </div>

        {/* How to apply */}
        <div id="how-to-apply" className="mt-20 grid gap-14 lg:mt-28 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <h3 className="text-3xl font-semibold sm:text-4xl">How to apply</h3>
            <ol className="mt-8 space-y-8">
              <li className="flex gap-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest-800 font-display font-semibold text-white">
                  1
                </span>
                <div>
                  <h4 className="font-display text-lg font-semibold">Get in touch</h4>
                  <p className="mt-1 text-ink-soft">
                    Call us on{' '}
                    {SCHOOL.phones.map((phone, index) => (
                      <span key={phone.href}>
                        {index > 0 && ' / '}
                        <a
                          href={phone.href}
                          className="whitespace-nowrap font-medium text-forest-700 underline underline-offset-2"
                        >
                          {phone.display}
                        </a>
                      </span>
                    ))}
                    , or send an enquiry online and our team will respond.
                  </p>
                </div>
              </li>
              <li className="flex gap-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest-800 font-display font-semibold text-white">
                  2
                </span>
                <div>
                  <h4 className="font-display text-lg font-semibold">Collect the application form</h4>
                  <p className="mt-1 text-ink-soft">
                    Application forms are available at the School Admission Office, {SCHOOL.officeHours}.
                  </p>
                </div>
              </li>
                <li className="flex gap-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest-800 font-display font-semibold text-white">
                  3
                </span>
                <div>
                  <h4 className="font-display text-lg font-semibold">Working days to Collect form</h4>
                  <p className="mt-1 text-ink-soft">
                    {SCHOOL.workingDays}
                  </p>
                </div>
              </li>
            </ol>
            <div className={`mt-10 ${buttonPair}`}>
              <ButtonLink href="#contact" arrow>
                Request a Callback
              </ButtonLink>
              <ButtonLink href={SCHOOL.mapLinkUrl} external variant="outline">
                Get Directions
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <h3 className="text-3xl font-semibold sm:text-4xl text-saffron-700">Admissions {SCHOOL.academicYear}</h3>
            <dl className="mt-8 space-y-5 border-y border-mist-200 py-6">
              <div className="flex justify-between gap-6">
                <dt className="text-ink-soft">Classes</dt>
                <dd className="text-right font-medium text-forest-800">{SCHOOL.classes}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-ink-soft">Board</dt>
                <dd className="text-right font-medium text-forest-800">CBSE · {SCHOOL.cbseAffiliation}</dd>
              </div>
              <div className="flex justify-between gap-6">
                <dt className="text-ink-soft">Managed by</dt>
                <dd className="text-right font-medium text-forest-800">{SCHOOL.managedBy}</dd>
              </div>
            </dl>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {WHY.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-ink">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-saffron-500" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
