import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PixelTrail from './components/PixelTrail';
import LenisScroll from './components/LenisScroll';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// Lucide icon
import { Gauge } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [loading, setLoading] = useState(true);
  const [countdown, setCountdown] = useState(3);

  // Simulated premium countdown loading sequence
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 700);
      return () => clearTimeout(timer);
    } else {
      const launchTimer = setTimeout(() => {
        setLoading(false);
      }, 500);
      return () => clearTimeout(launchTimer);
    }
  }, [countdown]);

  const renderActivePage = () => {
    switch (activeTab) {
      case 'home':
        return <Home setActiveTab={setActiveTab} />;
      case 'about':
        return <About />;
      case 'experience':
        return <Experience />;
      case 'gallery':
        return <Gallery />;
      case 'contact':
        return <Contact />;
      default:
        return <Home setActiveTab={setActiveTab} />;
    }
  };

  return (
    <>
      {/* 1. GLOBAL CURSOR TRAIL */}
      <PixelTrail />

      {/* 2. GLOBAL SMOOTH LENIS SCROLL */}
      <LenisScroll />

      {/* 3. PREMIUM GRID COUNTDOWN LOADING SCREEN */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{
              y: '-100%',
              transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
            }}
            className="fixed inset-0 bg-[#050608] z-[99999] flex flex-col items-center justify-center overflow-hidden"
          >
            {/* Tech grid background pattern */}
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: `
                  linear-gradient(to right, #ff1e27 1px, transparent 1px),
                  linear-gradient(to bottom, #ff1e27 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px',
              }}
            />

            {/* Glowing dashboard rings */}
            <div className="absolute w-[350px] h-[350px] border border-dashed border-[#ff1e27]/20 rounded-full animate-spin flex items-center justify-center" style={{ animationDuration: '12s' }}>
              <div className="w-[300px] h-[300px] border border-dotted border-[#00f0ff]/10 rounded-full" />
            </div>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 flex flex-col items-center"
            >
              {/* Spinner icon */}
              <Gauge className="w-14 h-14 text-[#ff1e27] animate-pulse mb-6" />

              {/* Digital Countdown Timer */}
              <div className="h-24 flex items-center justify-center font-display font-black text-7xl md:text-8xl tracking-wider text-white">
                {countdown > 0 ? (
                  <motion.span
                    key={countdown}
                    initial={{ scale: 0.3, opacity: 0, filter: 'blur(10px)' }}
                    animate={{ scale: 1.0, opacity: 1, filter: 'blur(0px)' }}
                    exit={{ scale: 1.5, opacity: 0, filter: 'blur(10px)' }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                    className="text-[#ff1e27] text-glow-red"
                  >
                    {countdown}
                  </motion.span>
                ) : (
                  <motion.span
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                    className="text-[#d4ff00] text-glow-volt"
                  >
                    RACE!
                  </motion.span>
                )}
              </div>

              <div className="text-[10px] font-mono text-[#9ea3ae] uppercase tracking-[0.3em] mt-4">
                Loading Aerodynamic HUD telemetry...
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. MAIN LAYOUT AND ROUTED PAGES */}
      {!loading && (
        <div className="flex flex-col min-h-screen relative z-10">
          <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
          
          <main className="flex-grow">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                {renderActivePage()}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer setActiveTab={setActiveTab} />
        </div>
      )}
    </>
  );
}
