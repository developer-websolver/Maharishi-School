import type { Highlight } from '../../data/highlights'
import Reveal from '../ui/Reveal'

interface HighlightsProps {
  items: Highlight[]
}

/** Compact icon tiles that appear one after another as they scroll into view. */
export function HighlightTiles({ items }: HighlightsProps) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {items.map(({ title, icon: Icon }, index) => (
        <Reveal as="li" key={title} delay={(index % 4) * 90}>
          <div className="flex h-full flex-col items-center gap-4 rounded-2xl border border-mist-200 bg-white/70 px-5 py-8 text-center transition-colors duration-200 hover:border-leaf-400 hover:bg-white">
            <Icon className="size-8 text-forest-700" strokeWidth={1.4} aria-hidden="true" />
            <span className="text-sm font-medium leading-snug text-forest-800 sm:text-[15px]">{title}</span>
          </div>
        </Reveal>
      ))}
    </ul>
  )
}
