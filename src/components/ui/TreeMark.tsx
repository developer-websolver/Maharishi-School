import { IMAGES } from '../../data/images'

interface TreeMarkProps {
  /** Size, position and colour. Colour (with its opacity) comes from the text colour. */
  className?: string
}

/**
 * The tree and leaves from the school logo, used as a faint decorative
 * watermark. It is a mask, so it takes whatever text colour it is given.
 */
export default function TreeMark({ className = '' }: TreeMarkProps) {
  const mask = `url(${IMAGES.treeMark})`

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute aspect-[888/870] bg-current ${className}`.trim()}
      style={{
        maskImage: mask,
        WebkitMaskImage: mask,
        maskSize: 'contain',
        WebkitMaskSize: 'contain',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskPosition: 'center',
        WebkitMaskPosition: 'center',
      }}
    />
  )
}
