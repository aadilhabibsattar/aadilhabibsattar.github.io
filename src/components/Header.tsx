import { Moon, Sun } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

interface HeaderProps {
  theme: 'light' | 'dark'
  onToggleTheme: () => void
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E5EA] bg-[#F8F9FA]/92 backdrop-blur-md dark:border-[#1F2937] dark:bg-[#0B0D10]/92">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-5 sm:px-8">
        <a
          id="nav-brand"
          href="#top"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-[#111315] transition-opacity hover:opacity-80 dark:text-[#F3F4F6]"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded border border-[#D4D8DF] bg-white font-mono text-[11px] font-semibold tracking-tight text-[#111315] dark:border-[#374151] dark:bg-[#12161C] dark:text-[#F3F4F6]">
            AS
          </span>
          <span className="hidden sm:inline">{PROFILE.name}</span>
        </a>

        <nav aria-label="Primary navigation" className="flex items-center gap-1 sm:gap-2">
          <a
            id="nav-projects"
            href="#projects"
            className="rounded-md px-2.5 py-1.5 text-sm text-[#4B525B] transition-colors hover:bg-[#ECEFF3] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:bg-[#171C24] dark:hover:text-[#F3F4F6]"
          >
            Projects
          </a>
          <a
            id="nav-skills"
            href="#skills"
            className="rounded-md px-2.5 py-1.5 text-sm text-[#4B525B] transition-colors hover:bg-[#ECEFF3] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:bg-[#171C24] dark:hover:text-[#F3F4F6]"
          >
            Skills
          </a>
          <a
            id="nav-education"
            href="#education"
            className="rounded-md px-2.5 py-1.5 text-sm text-[#4B525B] transition-colors hover:bg-[#ECEFF3] hover:text-[#111315] dark:text-[#9CA3AF] dark:hover:bg-[#171C24] dark:hover:text-[#F3F4F6]"
          >
            Education
          </a>
          <a
            id="nav-resume"
            href={PROFILE.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-md px-2.5 py-1.5 font-mono text-xs font-medium text-[#1B56B5] transition-colors hover:bg-[#1B56B5]/8 sm:inline-flex dark:text-[#60A5FA] dark:hover:bg-[#60A5FA]/10"
          >
            Resume.pdf
          </a>

          <div className="mx-1 h-4 w-px bg-[#E2E5EA] dark:bg-[#1F2937]" aria-hidden="true" />

          <button
            id="theme-toggle"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#D4D8DF] bg-white text-[#4B525B] transition-colors hover:border-[#B8C0CC] hover:text-[#111315] dark:border-[#1F2937] dark:bg-[#12161C] dark:text-[#9CA3AF] dark:hover:border-[#374151] dark:hover:text-[#F3F4F6]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </nav>
      </div>
    </header>
  )
}
