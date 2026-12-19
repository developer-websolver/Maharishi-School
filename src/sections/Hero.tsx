import type { CSSProperties } from 'react'
import InfoBar from '../components/sections/InfoBar'
import ButtonLink from '../components/ui/ButtonLink'
import { buttonPair } from '../components/ui/buttonStyles'
import Container from '../components/ui/Container'
import Eyebrow from '../components/ui/Eyebrow'
import TreeMark from '../components/ui/TreeMark'
import HeroSlides from '../components/sections/HeroSlides'
import { useSlideIndex } from '../hooks/useSlideIndex'
import { IMAGES } from '../data/images'

/**
 * On desktop the photo fades out on its left and bottom edges so it dissolves into
 * the page behind the headline. Its top edge is left clean, flush under the header.
 */
const FADE_DESKTOP: CSSProperties = {
  maskImage:
    'linear-gradient(to right, transparent 0%, black 38%), linear-gradient(to bottom, black 0%, black 90%, transparent 100%)',
  maskComposite: 'intersect',
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, black 38%), linear-gradient(to bottom, black 0%, black 90%, transparent 100%)',
  WebkitMaskComposite: 'source-in',
}

const FADE_MOBILE: CSSProperties = {
  maskImage: 'linear-gradient(to bottom, transparent 0%, black 22%, black 85%, transparent 100%)',
  WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 22%, black 85%, transparent 100%)',
}

export default function Hero() {
  const slide = useSlideIndex(IMAGES.heroSlides.length, 5000)

  return (
    <>
      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-white via-mist-50 to-mist-100">
        {/* Soft green glow behind the photo, plus faint leaf sprigs in the corners. */}
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_78%_45%,var(--color-mist-200),transparent_70%)]"
          aria-hidden="true"
        />
        {/* Fades the green into white at the bottom so the hero meets the next section without a hard line. */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-white via-white/80 to-transparent"
          aria-hidden="true"
        />
        <TreeMark className="-right-16 -top-16 w-64 text-leaf-500/[0.10] lg:w-80" />

        {/* Desktop: photo fills the right side behind the text. Below xl it covers a fixed
            share of the width; from xl up it keeps the photo's own proportions. */}
        <div
          className="absolute bottom-14 right-0 top-0 hidden w-[62%] lg:block xl:aspect-[964/486] xl:w-auto xl:max-w-[66%]"
          style={FADE_DESKTOP}
          aria-hidden="true"
        >
          <HeroSlides index={slide} decorative delay={150} />
        </div>

        <Container className="relative grid items-center pt-12 sm:pt-16 lg:min-h-[36rem] lg:grid-cols-2 lg:pb-28 lg:pt-16">
          {/* Anchored to the content column, so it stays next to the text on wide screens. */}
          <TreeMark className="-bottom-16 -left-16 hidden w-80 text-leaf-500/[0.12] sm:block lg:w-[26rem]" />
          <div>
            <div className="animate-fade-up">
              <Eyebrow>The Knowledge Gurukul in Anna Nagar</Eyebrow>
            </div>
            {/* Each line slides up from behind its own mask. */}
            <h1 className="mt-6 text-[2.5rem] font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.5rem]">
              {[
                { text: <>Nurturing Knowledge,</>, delay: 150 },
                { text: <>Character &amp;</>, delay: 290 },
                { text: <span className="text-saffron-500">Consciousness</span>, delay: 430 },
              ].map(({ text, delay }, index) => (
                <span key={index} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                  <span className="block animate-reveal-line" style={{ animationDelay: `${delay}ms` }}>
                    {text}
                  </span>
                </span>
              ))}
            </h1>
            <p className="mt-6 max-w-md animate-fade-up text-lg text-ink-soft" style={{ animationDelay: '650ms' }}>
              A holistic education for the complete development of every child.
            </p>
            <div className={`mt-9 ${buttonPair} max-sm:grid-cols-[0.9fr_1.1fr]`}>
              <div className="animate-fade-up" style={{ animationDelay: '850ms' }}>
                <ButtonLink href="#admissions">
                  Admissions Open
                </ButtonLink>
              </div>
              <div className="animate-fade-up " style={{ animationDelay: '980ms' }}>
                {/* Keeps its arrow on phones, where button pairs otherwise hide icons. */}
                <ButtonLink href="#about" variant="outline" arrow className="max-sm:gap-1 max-sm:[&_svg]:block! max-sm:[&_svg]:size-3.5 max-sm:[&_svg]:shrink-0">
                  Explore Our School
                </ButtonLink>
              </div>


            </div>
          </div>
        </Container>

        {/* Mobile and tablet: photo sits below the text. */}
        <div className="relative -mt-2 aspect-[5/4] w-full md:aspect-[2/1] lg:hidden" style={FADE_MOBILE}>
          <HeroSlides index={slide} delay={300} />
        </div>
      </section>

      <InfoBar />
    </>
  )
}
