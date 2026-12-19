import { SCHOOL } from '../data/site'

export function validateName(raw: string): string | undefined {
  const value = raw.trim()
  if (!value) return 'Please enter your name.'
  if (value.length < 2) return 'Name must be at least 2 characters.'
  return undefined
}

export function validateEmail(raw: string): string | undefined {
  const value = raw.trim()
  if (!value) return 'Please enter your email address.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return 'Please enter a valid email address.'
  return undefined
}

export function validatePhone(raw: string): string | undefined {
  const value = raw.trim()
  if (!value) return 'Please enter your phone number.'
  const digits = value.replace(/[\s\-()]/g, '')
  if (!/^(\+91|91|0)?[6-9]\d{9}$/.test(digits)) return 'Please enter a valid 10-digit mobile number.'
  return undefined
}

/**
 * This is a static site with no server, so enquiries are emailed to the school by
 * the FormSubmit service (https://formsubmit.co). The very first submission does not
 * deliver: FormSubmit emails an activation link to the school address, which must be
 * clicked once.
 */
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${SCHOOL.email}`

/** Resolves to true only when the service clearly confirms it accepted the enquiry. */
export async function submitEnquiry(subject: string, fields: Record<string, string>): Promise<boolean> {
  // The hidden "_honey" field is only ever filled in by spam bots.
  if (fields._honey) return false

  // The service can take most of a minute to answer, so give up only after 90 seconds.
  // (AbortSignal.timeout is missing on older phones.)
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), 90000)

  try {
    const response = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: subject, _template: 'table', _captcha: 'false', ...fields }),
      signal: controller.signal,
    })
    const reply = await response.text()
    const accepted = response.ok && String((JSON.parse(reply) as { success?: unknown }).success) === 'true'
    // Visitors see a simple fallback; the service's reason is here for whoever is debugging.
    if (!accepted) console.warn('Enquiry not sent:', response.status, reply)
    return accepted
  } catch (error) {
    console.warn('Enquiry not sent:', error)
    return false
  } finally {
    clearTimeout(timer)
  }
}

/** Fallback when sending fails: the same enquiry, ready in the visitor's email app. */
export function mailtoUrl(subject: string, lines: string[]) {
  return `mailto:${SCHOOL.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
}
