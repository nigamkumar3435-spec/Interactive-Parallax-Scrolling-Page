"use client";

import React from "react";
import { motion } from "framer-motion";
import { Share2, Users2, CheckCircle2, Megaphone } from "lucide-react";
import { responsibilitiesContent } from "@/content";

export default function Responsibilities() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Users2": return <Users2 />;
      case "Share2": return <Share2 />;
      case "CheckCircle2": return <CheckCircle2 />;
      case "Megaphone": return <Megaphone />;
      default: return <Users2 />;
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-20 overflow-hidden font-sans">
      <div className="relative z-10 container mx-auto px-4 max-w-5xl">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-sm font-mono tracking-[0.3em] text-accent-cyan uppercase mb-4 animate-pulse">Mission Control</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white uppercase tracking-wider">
              Primary <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-blue">Directives</span>
            </h3>
          </div>
          <div className="px-4 py-2 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 backdrop-blur-md">
            <span className="text-accent-cyan font-mono text-sm">STATUS: ACTIVE</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {responsibilitiesContent.tasks.map((task, i) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, type: "spring" }}
              className="group relative flex gap-6 p-6 rounded-xl bg-panel/60 border border-white/10 hover:border-accent-cyan/50 transition-colors"
            >
              <div className="flex-shrink-0 flex items-center justify-center w-16 h-16 rounded-full bg-background border border-white/10 text-foreground group-hover:bg-accent-cyan/20 group-hover:text-accent-cyan transition-colors">
                {getIcon(task.iconName)}
              </div>
              
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono text-accent-cyan bg-accent-cyan/10 px-2 py-1 rounded">{task.id}</span>
                  <h4 className="text-xl font-bold font-display text-white">{task.title}</h4>
                </div>
                <p className="text-sm text-foreground/70 font-light">{task.desc}</p>
              </div>

              {/* Scanning line effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-cyan/10 to-transparent h-[10%] opacity-0 group-hover:opacity-100 group-hover:animate-[scan_2s_ease-in-out_infinite]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
