import { SKILL_GROUPS } from '../data/portfolio'

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#E2E5EA] py-14 sm:py-16 dark:border-[#1F2630]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#5C6570] dark:text-[#94A3B8]">
            Capabilities
          </p>
          <h2
            id="skills-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-[#111315] dark:text-[#F8FAFC]"
          >
            Technical Skills
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-[#D8DCE3] bg-white p-6 dark:border-[#242D38] dark:bg-[#12161D]"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1B56B5] dark:text-[#60A5FA]">
                {group.category}
              </h3>

              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="border-b border-[#F0F2F5] pb-2.5 last:border-b-0 last:pb-0 dark:border-[#1B222C]"
                  >
                    <div className="text-sm font-medium text-[#111315] dark:text-[#F1F5F9]">
                      {item.name}
                    </div>
                    {item.detail && (
                      <div className="mt-0.5 text-xs leading-relaxed text-[#5C6570] dark:text-[#94A3B8]">
                        {item.detail}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
