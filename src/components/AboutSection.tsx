'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Globe, Code2, Sparkles, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto bg-slate-950/80 border border-slate-800 p-8 sm:p-12 lg:p-16 rounded-3xl shadow-2xl">
          
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/20">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-400 block">
                Software Company
              </span>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
                {COMPANY_INFO.about.title}
              </h2>
            </div>
          </div>

          <div className="space-y-6 text-base sm:text-xl text-slate-300 font-normal leading-relaxed border-t border-slate-800/80 pt-8">
            <p className="text-slate-200 font-medium">
              {COMPANY_INFO.about.paragraph1}
            </p>
            <p className="text-slate-400">
              {COMPANY_INFO.about.paragraph2}
            </p>
          </div>

          {/* Key Principles Checklist */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 pt-8 border-t border-slate-800/80 text-sm font-semibold text-slate-200">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
              <span>Real SaaS Products in Production</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
              <span>Zero Bloat & High Performance Code</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
              <span>Dedicated Enterprise Support</span>
            </div>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
              <span>Transparent Software Development</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
