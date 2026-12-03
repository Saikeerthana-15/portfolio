import { motion } from 'framer-motion'
import { Award, BookOpenCheck } from 'lucide-react'
import { ACHIEVEMENT, CERTIFICATIONS } from '../data/portfolioData'
import { SectionHeader } from './SectionHeader'

const PROVIDER_ACCENTS = {
  violet: 'border-[#8B5CF6]/35 text-[#8B5CF6]',
  blue: 'border-[#4D8DFF]/35 text-[#4D8DFF]',
  cyan: 'border-[#63D9E8]/35 text-[#63D9E8]',
} as const

export function Certifications() {
  return (
    <section id="certifications" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          number="05"
          eyebrow="Recognition &amp; Credentials"
          title="Always learning."
        />

        {/* Featured Achievement Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-8 rounded-xl border border-[#8B5CF6]/35 bg-gradient-to-r from-[#12151D] via-[#131726] to-[#12151D] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 text-[#8B5CF6]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#63D9E8] uppercase">
                  Achievement
                </span>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#F5F5F7] sm:text-xl">
                  {ACHIEVEMENT.title}
                </h3>
                <p className="mt-1 text-sm text-[#A3A6B5]">{ACHIEVEMENT.context}</p>
              </div>
            </div>

            <span className="w-fit shrink-0 rounded-md border border-white/10 bg-[#08090D]/90 px-3 py-1.5 font-mono text-xs text-[#F5F5F7]">
              {ACHIEVEMENT.badge}
            </span>
          </div>
        </motion.div>

        {/* Provider Credential Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {CERTIFICATIONS.map((group, idx) => (
            <motion.div
              key={group.provider}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-[#12151D] p-6 transition-colors hover:border-white/15"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span
                    className={`rounded border bg-[#08090D] px-2.5 py-1 font-mono text-[11px] font-medium tracking-wider uppercase ${PROVIDER_ACCENTS[group.accent]}`}
                  >
                    {group.provider}
                  </span>
                  <BookOpenCheck className="h-4 w-4 text-[#A3A6B5]/60" />
                </div>

                <p className="text-xs leading-relaxed text-[#A3A6B5]">{group.focus}</p>

                <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4">
                  {group.courses.map((course) => (
                    <li
                      key={course}
                      className="flex items-start gap-2.5 text-sm text-[#F5F5F7]/90"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#63D9E8]" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/[0.06] pt-3 font-mono text-[11px] text-[#A3A6B5]/70">
                {group.courses.length} {group.courses.length === 1 ? 'certification' : 'certifications'}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
