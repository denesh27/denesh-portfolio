import { ArrowRight, Download, Github, Linkedin, MapPin } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolio';
import type { InquiryIntent } from '../utils/contact';

interface HeroProps {
  onSelectContactIntent: (intent: InquiryIntent) => void;
}

export function Hero({ onSelectContactIntent }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] pt-28 pb-16 sm:pt-32 md:pt-36 md:pb-24"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Editorial Positioning */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/90 px-3.5 py-1.5 text-xs font-medium text-blue-800">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-600" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="mt-6 text-[2.25rem] font-bold leading-[1.08] tracking-[-0.03em] text-slate-900 sm:text-5xl lg:text-[3.35rem]">
              Software Engineer building enterprise systems &amp;{' '}
              <span className="text-blue-700">high-converting web automation.</span>
            </h1>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-slate-600 sm:text-lg">
              BIT (Hons) Software Engineering graduate from UNITAR (
              <strong className="font-semibold text-slate-900">3.75 CGPA · 10x Dean&apos;s List</strong>). I ship
              production Python/Microsoft Graph pipelines for enterprise teams and live 3D web showrooms, booking flows,
              and RM0 CRM systems for Malaysian businesses.
            </p>

            {/* Primary & Secondary Dual-Audience CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-slate-900 px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-700 active:scale-[0.98]"
              >
                <span>View Featured Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => onSelectContactIntent('client')}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-slate-300 bg-white px-6 text-sm font-semibold text-slate-900 transition-colors hover:border-blue-700 hover:text-blue-700 active:scale-[0.98]"
              >
                <span>Hire / Request a Quote</span>
              </button>
            </div>

            {/* Crisp Recruiter & Profile Quick Links */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
              <a
                href={PROFILE.resumeUrl}
                download="DENESH_BASKARAN_RESUME.pdf"
                className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-blue-700"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-blue-700"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 transition-colors hover:text-blue-700"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <span className="inline-flex items-center gap-1.5 text-slate-500">
                <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </span>
            </div>
          </div>

          {/* Right Column — Clean Architectural Studio Portrait Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-sm lg:ml-auto lg:max-w-none">
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-slate-100 via-white to-slate-100/80 pt-6 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.16)]">
                {/* Subtle studio key-light tint */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-blue-100/60 blur-3xl"
                />

                <img
                  src={PROFILE.portraitUrl}
                  alt={PROFILE.portraitAlt}
                  width={900}
                  height={1180}
                  fetchPriority="high"
                  decoding="async"
                  className="relative mx-auto aspect-[4/4.3] w-full max-w-[340px] object-contain object-bottom px-4"
                />

                {/* Grounded Credentials Bar */}
                <div className="relative border-t border-slate-200/80 bg-white/95 px-5 py-4 backdrop-blur-sm">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{PROFILE.name}</p>
                      <p className="text-xs text-slate-500">Full-Stack · Automation · WebGL</p>
                    </div>
                    <span className="font-mono-meta rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-800">
                      OPEN TO WORK
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Metric Proof Strip */}
        <dl className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:mt-16">
          {HERO_METRICS.map((metric) => (
            <div
              key={metric.value}
              className="rounded-2xl border border-slate-200/90 bg-white px-5 py-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
            >
              <dt className="text-xs font-medium text-slate-500">{metric.label}</dt>
              <dd className="font-mono-meta mt-1 text-2xl font-bold tracking-tight text-slate-900">
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
