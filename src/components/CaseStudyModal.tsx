import { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, X } from 'lucide-react';
import type { Project } from '../data/portfolio';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.image, label: 'Preview', alt: project.imageAlt }];
  const currentPhoto = gallery[activePhotoIndex] ?? gallery[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 sm:px-8">
          <div>
            <p className="font-mono-meta text-xs font-medium uppercase tracking-[0.1em] text-blue-700">
              {project.index} · {project.categoryLabel}
            </p>
            <h3 id="case-study-modal-title" className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study modal"
            className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          {/* Preview Image + Optional Gallery Switcher */}
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              width={1200}
              height={750}
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>

          {gallery.length > 1 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {gallery.map((item, idx) => (
                <button
                  key={item.src}
                  type="button"
                  onClick={() => setActivePhotoIndex(idx)}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center rounded-full px-3.5 text-xs font-semibold transition-colors ${
                    idx === activePhotoIndex
                      ? 'bg-slate-900 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}

          {/* Impact Metric */}
          <div className="mt-5 rounded-2xl border border-blue-200/80 bg-blue-50/70 px-4 py-3">
            <p className="font-mono-meta text-xs font-semibold text-blue-900">{project.impactMetric}</p>
          </div>

          {/* Problem & Engineering Solution */}
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">The Problem</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{project.problem}</p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Architecture &amp; Solution</h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">{project.solution}</p>
            </div>
          </div>

          {/* Key Highlights */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Key Engineering Highlights</h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Full Tech Stack */}
          <div className="mt-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Technology Stack</h4>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="font-mono-meta rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-800"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 bg-slate-50/80 px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-slate-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
              >
                <span>{project.liveLabel ?? 'Open Live Demo'}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full px-4 text-sm font-medium text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
