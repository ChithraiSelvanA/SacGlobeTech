'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  Code2,
  Globe,
  Smartphone,
  Zap,
  Cloud,
  Palette,
  ArrowRight,
  CheckCircle
} from 'lucide-react';
import { SERVICES } from '../data/companyData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectServiceForInquiry }) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-6 h-6" />;
      case 'Globe': return <Globe className="w-6 h-6" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6" />;
      case 'Zap': return <Zap className="w-6 h-6" />;
      case 'Cloud': return <Cloud className="w-6 h-6" />;
      case 'Palette': return <Palette className="w-6 h-6" />;
      default: return <Code2 className="w-6 h-6" />;
    }
  };

  return (
    <section id="services" className="py-20 sm:py-28 bg-slate-50 text-slate-900 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block">
            Custom Engineering & Expertise
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Custom Software Services
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
            Beyond our flagship EdDesk platform, we design, build, and deploy custom software solutions engineered specifically for your business requirements.
          </p>
        </div>

        {/* 6 Elegant Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service: ServiceItem, index: number) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="bg-white border border-slate-200/80 hover:border-blue-500/40 p-8 rounded-2xl shadow-soft hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-slate-100 group-hover:bg-blue-600 text-slate-800 group-hover:text-white flex items-center justify-center transition-all duration-300 mb-6 shadow-2xs">
                  {getServiceIcon(service.iconName)}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </h3>

                {/* Short Description */}
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.shortDescription}
                </p>

                {/* Key Deliverables Tag List */}
                <div className="space-y-2 mb-6">
                  {service.deliverables.slice(0, 3).map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <CheckCircle className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action */}
              <div className="pt-6 border-t border-slate-100">
                <button
                  onClick={() => onSelectServiceForInquiry(service.title)}
                  className="w-full inline-flex items-center justify-between text-sm font-semibold text-slate-800 group-hover:text-blue-600 transition-colors py-1 focus:outline-none"
                >
                  <span>Inquire for {service.title}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
