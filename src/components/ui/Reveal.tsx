import { useState, type ElementType, type ReactNode, type TransitionEvent } from 'react'
import { useInView } from '../../hooks/useInView'

type Variant = 'up' | 'fade' | 'scale'

interface RevealProps {
  /** Element to render (div, li, ...). */
  as?: ElementType
  /** `up` slides up while fading in, `scale` is for images, `fade` only fades. */
  variant?: Variant
  /** Milliseconds to wait before starting, for staggering siblings. */
  delay?: number
  className?: string
  children: ReactNode
}

// Full class names are written out so Tailwind can see them. Tailwind v4 moves
// elements with the `translate` and `scale` properties (not `transform`), so
// those are the properties that have to be transitioned.
const HIDDEN: Record<Variant, string> = {
  up: 'translate-y-5 opacity-0',
  scale: 'scale-[0.97] opacity-0',
  fade: 'opacity-0',
}
// A CSS transition uses the duration of the state it is heading to, so the
// duration has to be set for both states, not just the hidden one.
const DURATION: Record<Variant, string> = {
  up: 'duration-[900ms]',
  scale: 'duration-[1100ms]',
  fade: 'duration-[800ms]',
}
const SHOWN = 'translate-y-0 scale-100 opacity-100'

/** Fades its content in once, the first time it scrolls into view. */
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children }: RevealProps) {
  const [ref, shown] = useInView<HTMLElement>()
  const [settled, setSettled] = useState(false)

  // Keep the GPU layer only while the element is waiting for, or running, its animation.
  const onTransitionEnd = (event: TransitionEvent) => {
    if (event.target === event.currentTarget && event.propertyName === 'opacity') setSettled(true)
  }

  return (
    <Tag
      ref={ref}
      onTransitionEnd={onTransitionEnd}
      style={{ transitionDelay: shown ? `${delay}ms` : '0ms' }}
      className={`transition-[opacity,translate,scale] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        settled ? '' : 'will-change-[opacity,translate,scale]'
      } ${DURATION[variant]} ${shown ? SHOWN : HIDDEN[variant]} ${className}`.trim()}
    >
      {children}
    </Tag>
  )
}
