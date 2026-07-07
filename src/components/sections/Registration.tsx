"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { LogIn, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Registration() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate network request
    setTimeout(() => {
      setStatus("success");
    }, 2000);
  };

  return (
    <section id="registration" className="relative w-full min-h-screen flex flex-col justify-center items-center py-20 overflow-hidden font-sans">
      <div className="relative z-10 container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-sm font-mono tracking-[0.3em] text-accent-cyan uppercase mb-4 animate-pulse">Access Portal</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
            Initialize Application
          </h3>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative max-w-lg mx-auto"
        >
          {/* Glassmorphic shell */}
          <div className="absolute inset-0 bg-panel/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-[0_0_40px_rgba(79,243,255,0.05)]" />
          
          <div className="relative p-8 md:p-10">
            {status === "success" ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center text-center py-10"
              >
                <div className="w-20 h-20 bg-accent-emerald/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-accent-emerald" />
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">Application Received</h4>
                <p className="text-gray-400 font-light">Your credentials are being processed. Stand by for email verification.</p>
              </motion.div>
            ) : (
              <>
                <button className="w-full mb-8 flex items-center justify-center gap-3 py-3 px-4 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-colors">
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                  Authenticate with Google
                </button>
                
                <div className="flex items-center mb-8">
                  <div className="flex-1 border-t border-white/10" />
                  <span className="px-4 text-xs text-gray-500 uppercase tracking-widest">or initialize manually</span>
                  <div className="flex-1 border-t border-white/10" />
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2 font-mono">Full Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 transition-all"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2 font-mono">College Email</label>
                    <input 
                      type="email" 
                      required
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 transition-all"
                      placeholder="student@college.edu"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wider mb-2 font-mono">Institution Name</label>
                    <input 
                      type="text" 
                      required
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-accent-cyan/50 focus:ring-1 focus:ring-accent-cyan/50 transition-all"
                      placeholder="Enter your college name"
                    />
                  </div>

                  <button 
                    type="submit" 
                    disabled={status === "submitting"}
                    className="w-full relative mt-4 group px-6 py-4 bg-accent-cyan text-panel font-bold rounded-lg overflow-hidden transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {status === "submitting" ? "Processing..." : "Submit Application"} 
                      {status !== "submitting" && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                    </span>
                    {status !== "submitting" && (
                      <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
