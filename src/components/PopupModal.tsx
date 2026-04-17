"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PopupModalProps {
  item: {
    name: string;
    fullDescription: string;
    ingredients?: string;
    addons?: string;
    isChefSpecial?: boolean;
  };
}

export default function PopupModal({ item }: PopupModalProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show after 2 seconds
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);

    // Hide after 5 seconds total (2s delay + 3s display)
    const hideTimer = setTimeout(() => {
      setIsVisible(false);
    }, 5000);

    return () => {
      clearTimeout(showTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: -20 }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
          className="absolute bottom-12 right-12 z-40 w-[600px] glass-panel rounded-3xl p-8 border-l-4 border-l-primary overflow-hidden"
        >
          {/* Subtle moving background inside modal */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent z-0 pointer-events-none" />
          
          <div className="relative z-10">
            {item.isChefSpecial && (
              <div className="inline-block bg-primary text-white text-sm font-bold px-4 py-1 rounded-full mb-4 shadow-[0_0_15px_rgba(255,77,0,0.5)]">
                ★ Chef's Special
              </div>
            )}
            
            <h4 className="text-3xl font-bold text-white mb-2">{item.name}</h4>
            <p className="text-white/70 text-lg mb-6 leading-relaxed">
              {item.fullDescription}
            </p>
            
            {(item.ingredients || item.addons) && (
              <div className="bg-black/30 rounded-2xl p-5 border border-white/5">
                {item.ingredients && (
                  <div className="mb-3">
                    <span className="text-primary font-semibold block mb-1">Ingredients:</span>
                    <span className="text-white/90 text-md">{item.ingredients}</span>
                  </div>
                )}
                {item.addons && (
                  <div>
                    <span className="text-primary font-semibold block mb-1">Add-ons:</span>
                    <span className="text-white/90 text-md">{item.addons}</span>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
