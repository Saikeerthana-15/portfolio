import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, Download, Github, Linkedin, Mail, Terminal } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { HeroOrb } from './HeroOrb'

interface HeroProps {
  onOpenTerminal: () => void
}

export function Hero({ onOpenTerminal }: HeroProps) {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-20 pb-14 lg:pt-24"
    >
      {/* Ambient Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#8B5CF6]/[0.12] blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] rounded-full bg-[#4D8DFF]/[0.1] blur-[140px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#A3A6B5] uppercase">
              {PROFILE.topLabel}
            </span>
            <span className="hidden h-3 w-px bg-white/15 sm:inline-block" />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#12151D]/90 px-3 py-1 text-xs font-medium text-[#F5F5F7]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#63D9E8] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#63D9E8]" />
              </span>
              {PROFILE.status}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[2.65rem] leading-[1.03] font-semibold tracking-[-0.035em] text-[#F5F5F7] sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem]"
          >
            {PROFILE.heroHeadlineLine1}{' '}
            <span className="text-gradient-ai">{PROFILE.heroHeadlineHighlight}</span>
            <br />
            <span className="text-[#F5F5F7]/92">{PROFILE.heroHeadlineLine2}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#A3A6B5] sm:text-lg"
          >
            {PROFILE.heroDescription}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex items-center gap-2.5 rounded-md bg-gradient-to-r from-[#8B5CF6] to-[#4D8DFF] px-5 py-3 text-sm font-medium text-white shadow-[0_0_24px_rgba(139,92,246,0.22)] transition-all hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5CF6]"
            >
              <span>Explore My Projects</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </button>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeFilename}
              className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#12151D] px-5 py-3 text-sm font-medium text-[#F5F5F7] transition-all hover:border-white/30 hover:bg-[#171B26]"
            >
              <Download className="h-4 w-4 text-[#63D9E8]" />
              <span>Download Resume</span>
            </a>

            <button
              type="button"
              onClick={onOpenTerminal}
              className="inline-flex items-center gap-2 rounded-md border border-white/[0.08] bg-transparent px-4 py-3 font-mono text-xs text-[#A3A6B5] transition-colors hover:border-[#63D9E8]/40 hover:text-[#F5F5F7]"
            >
              <Terminal className="h-3.5 w-3.5 text-[#63D9E8]" />
              <span>keerthana@portfolio</span>
            </button>
          </motion.div>

          {/* Socials & Metadata Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/[0.07] pt-6"
          >
            <div className="flex items-center gap-2.5">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#12151D] text-[#A3A6B5] transition-all hover:border-[#8B5CF6]/50 hover:text-[#F5F5F7]"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#12151D] text-[#A3A6B5] transition-all hover:border-[#4D8DFF]/50 hover:text-[#F5F5F7]"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send Email"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-[#12151D] text-[#A3A6B5] transition-all hover:border-[#63D9E8]/50 hover:text-[#F5F5F7]"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs text-[#A3A6B5]">
              <span>{PROFILE.location}</span>
              <span className="text-white/20">·</span>
              <span>B.E. CSE (AI &amp; ML) · Graduating {PROFILE.graduation}</span>
            </div>
          </motion.div>
        </div>

        {/* Right Interactive AI Core Column */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center lg:col-span-5"
        >
          <HeroOrb />
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85, duration: 0.6 }}
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#A3A6B5]/70 transition-colors hover:text-[#F5F5F7] md:flex"
      >
        <span className="font-mono text-[10px] tracking-[0.24em] uppercase">Scroll</span>
        <span className="flex items-center gap-1">
          <span className="h-6 w-px bg-gradient-to-b from-[#8B5CF6] to-transparent" />
          <ArrowDownRight className="h-3.5 w-3.5 text-[#63D9E8] transition-transform group-hover:translate-y-0.5" />
        </span>
      </motion.a>
    </section>
  )
}
