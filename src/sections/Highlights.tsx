import { HighlightTiles } from '../components/sections/Highlights'
import SectionTitle from '../components/sections/SectionTitle'
import Container from '../components/ui/Container'
import Reveal from '../components/ui/Reveal'
import LeafAccent from '../components/ui/LeafAccent'
import { HIGHLIGHTS } from '../data/highlights'

export default function Highlights() {
  const featured = HIGHLIGHTS.filter((item) => item.featured)

  return (
    <section
      id="highlights"
      className="relative overflow-hidden bg-gradient-to-b from-mist-200 to-white py-20 sm:py-24 lg:py-28"
      aria-labelledby="highlights-title"
    >
      <LeafAccent variant="branch" className="-bottom-6 -left-8 hidden w-52 text-leaf-500/25 lg:block" />
      <Container className="relative">
        <Reveal>
          <SectionTitle id="highlights-title">School Highlights</SectionTitle>
        </Reveal>
        <div className="mt-10 lg:mt-12">
          <HighlightTiles items={featured} />
        </div>
      </Container>
    </section>
  )
}
