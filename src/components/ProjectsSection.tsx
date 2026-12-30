import { useMemo, useState } from 'react';
import { ArrowUpRight, FileText, Github, RotateCcw } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';
import { filterProjects, type ProjectFilter } from '../utils/contact';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

const FILTER_TABS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'client', label: 'Client Solutions' },
  { id: 'engineering', label: 'Engineering' },
];

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, activeFilter),
    [activeFilter]
  );

  const counts = useMemo(
    () => ({
      all: PROJECTS.length,
      client: PROJECTS.filter((p) => p.category === 'client').length,
      engineering: PROJECTS.filter((p) => p.category === 'engineering').length,
    }),
    []
  );

  return (
    <section id="work" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-meta text-xs font-medium uppercase tracking-[0.12em] text-blue-700">
              Selected Work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
              Production builds &amp; engineering case studies.
            </h2>
            <p className="mt-3 max-w-[60ch] text-base text-slate-600">
              Real live websites, 3D showrooms, zero-cost CRMs, and enterprise automation — click any project to inspect
              the architecture.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex shrink-0 flex-wrap gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:flex-nowrap"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 text-sm font-medium transition-all ${
                    isSelected
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono-meta text-xs ${
                      isSelected ? 'text-slate-300' : 'text-slate-400'
                    }`}
                  >
                    {counts[tab.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State Guard */}
        {visibleProjects.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-base font-semibold text-slate-900">No projects match this filter.</p>
            <p className="mt-1 text-sm text-slate-600">Reset the filter to browse all featured work.</p>
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className="mt-4 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Show All Projects</span>
            </button>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {visibleProjects.map((project, idx) => {
              let desktopSpan = 'lg:col-span-6';
              if (activeFilter === 'client' && visibleProjects.length === 3) {
                desktopSpan = 'lg:col-span-4';
              } else if (activeFilter === 'all' && visibleProjects.length === 7 && idx >= 2 && idx <= 4) {
                desktopSpan = 'lg:col-span-4';
              }
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04),0_8px_24px_-14px_rgba(15,23,42,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-[0_16px_36px_-16px_rgba(15,23,42,0.16)] ${desktopSpan}`}
                >
                  {/* Preview Image */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Open case study for ${project.title}`}
                    className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-slate-100 bg-slate-100 text-left"
                  >
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="font-mono-meta absolute top-4 left-4 rounded-full border border-white/60 bg-slate-900/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-md">
                      {project.index} · {project.category === 'client' ? 'LIVE CLIENT BUILD' : 'ENGINEERING'}
                    </span>
                  </button>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-blue-700">{project.categoryLabel}</span>
                    </div>

                    <h3 className="mt-2 text-xl font-bold tracking-[-0.015em] text-slate-900">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-600">{project.subtitle}</p>

                    {/* Measurable Impact Pill */}
                    <p className="font-mono-meta mt-3 inline-flex w-fit items-center rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-800">
                      {project.impactMetric}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.summary}</p>

                    {/* Tech Stack Badges (Max 4 visible on card to prevent visual clutter) */}
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                      {project.stack.slice(0, 4).map((tech) => (
                        <li
                          key={tech}
                          className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                        >
                          {tech}
                        </li>
                      ))}
                      {project.stack.length > 4 && (
                        <li className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                          +{project.stack.length - 4}
                        </li>
                      )}
                    </ul>

                    {/* Card Actions */}
                    <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-full bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-blue-700 active:scale-[0.98]"
                      >
                        <FileText className="h-4 w-4" aria-hidden="true" />
                        <span>Case Study</span>
                      </button>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:border-blue-700 hover:text-blue-700"
                        >
                          <span>{project.liveLabel ?? 'Live Demo'}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}

                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} GitHub repository`}
                          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
