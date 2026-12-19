import library from '../assets/images/library-reading.webp'
import microscope from '../assets/images/microscope-class.webp'
import lab from '../assets/images/science-lab.webp'
import studentRaisingHand from '../assets/images/student-raising-hand.webp'
import logo from '../assets/brand/logo.png'
import logoWhite from '../assets/brand/logo-white.png'
import treeMark from '../assets/brand/tree-mark.png'

/** All photos used on the site. Swap a file or path here to change it everywhere. */
export const IMAGES = {
  logo,
  logoWhite,
  /** The logo's tree and leaves on a transparent background, used as a decorative watermark. */
  treeMark,
  /**
   * Home-page hero photos, in the order they slide. `position` is the crop focus
   * (CSS object-position). Add or remove entries to change the slideshow.
   */
  heroSlides: [
    {
      src: library,
      alt: 'Two smiling students reading in the school library',
      position: '72% center',
    },
    {
      src: lab,
      alt: 'A teacher guiding students through a science experiment',
      position: '50% center',
    },
    {
      src: microscope,
      alt: 'Students using microscopes in the school laboratory with their teacher',
      position: '50% 18%',
    },
  ],
  /** Not used on the page right now; kept for swapping into any section. */
  studentRaisingHand: {
    src: studentRaisingHand,
    alt: 'A smiling Maharishi Vidya Mandir student raising her hand in class',
  },
  microscope: {
    src: microscope,
    alt: 'Students using microscopes in the school laboratory with their teacher',
  },
  lab: {
    src: lab,
    alt: 'A teacher guiding students through a science experiment',
  },
  library: {
    src: library,
    alt: 'Two students reading in the school library',
  },
} as const
