"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonialsContent } from "@/content";
import { UserCircle, Quote, Medal } from "lucide-react";

export default function Testimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-20 overflow-hidden font-sans">
      <div className="relative z-10 container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono tracking-[0.3em] text-accent-cyan uppercase mb-4">Past Transmissions</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
            Ambassador Logs
          </h3>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-10">
          
          {/* Holographic Pod Display */}
          <div className="w-full lg:w-1/2 flex justify-center perspective-1000">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, rotateY: -90, scale: 0.8 }}
                animate={{ opacity: 1, rotateY: 0, scale: 1 }}
                exit={{ opacity: 0, rotateY: 90, scale: 0.8 }}
                transition={{ duration: 0.6, type: "spring" }}
                className="relative w-72 h-[400px] flex items-center justify-center"
              >
                {/* Pod container */}
                <div className="absolute inset-0 rounded-full border border-accent-cyan/30 bg-gradient-to-b from-accent-cyan/10 to-transparent shadow-[0_0_50px_rgba(79,243,255,0.1)]" style={{ clipPath: 'polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)' }} />
                
                {/* Inner hologram glow */}
                <div className="absolute inset-2 bg-gradient-to-t from-accent-blue/30 to-transparent opacity-50 mix-blend-screen" />
                
                <UserCircle className="w-32 h-32 text-accent-cyan/80 drop-shadow-[0_0_15px_rgba(79,243,255,0.8)]" />
                
                {/* Scanning line in pod */}
                <div className="absolute inset-0 w-full h-[2px] bg-accent-cyan/50 animate-[scan_3s_ease-in-out_infinite]" />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Testimonial Content */}
          <div className="w-full lg:w-1/2">
            <div className="flex gap-4 mb-8">
              {testimonialsContent.map((_, idx) => (
                <button 
                  key={idx}
                  onClick={() => setActiveTestimonial(idx)}
                  className={`h-2 transition-all duration-300 rounded-full ${idx === activeTestimonial ? 'w-12 bg-accent-cyan' : 'w-4 bg-white/20 hover:bg-white/40'}`}
                  aria-label={`View testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonial}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="bg-panel/80 border border-white/10 p-8 rounded-2xl backdrop-blur-md relative"
              >
                <Quote className="absolute top-4 right-4 w-12 h-12 text-white/5" />
                
                <p className="text-xl md:text-2xl text-foreground/90 font-light leading-relaxed mb-8 italic">
                  "{testimonialsContent[activeTestimonial].quote}"
                </p>
                
                <div className="flex items-center gap-4 border-t border-white/10 pt-6">
                  <div>
                    <h4 className="text-xl font-bold text-white font-display">{testimonialsContent[activeTestimonial].name}</h4>
                    <p className="text-sm text-gray-400">{testimonialsContent[activeTestimonial].institution}</p>
                  </div>
                  <div className="ml-auto px-3 py-1 bg-accent-amber/10 border border-accent-amber/30 rounded-full flex items-center gap-2">
                    <Medal className="w-4 h-4 text-accent-amber" />
                    <span className="text-xs font-mono text-accent-amber">{testimonialsContent[activeTestimonial].rank}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
