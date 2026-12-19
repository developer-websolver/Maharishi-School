import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Becomes true the first time the element scrolls into view, and stays true.
 * With reduced motion it starts as true, so nothing is hidden or animated.
 */
export function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(() => prefersReducedMotion())

  useEffect(() => {
    const element = ref.current
    if (inView || !element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      // Start as soon as the top edge enters the lower part of the screen, so the
      // animation is already under way while the content scrolls into place.
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [inView])

  return [ref, inView] as const
}
