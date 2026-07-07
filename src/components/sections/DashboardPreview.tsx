"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, TrendingUp, Users, Target } from "lucide-react";

export default function DashboardPreview() {
  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-20 overflow-hidden font-sans">
      <div className="relative z-10 container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono tracking-[0.3em] text-accent-blue uppercase mb-4">Command Center</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
            Ambassador Dashboard
          </h3>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 50, rotateX: 20 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: "spring" }}
          className="relative rounded-2xl border border-white/10 bg-panel/80 backdrop-blur-xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
          style={{ transformPerspective: 1000 }}
        >
          {/* Mac-style titlebar */}
          <div className="h-8 bg-background/50 border-b border-white/10 flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
            <div className="mx-auto text-xs font-mono text-gray-500 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
              preview.ca.techfest.org
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Left Column: Stats */}
            <div className="lg:col-span-2 space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                  { label: "Total Points", value: "14,500", icon: <TrendingUp className="text-accent-cyan w-5 h-5" /> },
                  { label: "Global Rank", value: "#42", icon: <Target className="text-accent-blue w-5 h-5" /> },
                  { label: "Recruits", value: "128", icon: <Users className="text-accent-emerald w-5 h-5" /> },
                  { label: "Tasks Done", value: "24", icon: <CheckCircle2 className="text-accent-amber w-5 h-5" /> },
                ].map((stat, i) => (
                  <div key={i} className="p-4 rounded-xl bg-background/50 border border-white/5">
                    <div className="mb-2 opacity-70">{stat.icon}</div>
                    <div className="text-xl md:text-2xl font-bold font-mono text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-foreground/50 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Progress Graph Mockup */}
              <div className="h-48 rounded-xl bg-background/50 border border-white/5 p-4 flex flex-col justify-end relative overflow-hidden">
                <div className="text-xs font-mono text-foreground/50 mb-auto">Performance History</div>
                <svg className="w-full h-32 absolute bottom-0 left-0" preserveAspectRatio="none" viewBox="0 0 100 100">
                  <path 
                    d="M0,100 L0,80 Q10,70 20,85 T40,60 T60,70 T80,30 T100,20 L100,100 Z" 
                    fill="url(#grad)" 
                    stroke="rgba(79,243,255,0.5)" 
                    strokeWidth="2" 
                  />
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgba(79,243,255,0.2)" />
                      <stop offset="100%" stopColor="rgba(79,243,255,0)" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Right Column: Weekly Tasks */}
            <div className="p-5 rounded-xl bg-background/50 border border-white/5">
              <h4 className="font-mono text-sm text-foreground/50 mb-4 uppercase tracking-widest">Active Tasks</h4>
              <div className="space-y-3">
                {[
                  { title: "Share Post 1", points: 500, done: true },
                  { title: "Campus Registration", points: 2000, done: true },
                  { title: "Upload Story", points: 300, done: false },
                  { title: "Contact HoD", points: 1500, done: false },
                ].map((task, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-panel border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${task.done ? 'border-accent-emerald bg-accent-emerald/20' : 'border-white/20'}`}>
                        {task.done && <CheckCircle2 className="w-3 h-3 text-accent-emerald" />}
                      </div>
                      <span className={`text-sm ${task.done ? 'text-gray-500 line-through' : 'text-white'}`}>{task.title}</span>
                    </div>
                    <span className="text-xs font-mono text-accent-cyan">+{task.points}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
          
          {/* Overlay scanning line */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-blue/5 to-transparent h-[5%] animate-[scan_3s_ease-in-out_infinite]" />
        </motion.div>
      </div>
    </section>
  );
}
