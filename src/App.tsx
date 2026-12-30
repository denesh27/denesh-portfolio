import { useState } from 'react';
import type { Project } from './data/portfolio';
import type { InquiryIntent } from './utils/contact';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { CaseStudyModal } from './components/CaseStudyModal';
import { ServicesSection } from './components/ServicesSection';
import { PricingSection } from './components/PricingSection';
import { ExperienceSection } from './components/ExperienceSection';
import { AwardsSection } from './components/AwardsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { NotFoundView } from './components/NotFoundView';

function isHomePath(pathname: string): boolean {
  return pathname === '/' || pathname === '/index.html';
}

export function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [contactIntent, setContactIntent] = useState<InquiryIntent>('hiring');
  const [selectedPackage, setSelectedPackage] = useState<string>('');

  if (typeof window !== 'undefined' && !isHomePath(window.location.pathname)) {
    return <NotFoundView />;
  }

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToContact = (intent: InquiryIntent) => {
    setContactIntent(intent);
    if (intent === 'hiring') setSelectedPackage('');
    scrollToContact();
  };

  const handleSelectPackage = (packageName: string) => {
    setContactIntent('client');
    setSelectedPackage(packageName);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-slate-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero onSelectContactIntent={handleJumpToContact} />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <ServicesSection onSelectContactIntent={handleJumpToContact} />
        <PricingSection onSelectPackage={handleSelectPackage} />
        <ExperienceSection />
        <AwardsSection />
        <ContactSection
          selectedIntent={contactIntent}
          selectedPackage={selectedPackage}
          onIntentChange={setContactIntent}
          onClearPackage={() => setSelectedPackage('')}
        />
      </main>

      <Footer />

      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default App;
