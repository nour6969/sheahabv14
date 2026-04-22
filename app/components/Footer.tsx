'use client';

import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

export default function Footer() {
  return (
    <footer className="relative w-full border-t border-white/10 pt-[20px] pb-[40px] px-8 flex justify-between items-center text-[11px] text-slate-500 tracking-[1px] uppercase z-10 font-sans mt-24">
      <div>DESIGNED TO INSPIRE | ENG. SHEHAB ELEBADY</div>
      
      <div className="flex items-center gap-2 text-neon-cyan">
        <span className="w-1.5 h-1.5 bg-neon-cyan rounded-full box-glow animate-pulse" />
        LIVE_STARFIELD_LINK_ACTIVE
      </div>
      
      <div>THE MATH STAR PORTAL v1.0.42</div>
    </footer>
  );
}
