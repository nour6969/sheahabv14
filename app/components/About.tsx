'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef, useState } from 'react';
import Image from 'next/image';

const FocusPoint = ({ number, title, details }: { number: string, title: string, details: string }) => {
  return (
    <div className="glass-panel p-4 md:p-6 flex flex-col items-start group hover:border-neon-cyan transition-colors duration-300 w-full max-w-[280px] shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      <div className="flex items-center gap-2 mb-2">
        <div className="text-[10px] bg-neon-cyan/20 px-1.5 py-0.5 rounded text-neon-cyan/80 group-hover:text-neon-cyan transition-colors">
          DATA_{number}
        </div>
        <div className="text-[14px] font-[600] text-slate-100 group-hover:text-white transition-colors">
          {title}
        </div>
      </div>
      <p className="text-[12px] text-slate-400 font-light leading-relaxed">
        {details}
      </p>
    </div>
  );
};

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[120vh] w-full flex items-center justify-center overflow-hidden z-10 py-20">
      <motion.div style={{ opacity }} className="relative w-full max-w-7xl mx-auto min-h-[800px] flex items-center justify-center">
        
        {/* CENTER SUN (Portrait) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex justify-center group perspective-[1000px] z-30">
          
          <motion.div 
            className="absolute inset-0 border border-neon-cyan/20 rounded-full box-glow z-0 scale-[1.2]"
            animate={{ rotateZ: 360, scale: [1.2, 1.3, 1.2] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          />

          <motion.div 
            className="absolute -inset-8 border border-dashed border-neon-cyan/30 rounded-full z-0 scale-125"
            animate={{ rotateZ: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          />

          {/* Core Image */}
          <motion.div 
            className="relative z-10 w-48 h-48 md:w-64 md:h-64 lg:w-[360px] lg:h-[360px] rounded-full overflow-hidden border-2 border-neon-cyan p-2 bg-[radial-gradient(circle,rgba(192,132,252,0.1)_0%,transparent_80%)] shadow-[0_0_50px_rgba(192,132,252,0.3)]"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <div className="w-full h-full rounded-full overflow-hidden relative">
              <img 
                src="/shehab.jpg" 
                alt="Eng. Shehab Elebady" 
                className="w-full h-full object-cover filter contrast-125 saturate-110"
                onError={(e) => { e.currentTarget.src = 'https://picsum.photos/seed/math/800/800' }}
              />
              <motion.div 
                className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-cyan/20 to-transparent h-10 w-full"
                animate={{ top: ['-10%', '110%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
            </div>
          </motion.div>
        </div>

        {/* ORBIT RINGS (Visual Background Connectors) */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] md:w-[800px] md:h-[800px] border border-white/5 rounded-full pointer-events-none z-0" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1200px] md:h-[1200px] border border-white/5 rounded-full pointer-events-none z-0" />

        {/* SATELLITE 1: Mission Statement (Top Leftish) */}
        <motion.div 
          className="absolute z-20 left-4 md:left-[10%] xl:left-[15%] top-[10%] md:top-[15%] w-full max-w-[320px]"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="glass-panel p-6 relative overflow-hidden backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            <h2 className="text-[10px] text-neon-cyan uppercase tracking-[2px] mb-2">
              {`// ARCHIVE_01: MISSION`}
            </h2>
            <p className="font-serif text-[15px] leading-[1.6] text-slate-300">
              Transforming complex mathematical landscapes into a galaxy of solutions. Guiding students from zero to high-performance understanding.
            </p>
          </div>
        </motion.div>

        {/* SATELLITE 2: Focus 1 (Bottom Leftish) */}
        <motion.div 
          className="absolute z-20 left-4 md:left-[5%] xl:left-[12%] bottom-[15%] md:bottom-[20%]"
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        >
          <FocusPoint 
            number="01"
            title="Logic & Precision" 
            details="Applying structural frameworks and algorithmic thinking derived from engineering."
          />
        </motion.div>

        {/* SATELLITE 3: Focus 2 (Top Rightish) */}
        <motion.div 
          className="absolute z-20 right-4 md:right-[5%] xl:right-[15%] top-[25%] md:top-[20%]"
          animate={{ y: [-15, 15, -15] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        >
          <FocusPoint 
            number="02"
            title="Star-Level Teaching" 
            details="Highly interactive methodology illuminating calculus, algebra, and geometry concepts."
          />
        </motion.div>

        {/* SATELLITE 4: Focus 3 (Bottom Rightish) */}
        <motion.div 
          className="absolute z-20 right-4 md:right-[10%] xl:right-[20%] bottom-[10%] md:bottom-[15%]"
          animate={{ y: [12, -12, 12] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        >
          <FocusPoint 
            number="03"
            title="Model Solves" 
            details="Providing step-by-step, flawlessly executed solutions as navigational North Stars."
          />
        </motion.div>

        {/* Floating Formulas */}
        <motion.div className="absolute top-[40%] left-[25%] z-10 text-neon-cyan/40 font-mono text-sm pointer-events-none hidden md:block" animate={{ rotateZ: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>∫ e^x dx = e^x + C</motion.div>
        
        <motion.div className="absolute bottom-[35%] right-[25%] z-10 text-electric-blue/40 font-mono text-sm pointer-events-none hidden md:block" animate={{ rotateZ: -360 }} transition={{ duration: 50, repeat: Infinity, ease: "linear" }}>∇ × B = μ₀J</motion.div>

      </motion.div>
    </section>
  );
}
