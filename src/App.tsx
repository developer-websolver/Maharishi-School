import { useState } from 'react'
import ApplyModal from './components/sections/ApplyModal'
import Footer from './components/layout/Footer'
import Header from './components/layout/Header'
import About from './sections/About'
import Academics from './sections/Academics'
import Admissions from './sections/Admissions'
import Contact from './sections/Contact'
import Hero from './sections/Hero'
import Highlights from './sections/Highlights'

export default function App() {
  const [applyOpen, setApplyOpen] = useState(false)
  const openApply = () => setApplyOpen(true)

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-full bg-forest-900 px-5 py-3 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <Header onApply={openApply} />
      <main id="main">
        <Hero />
        <About />
        <Highlights />
        <Academics onApply={openApply} />
        <Admissions onApply={openApply} />
        <Contact />
      </main>
      <Footer />
      <ApplyModal open={applyOpen} onClose={() => setApplyOpen(false)} />
    </>
  )
}
