"use client";

import React from "react";
import { motion } from "framer-motion";
import { Trophy, Medal, Award } from "lucide-react";

export default function Leaderboard() {
  const topPerformers = [
    { rank: 2, name: "Rahul Sharma", college: "NIT Trichy", points: 14500, icon: <Medal className="w-8 h-8 text-gray-300" />, height: "h-48" },
    { rank: 1, name: "Priya Patel", college: "IIT Delhi", points: 18200, icon: <Trophy className="w-10 h-10 text-yellow-400" />, height: "h-64" },
    { rank: 3, name: "Arjun Kumar", college: "BITS Pilani", points: 12100, icon: <Award className="w-8 h-8 text-amber-700" />, height: "h-36" },
  ];

  const others = [
    { rank: 4, name: "Neha Singh", college: "VIT Vellore", points: 11500 },
    { rank: 5, name: "Aditya Verma", college: "SRM Chennai", points: 10800 },
    { rank: 6, name: "Kriti Gupta", college: "DTU Delhi", points: 9900 },
  ];

  return (
    <section className="relative w-full min-h-screen flex flex-col justify-center items-center py-20 overflow-hidden font-sans">
      <div className="relative z-10 container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-24">
          <h2 className="text-sm font-mono tracking-[0.3em] text-accent-cyan uppercase mb-4">Hall of Fame</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
            National Leaderboard
          </h3>
        </div>

        {/* Podium */}
        <div className="flex justify-center items-end gap-2 md:gap-6 mb-16 h-80">
          {topPerformers.map((user, i) => (
            <div key={user.rank} className="flex flex-col items-center flex-1 max-w-[200px]">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="flex flex-col items-center mb-4 text-center"
              >
                {user.icon}
                <p className="font-bold text-white mt-2 truncate w-full">{user.name}</p>
                <p className="text-xs text-gray-400 truncate w-full">{user.college}</p>
                <p className="text-sm font-mono text-accent-cyan mt-1">{user.points} pts</p>
              </motion.div>
              
              <motion.div
                initial={{ height: 0 }}
                whileInView={{ height: "100%" }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1, delay: i * 0.2, type: "spring" }}
                className={`w-full ${user.height} bg-panel border-t-2 border-accent-cyan/50 rounded-t-lg relative flex justify-center shadow-[0_-10px_30px_rgba(79,243,255,0.1)]`}
              >
                <div className="absolute top-4 text-4xl font-display font-bold text-white/10">
                  {user.rank}
                </div>
                {/* Holographic light beam */}
                <div className="absolute bottom-full left-0 w-full h-32 bg-gradient-to-t from-accent-cyan/20 to-transparent pointer-events-none" />
              </motion.div>
            </div>
          ))}
        </div>

        {/* List */}
        <div className="max-w-3xl mx-auto space-y-3">
          {others.map((user, i) => (
            <motion.div
              key={user.rank}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex items-center justify-between p-4 rounded-lg bg-panel/50 border border-white/5 hover:border-accent-cyan/30 hover:bg-panel transition-all"
            >
              <div className="flex items-center gap-6">
                <span className="text-2xl font-display font-bold text-white/30 w-8 text-center">{user.rank}</span>
                <div>
                  <p className="font-bold text-white">{user.name}</p>
                  <p className="text-xs text-gray-400">{user.college}</p>
                </div>
              </div>
              <div className="font-mono text-accent-cyan bg-accent-cyan/10 px-3 py-1 rounded">
                {user.points}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
