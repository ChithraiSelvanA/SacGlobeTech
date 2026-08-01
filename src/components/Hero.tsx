import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, Code, CheckCircle, ShieldCheck, Zap } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface HeroProps {
  onNavigate: (href: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section id="home" className="relative pt-32 sm:pt-40 pb-16 sm:pb-24 overflow-hidden gradient-subtle-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/80 border border-blue-200/60 text-blue-700 text-xs sm:text-sm font-semibold mb-8 hover:bg-blue-100/80 transition-colors shadow-2xs"
          >
            <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
            <span>Creators of </span>
            <strong className="font-bold text-blue-950">{COMPANY_INFO.primaryProduct.name}</strong>
            <span className="text-blue-300 hidden sm:inline">•</span>
            <span className="text-blue-600 font-normal hidden sm:inline">The Modern School Management Platform</span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12] mb-6"
          >
            Creators of EdDesk.{' '}
            <span className="text-slate-500 block font-normal mt-2 sm:mt-1 text-2xl sm:text-4xl lg:text-5xl">
              Building Modern Software for Education & Businesses.
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-xl text-slate-600 font-normal leading-relaxed mb-10 max-w-2xl"
          >
            {COMPANY_INFO.subheading}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <a
              href="#eddesk"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#eddesk');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-2xl transition-all shadow-md hover:shadow-lg shadow-blue-500/20 group"
            >
              <span>Explore EdDesk</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#contact');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 text-base font-semibold text-slate-800 bg-white hover:bg-slate-100 active:bg-slate-200 border border-slate-300 rounded-2xl transition-all shadow-xs"
            >
              <span>Start a Project</span>
            </a>
          </motion.div>

          {/* Trust Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-14 pt-8 border-t border-slate-200/80 w-full flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-500 font-medium"
          >
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-500" />
              <span>Flagship SaaS SaaS In Production</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-blue-500" />
              <span>Custom Enterprise Engineering</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-500" />
              <span>Built for Long-Term Scalability</span>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
