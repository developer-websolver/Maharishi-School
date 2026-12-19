import { useEffect, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Index of the current slide, moving to the next one every `intervalMs`. Stays on the first slide with reduced motion. */
export function useSlideIndex(count: number, intervalMs: number) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (count < 2 || prefersReducedMotion()) return
    const timer = setInterval(() => setIndex((current) => (current + 1) % count), intervalMs)
    return () => clearInterval(timer)
  }, [count, intervalMs])

  return index
}
