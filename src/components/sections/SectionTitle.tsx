interface SectionTitleProps {
  children: string
  id?: string
  className?: string
}

/** Centred title flanked by thin orange rules (e.g. "School Highlights"). */
export default function SectionTitle({ children, id, className = '' }: SectionTitleProps) {
  return (
    <div className={`flex items-center justify-center gap-5 ${className}`.trim()}>
      <span className="h-px w-10 bg-saffron-500 sm:w-16" aria-hidden="true" />
      <h2 id={id} className="text-center font-display text-2xl font-semibold sm:text-3xl">
        {children}
      </h2>
      <span className="h-px w-10 bg-saffron-500 sm:w-16" aria-hidden="true" />
    </div>
  )
}
