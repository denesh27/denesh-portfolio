import { ArrowRight, Check, Clock, ShieldCheck, Sparkles } from 'lucide-react';
import { CLIENT_PROCESS, PRICING_TIERS } from '../data/portfolio';
import { Reveal } from './Reveal';

interface PricingSectionProps {
  onSelectPackage: (packageName: string) => void;
}

export function PricingSection({ onSelectPackage }: PricingSectionProps) {
  return (
    <section id="pricing" className="border-b border-slate-200/80 bg-[#F8FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono-meta text-xs font-medium uppercase tracking-[0.12em] text-blue-700">
                Transparent Business Pricing
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
                Simple one-time packages. Zero monthly server fees.
              </h2>
              <p className="mt-3 max-w-[62ch] text-base text-slate-600">
                Built for small Malaysian businesses — pay once for setup and run your website, booking sync, and CRM
                on RM0/month Cloudflare &amp; Google infrastructure.
              </p>
            </div>
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-800">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Free tailored preview before deposit</span>
            </div>
          </div>
        </Reveal>

        {/* 3 Pricing Tier Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => {
            const isPopular = Boolean(tier.highlighted);
            return (
              <Reveal key={tier.id} delayMs={idx * 70} className="flex">
                <article
                  className={`relative flex w-full flex-col rounded-3xl border p-6 transition-all duration-200 sm:p-7 ${
                    isPopular
                      ? 'border-slate-900 bg-slate-900 text-white shadow-[0_24px_50px_-24px_rgba(15,23,42,0.45)]'
                      : 'border-slate-200/90 bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.04)] hover:border-blue-200 hover:shadow-[0_14px_30px_-16px_rgba(15,23,42,0.12)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                        isPopular
                          ? 'bg-blue-600 text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      {isPopular && <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{tier.badge ?? 'One-Time Setup'}</span>
                    </span>
                    <span
                      className={`font-mono-meta inline-flex items-center gap-1 text-xs ${
                        isPopular ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{tier.turnaround}</span>
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold tracking-[-0.015em]">{tier.name}</h3>
                  <p className={`mt-1.5 text-sm ${isPopular ? 'text-slate-300' : 'text-slate-600'}`}>
                    {tier.idealFor}
                  </p>

                  {/* Price Display */}
                  <div
                    className={`mt-5 border-y py-4 ${
                      isPopular ? 'border-slate-800' : 'border-slate-100'
                    }`}
                  >
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`text-xs font-medium uppercase tracking-wider ${
                          isPopular ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        From
                      </span>
                      <span className="font-mono-meta text-3xl font-bold tracking-tight">
                        {tier.startingPrice}
                      </span>
                    </div>
                    <p className={`mt-1 text-xs font-medium ${isPopular ? 'text-blue-300' : 'text-blue-700'}`}>
                      {tier.billingNote}
                    </p>
                  </div>

                  {/* Feature List */}
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-sm leading-relaxed ${
                          isPopular ? 'text-slate-200' : 'text-slate-700'
                        }`}
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPopular ? 'text-blue-400' : 'text-blue-700'
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectPackage(`${tier.name} (${tier.startingPrice})`)}
                      className={`inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition-all active:scale-[0.98] ${
                        isPopular
                          ? 'bg-white text-slate-900 hover:bg-blue-50'
                          : 'bg-slate-900 text-white hover:bg-blue-700'
                      }`}
                    >
                      <span>{tier.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Fine-print reassurance + Compact 3-Step Client Process */}
        <Reveal delayMs={120}>
          <p className="mt-5 text-center text-xs text-slate-500">
            All packages include free Cloudflare Workers hosting (RM0/mo). Custom <span className="font-mono-meta">.com</span>{' '}
            domain registration is optional (~RM 55/year billed directly to your domain provider).
          </p>

          <div className="mt-10 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono-meta text-xs font-medium uppercase tracking-[0.12em] text-blue-700">
                How We Work Together
              </p>
              <span className="text-xs font-medium text-slate-500">Simple, transparent 3-step delivery</span>
            </div>

            <ol className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
              {CLIENT_PROCESS.map((item) => (
                <li
                  key={item.step}
                  className="rounded-2xl border border-slate-200/80 bg-[#F8FAFC] p-5"
                >
                  <span className="font-mono-meta inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
