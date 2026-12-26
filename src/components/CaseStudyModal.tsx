import { ArrowUpRight, Maximize2, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { ProjectItem } from '../data/portfolio'
import { GitHubIcon } from './BrandIcons'
import type { LightboxImage } from './ImageLightbox'

interface CaseStudyModalProps {
  project: ProjectItem | null
  isLightboxOpen: boolean
  onClose: () => void
  onOpenLightbox: (image: LightboxImage) => void
}

export function CaseStudyModal({
  project,
  isLightboxOpen,
  onClose,
  onOpenLightbox,
}: CaseStudyModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    if (!isLightboxOpen) {
      closeRef.current?.focus()
    }

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isLightboxOpen) onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [project, isLightboxOpen, onClose])

  if (!project) return null

  const openImage = () => {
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
    <div
      id={`modal-${project.id}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-40 flex items-center justify-center bg-[#06080B]/75 p-4 backdrop-blur-[2px] sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#D4D8DF] bg-white shadow-2xl dark:border-[#1F2937] dark:bg-[#12161C]">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E5EA] px-6 py-5 dark:border-[#1F2937]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-wider text-[#1B56B5] dark:text-[#60A5FA]">
              <span>{project.domainLabel}</span>
              {project.subtitle && (
                <>
                  <span aria-hidden="true" className="text-[#CBD2DC] dark:text-[#374151]">
                    /
                  </span>
                  <span className="normal-case tracking-normal text-[#5C6570] dark:text-[#9CA3AF]">
                    {project.subtitle}
                  </span>
                </>
              )}
            </div>
            <h2
              id="case-study-title"
              className="mt-1.5 text-xl font-semibold tracking-tight text-[#111315] sm:text-2xl dark:text-[#F9FAFB]"
            >
              {project.title}
            </h2>
          </div>

          <button
            ref={closeRef}
            id="modal-close"
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#D4D8DF] bg-[#F8F9FA] text-[#4B525B] transition-colors hover:border-[#9CA6B4] hover:text-[#111315] dark:border-[#1F2937] dark:bg-[#0E1116] dark:text-[#9CA3AF] dark:hover:border-[#374151] dark:hover:text-[#F9FAFB]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6">
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[#E2E5EA] bg-[#F8F9FA] px-2 py-0.5 font-mono text-xs text-[#3E454E] dark:border-[#1F2937] dark:bg-[#0E1116] dark:text-[#D1D5DB]"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Optional Figure inside clean framed light container */}
          {project.image && (
            <figure className="mt-5">
              <div className="rounded-lg border border-[#E2E5EA] bg-[#F1F3F6] p-3 dark:border-[#1F2937] dark:bg-[#0E1116]">
                <div
                  className={`group relative overflow-hidden rounded-md border border-[#D4D8DF] dark:border-white/15 ${
                    project.image.surface === 'schematic' ? 'bg-[#F6F5F0]' : 'bg-white'
                  }`}
                >
                  <button
                    id="modal-open-lightbox"
                    type="button"
                    onClick={openImage}
                    className="block w-full cursor-zoom-in p-3 text-left sm:p-4"
                    aria-label={`Zoom in on ${project.title}`}
                  >
                    <img
                      src={project.image.src}
                      alt={project.image.alt}
                      className="mx-auto max-h-72 w-full object-contain transition-transform duration-200 group-hover:scale-[1.01]"
                    />
                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-black/15 bg-[#111315]/92 px-2.5 py-1.5 font-mono text-[11px] font-medium text-white shadow-sm transition-colors group-hover:bg-[#1B56B5]">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Inspect &amp; Zoom
                    </span>
                  </button>
                </div>
              </div>
              <figcaption className="mt-2 font-mono text-[11px] leading-relaxed text-[#5C6570] dark:text-[#9CA3AF]">
                {project.image.caption}
              </figcaption>
            </figure>
          )}

          {/* Engineering-first Case Study: Problem -> Design Decision -> Result */}
          <div className="mt-6 space-y-5">
            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5C6570] dark:text-[#9CA3AF]">
                01 · Problem
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#262B32] dark:text-[#D1D5DB]">
                {project.caseStudy.problem}
              </p>
            </section>

            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5C6570] dark:text-[#9CA3AF]">
                02 · Design Decisions
              </h3>
              <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#262B32] dark:text-[#D1D5DB]">
                {project.caseStudy.designDecisions.map((decision) => (
                  <li key={decision} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B56B5] dark:bg-[#60A5FA]"
                    />
                    <span>{decision}</span>
                  </li>
                ))}
              </ul>
            </section>

            {project.caseStudy.schematicRefs && (
              <section>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5C6570] dark:text-[#9CA3AF]">
                  Schematic Reference Summary
                </h3>
                <div className="mt-2 overflow-x-auto rounded-lg border border-[#E2E5EA] dark:border-[#1F2937]">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E5EA] bg-[#F8F9FA] font-mono text-[11px] text-[#5C6570] dark:border-[#1F2937] dark:bg-[#0E1116] dark:text-[#9CA3AF]">
                        <th className="px-3 py-2 font-medium">Ref</th>
                        <th className="px-3 py-2 font-medium">Component</th>
                        <th className="px-3 py-2 font-medium">Function</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEFF3] dark:divide-[#1F2937]">
                      {project.caseStudy.schematicRefs.map((ref) => (
                        <tr key={ref.designator}>
                          <td className="whitespace-nowrap px-3 py-2 font-mono font-semibold text-[#1B56B5] dark:text-[#60A5FA]">
                            {ref.designator}
                          </td>
                          <td className="whitespace-nowrap px-3 py-2 font-mono text-[#1E2329] dark:text-[#F3F4F6]">
                            {ref.part}
                          </td>
                          <td className="px-3 py-2 text-[#4B525B] dark:text-[#B0B8C4]">
                            {ref.role}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            <section>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#5C6570] dark:text-[#9CA3AF]">
                03 · Result
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#262B32] dark:text-[#D1D5DB]">
                {project.caseStudy.result}
              </p>
            </section>
          </div>
        </div>

        {/* Footer Actions */}
        {(project.repoUrl || project.image) && (
          <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-[#E2E5EA] bg-[#F8F9FA] px-6 py-3.5 dark:border-[#1F2937] dark:bg-[#0E1116]">
            {project.image && (
              <button
                type="button"
                onClick={openImage}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#D4D8DF] bg-white px-3 py-1.5 text-xs font-medium text-[#1E2329] transition-colors hover:border-[#9CA6B4] dark:border-[#1F2937] dark:bg-[#12161C] dark:text-[#E5E7EB] dark:hover:border-[#374151]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Open Zoomable View
              </button>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-[#111315] px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#24292F] dark:bg-[#F3F4F6] dark:text-[#0B0D10] dark:hover:bg-[#E5E7EB]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                View Repository
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
