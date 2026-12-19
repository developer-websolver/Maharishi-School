import { Send } from 'lucide-react'
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { ADMISSION_CLASSES, SCHOOL } from '../../data/site'
import { mailtoUrl, submitEnquiry, validateEmail, validateName, validatePhone } from '../../lib/form'
import { buttonStyles } from '../ui/buttonStyles'
import Field from '../ui/Field'
import { inputClass } from '../ui/formStyles'
import SubmitOutcome from './SubmitOutcome'

interface Values {
  name: string
  email: string
  phone: string
  className: string
  message: string
}

type Errors = Partial<Record<keyof Values, string>>

const EMPTY: Values = { name: '', email: '', phone: '', className: '', message: '' }

function validate(field: keyof Values, value: string): string | undefined {
  switch (field) {
    case 'name':
      return validateName(value)
    case 'email':
      return validateEmail(value)
    case 'phone':
      return validatePhone(value)
    case 'className':
      return value ? undefined : 'Please select the class.'
    case 'message':
      return value.trim() ? undefined : 'Please write your message.'
  }
}

function mailSubject(values: Values) {
  const year = SCHOOL.academicYear.replace(/\s/g, '')
  return `Admission enquiry ${year} — ${values.className} — ${values.name.trim()}`
}

function buildMailto(values: Values) {
  const lines = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Class: ${values.className}`,
  ]
  lines.push('', values.message.trim())
  return mailtoUrl(mailSubject(values), lines)
}

interface AdmissionFormProps {
  onClose: () => void
}

export default function AdmissionForm({ onClose }: AdmissionFormProps) {
  const [values, setValues] = useState<Values>(EMPTY)
  const [errors, setErrors] = useState<Errors>({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<'editing' | 'sending' | 'sent' | 'failed'>('editing')
  const honeyRef = useRef<HTMLInputElement>(null)

  const fields = Object.keys(EMPTY) as (keyof Values)[]

  const update =
    (field: keyof Values) =>
      (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const value = event.target.value
        setValues((current) => ({ ...current, [field]: value }))
        if (errors[field]) setErrors((current) => ({ ...current, [field]: validate(field, value) }))
      }

  // Only validate on blur after a first submit attempt, so an error never
  // appears and shifts the layout under the visitor's click.
  const check = (field: keyof Values) => () => {
    if (!attempted) return
    setErrors((current) => ({ ...current, [field]: validate(field, values[field]) }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return
    setAttempted(true)
    const found: Errors = {}
    for (const field of fields) {
      const message = validate(field, values[field])
      if (message) found[field] = message
    }
    setErrors(found)

    const firstInvalid = fields.find((field) => found[field])
    if (firstInvalid) {
      document.getElementById(`apply-${firstInvalid}`)?.focus()
      return
    }

    setStatus('sending')
    const sent = await submitEnquiry(mailSubject(values), {
      Name: values.name.trim(),
      Phone: values.phone.trim(),
      // Lower-case "email" lets the school reply straight to the parent.
      email: values.email.trim(),
      Class: values.className,
      Message: values.message.trim(),
      _honey: honeyRef.current?.value ?? '',
    })
    setStatus(sent ? 'sent' : 'failed')
  }

  const aria = (field: keyof Values) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `apply-${field}-error` : undefined,
  })

  if (status === 'sent' || status === 'failed') {
    return (
      <SubmitOutcome sent={status === 'sent'} mailtoHref={buildMailto(values)}>
        {status === 'failed' && (
          <button type="button" onClick={() => setStatus('editing')} className={buttonStyles('outline')}>
            Back to the form
          </button>
        )}
        <button type="button" onClick={onClose} className={buttonStyles(status === 'sent' ? 'primary' : 'outline')}>
          Close
        </button>
      </SubmitOutcome>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-3 sm:space-y-5">
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-5">
        <Field id="apply-name" label="Name" error={errors.name} required>
          <input
            id="apply-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Parent / guardian name"
            value={values.name}
            onChange={update('name')}
            onBlur={check('name')}
            className={inputClass(!!errors.name, true)}
            required
            {...aria('name')}
          />
        </Field>

        <Field id="apply-email" label="Email Address" error={errors.email} required>
          <input
            id="apply-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={update('email')}
            onBlur={check('email')}
            className={inputClass(!!errors.email, true)}
            required
            {...aria('email')}
          />
        </Field>
      </div>

      <div className="grid gap-3 min-[360px]:grid-cols-2 sm:gap-5">
        <Field id="apply-phone" label="Mobile Number" error={errors.phone} required>
          <input
            id="apply-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="Mobile number"
            value={values.phone}
            onChange={update('phone')}
            onBlur={check('phone')}
            className={inputClass(!!errors.phone, true)}
            required
            {...aria('phone')}
          />
        </Field>

        <Field id="apply-className" label="Class applying for" error={errors.className} required>
          <select
            id="apply-className"
            name="class"
            value={values.className}
            onChange={update('className')}
            onBlur={check('className')}
            className={inputClass(!!errors.className, true)}
            required
            {...aria('className')}
          >
            <option value="" disabled>
              Select class
            </option>
            {ADMISSION_CLASSES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="apply-message" label="Message" error={errors.message} required>
        <textarea
          id="apply-message"
          name="message"
          rows={4}
          placeholder="Any questions for us?"
          value={values.message}
          onChange={update('message')}
          onBlur={check('message')}
          className={`${inputClass(!!errors.message, true)} h-16 resize-y sm:h-auto`}
          required
          {...aria('message')}
        />
      </Field>

      {/* Spam trap: hidden from people, filled in by bots. */}
      <input ref={honeyRef} type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />

      <button
        type="submit"
        disabled={status === 'sending'}
        className={buttonStyles('primary', 'w-full disabled:cursor-wait disabled:opacity-60')}
      >
        {status === 'sending' ? 'Sending…' : 'Apply for Admission'}
        <Send className="size-4" aria-hidden="true" />
      </button>
      <p role="status" className="sr-only">
        {status === 'sending' ? 'Sending your enquiry' : ''}
      </p>
      <p className="text-center text-xs text-ink-soft">
        Our Admissions team will be in touch with you shortly.
      </p>
    </form>
  )
}
