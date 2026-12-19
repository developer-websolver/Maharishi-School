import type { ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

interface RevealHeadingProps {
  id?: string
  level?: 'h2' | 'h3'
  className?: string
  delay?: number
  children: ReactNode
}

/** A heading whose text slides up from behind a mask when it scrolls into view. */
export default function RevealHeading({ id, level: Tag = 'h2', className = '', delay = 0, children }: RevealHeadingProps) {
  const [ref, shown] = useInView<HTMLHeadingElement>()

  return (
    <Tag ref={ref} id={id} className={className}>
      <span className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
        <span
          style={{ transitionDelay: shown ? `${delay}ms` : '0ms' }}
          className={`block transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            shown ? 'translate-y-0' : 'translate-y-[110%]'
          }`}
        >
          {children}
        </span>
      </span>
    </Tag>
  )
}
