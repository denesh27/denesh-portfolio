import { ArrowLeft } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function NotFoundView() {
  return (
    <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-[#F8FAFC] px-6 text-center">
      <p className="font-mono-meta rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-medium text-blue-700">
        404 · PAGE NOT FOUND
      </p>
      <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        This page doesn&apos;t exist.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
        Head back to {PROFILE.name}&apos;s portfolio to explore live projects, engineering experience, or get in touch.
      </p>
      <a
        href="/"
        className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-slate-900 px-6 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Portfolio</span>
      </a>
    </main>
  );
}
