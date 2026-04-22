'use client';

import { motion } from 'motion/react';
import AnimatedLogo from './AnimatedLogo';
import { useEffect, useState } from 'react';

const FloatingSymbol = ({ symbol }: { symbol: string }) => {
  const [randomVals, setRandomVals] = useState({ x1: 0, y1: 0, x2: 0, y2: 0, duration: 15 });

  useEffect(() => {
    const t = setTimeout(() => {
      setRandomVals({
        x1: Math.random() * window.innerWidth,
        y1: Math.random() * window.innerHeight,
        x2: Math.random() * window.innerWidth,
        y2: Math.random() * window.innerHeight,
        duration: 15 + Math.random() * 15
      });
    }, 0);
    return () => clearTimeout(t);
  }, []);

  if (randomVals.duration === 15) return null; // Wait for hydration

  return (
    <motion.div
      className="absolute text-electric-blue/40 font-serif text-4xl md:text-6xl"
      initial={{ x: randomVals.x1, y: randomVals.y1, opacity: 0 }}
      animate={{ 
        y: [null, randomVals.y2],
        x: [null, randomVals.x2],
        opacity: [0, 0.5, 0],
        rotate: [0, 360]
      }}
      transition={{ 
        duration: randomVals.duration, 
        repeat: Infinity,
        ease: 'linear'
      }}
    >
      {symbol}
    </motion.div>
  );
};
const AnimatedText = ({ text, className, style }: { text: string, className?: string, style?: React.CSSProperties }) => {
  return (
    <h1 className={className} style={{ perspective: '1000px', ...style }}>
      {text.split('\n').map((line, lineIndex) => (
        <span key={lineIndex} className="block">
          {line.split('').map((char, index) => (
            <motion.span
              key={`${lineIndex}-${index}`}
              initial={{ opacity: 0, y: 50, rotateX: -90 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ 
                duration: 1, 
                delay: 0.5 + (lineIndex * 10 + index) * 0.05, 
                ease: [0.175, 0.885, 0.32, 1.275] // back.out approximation
              }}
              style={{ display: 'inline-block', width: char === ' ' ? '0.3em' : 'auto' }}
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </h1>
  );
};

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex flex-col items-center justify-center overflow-hidden px-4 md:px-12 pt-20">
      
      {/* Background Holographic Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1.5 }}
        transition={{ duration: 2.5, ease: 'easeOut' }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-20 md:opacity-30 mix-blend-screen blur-[2px] md:blur-[4px]"
      >
        <AnimatedLogo />
      </motion.div>

      {/* Foreground Cinematic Text */}
      <div className="z-10 flex flex-col items-center text-center max-w-5xl mt-[-5vh]">
        <div className="relative inline-block mb-6 overflow-hidden">
          <motion.div 
            className="absolute inset-0 bg-neon-cyan/20 z-0"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          />
          <motion.h2 
            className="relative z-10 text-xs md:text-sm font-[600] text-neon-cyan uppercase tracking-[0.5em] px-6 py-2"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
          >
            Mathematical System Initiated
          </motion.h2>
        </div>

        <AnimatedText 
          text={"Eng. Shehab\nElebady"} 
          className="text-6xl md:text-8xl lg:text-[120px] font-[900] tracking-[-0.05em] uppercase headline-gradient mb-6 leading-[0.9] text-center" 
        />
        
        <motion.p 
          className="text-[16px] md:text-[20px] text-slate-300 font-light tracking-[0.2em] uppercase mt-4 max-w-2xl px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
        >
          <span className="text-neon-cyan/80">From Zero</span> to <span className="text-electric-blue">Hero</span>
        </motion.p>
      </div>

      {/* Floating math symbols in hero */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {['∑', '∫', 'π', '∞', 'Δ', 'θ'].map((symbol, i) => (
          <FloatingSymbol key={i} symbol={symbol} />
        ))}
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neon-cyan/60 z-10 cursor-pointer group"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="font-sans text-xs uppercase tracking-[0.2em] group-hover:text-neon-cyan transition-colors">Enter The Orbit</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-neon-cyan/60 to-transparent group-hover:from-neon-cyan transition-colors" />
      </motion.div>
    </section>
  );
}
