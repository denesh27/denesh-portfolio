export type ProjectCategory = 'client' | 'engineering';

export interface ProjectGalleryImage {
  src: string;
  label: string;
  alt: string;
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  featured?: boolean;
  impactMetric: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  gallery?: ProjectGalleryImage[];
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
}

export interface ServiceOffer {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  proofProject: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  startingPrice: string;
  billingNote: string;
  idealFor: string;
  turnaround: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  location: string;
  type: 'experience' | 'education';
  highlights: string[];
}

export interface SkillGroup {
  label: string;
  skills: string[];
}

export interface AwardPhoto {
  src: string;
  label: string;
  caption: string;
}

export interface AwardItem {
  id: string;
  title: string;
  institution: string;
  date: string;
  summary: string;
  photos: AwardPhoto[];
}

export const PROFILE = {
  name: 'Denesh Baskaran',
  shortName: 'Denesh',
  monogram: 'DB',
  role: 'Software Engineer & Web Automation Builder',
  location: 'Klang Valley, Selangor, Malaysia',
  availability: 'Available for Full-Time SE Roles & Select Client Projects',
  email: 'denesh040427@gmail.com',
  phoneDisplay: '010-259-4127',
  whatsappNumber: '60102594127',
  githubUrl: 'https://github.com/denesh27',
  linkedinUrl: 'https://www.linkedin.com/in/denesh-baskaran/',
  resumeUrl: '/DENESH_BASKARAN_RESUME.pdf',
  portraitUrl: '/images/denesh-portrait.webp',
  portraitAlt: 'Studio portrait of Denesh Baskaran, Software Engineer',
} as const;

export const HERO_METRICS = [
  { value: '3.75 CGPA', label: "10x Consecutive Dean's List" },
  { value: '15+ Sites', label: 'Chin Hin Enterprise Automation' },
  { value: '98+ Score', label: 'Live Client Web & CRM Builds' },
] as const;

export const PROJECTS: Project[] = [
  {
    id: 'kilat-studio-klang',
    index: '01',
    title: 'Kilat Studio Klang',
    subtitle: 'Interactive 3D BMW Showroom & Live Bay Booking Platform',
    category: 'client',
    categoryLabel: 'Client Solution · 3D Web + Automation',
    featured: true,
    impactMetric: '70 MB → 1.8 MB Draco 3D · Live Cal.com + Worker Relay',
    summary:
      'Commercial car detailing platform featuring a scroll-driven 3D BMW M4 CSL showroom with live paint/PPF/accessory configurator, live Cal.com bay booking, and a Cloudflare Worker webhook relay into a zero-cost Google Sheets CRM.',
    problem:
      'Local automotive studios rely on repetitive WhatsApp back-and-forth for package pricing and bay slots, losing high-intent buyers who want visual proof and instant scheduling.',
    solution:
      'Built a fast React + Three.js showroom with a Draco-compressed 1.81 MB BMW M4 CSL inside a custom architectural lighting bay, paired with Cal.com multi-package bay booking and a Cloudflare Worker /api/cal-webhook relay that solves Google Apps Script 302 webhook failures.',
    highlights: [
      'Compressed 70.25 MB GLB to 1.81 MB via Draco + local WASM decoders with zero-flash slatted backdrop',
      'Live PBR coating/wrap switcher (9H Ceramic Gloss, Stealth Matte PPF, Metallic Wrap) + 4 interactive accessories',
      'Cloudflare Worker /api/cal-webhook proxy converting GAS HTTP 302 responses into reliable 200 OK syncs',
      '1-screen mobile hero with collapsible 2-tab 3D configurator tray and trilingual EN / BM / 中文 support',
    ],
    stack: ['React', 'TypeScript', 'Three.js', 'Cloudflare Workers', 'Cal.com', 'Apps Script'],
    image: '/images/projects/kilat-studio.webp?v=2',
    imageAlt: 'Kilat Studio Klang 3D BMW M4 CSL showroom desktop hero interface',
    gallery: [
      {
        src: '/images/projects/kilat-studio.webp?v=2',
        label: '3D Showroom Hero',
        alt: 'Kilat Studio Klang 3D BMW M4 CSL hero showroom',
      },
      {
        src: '/images/projects/kilat-studio-config.webp',
        label: 'Live Coating & Accessories',
        alt: 'Interactive Crimson BMW M4 CSL with Carbon GT Wing and configurator bar',
      },
    ],
    liveUrl: 'https://kilat-studio-klang.denesh040427.workers.dev/',
    liveLabel: 'Launch Live 3D Demo',
    repoUrl: 'https://github.com/denesh27/kilat-studio-klang',
  },
  {
    id: 'sejukklang-aircond',
    index: '02',
    title: 'SejukKlang Aircond + Boss CRM',
    subtitle: '7-Page Local SEO Platform & RM0 Executive Receipt Studio',
    category: 'client',
    categoryLabel: 'Client Solution · SEO + RM0 CRM',
    featured: true,
    impactMetric: '98+ PageSpeed · RM0/mo Boss CRM & 3-Template PDF Receipts',
    summary:
      'End-to-end local service website and custom mobile-first Boss CRM built for RM0/month hosting — automating WhatsApp leads, live revenue analytics, technician dispatch, and branded PDF e-receipts.',
    problem:
      'Small service owners lose leads in messy WhatsApp chats, struggle to track job status from their phone, and still write paper invoices or pay monthly SaaS fees for bloated CRMs.',
    solution:
      'Shipped a prerendered 7-route trilingual (EN/BM/中文) website on Cloudflare Workers wired to a custom Google Apps Script Executive CRM v6 featuring auto-sync, inline Google Maps reachability checks, and a 3-template PDF Receipt Generator.',
    highlights: [
      'Prerendered SEO routes with 0.000 CLS, WebP assets, and strict Cloudflare HSTS/CSP security headers',
      'RM0 Executive Boss CRM v6 with mobile bottom navigation, live revenue charts, and 1-tap WhatsApp replies',
      'Built-in PDF Receipt Studio (Executive Cobalt, Minimal Swiss, Compact Mobile) with DuitNow QR & SSM footer',
      'Dynamic multi-unit price calculator with automatic volume discounts and zero-cost Sheets ledger persistence',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Cloudflare Workers', 'Google Apps Script'],
    image: '/images/projects/sejukklang-hero.webp',
    imageAlt: 'SejukKlang Aircond homepage hero for Kapar and Klang aircond servicing',
    gallery: [
      {
        src: '/images/projects/sejukklang-hero.webp',
        label: 'Website Hero',
        alt: 'SejukKlang Aircond homepage hero interface',
      },
      {
        src: '/images/projects/sejukklang-crm.webp',
        label: 'RM0 Boss CRM & Receipts',
        alt: 'SejukKlang Executive CRM with live PDF receipt preview',
      },
      {
        src: '/images/projects/sejukklang-web.webp',
        label: 'Customer Booking Portal',
        alt: 'SejukKlang Aircond customer booking page',
      },
    ],
    liveUrl: 'https://sejukklang-aircond.denesh040427.workers.dev/',
    liveLabel: 'Visit Live Website',
    repoUrl: 'https://github.com/denesh27/sejukklang-aircond',
  },
  {
    id: 'gmc-multimedia',
    index: '03',
    title: 'G.M.C Multimedia Center',
    subtitle: 'Local PC Build, Repair & Hardware Retail Web Platform',
    category: 'client',
    categoryLabel: 'Client Solution · Web & Local SEO',
    impactMetric: '99+ Lighthouse Score · Zero-Bloat Edge Delivery',
    summary:
      'Production business website engineered for a local computer and multimedia hardware shop — showcasing custom PC builds, repair diagnostics, and direct customer inquiries with sub-second load speeds.',
    problem:
      'A local computer and multimedia hardware store had no dedicated web presence, losing local search traffic and struggling to present repair services and custom PC packages clearly on mobile.',
    solution:
      'Built and deployed a zero-bloat responsive web platform with clean semantic HTML/CSS/JS architecture, structured schema markup, and automated GitHub CI/CD deployment.',
    highlights: [
      'Sub-second global CDN asset delivery with 99+ Lighthouse scores across core audits',
      '100% responsive layout tailored for quick mobile hardware & repair inquiries',
      'Clean service showcase for custom PC builds, upgrades, and computer diagnostics',
      'Automated continuous deployment workflow synced directly from GitHub',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Local SEO', 'GitHub CI/CD', 'Edge CDN'],
    image: '/images/projects/gmc-multimedia.webp?v=2',
    imageAlt: 'G.M.C Multimedia Center computer and hardware retail website preview',
    liveUrl: 'https://gmc-multimedia-computer.netlify.app/',
    liveLabel: 'Visit Live Website',
    repoUrl: 'https://github.com/denesh27/G.M.C-Multimedia-Computer',
  },
  {
    id: 'chinhin-inspection-engine',
    index: '04',
    title: 'Chin Hin Inspection Engine',
    subtitle: 'Enterprise Property QA Reporting & 57-Site SharePoint Migration',
    category: 'engineering',
    categoryLabel: 'Enterprise Engineering · Internship',
    impactMetric: '15+ Active Sites Automated · 57 SharePoint Sites Migrated',
    summary:
      'Production Python/Flask and Microsoft Graph API automation pipeline engineered during my IT Internship at Chin Hin Group Property to unify Novade Cloud construction QA reporting.',
    problem:
      'Quality inspection tracking across 15+ active construction developments relied on manual spreadsheet exports, fragmented SharePoint directories, and slow executive slide decks.',
    solution:
      'Built an automated Python/Flask + Microsoft Graph API reporting engine syncing live Novade Cloud inspection metrics into formatted executive briefings, alongside automating a 57-site SharePoint cloud migration via PnP.PowerShell.',
    highlights: [
      'Python/Flask + Microsoft Graph API pipeline ingesting live Novade Cloud QA inspection data',
      'Automated HTML & PowerPoint executive status briefing generation across 15+ active developments',
      'Scripted 57-site SharePoint metadata & document migration with PnP.PowerShell',
      'Delivered 3 production Microsoft Power Apps for on-site QA inspection and IT asset tracking',
    ],
    stack: ['Python', 'Flask', 'Microsoft Graph API', 'PnP PowerShell', 'Novade Cloud', 'Power Apps'],
    image: '/images/projects/chinhin-engine.webp?v=2',
    imageAlt: 'Chin Hin Property Development CHGP CHQESH Assessment Dashboard with Novade sync and SharePoint upload',
  },
  {
    id: 'mr-tasky',
    index: '05',
    title: 'Mr. Tasky',
    subtitle: 'Geolocation Home Services Marketplace (FYP Best Presenter)',
    category: 'engineering',
    categoryLabel: 'Full-Stack PERN · Award Winner',
    impactMetric: 'FYP Best Presenter · 1st Place Idea Pitching',
    summary:
      'Multi-role PERN stack service marketplace connecting Klang Valley homeowners with verified contractors via live Leaflet.js radius mapping, JWT RBAC, and real-time job lifecycle tracking.',
    problem:
      'Homeowners struggle to locate vetted local contractors with transparent pricing, while independent tradespeople lack a unified system to manage bookings and job history.',
    solution:
      'Engineered a 3-portal PERN (PostgreSQL, Express, React, Node.js) application with normalized 3NF relational tables, Leaflet.js interactive provider maps, and role-based JWT authentication.',
    highlights: [
      'Separate Customer, Service Provider, and Admin dashboards with JWT Role-Based Access Control',
      'Interactive Leaflet.js geolocation map with spatial radius filtering across Klang Valley',
      'Normalized 3NF PostgreSQL schema with connection pooling and server-side validation',
      'Awarded Best Presenter at UNITAR FYP Showcase (04/2026) and 1st Place Idea Pitching',
    ],
    stack: ['PostgreSQL', 'Express', 'React', 'Node.js', 'Leaflet.js', 'JWT'],
    image: '/images/projects/mr-tasky.webp',
    imageAlt: 'Mr. Tasky geolocation service marketplace interface',
    liveUrl: 'https://mr-tasky-frontend-trial.vercel.app/main',
    liveLabel: 'View Live App',
  },
  {
    id: 'book4u',
    index: '06',
    title: 'Book4U Ticketing',
    subtitle: 'MVC Event Ticketing Engine with Stripe Checkout & Seat Locks',
    category: 'engineering',
    categoryLabel: 'Full-Stack MVC · Payments',
    impactMetric: 'Atomic Seat Locks · Stripe Webhook + QR E-Tickets',
    summary:
      'Centralized event ticketing and venue reservation web application built with PHP MVC, MySQL, and Stripe Sandbox checkout with automatic seat-lock prevention and QR ticket issuance.',
    problem:
      'Manual event registration spreadsheets caused double-booked seats and slow manual bank-transfer verification during high-turnout university and community events.',
    solution:
      'Built a modular PHP MVC and MySQL booking engine with transactional seat locks during Stripe checkout and automated confirmation emails with verifiable QR tokens.',
    highlights: [
      'Stripe Sandbox checkout flow with webhook payment confirmation',
      'Atomic seat-inventory locking to prevent double allocation under concurrent checkouts',
      'Normalized MySQL schema separating events, seat tiers, orders, and QR tokens',
      'Automated e-ticket dispatch and unit-tested booking boundary validation',
    ],
    stack: ['PHP MVC', 'MySQL', 'Stripe API', 'JavaScript', 'HTML5 / CSS3'],
    image: '/images/projects/book4u.webp',
    imageAlt: 'Book4U event ticketing and Stripe checkout web platform',
    liveUrl: 'https://book4u-r3vx.onrender.com/homepage.html',
    liveLabel: 'View Live App',
  },
  {
    id: 'saviour-hci',
    index: '07',
    title: 'Saviour Emergency UX',
    subtitle: 'WCAG AAA Emergency SOS & AI Triage Mobile Prototype',
    category: 'engineering',
    categoryLabel: 'HCI & Product Design',
    impactMetric: '1-Tap SOS Flow · WCAG AAA High-Contrast UI',
    summary:
      'Human-Computer Interaction (HCI) emergency healthcare mobile prototype designed for high-stress scenarios — featuring 1-tap GPS SOS dispatch, nearby hospital radar, and guided AI symptom triage.',
    problem:
      'During medical emergencies, panic impairs cognitive navigation; typical hospital apps hide critical SOS actions behind multi-step menus and dense medical terminology.',
    solution:
      'Applied Don Norman’s design principles and Nielsen’s 10 Usability Heuristics to craft an ultra-clear, WCAG AAA contrast mobile flow prioritizing immediate SOS dispatch and instant hospital routing.',
    highlights: [
      'Immediate 1-tap SOS broadcast with live GPS coordinate handoff',
      'Nearby emergency clinic and hospital radar with estimated travel times',
      'Guided Dr. AI symptom triage decision tree designed for low cognitive load',
      'Validated against WCAG AAA color contrast and minimum touch-target ergonomics',
    ],
    stack: ['Figma', 'HCI Heuristics', 'WCAG AAA', 'Prototyping', 'User Testing'],
    image: '/images/projects/saviour.webp',
    imageAlt: 'Saviour emergency healthcare mobile interface prototype',
  },
];

export const SERVICES: ServiceOffer[] = [
  {
    id: 'business-websites',
    index: '01',
    title: 'High-Converting Business Websites',
    tagline: 'Built to load fast, rank locally, and turn phone visitors into real bookings.',
    description:
      'Custom React + Tailwind websites hosted on Cloudflare’s global edge — mobile-first, multi-language (EN / BM / 中文), and engineered for 95+ Google PageSpeed scores with zero monthly platform bloat.',
    deliverables: [
      'Custom brand-matched UI & mobile-first layout',
      'Local SEO, structured data & WhatsApp link previews',
      'Interactive pricing calculators & project showcases',
      'Fast edge deployment with full SSL & security headers',
    ],
    proofProject: 'See Kilat Studio & SejukKlang',
  },
  {
    id: 'booking-automation',
    index: '02',
    title: 'Live Booking & WhatsApp Automation',
    tagline: 'Stop losing customers to slow replies and manual appointment juggling.',
    description:
      'Connect your website directly to live calendar slots (Cal.com) or structured WhatsApp booking forms so every customer inquiry is captured, validated, and synced to your calendar automatically.',
    deliverables: [
      'Live slot booking (Cal.com) or instant WhatsApp routing',
      'Cloudflare Worker webhook relays with reliable sync',
      'Automated Google Calendar & email confirmations',
      'Zero double-bookings and clean lead logging',
    ],
    proofProject: 'Live on Kilat Studio Klang',
  },
  {
    id: 'executive-crm',
    index: '03',
    title: 'RM0 Executive Boss CRM & PDF Receipts',
    tagline: 'Manage jobs, revenue, and official e-receipts right from your phone — RM0/month.',
    description:
      'A custom mobile dashboard powered by Google Sheets & Apps Script built specifically for Malaysian service businesses — track daily revenue, confirm jobs in 1 tap, and send branded PDF receipts.',
    deliverables: [
      'Mobile-first boss dashboard with live revenue charts',
      '1-tap status updates, map distance check & WhatsApp reply',
      '3-template PDF Receipt Generator with DuitNow QR & SSM info',
      'RM0 recurring SaaS fee — you own 100% of your data',
    ],
    proofProject: 'Live on SejukKlang Aircond',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter-website',
    name: 'Starter Business Website',
    startingPrice: 'RM 499',
    billingNote: 'One-time setup · RM0/mo hosting',
    idealFor: 'Solo technicians, workshops, tutors & small local shops',
    turnaround: '3–5 Days',
    features: [
      'Clean mobile-first website tailored to your brand',
      'Direct WhatsApp booking button & click-to-call',
      'Local Google SEO setup & WhatsApp link preview',
      'Fast Cloudflare edge hosting (RM0/month)',
      '14-day post-launch support & minor edits',
    ],
    ctaLabel: 'Start with Starter',
  },
  {
    id: 'website-automation',
    name: 'Website + Live Automation',
    badge: 'Most Popular',
    startingPrice: 'RM 950',
    billingNote: 'One-time setup · RM0/mo hosting',
    idealFor: 'Aircond, car detailing, clinics & growing service teams',
    turnaround: '5–7 Days',
    highlighted: true,
    features: [
      'Multi-page website with EN / BM / 中文 support',
      'Live Cal.com calendar booking OR smart WhatsApp calculator',
      'Auto-sync leads into Google Sheets & Google Calendar',
      'Interactive gallery, reviews & service area coverage',
      '30-day priority support & walkthrough handover',
    ],
    ctaLabel: 'Choose Automation Pack',
  },
  {
    id: 'full-crm-system',
    name: 'Complete System + RM0 Boss CRM',
    startingPrice: 'RM 1,590',
    billingNote: 'One-time setup · RM0/mo SaaS fees',
    idealFor: 'Established SMEs wanting paperless jobs & e-receipts',
    turnaround: '7–10 Days',
    features: [
      'Everything in Website + Live Automation',
      'Custom mobile Executive Boss CRM dashboard',
      'Live revenue charts, job status & map distance check',
      '3-template PDF Receipt Generator with DuitNow QR & SSM',
      'Optional interactive 3D showcase add-on available',
    ],
    ctaLabel: 'Request Full System',
  },
];

export const CLIENT_PROCESS: ProcessStep[] = [
  {
    step: '01',
    title: 'Free Demo & Scope',
    description: 'Share your business on WhatsApp — I review your needs and show a tailored preview before you commit.',
  },
  {
    step: '02',
    title: 'Fast 5–7 Day Build',
    description: 'Clean design, mobile testing, booking automation, and Google Sheet/CRM wiring built with clear milestones.',
  },
  {
    step: '03',
    title: 'Live Launch & Handover',
    description: 'Deployed on fast Cloudflare hosting with RM0 monthly server fees and a simple guide so you own everything.',
  },
];

export const TIMELINE: TimelineItem[] = [
  {
    id: 'freelance',
    period: '2025 – Present',
    role: 'Software Developer & Web Automation Builder',
    organization: 'Independent Client Solutions',
    location: 'Klang Valley, MY',
    type: 'experience',
    highlights: [
      'Designed and shipped full-stack websites, 3D WebGL showrooms, Cal.com booking flows, and RM0 Apps Script CRMs for Malaysian service businesses.',
      'Engineered Cloudflare Workers static + API deployments with 98+ Lighthouse scores, strict security headers, and automated PDF receipt generation.',
    ],
  },
  {
    id: 'chinhin',
    period: '2025',
    role: 'Information Technology Intern',
    organization: 'Chin Hin Group Property',
    location: 'Kuala Lumpur, MY',
    type: 'experience',
    highlights: [
      'Built a production Python/Flask & Microsoft Graph API reporting engine unifying Novade Cloud QA inspections across 15+ active construction sites.',
      'Automated a 57-site SharePoint Online migration via PnP.PowerShell and shipped 3 internal Microsoft Power Apps for inspection & asset tracking.',
    ],
  },
  {
    id: 'unitar',
    period: '2022 – 2026',
    role: 'Bachelor of Information Technology (Hons) — Software Engineering',
    organization: 'UNITAR International University',
    location: 'Kelana Jaya, Selangor',
    type: 'education',
    highlights: [
      "Graduated with 3.75 CGPA and 10x Consecutive Dean's List Honours.",
      'Best Presenter at Final Year Project Showcase (04/2026) and 1st Place Winner in System Analysis & Design Idea Pitching.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Frontend & Interactive UI',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Three.js / WebGL', 'HTML5 & CSS3'],
  },
  {
    label: 'Backend & Databases',
    skills: ['Node.js', 'Express.js', 'Python (Flask)', 'PostgreSQL', 'MySQL', 'REST APIs'],
  },
  {
    label: 'Cloud & Automation',
    skills: [
      'Cloudflare Workers',
      'Google Apps Script',
      'Microsoft Graph API',
      'PnP PowerShell',
      'Cal.com Webhooks',
      'Git & GitHub CI',
    ],
  },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'fyp-best-presenter',
    title: 'Final Year Project — Best Presenter',
    institution: 'UNITAR International University',
    date: 'Apr 2026',
    summary:
      'Recognized by the faculty panel for live full-stack architecture defense and technical delivery of Mr. Tasky.',
    photos: [
      {
        src: '/images/awards/fyp-stage.webp',
        label: 'Stage Award',
        caption: 'Receiving the Final Year Project Best Presenter commendation from the Faculty Dean.',
      },
      {
        src: '/images/awards/fyp-presentation.webp',
        label: 'Live Demo',
        caption: 'Technical architecture walkthrough and live system demonstration.',
      },
      {
        src: '/images/awards/fyp-defense.webp',
        label: 'Defense Panel',
        caption: 'Full-stack system defense before the university assessment panel.',
      },
    ],
  },
  {
    id: 'idea-pitching',
    title: '1st Place — System Design Idea Pitching',
    institution: 'UNITAR International University',
    date: 'Sep 2024',
    summary:
      'Won 1st prize overall for pitching the geolocation service marketplace architecture and business model.',
    photos: [
      {
        src: '/images/awards/pitch-team.webp',
        label: '1st Place Team',
        caption: '1st Place winning team presentation at the Systems Analysis & Design showcase.',
      },
      {
        src: '/images/awards/pitch-hamper.webp',
        label: 'Award Recognition',
        caption: 'Best Idea Pitching competition winner recognition.',
      },
      {
        src: '/images/awards/pitch-poster.webp',
        label: 'Architecture Poster',
        caption: 'Mr. Tasky system design and ERD exhibition board.',
      },
    ],
  },
  {
    id: 'deans-list',
    title: "10x Consecutive Dean's List Honours",
    institution: 'UNITAR International University',
    date: '2023 – 2026',
    summary:
      'Maintained a 3.75 CGPA across ten consecutive semesters in the BIT (Hons) Software Engineering programme.',
    photos: [
      {
        src: '/images/awards/deans-1.webp',
        label: 'Ceremony I',
        caption: "Dean's List academic distinction ceremony.",
      },
      {
        src: '/images/awards/deans-2.webp',
        label: 'Ceremony II',
        caption: "Consecutive semester Dean's List honour recognition.",
      },
      {
        src: '/images/awards/deans-3.webp',
        label: 'Citation',
        caption: 'Continuous academic excellence honour citation (3.75 CGPA).',
      },
    ],
  },
  {
    id: 'ai-workshop',
    title: 'Project Lead — AI Education Workshop',
    institution: '200 Secondary Students · 5 Schools',
    date: 'Aug 2025',
    summary:
      'Led and delivered hands-on Generative AI and prompt engineering training for 200 students in Petaling Jaya.',
    photos: [
      {
        src: '/images/awards/workshop-speaker.webp',
        label: 'Lead Speaker',
        caption: 'Leading the Generative AI & Prompt Engineering keynote session.',
      },
      {
        src: '/images/awards/workshop-hall.webp',
        label: '200 Students',
        caption: 'Full auditorium with 200 secondary school participants and organizing committee.',
      },
      {
        src: '/images/awards/workshop-lab.webp',
        label: 'Interactive Lab',
        caption: 'Hands-on AI lab mentoring across 5 participating Selangor schools.',
      },
    ],
  },
];
