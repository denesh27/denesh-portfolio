import { Briefcase, GraduationCap, Layers } from 'lucide-react';
import { SKILL_GROUPS, TIMELINE } from '../data/portfolio';

export function ExperienceSection() {
  return (
    <section id="experience" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-meta text-xs font-medium uppercase tracking-[0.12em] text-blue-700">
            Background &amp; Stack
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Enterprise experience, strong fundamentals, focused stack.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left 7 cols — Crisp 3-Milestone Timeline */}
          <div className="space-y-4 lg:col-span-7">
            {TIMELINE.map((item) => {
              const Icon = item.type === 'education' ? GraduationCap : Briefcase;
              return (
                <article
                  key={item.id}
                  className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-3.5">
                      <span
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${
                          item.type === 'education'
                            ? 'bg-blue-50 text-blue-700'
                            : 'bg-slate-900 text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-lg font-bold tracking-[-0.015em] text-slate-900">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-slate-600">
                          {item.organization} · {item.location}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono-meta rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700">
                      {item.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {item.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          {/* Right 5 cols — Curated 18-Skill Core Stack */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-slate-900">Core Engineering Stack</h3>
                  <p className="text-xs text-slate-500">Tools I use in production every week</p>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                {SKILL_GROUPS.map((group, groupIndex) => {
                  const isReverse = groupIndex % 2 === 1;
                  return (
                    <div key={group.label}>
                      <h4 className="font-mono-meta text-xs font-medium uppercase tracking-[0.08em] text-slate-500">
                        {group.label}
                      </h4>
                      <div className="skill-marquee-row skill-marquee-mask relative mt-2.5 overflow-hidden py-0.5">
                        <div
                          className={`flex w-max items-center gap-2 ${
                            isReverse ? 'animate-skill-right' : 'animate-skill-left'
                          }`}
                        >
                          <ul className="flex shrink-0 items-center gap-2 pr-2" aria-label={group.label}>
                            {group.skills.map((skill) => (
                              <li
                                key={skill}
                                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-1.5 w-1.5 rounded-full bg-blue-700/80"
                                />
                                <span>{skill}</span>
                              </li>
                            ))}
                          </ul>
                          <ul
                            className="flex shrink-0 items-center gap-2 pr-2"
                            aria-hidden="true"
                          >
                            {group.skills.map((skill) => (
                              <li
                                key={`${skill}-dup`}
                                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200/90 bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
                              >
                                <span className="h-1.5 w-1.5 rounded-full bg-blue-700/80" />
                                <span>{skill}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <p className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                Hover any row to pause · Focused on production-ready tools.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
