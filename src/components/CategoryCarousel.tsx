"use client";

import React from "react";
import { motion } from "framer-motion";
import menuData from "@/data/menu.json";

export default function CategoryCarousel() {
  const categories = menuData.categories;
  // Duplicate categories to create a seamless infinite loop marquee effect
  const repeatedCategories = [...categories, ...categories, ...categories];

  return (
    <div className="w-full h-full flex flex-col justify-center items-center relative bg-[#0f0f0f] overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="mb-16 z-10"
      >
        <h2 className="text-6xl font-bold text-white tracking-wide glow-text">
          Our <span className="text-primary">Menu</span>
        </h2>
      </motion.div>

      <div className="w-full relative flex items-center h-[500px] overflow-hidden">
        {/* Left and Right Fade Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-48 bg-gradient-to-r from-[#0f0f0f] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-48 bg-gradient-to-l from-[#0f0f0f] to-transparent z-20 pointer-events-none" />

        <motion.div
          className="flex space-x-10 px-10 absolute left-0"
          animate={{ x: ["0%", "-33.33%"] }}
          transition={{
            duration: 25,
            ease: "linear",
            repeat: Infinity,
          }}
        >
          {repeatedCategories.map((category, index) => (
            <motion.div
              key={`${category.id}-${index}`}
              className="w-[350px] h-[400px] flex-shrink-0 glass-panel rounded-3xl overflow-hidden relative group"
              whileInView={{ scale: [0.9, 1], rotateY: [15, 0] }}
              transition={{ duration: 0.8 }}
            >
              <div 
                className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-1000 group-hover:scale-110"
                style={{ 
                  backgroundImage: `url(${category.image})`,
                  filter: 'brightness(0.6)'
                }}
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent z-10" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex flex-col items-center justify-end">
                <h3 className="text-4xl font-bold text-white tracking-wider glow-text">
                  {category.name}
                </h3>
                <div className="w-12 h-1 bg-primary mt-4 rounded-full" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
