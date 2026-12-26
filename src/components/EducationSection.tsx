import { EDUCATION, LEADERSHIP_AND_CERTS } from '../data/portfolio'

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="py-14 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#5C6570] dark:text-[#94A3B8]">
            Background
          </p>
          <h2
            id="education-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-[#111315] dark:text-[#F8FAFC]"
          >
            Education &amp; Leadership
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Education column */}
          <div>
            <h3 className="border-b border-[#E2E5EA] pb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#5C6570] dark:border-[#1F2630] dark:text-[#94A3B8]">
              Education
            </h3>
            <div className="mt-5 space-y-6">
              {EDUCATION.map((edu) => (
                <div key={edu.institution}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-semibold text-[#111315] dark:text-[#F8FAFC]">
                      {edu.institution}
                    </h4>
                    <span className="font-mono text-xs text-[#5C6570] dark:text-[#94A3B8]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[#1B56B5] dark:text-[#60A5FA]">
                    {edu.credential}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B525B] dark:text-[#B4BDC9]">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Leadership, Awards & Certifications column */}
          <div>
            <h3 className="border-b border-[#E2E5EA] pb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#5C6570] dark:border-[#1F2630] dark:text-[#94A3B8]">
              Leadership, Awards &amp; Certifications
            </h3>
            <div className="mt-5 space-y-6">
              {LEADERSHIP_AND_CERTS.map((entry) => (
                <div key={entry.title}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-base font-semibold text-[#111315] dark:text-[#F8FAFC]">
                      {entry.title}
                    </h4>
                    <span className="font-mono text-xs text-[#5C6570] dark:text-[#94A3B8]">
                      {entry.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4B525B] dark:text-[#B4BDC9]">
                    {entry.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
