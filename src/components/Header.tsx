import React from "react";
import { Utensils } from "lucide-react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 p-6 flex items-center justify-between pointer-events-none">
      <div className="flex items-center gap-4 glass-panel px-6 py-3 rounded-full border border-white/10 glow-box">
        {/* Logo */}
        <div className="w-12 h-12 rounded-full bg-black/40 overflow-hidden flex items-center justify-center shadow-lg border border-white/10">
          <img src="/images/logo.svg" alt="Logo" className="w-full h-full object-cover" />
        </div>
        <h1 className="text-3xl font-bold tracking-wider text-white uppercase glow-text">
          The Harvey's Cafe
        </h1>
      </div>
      
      <div className="glass-panel px-6 py-3 rounded-full">
        <span className="text-xl font-medium text-white/80">
          Order at the Counter
        </span>
      </div>
    </header>
  );
}
