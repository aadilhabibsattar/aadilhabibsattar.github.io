import { SKILL_GROUPS } from '../data/portfolio'

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-[#E2E5EA] py-14 sm:py-16 dark:border-[#1F2937]"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-wider text-[#5C6570] dark:text-[#9CA3AF]">
            Capabilities
          </p>
          <h2
            id="skills-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-[#111315] dark:text-[#F9FAFB]"
          >
            Technical Skills
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-xl border border-[#D8DCE3] bg-white p-6 dark:border-[#1F2937] dark:bg-[#12161C]"
            >
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#1B56B5] dark:text-[#60A5FA]">
                {group.category}
              </h3>

              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="border-b border-[#F0F2F5] pb-2.5 last:border-b-0 last:pb-0 dark:border-[#1F2937]"
                  >
                    <div className="text-sm font-medium text-[#111315] dark:text-[#F3F4F6]">
                      {item.name}
                    </div>
                    {item.detail && (
                      <div className="mt-0.5 text-xs leading-relaxed text-[#5C6570] dark:text-[#9CA3AF]">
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
