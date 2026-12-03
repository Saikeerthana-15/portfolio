import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROJECTS, ProjectFilter, ProjectItem } from '../data/portfolioData'
import { SectionHeader } from './SectionHeader'
import { ProjectVisual } from './ProjectVisuals'
import { ProjectModal } from './ProjectModal'

const FILTERS: ProjectFilter[] = ['All Projects', 'AI & ML', 'Agentic AI', 'Cybersecurity']

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All Projects')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filteredProjects =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterTags.includes(activeFilter))

  return (
    <section id="projects" className="relative border-t border-white/[0.06] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeader
            number="03"
            eyebrow="Selected Systems"
            title="Things I've built."
            subtitle="Exploring intelligent systems, AI security, and real-world machine learning applications."
          />

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="mb-12 flex flex-wrap gap-1.5 rounded-lg border border-white/[0.08] bg-[#12151D] p-1 md:mb-16"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                    isActive ? 'text-[#F5F5F7]' : 'text-[#A3A6B5] hover:text-[#F5F5F7]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-bg"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-md border border-[#8B5CF6]/45 bg-[#8B5CF6]/15"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isFlagship = project.featured && activeFilter === 'All Projects'

            return (
              <motion.article
                key={`${activeFilter}-${project.id}`}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/[0.09] bg-[#12151D] p-6 transition-all hover:border-white/20 sm:p-8 ${
                  isFlagship ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Subtle Top Accent Hairline */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-60 transition-opacity group-hover:opacity-100 ${
                    project.accent === 'violet'
                      ? 'bg-gradient-to-r from-transparent via-[#8B5CF6] to-transparent'
                      : project.accent === 'blue'
                      ? 'bg-gradient-to-r from-transparent via-[#4D8DFF] to-transparent'
                      : 'bg-gradient-to-r from-transparent via-[#63D9E8] to-transparent'
                  }`}
                />
                <div
                  className={`grid grid-cols-1 gap-8 ${
                    isFlagship ? 'lg:grid-cols-12 lg:items-center' : ''
                  }`}
                >
                  {/* Copy & Metadata */}
                  <div className={isFlagship ? 'lg:col-span-6' : ''}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 font-mono text-xs">
                        <span className="text-[#8B5CF6]">PROJECT {project.number}</span>
                        {project.featured && (
                          <span className="rounded border border-[#8B5CF6]/40 bg-[#8B5CF6]/12 px-2 py-0.5 text-[10px] tracking-wider text-[#F5F5F7] uppercase">
                            Flagship
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[11px] text-[#63D9E8]">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#F5F5F7] sm:text-[1.65rem]">
                      {project.name}
                      {project.shortName && (
                        <span className="ml-2 font-mono text-sm font-normal text-[#63D9E8]">
                          ({project.shortName})
                        </span>
                      )}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#A3A6B5]">
                      {project.fullTitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-[#A3A6B5] sm:text-[15px]">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/[0.08] bg-[#08090D]/80 px-2.5 py-1 font-mono text-[11px] text-[#F5F5F7]/85"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-[#08090D] px-4 py-2 text-xs font-medium text-[#F5F5F7] transition-all group-hover:border-[#8B5CF6]/60 hover:bg-[#8B5CF6]/15"
                      >
                        <span>View Case Study</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#63D9E8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>

                  {/* Interactive Project Visualization */}
                  <div className={isFlagship ? 'lg:col-span-6' : 'pt-2'}>
                    <ProjectVisual projectId={project.id} />
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
