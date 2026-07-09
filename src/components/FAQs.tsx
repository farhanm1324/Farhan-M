import { useState } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { BRAND_FAQS } from '../data';

export default function FAQs() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-black/40 relative border-t border-white/5 text-left">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-gold-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl w-full mx-auto relative z-10 space-y-12">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">Intel & Operations</span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">
            Frequently Resolved Inquiries
          </h2>
          <p className="text-gray-400 font-sans font-light text-xs sm:text-sm">
            Everything you need to know about our cinematic post-production, technical engineering integrations, and secure billing routines.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {BRAND_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className="rounded-xl border border-white/5 bg-luxury-slate/20 overflow-hidden transition-colors hover:border-white/10"
              >

                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-5 flex justify-between items-center text-left cursor-pointer transition-all focus:outline-none"
                >
                  <div className="flex items-center gap-3 pr-4">
                    <HelpCircle className="w-4.5 h-4.5 text-gold-400 shrink-0" />
                    <span className="text-xs sm:text-sm font-semibold text-gray-200">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'transform rotate-180 text-gold-400' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 text-xs text-gray-400 font-sans font-light leading-relaxed border-t border-white/5 bg-black/10">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Support CTA Callout */}
        <div className="p-6 rounded-2xl border border-gold-400/10 bg-gold-500/5 text-center space-y-3">
          <p className="text-xs font-bold text-white flex items-center justify-center gap-1.5 uppercase font-mono tracking-wider">
            <Sparkles className="w-4 h-4 text-gold-400 animate-spin" />
            Still have questions?
          </p>
          <p className="text-[11px] text-gray-400 max-w-md mx-auto">
            Our support desk is online 24/7/365. Initiate a secured briefing session or drop a line in the client chat workspace immediately.
          </p>
        </div>

      </div>
    </section>
  );
}
