'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe,
  Sparkles,
  Building2,
  MessageSquare,
  Users,
  CreditCard,
  Check,
  ArrowUpRight,
  Send,
  BellRing,
  School,
  ChevronRight,
  Info,
  FileText,
  Smartphone,
  LayoutDashboard,
  CheckCircle2
} from 'lucide-react';
import { COMPANY_INFO, EDDESK_FEATURES } from '../data/companyData';
import { EdDeskFeature } from '../types';
import { EdDeskLogo } from './EdDeskLogo';

interface EdDeskSectionProps {
  onShowToast: (msg: string, type?: 'success' | 'info') => void;
  onOpenModal: () => void;
}

export const EdDeskSection: React.FC<EdDeskSectionProps> = ({ onShowToast, onOpenModal }) => {
  const [activeTab, setActiveTab] = useState<'website' | 'communication' | 'console'>('website');
  const [selectedFeature, setSelectedFeature] = useState<EdDeskFeature | null>(null);

  // Helper to resolve icon
  const getFeatureIcon = (name: string) => {
    switch (name) {
      case 'Globe': return <Globe className="w-5 h-5" />;
      case 'MessageSquare': return <MessageSquare className="w-5 h-5" />;
      case 'Building2': return <Building2 className="w-5 h-5" />;
      default: return <School className="w-5 h-5" />;
    }
  };

  const getActiveTabUrl = () => {
    switch (activeTab) {
      case 'website': return COMPANY_INFO.primaryProduct.services.website;
      case 'communication': return COMPANY_INFO.primaryProduct.services.communication;
      case 'console': return COMPANY_INFO.primaryProduct.services.console;
    }
  };

  return (
    <section id="eddesk" className="py-20 sm:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-blue-600/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs sm:text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span>Our Flagship EdDesk Platform</span>
          </div>

          <div className="flex items-center justify-center mb-4">
            <EdDeskLogo className="h-14 sm:h-20 w-auto" variant="light" />
          </div>

          <p className="text-base sm:text-xl text-slate-300 font-normal leading-relaxed">
            Modern software solutions for schools. Simple, efficient, and reliable.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={COMPANY_INFO.primaryProduct.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onShowToast('Opening EdDesk platform in new tab...', 'info')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-bold text-slate-900 bg-white hover:bg-slate-100 active:bg-slate-200 rounded-xl transition-all shadow-lg hover:shadow-xl"
            >
              <span>Visit EdDesk.in</span>
              <ArrowUpRight className="w-4 h-4 text-slate-700" />
            </a>

            <button
              onClick={onOpenModal}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-slate-800 hover:bg-slate-700 active:bg-slate-800 border border-slate-700 rounded-xl transition-all"
            >
              <span>Learn More</span>
              <Info className="w-4 h-4 text-slate-400" />
            </button>
          </div>
        </div>

        {/* 3 Core Services Highlight Grid */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Our 3 Core Services
            </h3>
            <p className="text-slate-400 text-sm max-w-lg mx-auto">
              Everything schools need for web presence, communication, and administration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {EDDESK_FEATURES.map((feat) => (
              <motion.div
                key={feat.id}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedFeature(feat)}
                className="bg-slate-800/80 hover:bg-slate-800 border border-slate-700/90 hover:border-blue-500/60 p-7 rounded-2xl transition-all shadow-lg cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {getFeatureIcon(feat.iconName)}
                    </div>
                    {feat.badge && (
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-700/80 text-blue-300 border border-slate-600">
                        {feat.badge}
                      </span>
                    )}
                  </div>

                  <h4 className="text-xl font-bold text-white mb-2 group-hover:text-blue-300 transition-colors">
                    {feat.title}
                  </h4>

                  {feat.url && (
                    <a
                      href={feat.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                        onShowToast(`Opening ${feat.title}...`, 'info');
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-500/10 hover:bg-blue-600 text-blue-400 hover:text-white border border-blue-500/20 text-xs font-mono mb-3 transition-colors"
                    >
                      <span>{feat.url.replace('https://', '')}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}

                  <p className="text-slate-300 text-sm leading-relaxed mb-4">
                    {feat.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-700/60 flex items-center justify-between text-xs font-semibold text-blue-400 group-hover:text-blue-300">
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Modern Interactive Dashboard Mockup Frame */}
        <div className="bg-slate-950/80 rounded-2xl border border-slate-800 shadow-2xl overflow-hidden mb-12 max-w-5xl mx-auto">
          {/* Top Window Header */}
          <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <a
                href={getActiveTabUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onShowToast(`Opening ${getActiveTabUrl()}...`, 'info')}
                className="ml-3 text-xs font-mono text-blue-400 hover:text-blue-300 hover:underline hidden sm:inline-flex items-center gap-1"
              >
                <span>{getActiveTabUrl()}</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
            </div>

            {/* Mockup Service Selector */}
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-medium">
              <button
                onClick={() => setActiveTab('website')}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  activeTab === 'website' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                1. EdDesk Website
              </button>
              <button
                onClick={() => setActiveTab('communication')}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  activeTab === 'communication' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                2. EdDesk Communication
              </button>
              <button
                onClick={() => setActiveTab('console')}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  activeTab === 'console' ? 'bg-blue-600 text-white font-semibold' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                3. EdDesk Console
              </button>
            </div>
          </div>

          {/* Interactive Mockup Content */}
          <div className="p-6 sm:p-8 bg-slate-950 text-slate-100 font-sans min-h-[320px]">
            <AnimatePresence mode="wait">
              {activeTab === 'website' && (
                <motion.div
                  key="website"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-900/90 p-6 rounded-xl border border-slate-800">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
                      <div>
                        <h4 className="text-base font-bold text-white flex items-center gap-2">
                          <Globe className="w-5 h-5 text-blue-400" />
                          EdDesk Website & Content Admin Panel
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          School portfolio showcase + live CMS where staff can update announcements, galleries, and events.
                        </p>
                      </div>
                      <a
                        href="https://website.eddesk.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onShowToast('Opening website.eddesk.in...', 'info')}
                        className="px-3 py-1.5 rounded-full bg-blue-500/20 hover:bg-blue-600 text-blue-300 hover:text-white text-xs font-semibold shrink-0 inline-flex items-center gap-1.5 transition-colors border border-blue-500/30"
                      >
                        <span>website.eddesk.in</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    {/* CMS Editor Preview */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                        <span className="font-semibold text-blue-400 block mb-2">School Website Portfolio</span>
                        <p className="text-slate-300 text-xs leading-relaxed mb-3">
                          Modern, fast, mobile-friendly landing pages built to showcase school achievements, admissions info, and faculty profiles.
                        </p>
                        <div className="p-2.5 bg-slate-900 rounded border border-slate-800 text-[11px] font-mono text-blue-400">
                          https://website.eddesk.in
                        </div>
                      </div>

                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                        <span className="font-semibold text-emerald-400 block mb-2">Admin Content Management</span>
                        <p className="text-slate-300 text-xs leading-relaxed mb-3">
                          No technical skills required. School staff can edit news updates, principal messages, photos, and contact forms anytime.
                        </p>
                        <div className="flex items-center gap-2 text-emerald-400 font-medium">
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Instant 1-click publishing</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'communication' && (
                <motion.div
                  key="communication"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-900/90 p-6 rounded-xl border border-slate-800">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
                      <div>
                        <h4 className="text-base font-bold text-white flex items-center gap-2">
                          <MessageSquare className="w-5 h-5 text-emerald-400" />
                          EdDesk Communication (WhatsApp Delivery)
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Direct automated dispatch of report cards, attendance notices, and fee receipts to parent WhatsApp numbers.
                        </p>
                      </div>
                      <a
                        href="https://whatsapp.eddesk.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onShowToast('Opening whatsapp.eddesk.in...', 'info')}
                        className="px-3 py-1.5 rounded-full bg-emerald-500/20 hover:bg-emerald-600 text-emerald-300 hover:text-white text-xs font-semibold shrink-0 inline-flex items-center gap-1.5 transition-colors border border-emerald-500/30"
                      >
                        <span>whatsapp.eddesk.in</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    {/* WhatsApp Message Preview */}
                    <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 max-w-xl mx-auto space-y-3 text-xs">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold border-b border-slate-800 pb-2">
                        <Smartphone className="w-4 h-4" />
                        <span>WhatsApp Automated Delivery Feed</span>
                      </div>

                      <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 text-slate-200 space-y-2">
                        <div className="flex justify-between items-center text-[11px] text-slate-400">
                          <span className="font-bold text-emerald-400">St. Mary's School • EdDesk Service</span>
                          <span>Just now</span>
                        </div>
                        <p className="font-semibold text-white">
                          Dear Parent, Rahul's Term-1 Academic Report Card is ready.
                        </p>
                        <p className="text-slate-300 text-xs">
                          Overall Grade: <strong>A+ (92.4%)</strong>. Click below to view and download the official signed PDF report.
                        </p>
                        <div className="pt-2">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-bold">
                            <FileText className="w-3.5 h-3.5" />
                            <span>Download Report Card PDF</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'console' && (
                <motion.div
                  key="console"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-900/90 p-6 rounded-xl border border-slate-800">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
                      <div>
                        <h4 className="text-base font-bold text-white flex items-center gap-2">
                          <Building2 className="w-5 h-5 text-blue-400" />
                          EdDesk Console
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          Centralized administration portal for managing student records, class rosters, attendance matrix, and institutional workflows.
                        </p>
                      </div>
                      <a
                        href="https://console.eddesk.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => onShowToast('Opening console.eddesk.in...', 'info')}
                        className="px-3 py-1.5 rounded-full bg-blue-500/20 hover:bg-blue-600 text-blue-300 hover:text-white text-xs font-semibold shrink-0 inline-flex items-center gap-1.5 transition-colors border border-blue-500/30"
                      >
                        <span>console.eddesk.in</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-center">
                        <span className="text-slate-400 block mb-1 font-medium">Student Database</span>
                        <span className="text-xl font-bold text-white">360° Profiles</span>
                        <span className="text-[11px] text-slate-500 block mt-1">Roll numbers & histories</span>
                      </div>

                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-center">
                        <span className="text-slate-400 block mb-1 font-medium">Class Roster</span>
                        <span className="text-xl font-bold text-emerald-400">Class & Section</span>
                        <span className="text-[11px] text-slate-500 block mt-1">Teacher assignment</span>
                      </div>

                      <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-center">
                        <span className="text-slate-400 block mb-1 font-medium">Academic Session</span>
                        <span className="text-xl font-bold text-blue-400">2026 - 2027</span>
                        <span className="text-[11px] text-slate-500 block mt-1">Term & grading rules</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Feature Detail Modal */}
        <AnimatePresence>
          {selectedFeature && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative text-white"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 rounded-xl bg-blue-600 text-white">
                    {getFeatureIcon(selectedFeature.iconName)}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold">{selectedFeature.title}</h4>
                    {selectedFeature.url ? (
                      <a
                        href={selectedFeature.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-blue-400 hover:underline font-mono inline-flex items-center gap-1"
                      >
                        <span>{selectedFeature.url.replace('https://', '')}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-xs text-blue-400 font-medium">EdDesk Core Service</span>
                    )}
                  </div>
                </div>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {selectedFeature.description}
                </p>

                <div className="space-y-2.5 mb-6 text-xs text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Simple, clean, and modern user interface</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Built and supported by {COMPANY_INFO.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span>Fast setup with dedicated school onboarding</span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedFeature(null)}
                    className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 rounded-xl"
                  >
                    Close
                  </button>
                  <a
                    href={selectedFeature.url || COMPANY_INFO.primaryProduct.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onShowToast(`Opening ${selectedFeature.title}...`, 'info')}
                    className="px-5 py-2 text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl inline-flex items-center gap-1.5"
                  >
                    <span>Visit {selectedFeature.url ? selectedFeature.url.replace('https://', '') : 'EdDesk.in'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
