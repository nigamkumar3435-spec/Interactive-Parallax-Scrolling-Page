"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, Medal, Star, TrendingUp } from "lucide-react";
import { whyCaContent } from "@/content";

export default function WhyCA() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "TrendingUp": return <TrendingUp className="w-8 h-8" />;
      case "Briefcase": return <Briefcase className="w-8 h-8" />;
      case "GraduationCap": return <GraduationCap className="w-8 h-8" />;
      case "Star": return <Star className="w-8 h-8" />;
      case "Award": return <Award className="w-8 h-8" />;
      case "Medal": return <Medal className="w-8 h-8" />;
      default: return <Star className="w-8 h-8" />;
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-20 overflow-hidden font-sans">
      <div className="relative z-10 container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-sm font-mono tracking-[0.3em] text-accent-blue uppercase mb-4">Why Join Us</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white font-display">
            Transform Your Career
          </h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyCaContent.benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="relative p-6 rounded-2xl bg-gradient-to-br from-panel/60 to-background border border-white/10 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-accent-cyan/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10 flex flex-col items-start gap-4">
                <div className="p-3 rounded-lg bg-panel text-accent-cyan group-hover:text-accent-amber group-hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(79,243,255,0.1)] group-hover:shadow-[0_0_15px_rgba(255,155,84,0.3)]">
                  {getIcon(benefit.iconName)}
                </div>
                <h4 className="text-xl font-bold text-white font-display">{benefit.title}</h4>
                <p className="text-sm text-foreground/70 leading-relaxed font-light">{benefit.desc}</p>
              </div>
              
              {/* Decorative corner elements */}
              <div className="absolute top-0 right-0 w-8 h-8 border-t border-r border-accent-cyan/20 rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b border-l border-accent-cyan/20 rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
