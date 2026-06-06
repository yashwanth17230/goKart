import React from 'react';
import { motion } from 'framer-motion';
import { BlurReveal, ParticlesBackground } from './ReactBits';

export default function HeroBanner({
  title,
  subtitle,
  bgImage,
  themeColor = '#ff1e27',
  glowClass = 'text-glow-red',
  heightClass = 'min-h-[60vh]',
  children,
}) {
  return (
    <div className={`relative ${heightClass} w-full flex items-center justify-center overflow-hidden bg-black`}>
      {/* Background Image with motion zoom effect */}
      <motion.div
        initial={{ scale: 1.15, filter: 'blur(4px) brightness(0.35)' }}
        animate={{ scale: 1.0, filter: 'blur(0px) brightness(0.45)' }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 w-full h-full bg-cover bg-center select-none pointer-events-none"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Speed Streaks Overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear', delay: 0.5 }}
          className="absolute top-[20%] left-0 w-[400px] h-[1px] bg-gradient-to-r from-transparent via-[#00f0ff]/30 to-transparent"
        />
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'linear', delay: 1.5 }}
          className="absolute top-[60%] left-0 w-[500px] h-[1px] bg-gradient-to-r from-transparent via-[#ff1e27]/30 to-transparent"
        />
        <motion.div
          initial={{ x: '-100%' }}
          animate={{ x: '200%' }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
          className="absolute top-[80%] left-0 w-[300px] h-[2px] bg-gradient-to-r from-transparent via-[#d4ff00]/40 to-transparent"
        />
      </div>

      {/* Floating Light Flare Reflection */}
      <motion.div
        initial={{ x: '-150%', y: '-150%', rotate: 45 }}
        animate={{ x: '150%', y: '150%', rotate: 45 }}
        transition={{ duration: 6.0, repeat: Infinity, ease: 'easeInOut', repeatDelay: 4.0 }}
        className="absolute top-0 left-0 w-[50%] h-[200%] bg-gradient-to-r from-transparent via-white/[0.04] to-transparent pointer-events-none z-10"
      />

      {/* Particles Overlay (smoke/ember effect) */}
      <ParticlesBackground density={35} color={themeColor} speedMultiplier={0.7} className="z-10" />

      {/* Bottom Vignette Gradients */}
      <div className="hero-gradient-overlay z-10" />

      {/* Grid Pattern overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-5 z-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 text-center select-none flex flex-col items-center">
        {/* Animated Subtitle */}
        <motion.span
          initial={{ opacity: 0, letterSpacing: '0.1em', y: 15 }}
          animate={{ opacity: 0.6, letterSpacing: '0.3em', y: 0 }}
          transition={{ duration: 1.0, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-white text-xs md:text-sm font-display uppercase tracking-[0.3em] font-semibold mb-4"
        >
          {subtitle}
        </motion.span>

        {/* Text Reveal Title */}
        <h1 className="text-4xl md:text-7xl font-black mb-8 leading-none tracking-tight">
          <BlurReveal text={title} className={`${glowClass}`} delay={0.6} />
        </h1>

        {/* Sub content slot */}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        )}
      </div>
    </div>
  );
}
