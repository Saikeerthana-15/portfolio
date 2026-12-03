import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, Terminal as TerminalIcon, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export type NavSectionId = 'home' | 'about' | 'skills' | 'projects' | 'education' | 'contact'

interface NavbarProps {
  activeSection: NavSectionId
  onOpenTerminal: () => void
}

const NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

export function Navbar({ activeSection, onOpenTerminal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const scrollToSection = (id: NavSectionId) => {
    setMobileOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/[0.07] bg-[#08090D]/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection('home')
          }}
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-[#F5F5F7]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-[#12151D] font-mono text-xs font-semibold text-[#63D9E8] transition-colors group-hover:border-[#8B5CF6]/60 group-hover:text-[#F5F5F7]">
            SK
          </span>
          <span className="font-display tracking-tight text-[#F5F5F7]/90 transition-colors group-hover:text-white">
            {PROFILE.shortBrand}
          </span>
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.id)
                }}
                className={`relative px-3.5 py-2 text-xs font-medium tracking-wide transition-colors ${
                  isActive ? 'text-[#F5F5F7]' : 'text-[#A3A6B5] hover:text-[#F5F5F7]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-x-2 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#8B5CF6] via-[#4D8DFF] to-[#63D9E8]"
                  />
                )}
              </a>
            )
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open Developer Terminal"
            className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#12151D]/80 px-3 py-1.5 font-mono text-xs text-[#A3A6B5] transition-all hover:border-[#63D9E8]/50 hover:text-[#F5F5F7]"
          >
            <TerminalIcon className="h-3.5 w-3.5 text-[#63D9E8]" />
            <span>Terminal</span>
          </button>

          <a
            href={PROFILE.resumePath}
            download={PROFILE.resumeFilename}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F7] transition-all hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/25"
          >
            <Download className="h-3.5 w-3.5 text-[#8B5CF6]" />
            <span>Resume</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenTerminal}
            aria-label="Open Developer Terminal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#12151D] text-[#63D9E8]"
          >
            <TerminalIcon className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#12151D] text-[#F5F5F7]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-b border-white/10 bg-[#08090D]/95 backdrop-blur-xl lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollToSection(item.id)
                    }}
                    className={`flex items-center justify-between rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#12151D] text-[#F5F5F7]'
                        : 'text-[#A3A6B5] hover:bg-[#12151D]/60 hover:text-[#F5F5F7]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />}
                  </a>
                )
              })}

              <div className="mt-3 flex flex-col gap-2 border-t border-white/[0.08] pt-3">
                <a
                  href={PROFILE.resumePath}
                  download={PROFILE.resumeFilename}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 px-4 py-2.5 text-sm font-medium text-[#F5F5F7]"
                >
                  <Download className="h-4 w-4 text-[#8B5CF6]" />
                  <span>Download Resume</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
