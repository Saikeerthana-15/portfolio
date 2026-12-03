import { useState } from 'react'
import { motion } from 'framer-motion'
import { Layers } from 'lucide-react'
import { SKILL_CATEGORIES } from '../data/portfolioData'
import { SectionHeader } from './SectionHeader'

const ACCENT_MAP = {
  violet: {
    border: 'hover:border-[#8B5CF6]/40',
    activeBorder: 'border-[#8B5CF6]/55 bg-[#141724]',
    dot: 'bg-[#8B5CF6]',
    badge: 'text-[#8B5CF6]',
  },
  blue: {
    border: 'hover:border-[#4D8DFF]/40',
    activeBorder: 'border-[#4D8DFF]/55 bg-[#141724]',
    dot: 'bg-[#4D8DFF]',
    badge: 'text-[#4D8DFF]',
  },
  cyan: {
    border: 'hover:border-[#63D9E8]/40',
    activeBorder: 'border-[#63D9E8]/55 bg-[#141724]',
    dot: 'bg-[#63D9E8]',
    badge: 'text-[#63D9E8]',
  },
} as const

export function Skills() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [hoveredTech, setHoveredTech] = useState<string | null>(null)

  const displayedCategories = selectedCategory
    ? SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory)
    : SKILL_CATEGORIES

  return (
    <section id="skills" className="relative border-t border-white/[0.06] bg-[#10121A]/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeader
          number="02"
          eyebrow="Technical Stack"
          title="My toolbox."
          subtitle="Technologies, frameworks, and concepts I work with to build intelligent applications."
        />

        {/* Interactive Cluster Filter Strip */}
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory(null)}
            className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs transition-all ${
              selectedCategory === null
                ? 'border-[#8B5CF6]/60 bg-[#8B5CF6]/15 text-[#F5F5F7]'
                : 'border-white/[0.08] bg-[#12151D] text-[#A3A6B5] hover:border-white/20 hover:text-[#F5F5F7]'
            }`}
          >
            <Layers className="h-3.5 w-3.5 text-[#8B5CF6]" />
            <span>ALL CLUSTERS ({SKILL_CATEGORIES.length})</span>
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) => (prev === category.id ? null : category.id))
                }
                className={`rounded-md border px-3 py-1.5 font-mono text-[11px] tracking-wide transition-all ${
                  isSelected
                    ? 'border-[#63D9E8]/60 bg-[#63D9E8]/12 text-[#F5F5F7]'
                    : 'border-white/[0.07] bg-[#12151D]/70 text-[#A3A6B5] hover:border-white/20 hover:text-[#F5F5F7]'
                }`}
              >
                {category.number} · {category.title}
              </button>
            )
          })}
        </div>

        {/* Clusters Grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {displayedCategories.map((category, index) => {
            const theme = ACCENT_MAP[category.accent]
            const isSpanTwo = !selectedCategory && index === 0

            return (
              <motion.div
                key={category.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className={`group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#12151D] p-6 transition-colors ${theme.border} ${
                  isSpanTwo ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className={`h-2 w-2 rounded-full ${theme.dot}`} />
                      <span className={`font-mono text-[11px] font-medium tracking-[0.16em] ${theme.badge}`}>
                        CATEGORY {category.number}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-[#A3A6B5]/60">
                      {category.items.length} items
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold tracking-tight text-[#F5F5F7]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#A3A6B5]">
                    {category.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                  {category.items.map((item) => {
                    const isHovered = hoveredTech === item
                    return (
                      <span
                        key={item}
                        onMouseEnter={() => setHoveredTech(item)}
                        onMouseLeave={() => setHoveredTech(null)}
                        className={`cursor-default rounded border px-2.5 py-1 text-xs font-medium transition-all ${
                          isHovered
                            ? 'border-[#63D9E8]/55 bg-[#63D9E8]/10 text-white'
                            : 'border-white/[0.08] bg-[#08090D]/70 text-[#F5F5F7]/85 hover:border-white/20'
                        }`}
                      >
                        {item}
                      </span>
                    )
                  })}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
