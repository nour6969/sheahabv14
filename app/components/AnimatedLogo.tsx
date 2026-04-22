'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const LogoParticle = () => {
  const [randomVals, setRandomVals] = useState({ x: 0, y: 0, ready: false });

  useEffect(() => {
    const t = setTimeout(() => {
      setRandomVals({
        x: (Math.random() - 0.5) * 150,
        y: (Math.random() - 0.5) * 150,
        ready: true
      });
    }, 0);
    return () => clearTimeout(t);
  }, []);

  if (!randomVals.ready) return null;

  return (
    <motion.div
      className="absolute w-1 h-1 bg-white rounded-full z-30 shadow-[0_0_5px_#fff]"
      initial={{ x: 0, y: 0, opacity: 1 }}
      animate={{
        x: randomVals.x,
        y: randomVals.y,
        opacity: 0
      }}
      transition={{ duration: 1, ease: "easeOut" }}
    />
  );
};

export default function AnimatedLogo() {
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Avoid double render, just use normal state setup or don't worry about it if it causes issues.
    // However, SVG stroke animations are fine without mounted checking usually.
    const timer = setTimeout(() => setMounted(true), 10);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Underlying Glow */}
      <motion.div 
        className="absolute inset-0 bg-purple-500 rounded-full blur-[60px] opacity-20 mix-blend-screen"
        animate={{
          scale: isHovered ? 1.2 : 1,
          opacity: isHovered ? 0.4 : 0.2
        }}
        transition={{ duration: 1 }}
      />
      
      {/* SVG S-Curve tracing itself */}
      <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full drop-shadow-[0_0_15px_rgba(192,132,252,0.8)] z-10">
        {/* Coordinate axes */}
        <motion.path
          d="M 20 180 L 180 180 M 40 20 L 40 180"
          stroke="#c084fc"
          strokeWidth="1.5"
          fill="none"
          strokeOpacity="0.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "easeInOut" }}
        />
        
        {/* The S curve */}
        <motion.path
          d="M 140 60 C 140 20, 60 20, 60 70 C 60 120, 160 100, 160 150 C 160 190, 80 190, 80 150"
          stroke="#d8b4fe"
          strokeWidth="12"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1, stroke: isHovered ? "#f472b6" : "#d8b4fe" }}
          transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity, repeatType: "reverse", repeatDelay: 1 }}
          style={{ filter: 'drop-shadow(0px 0px 8px rgba(216,180,254, 0.8))' }}
        />
        
        {/* Grid lines inside S curve area */}
        <motion.g stroke="#c084fc" strokeWidth="0.5" strokeOpacity="0.3" initial={{ opacity: 0 }} animate={{ opacity: mounted ? 1 : 0 }} transition={{ delay: 1, duration: 1 }}>
          <line x1="60" y1="80" x2="160" y2="80" />
          <line x1="60" y1="100" x2="160" y2="100" />
          <line x1="60" y1="120" x2="160" y2="120" />
          <line x1="60" y1="140" x2="160" y2="140" />
          
          <line x1="80" y1="60" x2="80" y2="160" />
          <line x1="100" y1="60" x2="100" y2="160" />
          <line x1="120" y1="60" x2="120" y2="160" />
          <line x1="140" y1="60" x2="140" y2="160" />
        </motion.g>
      </svg>
      
      {/* Pulsing Star */}
      <motion.div
        className="absolute top-10 right-10 w-12 h-12 z-20"
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 180, 360],
          filter: [
            'drop-shadow(0 0 10px rgba(255,255,255,0.8))',
            'drop-shadow(0 0 25px rgba(255,255,255,1))',
            'drop-shadow(0 0 10px rgba(255,255,255,0.8))'
          ]
        }}
        transition={{ duration: 4, ease: "linear", repeat: Infinity }}
      >
        <svg viewBox="0 0 24 24" fill="#f472b6" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" stroke="#fce7f3" strokeWidth="1" strokeLinejoin="round"/>
        </svg>
      </motion.div>

      {/* Floating particles around logo on hover */}
      {isHovered && Array.from({ length: 5 }).map((_, i) => (
        <LogoParticle key={i} />
      ))}
    </div>
  );
}
