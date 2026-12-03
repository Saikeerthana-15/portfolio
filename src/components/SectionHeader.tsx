import { motion } from 'framer-motion'

interface SectionHeaderProps {
  number: string
  eyebrow: string
  title: string
  titleLine2?: string
  subtitle?: string
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  titleLine2,
  subtitle,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 md:mb-16"
    >
      <div className="mb-4 flex items-center gap-3">
        <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#8B5CF6]">
          {number}
        </span>
        <span className="h-px w-8 bg-white/15" />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A3A6B5]">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#F5F5F7] sm:text-4xl lg:text-5xl">
        {title}
        {titleLine2 && (
          <>
            <br />
            <span className="text-[#A3A6B5]">{titleLine2}</span>
          </>
        )}
      </h2>

      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A3A6B5] sm:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
