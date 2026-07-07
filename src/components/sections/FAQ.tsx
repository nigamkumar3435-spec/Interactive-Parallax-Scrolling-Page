"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { faqContent } from "@/content";
import { Terminal, ChevronRight } from "lucide-react";

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-20 overflow-hidden font-sans">
      <div className="relative z-10 container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono tracking-[0.3em] text-accent-cyan uppercase mb-4">Query Interface</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
            Frequently Asked Questions
          </h3>
        </div>

        <div className="flex flex-col gap-4">
          {faqContent.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative rounded-xl border transition-all duration-300 ${isActive ? 'bg-panel border-accent-cyan/50 shadow-[0_0_30px_rgba(79,243,255,0.1)]' : 'bg-black/40 border-white/10 hover:border-accent-cyan/30'}`}
              >
                <button
                  className="w-full text-left p-6 flex items-center justify-between focus:outline-none group"
                  onClick={() => setActiveIndex(isActive ? null : index)}
                >
                  <div className="flex items-center gap-4">
                    <Terminal className={`w-5 h-5 ${isActive ? 'text-accent-cyan' : 'text-gray-500 group-hover:text-accent-cyan transition-colors'}`} />
                    <h4 className="text-lg font-bold text-white pr-8">{faq.question}</h4>
                  </div>
                  <ChevronRight className={`w-5 h-5 flex-shrink-0 text-accent-cyan transition-transform duration-300 ${isActive ? 'rotate-90' : ''}`} />
                </button>
                
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="p-6 pt-0 pl-15 text-foreground/80 leading-relaxed font-light">
                        {/* Holographic line accent */}
                        <div className="w-10 h-[1px] bg-accent-cyan mb-4 opacity-50" />
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
