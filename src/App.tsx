import { useEffect, useState } from 'react'
import { CaseStudyModal } from './components/CaseStudyModal'
import { EducationSection } from './components/EducationSection'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { ImageLightbox, type LightboxImage } from './components/ImageLightbox'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import type { ProjectItem } from './data/portfolio'

function getInitialTheme(): 'light' | 'dark' {
  if (typeof window === 'undefined') return 'dark'
  try {
    return window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
  } catch {
    return 'dark'
  }
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme)
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null)
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    try {
      window.localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme])

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#111315] transition-colors duration-150 dark:bg-[#0B0D10] dark:text-[#F3F4F6]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[#F3F4F6] focus:px-3 focus:py-2 focus:text-xs focus:font-medium focus:text-[#0B0D10]"
      >
        Skip to content
      </a>

      <Header theme={theme} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <ProjectsSection
          onSelectProject={setActiveProject}
          onOpenLightbox={setLightboxImage}
        />
        <SkillsSection />
        <EducationSection />
      </main>

      <Footer />

      <CaseStudyModal
        project={activeProject}
        isLightboxOpen={Boolean(lightboxImage)}
        onClose={() => setActiveProject(null)}
        onOpenLightbox={setLightboxImage}
      />

      <ImageLightbox
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />
    </div>
  )
}
