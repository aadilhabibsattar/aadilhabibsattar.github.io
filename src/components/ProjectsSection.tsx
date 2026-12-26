import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react'
import { useState } from 'react'
import { PROJECTS, type ProjectDomain, type ProjectItem } from '../data/portfolio'
import { GitHubIcon } from './BrandIcons'
import type { LightboxImage } from './ImageLightbox'

type FilterValue = 'all' | ProjectDomain

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void
  onOpenLightbox: (image: LightboxImage) => void
}

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: 'all', label: 'All Work' },
  { value: 'hardware', label: 'Hardware & CAD' },
  { value: 'software', label: 'Data & Software' },
]

export function ProjectsSection({
  onSelectProject,
  onOpenLightbox,
}: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterValue>('all')

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.domain === filter)

  const featured = visibleProjects.find((p) => p.featured)
  const rest = visibleProjects.filter((p) => !p.featured)

  const openProjectImage = (e: React.MouseEvent, project: ProjectItem) => {
    e.stopPropagation()
    if (!project.image) return
    onOpenLightbox({
      src: project.image.src,
      alt: project.image.alt,
      title: project.title,
      caption: project.image.caption,
      surface: project.image.surface,
    })
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[#E2E5EA] py-14 sm:py-16 dark:border-[#1F2937]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        {/* Section header + domain filter */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#5C6570] dark:text-[#9CA3AF]">
              Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-1 text-2xl font-semibold tracking-tight text-[#111315] dark:text-[#F9FAFB]"
            >
              Experience &amp; Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex w-fit items-center rounded-lg border border-[#DDE1E7] bg-white p-1 dark:border-[#1F2937] dark:bg-[#12161C]"
          >
            {FILTERS.map((item) => {
              const active = filter === item.value
              return (
                <button
                  key={item.value}
                  id={`filter-${item.value}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(item.value)}
                  className={`cursor-pointer rounded-md px-3 py-1.5 font-mono text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#111315] text-white dark:bg-[#F3F4F6] dark:text-[#0B0D10]'
                      : 'text-[#5C6570] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F3F4F6]'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        {/* Featured Hardware Project Card */}
        {featured && (
          <article
            id={`card-${featured.id}`}
            className="mt-8 overflow-hidden rounded-xl border border-[#D8DCE3] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)] transition-colors hover:border-[#B8C0CC] dark:border-[#1F2937] dark:bg-[#12161C] dark:shadow-none dark:hover:border-[#374151]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Framed Schematic Viewport — Click opens zoomable lightbox directly */}
              {featured.image && (
                <div className="flex flex-col justify-center border-b border-[#E2E5EA] bg-[#F1F3F6] p-4 sm:p-5 lg:col-span-6 lg:border-r lg:border-b-0 dark:border-[#1F2937] dark:bg-[#0E1116]">
                  <button
                    id="featured-schematic-trigger"
                    type="button"
                    onClick={(e) => openProjectImage(e, featured)}
                    aria-label="Open zoomable KiCad schematic for Rover Battery-Charge Display Board"
                    className="group relative flex w-full cursor-zoom-in flex-col items-center justify-center rounded-lg border border-[#D4D8DF] bg-[#F6F5F0] p-3.5 transition-colors hover:border-[#1B56B5] focus-visible:outline-offset-4 sm:p-4 dark:border-white/15 dark:bg-[#F6F5F0] dark:hover:border-[#60A5FA]"
                  >
                    <img
                      src={featured.image.src}
                      alt={featured.image.alt}
                      className="max-h-76 w-full object-contain transition-transform duration-200 group-hover:scale-[1.015]"
                    />
                    <span className="mt-3 inline-flex items-center gap-1.5 rounded-md border border-black/12 bg-[#111315] px-2.5 py-1 font-mono text-[11px] font-medium text-[#F9FAFB] shadow-xs transition-colors group-hover:bg-[#1B56B5]">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Click schematic to zoom &amp; inspect pins
                    </span>
                  </button>
                </div>
              )}

              {/* Featured Details */}
              <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider">
                    <span className="text-[#1B56B5] dark:text-[#60A5FA]">
                      Featured Hardware
                    </span>
                    <span aria-hidden="true" className="text-[#CBD2DC] dark:text-[#374151]">
                      ·
                    </span>
                    <span className="text-[#5C6570] dark:text-[#9CA3AF]">
                      {featured.domainLabel}
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#111315] sm:text-2xl dark:text-[#F9FAFB]">
                    {featured.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#3E454E] dark:text-[#B0B8C4]">
                    {featured.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {featured.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#E2E5EA] bg-[#F8F9FA] px-2 py-0.5 font-mono text-xs text-[#3E454E] dark:border-[#1F2937] dark:bg-[#0E1116] dark:text-[#D1D5DB]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#ECEFF3] pt-4 dark:border-[#1F2937]">
                  <button
                    id={`open-case-study-${featured.id}`}
                    type="button"
                    onClick={() => onSelectProject(featured)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#111315] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#24292F] dark:bg-[#F3F4F6] dark:text-[#0B0D10] dark:hover:bg-[#E5E7EB]"
                  >
                    Read Case Study
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  {featured.image && (
                    <button
                      type="button"
                      onClick={(e) => openProjectImage(e, featured)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#D4D8DF] bg-white px-3 py-2 font-mono text-xs font-medium text-[#1E2329] transition-colors hover:border-[#9CA6B4] hover:bg-[#F3F5F7] dark:border-[#1F2937] dark:bg-[#0E1116] dark:text-[#E5E7EB] dark:hover:border-[#374151] dark:hover:bg-[#171C24]"
                    >
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Inspect Schematic
                    </button>
                  )}
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Project & Experience Grid */}
        {rest.length > 0 && (
          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {rest.map((project) => (
              <article
                key={project.id}
                id={`card-${project.id}`}
                onClick={() => onSelectProject(project)}
                className="group flex cursor-pointer flex-col justify-between overflow-hidden rounded-xl border border-[#D8DCE3] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.03)] transition-all hover:border-[#A8B2C0] hover:shadow-[0_4px_14px_rgba(16,24,40,0.06)] dark:border-[#1F2937] dark:bg-[#12161C] dark:shadow-none dark:hover:border-[#374151] dark:hover:bg-[#151A22]"
              >
                <div>
                  {project.image && (
                    <div className="border-b border-[#E2E5EA] bg-[#F1F3F6] p-4 dark:border-[#1F2937] dark:bg-[#0E1116]">
                      <button
                        id={`zoom-trigger-${project.id}`}
                        type="button"
                        onClick={(e) => openProjectImage(e, project)}
                        aria-label={`Zoom in on ${project.title}`}
                        className="relative block w-full cursor-zoom-in rounded-lg border border-[#D4D8DF] bg-white p-3 transition-colors hover:border-[#1B56B5] dark:border-white/15 dark:bg-white dark:hover:border-[#60A5FA]"
                      >
                        <img
                          src={project.image.src}
                          alt={project.image.alt}
                          className="mx-auto h-40 w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                        <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded border border-black/15 bg-[#111315]/90 px-2 py-0.5 font-mono text-[10px] font-medium text-[#F9FAFB] shadow-xs transition-colors hover:bg-[#1B56B5]">
                          <Maximize2 className="h-3 w-3" aria-hidden="true" />
                          Zoom
                        </span>
                      </button>
                    </div>
                  )}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[#5C6570] dark:text-[#9CA3AF]">
                      <span className="text-[#1B56B5] dark:text-[#60A5FA]">
                        {project.domainLabel}
                      </span>
                      {project.subtitle && (
                        <span className="normal-case tracking-normal">
                          {project.subtitle}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-lg font-semibold tracking-tight text-[#111315] transition-colors group-hover:text-[#1B56B5] dark:text-[#F9FAFB] dark:group-hover:text-[#60A5FA]">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#4B525B] dark:text-[#B0B8C4]">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-[#E2E5EA] bg-[#F8F9FA] px-2 py-0.5 font-mono text-xs text-[#3E454E] dark:border-[#1F2937] dark:bg-[#0E1116] dark:text-[#D1D5DB]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#ECEFF3] px-6 py-3.5 dark:border-[#1F2937]">
                  <button
                    id={`open-case-study-${project.id}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      onSelectProject(project)
                    }}
                    className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-[#111315] transition-colors hover:text-[#1B56B5] dark:text-[#E5E7EB] dark:hover:text-[#60A5FA]"
                  >
                    Case study
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  {project.repoUrl && (
                    <a
                      id={`repo-link-${project.id}`}
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#5C6570] transition-colors hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F9FAFB]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      GitHub
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
