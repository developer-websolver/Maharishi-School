import { Send } from 'lucide-react'
import { useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { mailtoUrl, submitEnquiry, validateEmail, validateName, validatePhone } from '../../lib/form'
import { buttonStyles } from '../ui/buttonStyles'
import Field from '../ui/Field'
import { inputClass } from '../ui/formStyles'
import SubmitOutcome from './SubmitOutcome'

const SUBJECTS = [
  'Admissions enquiry',
  'Campus visit',
  'Fee structure',
  'School bus facility',
  'General enquiry',
]

interface FormValues {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const EMPTY: FormValues = { name: '', email: '', phone: '', subject: '', message: '' }

function validateField(field: keyof FormValues, raw: string): string | undefined {
  const value = raw.trim()
  switch (field) {
    case 'name':
      return validateName(value)
    case 'email':
      return validateEmail(value)
    case 'phone':
      return validatePhone(value)
    case 'subject':
      return value ? undefined : 'Please choose a subject.'
    case 'message':
      if (!value) return 'Please write your message.'
      if (value.length < 10) return 'Message must be at least 10 characters.'
      return undefined
  }
}

function validateAll(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  for (const field of Object.keys(values) as (keyof FormValues)[]) {
    const message = validateField(field, values[field])
    if (message) errors[field] = message
  }
  return errors
}

function mailSubject(values: FormValues) {
  return `Website contact form: ${values.subject} — ${values.name.trim()}`
}

function buildMailto(values: FormValues) {
  return mailtoUrl(mailSubject(values), [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    '',
    values.message.trim(),
  ])
}

export default function EnquiryForm() {
  const [values, setValues] = useState<FormValues>(EMPTY)
  const [errors, setErrors] = useState<FormErrors>({})
  const [attempted, setAttempted] = useState(false)
  const [status, setStatus] = useState<'editing' | 'sending' | 'sent' | 'failed'>('editing')
  const honeyRef = useRef<HTMLInputElement>(null)

  const update =
    (field: keyof FormValues) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = event.target.value
      setValues((current) => ({ ...current, [field]: value }))
      // Clear an error as soon as the visitor starts fixing it.
      if (errors[field]) setErrors((current) => ({ ...current, [field]: validateField(field, value) }))
    }

  // Errors only appear on blur after a first submit attempt. Showing one while
  // the visitor is moving to the button would shift the layout under their click.
  const check = (field: keyof FormValues) => () => {
    if (!attempted) return
    setErrors((current) => ({ ...current, [field]: validateField(field, values[field]) }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'sending') return
    setAttempted(true)
    const found = validateAll(values)
    setErrors(found)

    const firstInvalid = (Object.keys(values) as (keyof FormValues)[]).find((field) => found[field])
    if (firstInvalid) {
      document.getElementById(`enquiry-${firstInvalid}`)?.focus()
      return
    }

    setStatus('sending')
    const sent = await submitEnquiry(mailSubject(values), {
      Name: values.name.trim(),
      Phone: values.phone.trim(),
      // Lower-case "email" lets the school reply straight to the visitor.
      email: values.email.trim(),
      Subject: values.subject,
      Message: values.message.trim(),
      _honey: honeyRef.current?.value ?? '',
    })
    setStatus(sent ? 'sent' : 'failed')
  }

  const aria = (field: keyof FormValues) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `enquiry-${field}-error` : undefined,
  })

  if (status === 'sent' || status === 'failed') {
    // A sent form starts again empty; a failed one keeps the visitor's text.
    const back = () => {
      if (status === 'sent') {
        setValues(EMPTY)
        setAttempted(false)
      }
      setStatus('editing')
    }
    return (
      <SubmitOutcome sent={status === 'sent'} mailtoHref={buildMailto(values)}>
        <button type="button" onClick={back} className={buttonStyles('outline')}>
          {status === 'sent' ? 'Send another enquiry' : 'Back to the form'}
        </button>
      </SubmitOutcome>
    )
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="enquiry-name" label="Name" error={errors.name} required>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your name"
            value={values.name}
            onChange={update('name')}
            onBlur={check('name')}
            className={inputClass(!!errors.name)}
            required
            {...aria('name')}
          />
        </Field>
        <Field id="enquiry-phone" label="Mobile Number" error={errors.phone} required>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="10-digit mobile number"
            value={values.phone}
            onChange={update('phone')}
            onBlur={check('phone')}
            className={inputClass(!!errors.phone)}
            {...aria('phone')}
            required
          />
        </Field>
      </div>

      <Field id="enquiry-email" label="Email" error={errors.email} required>
        <input
          id="enquiry-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={update('email')}
          onBlur={check('email')}
          className={inputClass(!!errors.email)}
          {...aria('email')}
          required
        />
      </Field>

      <Field id="enquiry-subject" label="Enquiry about" error={errors.subject} required>
        <select
          id="enquiry-subject"
          name="subject"
          value={values.subject}
          onChange={update('subject')}
          onBlur={check('subject')}
          className={inputClass(!!errors.subject)}
          required
          {...aria('subject')}
        >
          <option value="" disabled>
           Select a topic
          </option>
          {SUBJECTS.map((subject) => (
            <option key={subject} value={subject}>
              {subject}
            </option>
          ))}
        </select>
      </Field>

      <Field id="enquiry-message" label="Message" error={errors.message} required>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          placeholder="How can we help you?"
          value={values.message}
          onChange={update('message')}
          onBlur={check('message')}
          className={`${inputClass(!!errors.message)} resize-y`}
          required
          {...aria('message')}
        />
      </Field>

      {/* Spam trap: hidden from people, filled in by bots. */}
      <input ref={honeyRef} type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />

      <button
        type="submit"
        disabled={status === 'sending'}
        className={buttonStyles('primary', 'w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto')}
      >
        {status === 'sending' ? 'Sending…' : 'Request Callback'}
        <Send className="size-4" aria-hidden="true" />
      </button>
      <p role="status" className="sr-only">
        {status === 'sending' ? 'Sending your enquiry' : ''}
      </p>
   
    </form>
  )
}
