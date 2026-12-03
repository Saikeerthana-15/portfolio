import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Calendar, GraduationCap, MapPin } from 'lucide-react'
import { EDUCATION } from '../data/portfolioData'
import { SectionHeader } from './SectionHeader'

export function Education() {
  const timelineRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section
      id="education"
      className="relative border-t border-white/[0.06] bg-[#10121A]/40 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          number="04"
          eyebrow="Academic Foundation"
          title="My academic journey."
        />

        <div ref={timelineRef} className="relative mx-auto max-w-4xl pl-7 sm:pl-10">
          {/* Static background hairline */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-white/[0.08] sm:left-[15px]"
          />

          {/* Scroll-triggered gradient beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-[#8B5CF6] via-[#4D8DFF] to-[#63D9E8] sm:left-[15px]"
          />

          <div className="space-y-8">
            {EDUCATION.map((item, idx) => (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="relative"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 top-6 flex h-[23px] w-[23px] items-center justify-center rounded-full border bg-[#08090D] sm:-left-10 sm:h-[31px] sm:w-[31px] ${
                    item.current
                      ? 'border-[#8B5CF6] shadow-[0_0_16px_rgba(139,92,246,0.4)]'
                      : 'border-white/20'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      item.current ? 'bg-[#63D9E8]' : 'bg-[#A3A6B5]/70'
                    }`}
                  />
                </span>

                {/* Card */}
                <div className="rounded-xl border border-white/[0.08] bg-[#12151D] p-6 transition-colors hover:border-white/15 sm:p-7">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                        <span className="text-[#8B5CF6]">EDUCATION {item.number}</span>
                        {item.current && (
                          <span className="rounded border border-[#63D9E8]/35 bg-[#63D9E8]/10 px-2 py-0.5 text-[10px] text-[#63D9E8] uppercase">
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#F5F5F7]">
                        {item.institution}
                      </h3>
                      <p className="mt-1 flex items-center gap-2 text-sm font-medium text-[#A3A6B5]">
                        <GraduationCap className="h-4 w-4 shrink-0 text-[#4D8DFF]" />
                        <span>{item.degree}</span>
                      </p>
                    </div>

                    <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-[#08090D] px-3 py-1.5 font-mono text-xs text-[#F5F5F7]">
                        <span className="text-[#A3A6B5]">{item.scoreLabel}:</span>
                        <span className="font-semibold text-[#63D9E8]">{item.scoreValue}</span>
                      </span>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.06] pt-4 font-mono text-xs text-[#A3A6B5]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#8B5CF6]" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#4D8DFF]" />
                      {item.location}
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
