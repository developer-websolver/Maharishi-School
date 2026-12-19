import { useEffect, useRef, useState } from 'react'

interface CountUpProps {
  to: number
  from?: number
  /** Animation length in milliseconds. */
  duration?: number
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Counts up to `to` the first time it scrolls into view. With reduced motion
 * enabled it shows the final number straight away.
 */
export default function CountUp({ to, from = 0, duration = 1800 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(() => (prefersReducedMotion() ? to : from))

  useEffect(() => {
    const element = ref.current
    if (!element || prefersReducedMotion()) return

    let frame = 0
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()

        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
          setValue(Math.round(from + (to - from) * eased))
          if (progress < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )

    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to, from, duration])

  return (
    <span ref={ref} className="relative inline-block tabular-nums">
      {/* The invisible final value reserves the width, so nothing shifts while counting. */}
      <span className="invisible" aria-hidden="true">
        {to}
      </span>
      <span className="absolute left-0 top-0" aria-hidden="true">
        {value}
      </span>
      <span className="sr-only">{to}</span>
    </span>
  )
}
