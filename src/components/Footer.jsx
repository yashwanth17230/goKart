import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Instagram, Twitter, Youtube, Send, Trophy, Compass, ShieldCheck } from 'lucide-react';
import { Magnetic, ShinyText } from './ReactBits';

export default function Footer({ setActiveTab }) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => {
      setEmail('');
      setSubmitted(false);
    }, 3000);
  };

  // Custom SVG path for the race track animation in the footer
  const footerTrackPath = "M 50,40 C 200,10 350,70 500,40 C 650,10 800,70 950,40 C 1100,10 1250,70 1400,40 L 1400,100 L 50,100 Z";
  
  // Custom simple line path for the go kart to slide along
  const kartPath = "M 10,45 Q 350,10 700,50 T 1390,45";

  return (
    <footer className="relative bg-[#050608] border-t border-white/5 pt-20 overflow-hidden">
      {/* Background checkerboard finish line gradient */}
      <div className="absolute top-0 left-0 w-full h-[6px] bg-[linear-gradient(90deg,#fff_0%,#fff_50%,#000_50%,#000_100%)] bg-[size:24px_6px] repeat-x opacity-40 shadow-[0_0_15px_rgba(255,255,255,0.2)]" />

      {/* Grid overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Large Call-To-Action section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 mb-4"
          >
            <Trophy className="w-4 h-4 text-[#ffb800] animate-bounce" />
            <span className="text-xs font-display tracking-widest text-[#ffb800] uppercase font-bold">
              Unleash the Beast
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl font-black mb-6 uppercase tracking-wider leading-none"
          >
            Ready to <span className="text-[#ff1e27] text-glow-red">Drift?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[#9ea3ae] max-w-xl mx-auto text-sm md:text-base font-light mb-8"
          >
            Book your slot now on our lakeside professional track. Break lap records, burn tires, and experience pure gravity-defying speed.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <Magnetic>
              <button
                onClick={() => {
                  setActiveTab('experience');
                  if (window.lenis) window.lenis.scrollTo(0);
                }}
                className="px-10 py-4 rounded-full bg-[#ff1e27] text-black font-display font-black text-xs uppercase tracking-widest hover:bg-[#d4ff00] hover:shadow-[0_0_25px_var(--accent-volt-glow)] transition-all duration-300 shadow-[0_0_15px_var(--accent-red-glow)]"
              >
                Book Your Experience
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Footer Navigation & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-white/5">
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-4">
            <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => { setActiveTab('home'); if (window.lenis) window.lenis.scrollTo(0); }}>
              <div className="w-8 h-8 flex items-center justify-center rounded bg-[#ff1e27] text-black font-black">
                G
              </div>
              <span className="font-display font-black tracking-widest text-lg text-white">
                GO<span className="text-[#ff1e27]">KART</span>
              </span>
            </div>
            <p className="text-[#9ea3ae] text-xs font-light leading-relaxed mb-6">
              A cinematic motorsport center delivering professional go-karting, world-class racing rigs, and lakeside sunset drift tracks. Designed for speed, engineered for adrenaline.
            </p>
            {/* Social icons */}
            <div className="flex gap-4">
              {[
                { icon: <Instagram className="w-4 h-4" />, color: '#bd00ff', url: '#' },
                { icon: <Twitter className="w-4 h-4" />, color: '#00f0ff', url: '#' },
                { icon: <Youtube className="w-4 h-4" />, color: '#ff1e27', url: '#' },
              ].map((social, idx) => (
                <Magnetic key={idx}>
                  <a
                    href={social.url}
                    className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:text-black transition-colors duration-300 relative overflow-hidden group"
                  >
                    <span className="relative z-10">{social.icon}</span>
                    <div
                      className="absolute inset-0 scale-0 group-hover:scale-100 rounded-full transition-transform duration-300 z-0"
                      style={{ backgroundColor: social.color }}
                    />
                  </a>
                </Magnetic>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="col-span-1 md:col-span-3">
            <h3 className="font-display text-xs font-bold text-white uppercase tracking-widest mb-6">
              Race Control
            </h3>
            <ul className="flex flex-col gap-3 text-xs text-[#9ea3ae]">
              {[
                { id: 'home', name: 'Dashboard (Home)' },
                { id: 'about', name: 'Our Team & Track (About)' },
                { id: 'experience', name: 'Karts & Rigs (Experience)' },
                { id: 'gallery', name: 'Action Collage (Gallery)' },
                { id: 'contact', name: 'Pits Stop (Contact)' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => {
                      setActiveTab(link.id);
                      if (window.lenis) window.lenis.scrollTo(0);
                    }}
                    className="hover:text-[#ff1e27] hover:translate-x-1 transition-all duration-300 text-left"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Column with Animated Border */}
          <div className="col-span-1 md:col-span-5">
            <h3 className="font-display text-xs font-bold text-white uppercase tracking-widest mb-6">
              Join the Grid (Newsletter)
            </h3>
            <p className="text-[#9ea3ae] text-xs font-light mb-4 leading-relaxed">
              Get secret track day invitations, early racing events booking access, and hot drifting tips. No spam, only octane.
            </p>

            <form onSubmit={handleSubmit} className="relative p-[1.5px] rounded-lg overflow-hidden bg-[#0d0e12] border border-white/5 focus-within:border-transparent group">
              {/* Dynamic Glowing border background */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#ff1e27] via-[#00f0ff] to-[#d4ff00] opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 animate-pulse" />

              <div className="relative flex bg-[#0d0e12] rounded-lg overflow-hidden">
                <div className="flex items-center pl-3.5 text-white/40">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  placeholder="ENTER EMAIL ADDRESS"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent border-0 outline-none text-white text-xs font-mono py-3 px-3 placeholder-white/20 uppercase tracking-wider"
                  required
                />
                <button
                  type="submit"
                  className="bg-[#ff1e27] hover:bg-[#d4ff00] text-black px-5 flex items-center justify-center transition-colors duration-300 font-bold"
                >
                  {submitted ? (
                    <span className="text-xs uppercase font-display font-black">OK</span>
                  ) : (
                    <Send className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* SVG Race Track with Moving Kart along path */}
        <div className="relative w-full h-[80px] mt-8 overflow-hidden pointer-events-none opacity-20">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1400 100" preserveAspectRatio="none">
            {/* The line path */}
            <path
              id="footer-kart-track"
              d={kartPath}
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="2"
              strokeDasharray="8 6"
            />
            {/* Highlighted glowing trail line */}
            <path
              d={kartPath}
              fill="none"
              stroke="#ff1e27"
              strokeWidth="2"
              className="racing-line-anim"
            />
          </svg>

          {/* Glowing dot representing the kart drifting */}
          <div
            className="absolute w-2 h-2 rounded-full bg-[#ff1e27] shadow-[0_0_8px_#ff1e27]"
            style={{
              offsetPath: `path("${kartPath}")`,
              offsetRotate: 'auto',
              animation: 'move-kart-along-path 12s linear infinite',
            }}
          />
        </div>

        {/* Copyright info */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 py-8 text-[10px] text-white/40 font-mono tracking-widest uppercase">
          <div>© {new Date().getFullYear()} GOKART RACING GROUP. ALL RIGHTS RESERVED.</div>
          <div className="flex gap-6">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-[#00f0ff]" /> TELEMETRY SECURE</span>
            <span className="flex items-center gap-1"><Compass className="w-3 h-3 text-[#ff1e27]" /> LAP TIME: 41.203S</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes move-kart-along-path {
          0% { offset-distance: 0%; }
          100% { offset-distance: 100%; }
        }
      `}</style>
    </footer>
  );
}
