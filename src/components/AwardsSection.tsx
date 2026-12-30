import { Award, GraduationCap, Trophy, Users } from 'lucide-react';
import { AWARDS } from '../data/portfolio';
import { Reveal } from './Reveal';

const AWARD_META: Record<
  string,
  { badge: string; icon: typeof Award }
> = {
  'fyp-best-presenter': { badge: 'Best Presenter', icon: Award },
  'idea-pitching': { badge: '1st Place', icon: Trophy },
  'deans-list': { badge: '3.75 CGPA', icon: GraduationCap },
  'ai-workshop': { badge: '200+ Students', icon: Users },
};

export function AwardsSection() {
  return (
    <section id="awards" className="border-t border-slate-200/80 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono-meta text-xs font-medium uppercase tracking-[0.12em] text-blue-700">
                Recognition &amp; Leadership
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
                Awards &amp; community impact.
              </h2>
            </div>
            <p className="font-mono-meta text-xs font-medium uppercase tracking-[0.08em] text-slate-500">
              UNITAR · Selangor, MY
            </p>
          </div>
        </Reveal>

        {/* Swiss Editorial Honors List (Zero Photo Clutter) */}
        <Reveal delayMs={60}>
          <ol className="mt-10 divide-y divide-slate-200/90 overflow-hidden rounded-3xl border border-slate-200/90 bg-[#F8FAFC]">
            {AWARDS.map((award) => {
              const meta = AWARD_META[award.id] ?? { badge: 'Honour', icon: Award };
              const Icon = meta.icon;

              return (
                <li
                  key={award.id}
                  className="group grid grid-cols-1 gap-4 px-6 py-6 transition-colors duration-200 hover:bg-white sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-6"
                >
                  {/* Left: Icon + Date */}
                  <div className="flex items-center gap-3.5 lg:col-span-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-white text-blue-700 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors group-hover:border-blue-200 group-hover:bg-blue-50">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-mono-meta text-xs font-medium uppercase tracking-[0.08em] text-slate-500">
                      {award.date}
                    </span>
                  </div>

                  {/* Middle: Title, Institution & Concise Summary */}
                  <div className="lg:col-span-7">
                    <h3 className="text-base font-bold tracking-[-0.01em] text-slate-900 sm:text-lg">
                      {award.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-slate-500">{award.institution}</p>
                    <p className="mt-2 max-w-[62ch] text-sm leading-relaxed text-slate-600">{award.summary}</p>
                  </div>

                  {/* Right: Highlight Metric Pill */}
                  <div className="flex lg:col-span-2 lg:justify-end">
                    <span className="font-mono-meta inline-flex items-center rounded-full border border-blue-200/80 bg-blue-50/80 px-3.5 py-1 text-xs font-semibold whitespace-nowrap text-blue-800">
                      {meta.badge}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
