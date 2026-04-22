'use client';

import { motion } from 'motion/react';
import { Youtube, MessageCircle, Users } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';

const StarParticle = () => {
  const [randomVals, setRandomVals] = useState({ x: 0, y: 0, scale: 0, duration: 2 });
  
  useEffect(() => {
    const t = setTimeout(() => {
      setRandomVals({
        x: (Math.random() - 0.5) * 200,
        y: (Math.random() - 0.5) * 200,
        scale: Math.random() * 2,
        duration: 0.8 + Math.random()
      });
    }, 0);
    return () => clearTimeout(t);
  }, []);

  if (randomVals.scale === 0) return null;

  return (
    <motion.div
      className="absolute w-1 h-1 bg-white rounded-full z-20"
      initial={{ x: 0, y: 0, opacity: 1 }}
      animate={{
         x: randomVals.x,
         y: randomVals.y,
         opacity: 0,
         scale: randomVals.scale
      }}
      transition={{ duration: randomVals.duration, ease: "easeOut", repeat: Infinity }}
    />
  );
};
const PortalRow = ({ icon: Icon, title, desc, link, colorHover, delay }: { icon: any, title: string, desc: string, link: string, colorHover: string, delay: number }) => {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex items-center justify-between p-6 md:p-8 bg-space-deep border border-neon-cyan/20 rounded-xl overflow-hidden shadow-[0_0_15px_rgba(0,0,0,0.5)] hover:border-neon-cyan/50 transition-all duration-500 w-full"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay }}
    >
      {/* Background Hover Effect */}
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
        style={{ background: `linear-gradient(90deg, ${colorHover}, transparent)` }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center gap-6">
        <div 
          className="w-16 h-16 rounded-[12px] bg-black/40 border border-white/10 flex items-center justify-center shrink-0 transform group-hover:scale-110 transition-transform duration-500 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
          style={{ color: colorHover }}
        >
          <Icon className="w-8 h-8" />
        </div>
        
        <div className="flex flex-col">
          <h3 className="text-xl md:text-2xl font-[800] uppercase tracking-wide text-slate-200 group-hover:text-white transition-colors mb-1">
            {title}
          </h3>
          <p className="text-sm text-slate-400 group-hover:text-neon-cyan/80 transition-colors">
            {desc}
          </p>
        </div>
      </div>

      {/* Action Arrow */}
      <div className="relative z-10 flex items-center justify-center w-12 h-12 rounded-full border border-neon-cyan/20 text-neon-cyan/50 group-hover:bg-neon-cyan/20 group-hover:text-neon-cyan group-hover:border-neon-cyan transition-all duration-300">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform">
          <path d="M5 12h14"></path>
          <path d="m12 5 7 7-7 7"></path>
        </svg>
      </div>

      {/* Edge Highlight */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-neon-cyan/50 group-hover:bg-neon-cyan transition-colors" style={{ backgroundColor: colorHover }} />
    </motion.a>
  );
};

export default function ResourceHub() {
  return (
    <section className="relative min-h-screen py-32 flex flex-col items-center justify-center z-10 w-full px-6 md:px-12 xl:px-24">
      
      <div className="mb-16 w-full max-w-5xl mx-auto flex flex-col items-center text-center gap-4">
        <h2 className="text-[12px] uppercase tracking-[3px] text-neon-cyan bg-neon-cyan/10 px-4 py-1 rounded-full">
          {`// RESOURCE_HUBS`}
        </h2>
        <h3 className="text-5xl md:text-6xl font-sans font-black tracking-tighter">
          System Portals
        </h3>
        <p className="text-[16px] text-slate-400 max-w-lg mt-2">
          Establish a direct connection to guidance, community support, and comprehensive model solutions.
        </p>
      </div>

      <div className="flex flex-col gap-6 w-full max-w-4xl mx-auto">
        <PortalRow 
          icon={MessageCircle} 
          title="Personal Guidance" 
          desc="Establish direct link via WhatsApp"
          link="https://wa.me/201201212002"
          colorHover="#25d366" 
          delay={0}
        />
        <PortalRow 
          icon={Users} 
          title="Q&A Community" 
          desc="Join the Math Star synchronized group"
          link="https://chat.whatsapp.com/EqW5kZnqCIG4i9viyVeMsb"
          colorHover="#c084fc" 
          delay={0.2}
        />
        <PortalRow 
          icon={Youtube} 
          title="Video Archives" 
          desc="Access model exam video solutions"
          link="https://www.youtube.com/@engshehabelebady1"
          colorHover="#ff0000" 
          delay={0.4}
        />
      </div>

      {/* Formula Box Tracker */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="mt-20 flex justify-center w-full"
      >
        <p className="text-[11px] leading-[1.6] text-slate-500 font-mono tracking-widest text-center border-t border-white/5 pt-6 w-full max-w-md">
          TARGET_LOCKED: SUCCESS_PROBABILITY = 99.9%
        </p>
      </motion.div>

    </section>
  );
}
