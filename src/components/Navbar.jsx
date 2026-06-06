import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Gauge, Zap } from 'lucide-react';
import { Magnetic } from './ReactBits';

export default function Navbar({ activeTab, setActiveTab }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (tabId) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    // Smooth scroll to top when changing tabs
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 0.8 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
          scrolled
            ? 'py-4 bg-[#050608]/85 backdrop-blur-md border-b border-white/5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]'
            : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Magnetic>
            <div
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2 cursor-pointer group select-none"
            >
              <div className="relative w-10 h-10 flex items-center justify-center rounded-lg bg-[#ff1e27] text-black font-black overflow-hidden shadow-[0_0_15px_var(--accent-red-glow)]">
                <Gauge className="w-6 h-6 text-black group-hover:rotate-180 transition-transform duration-500" />
                <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
              <span className="font-display font-black tracking-widest text-lg md:text-xl text-white">
                GO<span className="text-[#ff1e27] group-hover:text-white transition-colors duration-300">KART</span>
              </span>
            </div>
          </Magnetic>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {menuItems.map((item) => (
              <Magnetic key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-4 py-2 font-display text-xs font-semibold uppercase tracking-widest transition-colors duration-300 select-none ${
                    activeTab === item.id ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {item.label}
                  {activeTab === item.id && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#ff1e27] shadow-[0_0_8px_var(--accent-red)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              </Magnetic>
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden md:block">
            <Magnetic>
              <button
                onClick={() => handleNavClick('experience')}
                className="relative overflow-hidden px-6 py-2.5 rounded-full border border-[#ff1e27] text-white font-display text-xs font-bold uppercase tracking-widest group shadow-[0_0_10px_rgba(255,30,39,0.1)] hover:shadow-[0_0_20px_rgba(255,30,39,0.4)] transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-1.5">
                  Race Now <Zap className="w-3.5 h-3.5 fill-current text-white animate-pulse" />
                </span>
                <div className="absolute inset-0 w-full h-full bg-[#ff1e27] translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-0" />
              </button>
            </Magnetic>
          </div>

          {/* Mobile Hamburguer */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-white hover:text-[#ff1e27] p-2 transition-colors z-[101]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Panel */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="fixed inset-0 bg-[#050608]/98 backdrop-blur-lg z-[99] flex flex-col justify-center items-center md:hidden"
          >
            <div className="absolute inset-0 pointer-events-none opacity-20 radial-mask">
              <div 
                className="w-full h-full" 
                style={{
                  backgroundImage: `
                    linear-gradient(to right, #ff1e27 1px, transparent 1px),
                    linear-gradient(to bottom, #ff1e27 1px, transparent 1px)
                  `,
                  backgroundSize: '30px 30px',
                }}
              />
            </div>
            
            <div className="flex flex-col gap-6 text-center z-10">
              {menuItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`font-display text-2xl font-black uppercase tracking-widest ${
                      activeTab === item.id ? 'text-[#ff1e27] text-glow-red' : 'text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: menuItems.length * 0.1 }}
                className="mt-6"
              >
                <button
                  onClick={() => handleNavClick('experience')}
                  className="px-8 py-3 rounded-full bg-[#ff1e27] text-black font-display text-sm font-black uppercase tracking-widest shadow-[0_0_15px_var(--accent-red-glow)]"
                >
                  Book Session
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
