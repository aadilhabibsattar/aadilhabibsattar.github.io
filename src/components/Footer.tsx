import { FileText, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

export function Footer() {
  return (
    <footer className="border-t border-[#E2E5EA] bg-white py-8 dark:border-[#1F2937] dark:bg-[#080A0D]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="text-sm font-medium text-[#111315] dark:text-[#F3F4F6]">
            {PROFILE.name}
          </p>
          <p className="mt-0.5 font-mono text-xs text-[#5C6570] dark:text-[#9CA3AF]">
            Electrical Engineering · University of Toronto
          </p>
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-4 text-sm">
          <a
            id="footer-email"
            href={PROFILE.links.email}
            className="inline-flex items-center gap-1.5 text-[#4B525B] transition-colors hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F9FAFB]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email
          </a>
          <a
            id="footer-github"
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#4B525B] transition-colors hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F9FAFB]"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
          <a
            id="footer-linkedin"
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#4B525B] transition-colors hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:text-[#F9FAFB]"
          >
            <LinkedInIcon className="h-4 w-4" />
            LinkedIn
          </a>
          <a
            id="footer-resume"
            href={PROFILE.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#1B56B5] transition-colors hover:underline dark:text-[#60A5FA]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Resume PDF
          </a>
        </nav>
      </div>
    </footer>
  )
}
