interface EyebrowProps {
  children: string
  /** Use on dark backgrounds. */
  light?: boolean
  className?: string
}

/** Small uppercase label with a thin orange rule, as in the design reference. */
export default function Eyebrow({ children, light = false, className = '' }: EyebrowProps) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.22em] ${
        light ? 'text-white/90' : 'text-forest-800'
      } ${className}`.trim()}
    >
      {children}
      <span className="hidden h-px w-10 bg-saffron-500 sm:block" aria-hidden="true" />
    </p>
  )
}
