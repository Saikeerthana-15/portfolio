import { useState } from 'react'
import { motion } from 'framer-motion'
import { Compass, Cpu, GraduationCap, MapPin, ShieldCheck, Sparkles } from 'lucide-react'
import { ABOUT_DATA, PROFILE } from '../data/portfolioData'
import { SectionHeader } from './SectionHeader'

export function About() {
  const [activeStage, setActiveStage] = useState(0)

  return (
    <section id="about" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          number={ABOUT_DATA.sectionNumber}
          eyebrow="About"
          title={ABOUT_DATA.titleLine1}
          titleLine2={ABOUT_DATA.titleLine2}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7"
          >
            <div className="space-y-5 text-base leading-[1.75] text-[#A3A6B5] sm:text-[17px]">
              {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-[#F5F5F7]/95 font-normal' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Focus Interest Tags */}
            <div className="mt-10 border-t border-white/[0.07] pt-8">
              <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#A3A6B5] uppercase">
                <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" />
                <span>Technical Focus &amp; Interests</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {ABOUT_DATA.interests.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/[0.09] bg-[#12151D] px-3 py-1.5 text-xs font-medium text-[#F5F5F7]/90 transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Dossier & Lifecycle Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="flex flex-col gap-5 lg:col-span-5"
          >
            {/* Minimal Dossier Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-lg border border-white/[0.08] bg-[#12151D]/90 p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] tracking-[0.16em] text-[#A3A6B5] uppercase">
                      Academic Track
                    </span>
                    <h3 className="mt-1.5 font-display text-base font-medium text-[#F5F5F7]">
                      {PROFILE.degree}
                    </h3>
                    <p className="mt-1 text-sm text-[#A3A6B5]">{PROFILE.college}</p>
                  </div>
                  <GraduationCap className="h-5 w-5 shrink-0 text-[#8B5CF6]" />
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-white/[0.06] pt-3 font-mono text-xs text-[#A3A6B5]">
                  <span>
                    Graduation: <strong className="font-medium text-[#F5F5F7]">{PROFILE.graduation}</strong>
                  </span>
                  <span className="text-white/20">·</span>
                  <span>
                    CGPA: <strong className="font-medium text-[#63D9E8]">{PROFILE.cgpa}</strong>
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-white/[0.08] bg-[#12151D]/90 p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#A3A6B5] uppercase">
                    <MapPin className="h-3.5 w-3.5 text-[#4D8DFF]" />
                    <span>Base</span>
                  </div>
                  <p className="mt-2 font-display text-sm font-medium text-[#F5F5F7]">
                    {PROFILE.location}
                  </p>
                </div>

                <div className="rounded-lg border border-white/[0.08] bg-[#12151D]/90 p-4">
                  <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#A3A6B5] uppercase">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#63D9E8]" />
                    <span>Status</span>
                  </div>
                  <p className="mt-2 font-display text-sm font-medium text-[#F5F5F7]">
                    Open to Roles
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Lifecycle Visualization */}
            <div className="rounded-lg border border-white/[0.08] bg-[#10121A] p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#A3A6B5] uppercase">
                  <Compass className="h-3.5 w-3.5 text-[#4D8DFF]" />
                  <span>Engineering Lifecycle</span>
                </div>
                <Cpu className="h-3.5 w-3.5 text-[#8B5CF6]" />
              </div>

              <div className="space-y-2">
                {ABOUT_DATA.lifecycleStages.map((stage, idx) => {
                  const isActive = activeStage === idx
                  return (
                    <button
                      key={stage.step}
                      type="button"
                      onClick={() => setActiveStage(idx)}
                      onMouseEnter={() => setActiveStage(idx)}
                      className={`w-full rounded-md border px-3.5 py-2.5 text-left transition-all ${
                        isActive
                          ? 'border-[#8B5CF6]/45 bg-[#12151D]'
                          : 'border-white/[0.05] bg-transparent hover:border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`font-mono text-[11px] ${
                              isActive ? 'text-[#63D9E8]' : 'text-[#A3A6B5]/60'
                            }`}
                          >
                            {stage.step}
                          </span>
                          <span className="font-display text-sm font-medium text-[#F5F5F7]">
                            {stage.title}
                          </span>
                        </div>
                        <span
                          className={`h-1.5 w-1.5 rounded-full transition-colors ${
                            isActive ? 'bg-[#8B5CF6]' : 'bg-white/15'
                          }`}
                        />
                      </div>
                      {isActive && (
                        <p className="mt-1.5 pl-6 text-xs leading-relaxed text-[#A3A6B5]">
                          {stage.detail}
                        </p>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
