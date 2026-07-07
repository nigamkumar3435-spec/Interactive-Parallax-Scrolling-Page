import React from "react";
import { Network, Target, Trophy, Users } from "lucide-react";
import { aboutContent } from "@/content";

export default function About() {
  // Map icons based on objective titles
  const getIcon = (title: string) => {
    switch (title) {
      case "Mission": return <Target className="w-6 h-6 text-accent-cyan" />;
      case "Leadership": return <Users className="w-6 h-6 text-accent-cyan" />;
      case "Networking": return <Network className="w-6 h-6 text-accent-cyan" />;
      case "Recognition": return <Trophy className="w-6 h-6 text-accent-cyan" />;
      default: return <Target className="w-6 h-6 text-accent-cyan" />;
    }
  };

  return (
    <section id="about" className="relative w-full min-h-screen flex flex-col justify-center items-center py-20 overflow-hidden font-sans">
      <div className="relative z-10 container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono tracking-[0.3em] text-accent-cyan uppercase mb-4">Core Directives</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-gray-500">
            About the CA Program
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {aboutContent.objectives.map((obj, i) => (
            <div 
              key={i} 
              className="group relative p-8 rounded-2xl bg-panel/40 border border-white/10 backdrop-blur-md overflow-hidden transition-all hover:bg-panel hover:border-accent-cyan/50"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent-cyan to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="mb-4 p-4 rounded-xl bg-background/60 inline-block border border-white/5 group-hover:border-accent-cyan/30 transition-colors">
                {getIcon(obj.title)}
              </div>
              <h4 className="text-2xl font-bold font-display text-white mb-2">{obj.title}</h4>
              <p className="text-foreground/70 leading-relaxed font-light">{obj.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
