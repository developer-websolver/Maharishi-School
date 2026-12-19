import { IMAGES } from '../../data/images'

const SLIDES = IMAGES.heroSlides

interface HeroSlidesProps {
  /** Which slide is showing. */
  index: number
  /** Hide the photos from assistive tech (used for the desktop copy). */
  decorative?: boolean
  /** Milliseconds before the first photo fades in on page load. */
  delay?: number
}

/** The hero photos stacked on top of each other; the current one fades in over the rest. */
export default function HeroSlides({ index, decorative = false, delay = 0 }: HeroSlidesProps) {
  return (
    <div className="absolute inset-0 animate-fade-scale" style={{ animationDelay: `${delay}ms` }}>
      {SLIDES.map((slide, position) => (
        <img
          key={slide.src}
          src={slide.src}
          alt={decorative ? '' : slide.alt}
          width={964}
          height={486}
          aria-hidden={decorative || position !== index ? true : undefined}
          fetchPriority={position === 0 ? 'high' : undefined}
          style={{ objectPosition: slide.position }}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-[1400ms] ease-in-out will-change-[opacity] ${
            position === index ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}
    </div>
  )
}
