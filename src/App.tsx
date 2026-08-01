import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { EdDeskSection } from './components/EdDeskSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyUsSection } from './components/WhyUsSection';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ToastContainer } from './components/Toast';
import { LegalModal } from './components/LegalModals';
import { ToastMessage } from './types';
import { COMPANY_INFO } from './data/companyData';
import { ArrowUpRight, X, ShieldCheck, Check, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [selectedServicePreset, setSelectedServicePreset] = useState<string>('');
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'terms' | null>(null);
  const [showEdDeskModal, setShowEdDeskModal] = useState(false);

  // Toast Helper
  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Scroll navigation helper
  const scrollToSection = (href: string) => {
    const targetId = href.startsWith('#') ? href.substring(1) : href;
    const elem = document.getElementById(targetId);
    if (elem) {
      const headerOffset = 80;
      const elementPosition = elem.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setActiveSection(targetId);
    }
  };

  // Service Inquiry Trigger
  const handleSelectServiceForInquiry = (serviceTitle: string) => {
    setSelectedServicePreset(serviceTitle);
    showToast(`Selected "${serviceTitle}" for inquiry`, 'info');
    scrollToSection('contact');
  };

  // Scroll section tracker
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'eddesk', 'services', 'why-us', 'about', 'contact'];
      const scrollPos = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased selection:bg-blue-500 selection:text-white flex flex-col justify-between">
      {/* Sticky Top Header */}
      <Header activeSection={activeSection} onNavigate={scrollToSection} />

      {/* Main Page Sections */}
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onNavigate={scrollToSection} />

        {/* Flagship Product Section (EdDesk) */}
        <EdDeskSection
          onShowToast={showToast}
          onOpenModal={() => setShowEdDeskModal(true)}
        />

        {/* Services Section */}
        <ServicesSection onSelectServiceForInquiry={handleSelectServiceForInquiry} />

        {/* Why Work With Us Section */}
        <WhyUsSection />

        {/* About Section */}
        <AboutSection />

        {/* Contact Section */}
        <ContactSection
          selectedServicePreset={selectedServicePreset}
          onShowToast={showToast}
        />
      </main>

      {/* Footer */}
      <Footer
        onNavigate={scrollToSection}
        onOpenLegal={(type) => setLegalModalType(type)}
      />

      {/* Toast Notification Layer */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* Legal Privacy/Terms Modal */}
      <LegalModal
        type={legalModalType}
        onClose={() => setLegalModalType(null)}
      />

      {/* EdDesk Product Spec Sheet Modal */}
      <AnimatePresence>
        {showEdDeskModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative text-slate-800"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-blue-600 text-white font-bold">
                    Ed
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">
                      EdDesk Platform Overview
                    </h3>
                    <p className="text-xs text-slate-500 font-mono">
                      Flagship SaaS • {COMPANY_INFO.primaryProduct.url}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowEdDeskModal(false)}
                  className="p-2 text-slate-400 hover:text-slate-900 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                <p className="text-slate-900 font-semibold text-base">
                  {COMPANY_INFO.primaryProduct.description}
                </p>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider">
                    Key Technical Architecture:
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-700">
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Multi-Tenant Enterprise SaaS Infrastructure</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Encrypted Database & Role-Based Access Controls (RBAC)</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Real-time SMS & Mobile Push Notification Connectors</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>Automated Fee Reconciliation & Payment Gateway APIs</span>
                    </li>
                  </ul>
                </div>

                <p>
                  EdDesk was built by {COMPANY_INFO.name} to demonstrate how enterprise software can remain intuitive, bug-free, and lightning fast at scale.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  onClick={() => setShowEdDeskModal(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  Close
                </button>
                <a
                  href={COMPANY_INFO.primaryProduct.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 rounded-xl transition-colors inline-flex items-center gap-1.5 shadow-sm"
                >
                  <span>Visit eddesk.in</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
