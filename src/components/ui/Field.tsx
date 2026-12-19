import type { ReactNode } from 'react'

interface FieldProps {
  id: string
  label: string
  error?: string
  /** Shows a red star after the label. Put `required` on the control too, so screen readers say so. */
  required?: boolean
  children: ReactNode
}

/** Label + control + inline error. The error id is `${id}-error`. */
export default function Field({ id, label, error, required, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-forest-800">
        {label}
        {required && (
          <span className="ml-0.5 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}
