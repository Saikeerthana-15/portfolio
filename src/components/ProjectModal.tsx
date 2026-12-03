import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Layers, ShieldAlert, Wrench, X } from 'lucide-react'
import { ProjectItem } from '../data/portfolioData'
import { ArchitectureDiagram } from './ProjectVisuals'

interface ProjectModalProps {
  project: ProjectItem | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-white/12 bg-[#10121A] shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#12151D] px-5 py-4 sm:px-7 sm:py-5">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                  <span className="text-[#8B5CF6]">PROJECT {project.number}</span>
                  <span className="text-white/20">/</span>
                  <span className="text-[#63D9E8]">{project.category}</span>
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#F5F5F7] sm:text-2xl"
                >
                  {project.name}
                  {project.shortName ? ` (${project.shortName})` : ''} —{' '}
                  <span className="text-[#A3A6B5] font-normal">{project.fullTitle}</span>
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-white/10 bg-[#08090D] text-[#A3A6B5] transition-colors hover:border-white/25 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto px-5 py-6 sm:px-7 sm:py-7">
              <div className="space-y-7">
                {/* Overview */}
                <div>
                  <h4 className="font-mono text-xs tracking-[0.16em] text-[#A3A6B5] uppercase">
                    Project Overview
                  </h4>
                  <p className="mt-2 text-base leading-relaxed text-[#F5F5F7]/90">
                    {project.description}
                  </p>
                </div>

                {/* Problem & Solution */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="rounded-lg border border-white/[0.08] bg-[#12151D] p-5">
                    <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#8B5CF6] uppercase">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      <span>Problem</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A3A6B5]">
                      {project.problem}
                    </p>
                  </div>

                  <div className="rounded-lg border border-white/[0.08] bg-[#12151D] p-5">
                    <div className="flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#63D9E8] uppercase">
                      <Layers className="h-3.5 w-3.5" />
                      <span>Solution</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A3A6B5]">
                      {project.solution}
                    </p>
                  </div>
                </div>

                {/* Architecture Diagram */}
                <ArchitectureDiagram project={project} />

                {/* Features & Implementation */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="mb-3 font-mono text-xs tracking-[0.16em] text-[#A3A6B5] uppercase">
                      Key Features
                    </h4>
                    <ul className="space-y-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-[#F5F5F7]/90"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#63D9E8]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="mb-3 flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#A3A6B5] uppercase">
                      <Wrench className="h-3.5 w-3.5 text-[#4D8DFF]" />
                      <span>{project.contributionTitle}</span>
                    </h4>
                    <ul className="space-y-3">
                      {project.contribution.map((item, idx) => (
                        <li
                          key={idx}
                          className="rounded-md border border-white/[0.07] bg-[#12151D]/80 px-3.5 py-2.5 text-sm leading-relaxed text-[#A3A6B5]"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="border-t border-white/[0.07] pt-5">
                  <h4 className="mb-3 font-mono text-xs tracking-[0.16em] text-[#A3A6B5] uppercase">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-white/10 bg-[#08090D] px-3 py-1 font-mono text-xs text-[#F5F5F7]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/[0.08] bg-[#12151D] px-5 py-3.5 sm:px-7">
              <span className="font-mono text-[11px] text-[#A3A6B5]">
                Press <kbd className="rounded border border-white/15 px-1.5 py-0.5 text-[#F5F5F7]">Esc</kbd> to close
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-white/15 bg-[#08090D] px-4 py-1.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-white/30"
              >
                Close Case Study
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
