import { ArrowRight, CalendarCheck, Check, Globe, ReceiptText } from 'lucide-react';
import { SERVICES } from '../data/portfolio';
import type { InquiryIntent } from '../utils/contact';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectContactIntent: (intent: InquiryIntent) => void;
}

const SERVICE_ICONS = {
  'business-websites': Globe,
  'booking-automation': CalendarCheck,
  'executive-crm': ReceiptText,
} as const;

export function ServicesSection({ onSelectContactIntent }: ServicesSectionProps) {
  return (
    <section id="services" className="border-y border-slate-200/80 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono-meta text-xs font-medium uppercase tracking-[0.12em] text-blue-700">
              For Local Businesses &amp; SMEs
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
              Websites &amp; RM0-cost automation that save hours weekly.
            </h2>
            <p className="mt-3 max-w-[60ch] text-base text-slate-600">
              Every system is engineered for real Klang Valley &amp; Malaysian operators — fast loading, mobile-first,
              and free of unnecessary monthly software subscriptions.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectContactIntent('client')}
            className="inline-flex min-h-[48px] w-fit cursor-pointer items-center gap-2 rounded-full bg-slate-900 px-5 text-sm font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98]"
          >
            <span>Discuss Your Business Website</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* 3 Clean Service Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.id as keyof typeof SERVICE_ICONS] ?? Globe;
            return (
              <Reveal key={service.id} delayMs={idx * 70} className="flex">
                <div className="flex w-full flex-col rounded-3xl border border-slate-200/90 bg-[#F8FAFC] p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_12px_28px_-16px_rgba(15,23,42,0.12)]">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-700 text-white shadow-sm">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono-meta text-xs font-medium text-slate-400">/{service.index}</span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-[-0.015em] text-slate-900">{service.title}</h3>
                  <p className="mt-2 text-sm font-medium text-slate-700">{service.tagline}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.description}</p>

                  <ul className="mt-5 flex-1 space-y-2 border-t border-slate-200/80 pt-4">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-2">
                    <a
                      href="#pricing"
                      className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-900"
                    >
                      <span>{service.proofProject} · View Pricing</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
