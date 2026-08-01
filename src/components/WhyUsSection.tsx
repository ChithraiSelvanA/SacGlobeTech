'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Layers, TrendingUp, ShieldCheck, Compass, Handshake } from 'lucide-react';
import { WHY_US_ITEMS } from '../data/companyData';
import { WhyUsItem } from '../types';

export const WhyUsSection: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className="w-5 h-5 text-blue-600" />;
      case 'Layers': return <Layers className="w-5 h-5 text-blue-600" />;
      case 'TrendingUp': return <TrendingUp className="w-5 h-5 text-blue-600" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-blue-600" />;
      case 'Compass': return <Compass className="w-5 h-5 text-blue-600" />;
      case 'Handshake': return <Handshake className="w-5 h-5 text-blue-600" />;
      default: return <Cpu className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <section id="why-us" className="py-20 sm:py-28 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2 block">
            Craftsmanship & Trust
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-4">
            Why Work With Us
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            We build software with the same care, standards, and durability that power our own flagship products.
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {WHY_US_ITEMS.map((item: WhyUsItem, index: number) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: index * 0.06 }}
              className="p-7 rounded-2xl bg-slate-50 border border-slate-200/70 hover:border-slate-300 transition-all duration-200 flex flex-col justify-start"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center mb-5 shrink-0">
                {getIcon(item.iconName)}
              </div>

              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {item.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
