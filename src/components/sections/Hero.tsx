"use client";

import React from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { heroContent } from "@/content";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden">
      {/* Overlay gradient for readability against 3D bg */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background" />

      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mt-20">
        
        {/* Placeholder for the cyborg video mentioned in the Master Prompt */}
        {/* <video src="/3d_video_cyborg_theme.mp4" ... /> */}
        
        <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight mb-6 text-foreground drop-shadow-lg">
          {heroContent.headline} <br className="hidden md:block" />
          <span className="text-accent-cyan drop-shadow-[0_0_15px_rgba(79,243,255,0.5)]">{heroContent.subHeadline}</span>
        </h1>
        
        <p className="text-lg md:text-2xl text-foreground/70 mb-10 max-w-2xl font-sans font-light">
          {heroContent.description}
        </p>

        {/* Stats Row */}
        <div className="flex flex-wrap justify-center gap-8 mb-12">
          {heroContent.stats.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="text-3xl font-display font-bold text-accent-cyan">{stat.value}</span>
              <span className="text-xs uppercase tracking-widest text-foreground/50">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <button 
            onClick={() => document.getElementById('registration')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-8 py-4 bg-accent-cyan text-panel font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 font-sans"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Apply Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
          </button>
          
          <button 
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="group px-8 py-4 bg-white/5 hover:bg-white/10 text-foreground font-medium rounded-full border border-white/10 backdrop-blur-sm transition-all font-sans"
          >
            Watch Journey
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 animate-bounce">
        <span className="text-xs uppercase tracking-widest text-accent-cyan font-mono">Scroll to explore</span>
        <ChevronDown className="w-5 h-5 text-accent-cyan" />
      </div>
    </section>
  );
}
