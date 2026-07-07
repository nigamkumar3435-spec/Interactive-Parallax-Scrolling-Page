"use client";

import React from "react";
import { motion } from "framer-motion";
import { FileText, Star, Gift, BadgeCent, Unlock } from "lucide-react";
import { rewardsContent } from "@/content";

export default function Rewards() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "FileText": return <FileText className="w-8 h-8" />;
      case "Star": return <Star className="w-8 h-8" />;
      case "Gift": return <Gift className="w-8 h-8" />;
      case "BadgeCent": return <BadgeCent className="w-8 h-8" />;
      default: return <Star className="w-8 h-8" />;
    }
  };

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-20 overflow-hidden font-sans">
      <div className="relative z-10 container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-24">
          <h2 className="text-sm font-mono tracking-[0.3em] text-accent-amber uppercase mb-4 animate-pulse">The Vault</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
            Unlock Elite Rewards
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {rewardsContent.rewards.map((reward, i) => (
            <motion.div
              key={reward.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.15, type: "spring" }}
              className="group relative"
            >
              {/* Floating animation container */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: i * 0.5 }}
                className="relative h-64 flex flex-col items-center justify-center p-6 rounded-2xl border border-white/10 bg-gradient-to-b from-panel/80 to-background/50 backdrop-blur-md cursor-pointer overflow-hidden transition-colors hover:border-accent-amber/50"
              >
                {/* Background glow that follows hover (mocked with static gradient for now) */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,155,84,0.1)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* 3D-ish capsule core */}
                <div className="relative z-10 w-24 h-24 mb-6 rounded-full bg-background flex items-center justify-center border border-white/5 shadow-[inset_0_0_20px_rgba(0,0,0,0.5)] group-hover:shadow-[inset_0_0_20px_rgba(255,155,84,0.2)] transition-shadow duration-500">
                  <div className="text-accent-amber opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
                    {getIcon(reward.iconName)}
                  </div>
                  
                  {/* Unlock icon overlay on hover */}
                  <div className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Unlock className="w-6 h-6 text-accent-cyan" />
                  </div>
                </div>

                <h4 className="relative z-10 text-center font-bold font-display text-white group-hover:text-accent-amber transition-colors">
                  {reward.title}
                </h4>

                {/* Laser lock lines */}
                <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-amber/20 to-transparent group-hover:via-accent-amber/60 transition-colors" />
                <div className="absolute bottom-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-amber/20 to-transparent group-hover:via-accent-amber/60 transition-colors" />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
