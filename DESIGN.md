# Design System — Denesh Baskaran Portfolio

## 1. Visual Direction & Positioning
- **Archetype:** Crisp Editorial Light — Architectural Minimalism for a Dual-Audience Software Engineer & Web Automation Builder.
- **Target Audiences:**
  1. **Hiring Managers / Tech Recruiters** evaluating full-stack engineering depth, enterprise impact, and code craft.
  2. **Malaysian SME Business Owners** evaluating live production demos, booking/CRM automation, and direct reliability.
- **Anti-Slop Guardrails:**
  - Zero decorative purple/blue AI gradients, zero spinning 3D orbit cards, zero embedded live `<iframe>` traps, zero emoji icons, zero debug badges.
  - Break symmetry intentionally (asymmetric split Hero, featured 2-column flagship cards + structured 3-column engineering grid, 2-column Experience + Curated Stack layout).

## 2. Color System (70 / 20 / 10 Discipline)
All neutral shades are anchored to cool architectural Slate; primary accent is crisp Cobalt with WCAG AA (`>= 4.5:1`) contrast verified on every text pair.

| Role | Token | Hex | Contrast / Usage |
| :--- | :--- | :--- | :--- |
| **Page Ground (70%)** | `--bg-canvas` | `#F8FAFC` | Primary page background (porcelain-slate tint) |
| **Card Surface** | `--bg-surface` | `#FFFFFF` | Primary elevated cards, modals, light inputs |
| **Subtle Surface** | `--bg-subtle` | `#F1F5F9` | Secondary pills, code/tech tags, table headers |
| **Primary Ink (20%)** | `--ink-primary` | `#0F172A` | Headings, primary buttons, brand anchor (`17.4:1` on white) |
| **Secondary Ink** | `--ink-secondary` | `#334155` | Body paragraphs, bullet details (`11.6:1` on white) |
| **Muted Ink** | `--ink-muted` | `#475569` | Captions, metadata, timestamps (`7.5:1` on white) |
| **Border Subtle** | `--border-subtle` | `#E2E8F0` | 1px hairlines on cards, inputs, dividers |
| **Primary Accent (10%)** | `--accent-cobalt` | `#1D4ED8` | Active tabs, links, focus rings, key metrics (`6.7:1` on white) |
| **Accent Hover** | `--accent-cobalt-hover` | `#1E40AF` | Interactive hover/pressed accent state |
| **Accent Tint** | `--accent-tint` | `#EFF6FF` | Active filter pills, status pills, subtle badges |
| **Semantic Success** | `--status-success` | `#047857` | Availability dot, copied toast, form success (`5.5:1`) |
| **Semantic WhatsApp** | `--brand-whatsapp` | `#15803D` | Direct WhatsApp CTA button (`5.1:1` with white text) |
| **Semantic Error** | `--status-error` | `#B91C1C` | Inline form validation messages (`6.5:1`) |

## 3. Typography & Type Scale
- **Primary Family:** `Inter` (weights `400`, `500`, `600`, `700`) — non-blocking load, `font-variant-numeric: tabular-nums`.
- **Technical Metadata Family:** `JetBrains Mono` (weights `400`, `500`) — strictly for project index numbers (`01`), CGPA/metric labels, and subtle category eyebrows with `font-variant-numeric: slashed-zero`.
- **Type Scale:**
  - `Display / H1`: `clamp(2.25rem, 4.4vw, 3.5rem)` (`36px–56px`), `leading-[1.08]`, `tracking-[-0.03em]`, `font-bold`
  - `Section H2`: `clamp(1.75rem, 3vw, 2.375rem)` (`28px–38px`), `leading-[1.15]`, `tracking-[-0.025em]`, `font-bold`
  - `Card H3`: `1.25rem` (`20px`), `leading-[1.3]`, `tracking-[-0.015em]`, `font-semibold`
  - `Lead`: `1.125rem` (`18px`), `leading-[1.6]`, `max-w-[58ch]`
  - `Body`: `0.9375rem` – `1rem` (`15–16px`), `leading-[1.65]`, `max-w-[65ch]`
  - `Caption / Label`: `0.8125rem` (`13px`), `leading-[1.4]`, `font-medium`
  - `Mono Eyebrow`: `0.75rem` (`12px`), `tracking-[0.08em]`, `uppercase`

## 4. Spacing, Radius & Elevation Tokens
- **Container Max Width:** `1200px` (`max-w-6xl`), horizontal padding `20px` mobile / `32px` desktop.
- **Section Rhythm:** `py-16 md:py-24` (tight, zero dead voids).
- **Radii:**
  - Cards & Modals: `rounded-3xl` (`24px`)
  - Inner Previews & Inputs: `rounded-2xl` (`16px`)
  - Pills, Buttons & Badges: `rounded-full`
- **Elevation (Slate-tinted, never muddy black):**
  - Card Resting: `0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.06)`
  - Card Hover: `0 12px 32px -12px rgba(15, 23, 42, 0.14)`
  - Floating Glass Navbar: `bg-white/82 backdrop-blur-xl border border-slate-200/80 shadow-[0_10px_30px_-14px_rgba(15,23,42,0.14)]`

## 5. Interactive Component States & Accessibility
- **Touch Targets:** Every clickable button, filter pill, nav link, and close control enforces `min-h-[44px]` (`>= 44×44px`).
- **Focus Visible:** `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700` across every interactive element.
- **States:**
  - `default` / `hover` / `active` (`active:scale-[0.98]`) transitions `<= 180ms`
  - `disabled` controls show reduced opacity (`opacity-60`) + helper reason
  - `loading` form submission shows inline status spinner & disables duplicate submits
  - `empty` filter results (if triggered) show a clear reset-filter action
  - `error` validation shows specific field-level guidance beneath each input (`aria-invalid`, `aria-describedby`)
- **Motion:** Respects `prefers-reduced-motion: reduce`; GPU-composited `transform`/`opacity` only.
- **Breakpoints Verified:** `375px` (iPhone), `768px` (tablet), `1024px` (laptop), `1440px` (desktop) — zero horizontal overflow (`scrollWidth <= innerWidth`).
