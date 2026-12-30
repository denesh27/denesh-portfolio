import { useEffect, useState } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const NAV_LINKS = [
  { href: '#work', id: 'work', label: 'Work' },
  { href: '#services', id: 'services', label: 'Services' },
  { href: '#pricing', id: 'pricing', label: 'Pricing' },
  { href: '#experience', id: 'experience', label: 'Experience' },
  { href: '#awards', id: 'awards', label: 'Awards' },
  { href: '#contact', id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollOffset = window.scrollY + 140;
      let current = '';
      for (const item of NAV_LINKS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollOffset) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 sm:px-6 sm:pt-4">
      <div className="mx-auto max-w-6xl">
        <nav
          aria-label="Primary navigation"
          className={`flex items-center justify-between rounded-full border px-3 py-2 transition-all duration-200 sm:px-4 ${
            scrolled
              ? 'border-slate-200/90 bg-white/85 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.14)] backdrop-blur-xl'
              : 'border-slate-200/70 bg-white/75 backdrop-blur-lg'
          }`}
        >
          {/* Brand Monogram */}
          <a
            href="#top"
            className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full pr-2 text-slate-900 transition-opacity hover:opacity-85"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-900 text-xs font-bold tracking-tight text-white">
              {PROFILE.monogram}
            </span>
            <span className="whitespace-nowrap text-sm font-semibold tracking-tight sm:text-[15px]">
              <span className="sm:hidden">{PROFILE.shortName}</span>
              <span className="hidden sm:inline">{PROFILE.name}</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-600 hover:bg-slate-100/90 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={PROFILE.resumeUrl}
              download="DENESH_BASKARAN_RESUME.pdf"
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full bg-slate-900 px-4 text-sm font-semibold text-white transition-all hover:bg-blue-700 active:scale-[0.98]"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile & Tablet Menu Toggle */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap rounded-full bg-slate-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
            >
              Let&apos;s Talk
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 transition-colors hover:bg-slate-100"
            >
              {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {/* Mobile & Tablet Slide-Down Sheet */}
        {mobileOpen && (
          <div
            id="mobile-nav-drawer"
            className="mt-2 rounded-3xl border border-slate-200/90 bg-white/95 p-4 shadow-[0_20px_40px_-16px_rgba(15,23,42,0.18)] backdrop-blur-xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-2xl px-4 text-[15px] font-medium text-slate-800 transition-colors hover:bg-slate-100"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-slate-100 pt-3">
              <a
                href={PROFILE.resumeUrl}
                download="DENESH_BASKARAN_RESUME.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
