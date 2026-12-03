import { useEffect, useState } from 'react'
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion'
import { Navbar, NavSectionId } from './components/Navbar'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Skills } from './components/Skills'
import { Projects } from './components/Projects'
import { Education } from './components/Education'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { DeveloperTerminal } from './components/DeveloperTerminal'
import { Footer } from './components/Footer'

const OBSERVED_SECTIONS: NavSectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'contact',
]

export function App() {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home')
  const [terminalOpen, setTerminalOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as NavSectionId
            if (OBSERVED_SECTIONS.includes(id)) {
              setActiveSection(id)
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.05,
      }
    )

    for (const id of OBSERVED_SECTIONS) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  // Keyboard shortcut Ctrl/Cmd + ` or Ctrl/Cmd + K to toggle terminal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === '`')) {
        e.preventDefault()
        setTerminalOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08090D] text-[#F5F5F7]">
        {/* Architectural Grid & Subtle Grain */}
        <div
          aria-hidden="true"
          className="bg-architectural-grid pointer-events-none fixed inset-0 z-0 opacity-75"
        />
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none fixed inset-0 z-0"
        />

        {/* Scroll Progress Indicator */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: '0% 50%' }}
          className="fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-[#8B5CF6] via-[#4D8DFF] to-[#63D9E8]"
        />

        <Navbar
          activeSection={activeSection}
          onOpenTerminal={() => setTerminalOpen(true)}
        />

        <main className="relative z-10">
          <Hero onOpenTerminal={() => setTerminalOpen(true)} />
          <About />
          <Skills />
          <Projects />
          <Education />
          <Certifications />
          <Contact />
        </main>

        <Footer onOpenTerminal={() => setTerminalOpen(true)} />

        <DeveloperTerminal
          open={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />
      </div>
    </MotionConfig>
  )
}

export default App
