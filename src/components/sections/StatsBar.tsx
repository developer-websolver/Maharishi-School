import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export interface Stat {
  icon: LucideIcon
  label: string
  value: ReactNode
}

interface StatsBarProps {
  items: Stat[]
  className?: string
}

/** Slim white bar of three facts, shared by the hero and the Admissions section. */
export default function StatsBar({ items, className = '' }: StatsBarProps) {
  return (
    <dl
      className={`grid divide-y divide-mist-200 rounded-2xl border border-mist-200 bg-white shadow-[0_10px_30px_-12px_rgb(18_63_25/0.18)] lg:grid-cols-3 lg:divide-x lg:divide-y-0 ${className}`.trim()}
    >
      {items.map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-3 px-6 py-5 lg:px-5 lg:py-6 xl:gap-4 xl:px-8">
          <Icon className="size-7 shrink-0 text-forest-700" strokeWidth={1.5} aria-hidden="true" />
          <div>
            <dt className="text-xs font-medium uppercase tracking-wider text-ink-soft">{label}</dt>
            <dd className="font-display text-base font-semibold text-forest-800">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
