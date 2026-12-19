import { X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { SCHOOL } from '../../data/site'
import AdmissionForm from './AdmissionForm'

interface ApplyModalProps {
  open: boolean
  onClose: () => void
}

/** "Apply Now" dialog. Uses the native <dialog> for focus trapping and Esc to close. */
export default function ApplyModal({ open, onClose }: ApplyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
      dialog.querySelector<HTMLElement>('input, select, textarea')?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  // Stop the page behind the dialog from scrolling.
  useEffect(() => {
    if (!open) return
    const previous = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = previous
    }
  }, [open])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="apply-title"
      onClose={onClose}
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> element itself.
        if (event.target === event.currentTarget) onClose()
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2.5rem)] max-w-[22rem] overflow-y-auto rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-forest-950/60 sm:max-w-lg sm:rounded-3xl"
    >
      <div className="p-4 sm:p-9">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-saffron-700 max-sm:text-[11px]">
              Apply Now
            </p>
            <h2 id="apply-title" className="mt-1.5 text-lg font-semibold leading-snug sm:mt-3 sm:text-3xl">
              Admissions Open <span className="whitespace-nowrap">{SCHOOL.academicYear.replace(/\s/g, '')}</span>
            </h2>
            <p className="mt-1 text-xs text-ink-soft sm:text-sm">{SCHOOL.classes}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admission form"
            className="inline-flex size-9 shrink-0 sm:size-10 items-center justify-center rounded-full border border-mist-300 text-forest-800 transition-colors hover:bg-mist-100"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 sm:mt-7">{open && <AdmissionForm onClose={onClose} />}</div>
      </div>
    </dialog>
  )
}
