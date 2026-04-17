"use client";

import React from "react";
import { motion } from "framer-motion";

export default function HeroSlide() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden bg-[url('https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2874&auto=format&fit=crop')] bg-cover bg-center">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm z-0" />
      
      <motion.div 
        className="z-10 flex flex-col items-center text-center"
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <motion.div 
          className="w-48 h-48 mb-8 rounded-full border-4 border-primary shadow-[0_0_50px_rgba(255,77,0,0.6)] flex items-center justify-center bg-black/50 backdrop-blur-md overflow-hidden"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Add your logo image to public/images/logo.svg */}
          <img src="/images/logo.svg" alt="Harvey's Cafe Logo" className="w-full h-full object-cover" />
        </motion.div>
        
        <h2 className="text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
          Taste the <span className="text-primary glow-text">Extraordinary</span>
        </h2>
        
        <p className="text-3xl text-white/80 max-w-3xl font-light tracking-wide leading-relaxed">
          Welcome to The Harvey's Cafe. 
          Freshly prepared, locally sourced.
        </p>
      </motion.div>
    </div>
  );
}
