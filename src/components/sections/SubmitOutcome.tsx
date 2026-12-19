import { CircleCheck, TriangleAlert } from 'lucide-react'
import { useEffect, useRef, type ReactNode } from 'react'
import { SCHOOL } from '../../data/site'
import { buttonStyles } from '../ui/buttonStyles'

interface SubmitOutcomeProps {
  sent: boolean
  /** Pre-filled email, offered when sending failed. */
  mailtoHref: string
  /** Buttons shown under the message. */
  children: ReactNode
}

/** What replaces a form once sending has succeeded or failed. */
export default function SubmitOutcome({ sent, mailtoHref, children }: SubmitOutcomeProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)

  // The submit button is gone now, so move focus to the result.
  useEffect(() => {
    headingRef.current?.focus()
  }, [])

  const Icon = sent ? CircleCheck : TriangleAlert
  const linkStyle = 'font-medium text-forest-700 underline underline-offset-2'

  return (
    <div className="py-4 text-center">
      <Icon
        className={`mx-auto size-12 ${sent ? 'text-forest-700' : 'text-saffron-700'}`}
        strokeWidth={1.4}
        aria-hidden="true"
      />
      <h3 ref={headingRef} tabIndex={-1} className="mt-5 font-display text-2xl font-semibold">
        {sent ? 'Enquiry sent' : 'Your enquiry was not sent'}
      </h3>
      <p className="mx-auto mt-3 max-w-sm text-ink-soft">
        {sent
          ? 'Thank you. Your enquiry has been sent to the school.'
          : 'Something went wrong on the way. You can send the same details from your email app instead.'}
      </p>
      {!sent && (
        <>
          <a href={mailtoHref} className={buttonStyles('primary', 'mt-6')}>
            Send from my email app
          </a>
          <p className="mx-auto mt-4 max-w-sm text-sm text-ink-soft">
            Or write to{' '}
            <a href={`mailto:${SCHOOL.email}`} className={linkStyle}>
              {SCHOOL.email}
            </a>{' '}
            or call{' '}
            <a href={SCHOOL.phones[0].href} className={linkStyle}>
              {SCHOOL.phones[0].display}
            </a>
            .
          </p>
        </>
      )}
      <div className="mt-6 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  )
}
