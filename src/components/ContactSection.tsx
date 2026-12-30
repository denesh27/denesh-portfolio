import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import {
  buildMailtoUrl,
  buildWhatsAppUrl,
  validateContactForm,
  type ContactFormValues,
  type ContactValidationErrors,
  type InquiryIntent,
} from '../utils/contact';

interface ContactSectionProps {
  selectedIntent: InquiryIntent;
  selectedPackage: string;
  onIntentChange: (intent: InquiryIntent) => void;
  onClearPackage: () => void;
}

type SubmitState = 'idle' | 'submitting' | 'sent' | 'handoff';

export function ContactSection({
  selectedIntent,
  selectedPackage,
  onIntentChange,
  onClearPackage,
}: ContactSectionProps) {
  const [values, setValues] = useState<ContactFormValues>({
    intent: selectedIntent,
    selectedPackage,
    name: '',
    email: '',
    phone: '',
    organization: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<ContactValidationErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [leadRef, setLeadRef] = useState<string | null>(null);
  const [submitNote, setSubmitNote] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    setValues((prev) => ({
      ...prev,
      intent: selectedIntent,
      selectedPackage: selectedIntent === 'client' ? selectedPackage : '',
    }));
  }, [selectedIntent, selectedPackage]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitNote(null);

    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitState('submitting');

    // Primary path: Cloudflare Worker /api/contact -> RM0 Google Apps Script Lead CRM
    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 10000);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          intent: values.intent,
          selectedPackage: values.intent === 'client' ? values.selectedPackage || '' : '',
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone?.trim() || '',
          organization: values.organization.trim(),
          message: values.message.trim(),
          website: values.website || '',
        }),
      });
      window.clearTimeout(timeoutId);

      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = (await res.json()) as { ok?: boolean; leadId?: string; message?: string };
        if (data.ok) {
          setLeadRef(data.leadId ?? null);
          setSubmitState('sent');
          return;
        }
      }
    } catch {
      // Local dev preview or Worker webhook not yet configured -> graceful fallback below
    }

    // Fallback: instant pre-filled WhatsApp & Email handoff so zero inquiries are ever lost
    setSubmitNote('Instant send ready — choose WhatsApp for the fastest reply or open your pre-filled email.');
    setSubmitState('handoff');
  };

  const resetForm = () => {
    setValues({
      intent: selectedIntent,
      selectedPackage: selectedIntent === 'client' ? selectedPackage : '',
      name: '',
      email: '',
      phone: '',
      organization: '',
      message: '',
      website: '',
    });
    setErrors({});
    setLeadRef(null);
    setSubmitNote(null);
    setSubmitState('idle');
  };

  const isHiring = values.intent === 'hiring';

  return (
    <section id="contact" className="border-t border-slate-200/80 bg-[#F8FAFC] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-meta text-xs font-medium uppercase tracking-[0.12em] text-blue-700">
            Get In Touch
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
            Hiring an engineer or launching a business website?
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Submit the quick brief below for an automated email confirmation &amp; instant alert to my phone, or reach
            me directly on WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 5 cols — Direct Channels Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-7 lg:col-span-5">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Direct Channels</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Fastest response on WhatsApp for business projects, or email &amp; LinkedIn for software engineering
                interviews.
              </p>

              <div className="mt-6 space-y-3">
                {/* WhatsApp Primary Direct CTA */}
                <a
                  href={buildWhatsAppUrl({
                    intent: selectedIntent,
                    selectedPackage: selectedIntent === 'client' ? selectedPackage : undefined,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] items-center justify-between rounded-2xl bg-[#15803D] px-4 py-3 text-white transition-colors hover:bg-[#166534]"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-semibold">WhatsApp Direct</span>
                      <span className="block text-xs text-emerald-100">{PROFILE.phoneDisplay} · Instant Chat</span>
                    </span>
                  </span>
                  <span className="text-xs font-semibold">Chat →</span>
                </a>

                {/* Email with 1-tap Copy */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-2 pl-3.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex min-w-0 items-center gap-2.5 py-1 text-slate-800 hover:text-blue-700"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                    <span className="min-w-0">
                      <span className="block text-xs font-medium text-slate-500">Email</span>
                      <span className="block truncate text-[13px] font-semibold xl:text-sm">{PROFILE.email}</span>
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email to clipboard"
                    className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                        <span className="text-emerald-700">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Resume Download */}
                <a
                  href={PROFILE.resumeUrl}
                  download="DENESH_BASKARAN_RESUME.pdf"
                  className="flex min-h-[52px] items-center justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50/50"
                >
                  <span className="flex items-center gap-3">
                    <Download className="h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                    <span>
                      <span className="block text-sm font-semibold">Download Resume (PDF)</span>
                      <span className="block text-xs text-slate-500">BIT (Hons) SE · 3.75 CGPA · Chin Hin</span>
                    </span>
                  </span>
                  <span className="font-mono-meta text-xs font-medium text-blue-700">PDF</span>
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-2.5 border-t border-slate-100 pt-5">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Right 7 cols — Clean Light Dual-Intent Form */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)] sm:p-7 lg:col-span-7">
            {/* Intent Toggle */}
            <div className="mb-5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                What can I help you with?
              </span>
              <div
                role="radiogroup"
                aria-label="Select inquiry type"
                className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2"
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={isHiring}
                  onClick={() => {
                    onIntentChange('hiring');
                    setSubmitState('idle');
                  }}
                  className={`min-h-[44px] cursor-pointer rounded-2xl border px-4 py-2.5 text-left text-sm font-semibold transition-all ${
                    isHiring
                      ? 'border-blue-700 bg-blue-50/80 text-blue-900'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
                  }`}
                >
                  Hiring / Full-Time SE Role
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={!isHiring}
                  onClick={() => {
                    onIntentChange('client');
                    setSubmitState('idle');
                  }}
                  className={`min-h-[44px] cursor-pointer rounded-2xl border px-4 py-2.5 text-left text-sm font-semibold transition-all ${
                    !isHiring
                      ? 'border-blue-700 bg-blue-50/80 text-blue-900'
                      : 'border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300'
                  }`}
                >
                  Business Website / Automation
                </button>
              </div>
            </div>

            {/* Selected Package Badge (when clicked from Pricing) */}
            {!isHiring && values.selectedPackage && (
              <div className="mb-5 flex items-center justify-between gap-2 rounded-2xl border border-blue-200 bg-blue-50/70 px-4 py-2.5">
                <p className="text-xs font-semibold text-blue-900">
                  Selected Package: <span className="font-mono-meta">{values.selectedPackage}</span>
                </p>
                <button
                  type="button"
                  onClick={onClearPackage}
                  aria-label="Clear selected package"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-blue-700 hover:bg-blue-100"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {submitState === 'sent' ? (
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/80 p-6">
                <p className="text-base font-bold text-emerald-900">
                  Inquiry received{leadRef ? ` (${leadRef})` : ''} — thank you, {values.name.trim()}!
                </p>
                <p className="mt-1.5 text-sm text-emerald-800">
                  An automated confirmation email has been sent to <strong>{values.email.trim()}</strong>, and I&apos;ve
                  been alerted directly.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(values)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#15803D] px-5 text-sm font-semibold text-white hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Also Ping on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex min-h-[44px] cursor-pointer items-center rounded-full bg-slate-900 px-5 text-sm font-semibold text-white hover:bg-blue-700"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : submitState === 'handoff' ? (
              <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-6">
                <p className="text-base font-bold text-slate-900">Ready to send your brief, {values.name.trim()}!</p>
                <p className="mt-1.5 text-sm text-slate-700">
                  {submitNote ?? 'Choose your preferred instant channel below — your message is already pre-filled.'}
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={buildWhatsAppUrl(values)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#15803D] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#166534]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={buildMailtoUrl(values)}
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-slate-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Pre-Filled Email</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitState('idle')}
                    className="inline-flex min-h-[46px] cursor-pointer items-center rounded-full border border-slate-300 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Hidden Honeypot for Bot Protection */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website ?? ''}
                  onChange={(e) => setValues((prev) => ({ ...prev, website: e.target.value }))}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-slate-800">
                      Your Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, name: e.target.value }));
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      placeholder={isHiring ? 'e.g. Sarah Tan' : 'e.g. Encik Hafiz / Jason'}
                      className={`mt-1.5 min-h-[46px] w-full rounded-2xl border bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white ${
                        errors.name ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-slate-800">
                      Email Address <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((prev) => ({ ...prev, email: e.target.value }));
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'contact-email-error' : undefined}
                      placeholder="you@company.com"
                      className={`mt-1.5 min-h-[46px] w-full rounded-2xl border bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white ${
                        errors.email ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-medium text-slate-800">
                      WhatsApp / Phone (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      autoComplete="tel"
                      value={values.phone ?? ''}
                      onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="e.g. 012-345 6789"
                      className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-org" className="block text-sm font-medium text-slate-800">
                      {isHiring ? 'Company / Team (Optional)' : 'Business Name (Optional)'}
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      autoComplete="organization"
                      value={values.organization}
                      onChange={(e) => setValues((prev) => ({ ...prev, organization: e.target.value }))}
                      placeholder={
                        isHiring ? 'e.g. Petronas Digital / Tech Startup' : 'e.g. Klang Auto / Aircond Service'
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-2xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-700 focus:bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-slate-800">
                    {isHiring ? 'Role & Interview Details' : 'Project Goal & Timeline'}{' '}
                    <span className="text-red-700">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    placeholder={
                      isHiring
                        ? 'Share the role title, tech stack, and preferred interview window...'
                        : 'Tell me what your business does and whether you need a website, booking flow, or RM0 CRM...'
                    }
                    className={`mt-1.5 w-full rounded-2xl border bg-[#F8FAFC] px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white ${
                      errors.message ? 'border-red-500' : 'border-slate-200 focus:border-blue-700'
                    }`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-slate-900 px-6 text-sm font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {submitState === 'submitting' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>{isHiring ? 'Send Interview Inquiry' : 'Request Free Demo & Quote'}</span>
                      </>
                    )}
                  </button>
                  <span className="text-xs text-slate-500">Automated confirmation · Direct to Denesh</span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
