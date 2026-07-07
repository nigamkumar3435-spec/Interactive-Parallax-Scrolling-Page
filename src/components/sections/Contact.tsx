"use client";

import React from "react";
import { contactContent } from "@/content";
import { Mail, Phone, MapPin, Globe } from "lucide-react";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="relative w-full min-h-[80vh] flex flex-col justify-center items-center py-20 overflow-hidden font-sans border-t border-white/5">
      <div className="absolute inset-0 bg-gradient-to-t from-panel/50 to-background z-0 pointer-events-none" />
      
      <div className="relative z-10 container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-mono tracking-[0.3em] text-accent-blue uppercase mb-4">Establish Connection</h2>
          <h3 className="text-4xl md:text-5xl font-display font-bold text-white">
            Command Center
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-8"
          >
            <div className="flex items-start gap-6 group">
              <div className="p-4 rounded-full bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20 group-hover:bg-accent-cyan group-hover:text-panel transition-all">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-mono mb-1">Direct Transmission</p>
                <a href={`mailto:${contactContent.email}`} className="text-xl text-white hover:text-accent-cyan transition-colors">{contactContent.email}</a>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="p-4 rounded-full bg-accent-blue/10 text-accent-blue border border-accent-blue/20 group-hover:bg-accent-blue group-hover:text-panel transition-all">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-mono mb-1">Secure Channel</p>
                <a href={`tel:${contactContent.phone}`} className="text-xl text-white hover:text-accent-blue transition-colors">{contactContent.phone}</a>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="p-4 rounded-full bg-accent-emerald/10 text-accent-emerald border border-accent-emerald/20 group-hover:bg-accent-emerald group-hover:text-panel transition-all">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-mono mb-1">Physical Coordinates</p>
                <p className="text-lg text-white leading-relaxed max-w-xs">{contactContent.address}</p>
              </div>
            </div>
          </motion.div>

          {/* Interactive Globe Hologram representation (CSS mockup) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, type: "spring" }}
            className="relative flex items-center justify-center h-80"
          >
            <div className="absolute inset-0 rounded-full border border-accent-blue/20 animate-spin" style={{ animationDuration: '10s' }} />
            <div className="absolute inset-4 rounded-full border border-dashed border-accent-cyan/30 animate-spin" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
            <div className="absolute inset-12 rounded-full border border-white/10 bg-panel/50 backdrop-blur-sm flex items-center justify-center">
              <Globe className="w-16 h-16 text-accent-blue opacity-50" />
            </div>
            
            {/* Communication nodes */}
            <div className="absolute top-0 right-1/4 w-3 h-3 bg-accent-cyan rounded-full shadow-[0_0_10px_#4FF3FF] animate-pulse" />
            <div className="absolute bottom-1/4 left-0 w-3 h-3 bg-accent-emerald rounded-full shadow-[0_0_10px_#00FFB2] animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute bottom-0 right-1/3 w-3 h-3 bg-accent-blue rounded-full shadow-[0_0_10px_#3B6EFF] animate-pulse" style={{ animationDelay: '0.5s' }} />
          </motion.div>

        </div>
        
        <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500 font-mono">© {new Date().getFullYear()} Techfest IIT Bombay. All rights reserved.</p>
          <div className="flex gap-4 text-sm text-gray-500 font-mono">
            <a href="#" className="hover:text-accent-cyan transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent-cyan transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </section>
  );
}
