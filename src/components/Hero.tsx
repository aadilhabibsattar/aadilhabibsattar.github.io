import { ArrowUpRight, Download, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="border-b border-[#E2E5EA] py-14 sm:py-20 dark:border-[#1F2937]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <h1
            id="hero-heading"
            className="text-3xl font-semibold tracking-[-0.03em] text-[#111315] sm:text-5xl dark:text-[#F9FAFB]"
          >
            {PROFILE.name}
          </h1>

          <p className="mt-3 font-mono text-sm font-medium text-[#1B56B5] sm:text-[15px] dark:text-[#60A5FA]">
            {PROFILE.subtitle}
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3E454E] sm:text-lg dark:text-[#B0B8C4]">
            {PROFILE.focus}
          </p>

          <div
            aria-label="Core technical stack"
            className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-2 font-mono text-xs text-[#4B525B] dark:text-[#9CA3AF]"
          >
            {PROFILE.quickStack.map((tool, index) => (
              <span key={tool} className="inline-flex items-center gap-2">
                <span className="rounded border border-[#DDE1E7] bg-white px-2.5 py-1 text-[#1E2329] dark:border-[#1F2937] dark:bg-[#12161C] dark:text-[#E5E7EB]">
                  {tool}
                </span>
                {index < PROFILE.quickStack.length - 1 && (
                  <span aria-hidden="true" className="text-[#C2C8D1] dark:text-[#374151]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              id="hero-download-resume"
              href={PROFILE.links.resume}
              download="Aadil_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-md bg-[#111315] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#24292F] dark:bg-[#F3F4F6] dark:text-[#0B0D10] dark:hover:bg-[#E5E7EB]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>

            <a
              id="hero-github-link"
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#D4D8DF] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1E2329] transition-colors hover:border-[#9CA6B4] hover:bg-[#F3F5F7] dark:border-[#1F2937] dark:bg-[#12161C] dark:text-[#E5E7EB] dark:hover:border-[#374151] dark:hover:bg-[#181E27]"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5 text-[#757F8C] dark:text-[#6B7280]" aria-hidden="true" />
            </a>

            <a
              id="hero-linkedin-link"
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#D4D8DF] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1E2329] transition-colors hover:border-[#9CA6B4] hover:bg-[#F3F5F7] dark:border-[#1F2937] dark:bg-[#12161C] dark:text-[#E5E7EB] dark:hover:border-[#374151] dark:hover:bg-[#181E27]"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 text-[#757F8C] dark:text-[#6B7280]" aria-hidden="true" />
            </a>

            <a
              id="hero-email-link"
              href={PROFILE.links.email}
              className="inline-flex items-center gap-2 rounded-md border border-[#D4D8DF] bg-white px-3.5 py-2.5 text-sm font-medium text-[#1E2329] transition-colors hover:border-[#9CA6B4] hover:bg-[#F3F5F7] dark:border-[#1F2937] dark:bg-[#12161C] dark:text-[#E5E7EB] dark:hover:border-[#374151] dark:hover:bg-[#181E27]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
