import { Clock, Globe, Mail, MapPin, Phone } from 'lucide-react'
import EnquiryForm from '../components/sections/EnquiryForm'
import ButtonLink from '../components/ui/ButtonLink'
import Container from '../components/ui/Container'
import Eyebrow from '../components/ui/Eyebrow'
import LeafAccent from '../components/ui/LeafAccent'
import Reveal from '../components/ui/Reveal'
import { SCHOOL } from '../data/site'
import MapEmbed from '../components/sections/MapEmbed'

const linkClass = 'transition-colors duration-200 hover:text-forest-700'

export default function Contact() {
  const details = [
    {
      icon: Phone,
      label: 'Mobile Number',
      content: (
        <>
          {SCHOOL.phones.map((phone) => (
            <a key={phone.href} href={phone.href} className={`block ${linkClass}`}>
              {phone.display}
            </a>
          ))}
        </>
      ),
    },
    {
      icon: Mail,
      label: 'Email',
      content: (
        <a href={`mailto:${SCHOOL.email}`} className={linkClass}>
          {SCHOOL.email}
        </a>
      ),
    },
    {
      icon: MapPin,
      label: 'Address',
      content: (
        <address className="not-italic">
          <h2 className='text-lg '> {SCHOOL.address.name},</h2>
          {SCHOOL.address.street},
          <br />
          {SCHOOL.address.area},
          <br />
          {SCHOOL.address.city}
        </address>
      ),
    },
    {
      icon: Globe,
      label: 'Website',
      content: (
        <a href={SCHOOL.website.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {SCHOOL.website.display}
        </a>
      ),
    },
    {
      icon: Clock,
      label: 'Admission Office',
      content: <>{SCHOOL.officeHours}</>,
    },
  ]

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-gradient-to-b from-white to-mist-200 py-20 sm:py-24 lg:py-28"
      aria-labelledby="contact-title"
    >
      <LeafAccent variant="vine" className="right-4 top-8 hidden w-72 text-leaf-500/25 lg:block" />
      <Container className="relative">
        <Reveal className="max-w-2xl">
          <Eyebrow className='text-saffron-700'>Contact Us</Eyebrow>
          <h2 id="contact-title" className="mt-5 text-3xl font-semibold sm:text-4xl">
            Let’s Connect
          </h2>
          <p className="mt-6 text-ink-soft">
            We’d love to hear from you. Reach out for enquiries, admissions or any questions.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <ul className="space-y-7">
            {details.map(({ icon: Icon, label, content }, index) => (
              <Reveal as="li" key={label} delay={index * 90} className="flex gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-forest-700">
                  <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-soft">{label}</p>
                  <div className="mt-1.5 font-medium text-forest-800">{content}</div>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={150} className="rounded-3xl border border-mist-200 bg-white p-6 shadow-[0_10px_30px_-12px_rgb(18_63_25/0.15)] sm:p-9">
            <h3 className="text-2xl font-semibold">Request a Callback</h3>
            <p className="mt-2 text-sm text-ink-soft">
              Share your details and we will contact you within 1 working day.
            </p>
            <div className="mt-7">
              <EnquiryForm />
            </div>
          </Reveal>
        </div>

        <div className="mt-20 lg:mt-24">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <h3 className="text-2xl font-semibold sm:text-3xl ">Find us</h3>
              <ButtonLink href={SCHOOL.mapLinkUrl} external variant="outline" arrow>
                Open in Google Maps
              </ButtonLink>
            </div>
          </Reveal>
          <MapEmbed title={`Map showing the location of ${SCHOOL.fullName}`} src={SCHOOL.mapEmbedUrl} />
        </div>
      </Container>
    </section>
  )
}
