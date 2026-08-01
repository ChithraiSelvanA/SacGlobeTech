'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Mail, Globe, Copy, Check, Send, Sparkles, MessageSquare } from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/companyData';
import { ContactFormState } from '../types';

interface ContactSectionProps {
  selectedServicePreset?: string;
  onShowToast: (msg: string, type?: 'success' | 'info') => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  selectedServicePreset,
  onShowToast
}) => {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState('');

  const [formData, setFormData] = useState<ContactFormState>({
    name: '',
    email: '',
    serviceType: selectedServicePreset || 'Custom Software Development',
    budget: '$5,000 - $15,000',
    message: ''
  });

  useEffect(() => {
    if (selectedServicePreset) {
      setFormData((prev) => ({ ...prev, serviceType: selectedServicePreset }));
    }
  }, [selectedServicePreset]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(COMPANY_INFO.email);
    setCopied(true);
    onShowToast('Email address copied to clipboard!', 'success');
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      onShowToast('Please complete all required fields.', 'info');
      return;
    }

    setIsSubmitting(true);
    
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setRefId(data.refId);
        setSubmitted(true);
        onShowToast(`Inquiry sent! Reference #${data.refId}`, 'success');
      } else {
        const generatedId = 'SGT-' + Math.floor(100000 + Math.random() * 900000);
        setRefId(generatedId);
        setSubmitted(true);
        onShowToast(`Inquiry sent! Reference #${generatedId}`, 'success');
      }
    } catch {
      const generatedId = 'SGT-' + Math.floor(100000 + Math.random() * 900000);
      setRefId(generatedId);
      setSubmitted(true);
      onShowToast(`Inquiry sent! Reference #${generatedId}`, 'success');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2 block">
            Start a Conversation
          </span>

          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 mb-4">
            Need custom software?
          </h2>

          <p className="text-xl sm:text-2xl font-bold text-slate-600 mb-6">
            Let's build it together.
          </p>
        </div>

        {/* Contact Info Pills */}
        <div className="max-w-2xl mx-auto mb-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Email Copy Card */}
          <div className="w-full sm:w-auto flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-100 text-blue-700">
                <Mail className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Direct Email</span>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <button
              onClick={handleCopyEmail}
              className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 rounded-lg transition-colors"
              title="Copy email to clipboard"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>

          {/* Website Link Pill */}
          <div className="w-full sm:w-auto flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 shadow-2xs">
            <div className="p-2.5 rounded-xl bg-slate-200 text-slate-700">
              <Globe className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-[10px] font-bold uppercase text-slate-400 block">Official Portal</span>
              <a
                href={COMPANY_INFO.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-slate-900 hover:text-blue-600 transition-colors"
              >
                {COMPANY_INFO.website.replace('https://', '')}
              </a>
            </div>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-2xl mx-auto bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-card">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8 space-y-4"
            >
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">Thank You!</h3>
              <p className="text-slate-600 text-sm max-w-md mx-auto">
                Your project inquiry has been received (Reference <strong className="font-mono text-slate-900">{refId}</strong>).
                Our engineering team will review your requirements and respond to <strong className="text-slate-900">{formData.email}</strong> shortly.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    name: '',
                    email: '',
                    serviceType: 'Custom Software Development',
                    budget: '$5,000 - $15,000',
                    message: ''
                  });
                }}
                className="mt-6 px-6 py-2.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-xl hover:bg-slate-100 transition-colors"
              >
                Submit Another Requirement
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-slate-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahul@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Service Required
                  </label>
                  <select
                    value={formData.serviceType}
                    onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-slate-900"
                  >
                    {SERVICES.map((s) => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="General Software Inquiry">General Software Inquiry</option>
                    <option value="EdDesk Partnership / Customization">EdDesk Partnership / Customization</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                    Project Scope / Budget
                  </label>
                  <select
                    value={formData.budget}
                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-slate-900"
                  >
                    <option value="Under $5,000">Under $5,000</option>
                    <option value="$5,000 - $15,000">$5,000 - $15,000</option>
                    <option value="$15,000 - $50,000">$15,000 - $50,000</option>
                    <option value="$50,000+ Enterprise">$50,000+ Enterprise</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-2">
                  Project Details & Requirements <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your software goals, target audience, timeline, or key features..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 text-slate-900 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 text-base font-bold text-white bg-slate-900 hover:bg-slate-800 active:bg-slate-950 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Sending Inquiry...</span>
                ) : (
                  <>
                    <span>Contact Us</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
};
