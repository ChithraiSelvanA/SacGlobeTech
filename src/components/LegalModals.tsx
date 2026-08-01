'use client';

import React from 'react';
import { motion } from 'motion/react';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

interface LegalModalProps {
  type: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ type, onClose }) => {
  if (!type) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative text-slate-800"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-100 text-blue-700">
              {type === 'privacy' ? <ShieldCheck className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900">
                {type === 'privacy' ? 'Privacy Policy' : 'Terms & Conditions'}
              </h3>
              <p className="text-xs text-slate-500 font-mono">{COMPANY_INFO.name} • Effective 2026</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-900 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {type === 'privacy' ? (
          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <h4 className="font-bold text-slate-900 text-base">1. Information We Collect</h4>
            <p>
              At {COMPANY_INFO.name}, privacy and security are fundamental principles in all software we design. When you interact with our website or submit inquiries, we collect basic contact details (name, email, project scope) solely to fulfill your service requests.
            </p>

            <h4 className="font-bold text-slate-900 text-base">2. Product Data Protection (EdDesk & Custom Software)</h4>
            <p>
              For our flagship SaaS platform EdDesk ({COMPANY_INFO.primaryProduct.url}), institutional school data, student records, and parent communications are encrypted in transit and at rest using modern AES-256 cloud encryption. We never sell, monetize, or disclose client data to third parties.
            </p>

            <h4 className="font-bold text-slate-900 text-base">3. Cookies & Analytics</h4>
            <p>
              We utilize minimal essential technical cookies to ensure smooth website navigation and security. We do not engage in invasive cross-site user tracking or ad network profiling.
            </p>

            <h4 className="font-bold text-slate-900 text-base">4. Contact Privacy Officer</h4>
            <p>
              If you have questions regarding data privacy or security practices, contact our team directly at <strong className="text-slate-900">{COMPANY_INFO.email}</strong>.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <h4 className="font-bold text-slate-900 text-base">1. Acceptance of Terms</h4>
            <p>
              By accessing the website or services of {COMPANY_INFO.name} ({COMPANY_INFO.website}), you agree to be bound by these professional terms.
            </p>

            <h4 className="font-bold text-slate-900 text-base">2. Intellectual Property Rights</h4>
            <p>
              All code, trademarks, proprietary algorithms, and brand assets associated with {COMPANY_INFO.primaryProduct.name} and {COMPANY_INFO.name} remain the exclusive property of {COMPANY_INFO.name}. Custom development work deliverables are transferred to clients in accordance with executed master services agreements (MSAs).
            </p>

            <h4 className="font-bold text-slate-900 text-base">3. Service Commitments & Performance</h4>
            <p>
              We guarantee high craftsmanship, code quality, and security adherence for all deployed software systems.
            </p>

            <h4 className="font-bold text-slate-900 text-base">4. Governing Law</h4>
            <p>
              These terms are governed by applicable software standards and commercial laws. For inquiries, reach out to <strong className="text-slate-900">{COMPANY_INFO.email}</strong>.
            </p>
          </div>
        )}

        <div className="mt-8 pt-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-colors"
          >
            I Understand
          </button>
        </div>
      </motion.div>
    </div>
  );
};
