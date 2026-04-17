"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { motion } from "framer-motion";
import PopupModal from "./PopupModal";

// 3D Tilt Component
function TiltImage({ url }: { url: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useTexture(url);

  useFrame((state) => {
    if (meshRef.current) {
      // Gentle auto tilt without interaction using sine waves
      const time = state.clock.getElapsedTime();
      meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.05;
      meshRef.current.rotation.y = Math.cos(time * 0.3) * 0.1;
      
      // Slight floating
      meshRef.current.position.y = Math.sin(time) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef}>
      <planeGeometry args={[10, 10]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}

interface ItemSlideProps {
  item: {
    id: string;
    categoryName: string;
    name: string;
    price: string;
    shortDescription: string;
    fullDescription: string;
    ingredients?: string;
    addons?: string;
    isChefSpecial?: boolean;
    image: string;
  };
}

export default function ItemSlide({ item }: ItemSlideProps) {
  return (
    <div className="w-full h-full flex items-center justify-center relative bg-[#0f0f0f] px-24 py-12 overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="w-full max-w-[1600px] h-full flex items-center justify-between z-10 gap-16">
        
        {/* Left: 3D Image Canvas */}
        <motion.div 
          className="w-1/2 h-[75%] rounded-3xl overflow-hidden glass-panel border border-white/10 relative shadow-2xl"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Canvas camera={{ position: [0, 0, 7], fov: 60 }} className="w-full h-full">
             <React.Suspense fallback={null}>
               <TiltImage url={item.image} />
             </React.Suspense>
          </Canvas>
          {/* Inner shadow/vignette over canvas */}
          <div className="absolute inset-0 shadow-[inset_0_0_100px_rgba(0,0,0,0.6)] pointer-events-none" />
        </motion.div>

        {/* Right: Item Details */}
        <motion.div 
          className="w-1/2 flex flex-col justify-center"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          <div className="mb-6 inline-block glass-panel px-6 py-2 rounded-full border border-white/20 self-start">
            <span className="text-white/80 text-xl font-medium uppercase tracking-widest">
              {item.categoryName}
            </span>
          </div>

          <h2 className="text-7xl font-extrabold text-white mb-6 leading-tight drop-shadow-lg">
            {item.name}
          </h2>

          <div className="text-6xl font-black text-primary mb-8 glow-text">
            {item.price}
          </div>

          <p className="text-3xl text-white/70 font-light leading-relaxed max-w-2xl">
            {item.shortDescription}
          </p>

        </motion.div>
      </div>

      {/* Auto Popup Component */}
      <PopupModal item={item} />
    </div>
  );
}
