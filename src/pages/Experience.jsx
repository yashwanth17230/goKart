import React from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Flag, Zap, Shield, Clock, Users, Award, Star } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import { AnimatedTestimonials, HoverTilt, AnimatedBorderCard, Magnetic, ScrollVelocity, InfiniteMarquee } from '../components/ReactBits';

export default function Experience() {

  const driverReviews = [
    {
      quote: "The 95-meter straight at Lakeview on the Rotax kart is absolutely insane. Full throttle, wind blasting your visor — nothing beats it in Bengaluru!",
      name: "Arjun Nair",
      title: "⭐⭐⭐⭐⭐ — Google Review",
    },
    {
      quote: "Came for the Level 2 karts and left absolutely hooked. The 14 corners keep you fully engaged — no two corners are the same. Staff was brilliant throughout.",
      name: "Vikram Reddy",
      title: "⭐⭐⭐⭐⭐ — Google Review",
    },
    {
      quote: "Best lakeside go-karting in South India, no contest. The setting next to the lake adds a completely unique vibe. Will be back every weekend!",
      name: "Rahul Mehta",
      title: "⭐⭐⭐⭐⭐ — Google Review",
    },
  ];

  const kartSpecs = [
    { level: 'Level 1', bhp: '7 BHP', type: 'Rookie Kart', top: '~40 km/h', audience: 'Beginners', color: '#00f0ff' },
    { level: 'Level 2', bhp: '9 BHP', type: 'Intermediate', top: '~55 km/h', audience: 'Experienced', color: '#ff1e27' },
    { level: 'Pro Rotax', bhp: '16 BHP', type: 'Rotax Engine', top: '~80 km/h', audience: 'Expert Drivers', color: '#d4ff00' },
    { level: 'Twin Seater', bhp: '2-Seat', type: 'Co-Pilot Kart', top: '~40 km/h', audience: 'All Levels', color: '#bd00ff' },
  ];

  return (
    <div className="w-full min-h-screen bg-[#050608] pb-24">

      {/* 1. HERO */}
      <HeroBanner
        title="THE KARTING EXPERIENCE"
        subtitle="LAKEVIEW · NH 48 · BENGALURU"
        bgImage="/images/lakeview_track_action.png"
        themeColor="#00f0ff"
        glowClass="text-glow-cyan"
      />

      {/* 2. CINEMATIC VIDEO SECTION */}
      <section className="relative py-20 px-6 bg-black overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(0,240,255,0.04) 0%, transparent 70%)' }} />

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="text-center mb-10">
            <span className="text-[#00f0ff] font-display text-xs font-black uppercase tracking-widest mb-3 block">
              CINEMATIC FOOTAGE
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-wider">
              FEEL THE <span className="text-[#00f0ff] text-glow-cyan">THRILL</span>
            </h2>
          </div>

          {/* Video Player */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 group h-[50vh] md:h-[70vh] bg-black">
            {/* Cinematic AI Image Pan/Zoom */}
            <motion.img
              src="/images/ai_go_kart.png"
              alt="Cinematic AI Go Kart"
              className="w-full h-full object-cover origin-center pointer-events-none"
              animate={{
                scale: [1, 1.15, 1],
                x: ["0%", "-2%", "0%"],
                y: ["0%", "2%", "0%"]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />

            {/* Overlay gradient to blend it into the page */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

            {/* Track label */}
            <div className="absolute bottom-6 left-6 flex items-center gap-3 pointer-events-none">
              <div className="w-2.5 h-2.5 rounded-full bg-[#00f0ff] animate-pulse shadow-[0_0_10px_rgba(0,240,255,0.8)]" />
              <span className="text-xs font-mono text-white/90 uppercase tracking-widest drop-shadow-md">
                Lakeview Circuit · NH 48, Aladahalli
              </span>
            </div>
          </div>

          {/* Tip below video */}
          <p className="text-center text-[11px] text-[#9ea3ae] mt-4 font-mono uppercase tracking-wider">
            Click to play · Sound off · Loop enabled
          </p>
        </div>
      </section>

      {/* 3. KART SPECS GRID */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-[#ff1e27] font-display text-xs font-black uppercase tracking-widest mb-3 block">FLEET SPECS</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-wider">
            OUR <span className="text-[#ff1e27] text-glow-red">KARTS</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {kartSpecs.map((kart, idx) => (
            <motion.div key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}>
              <HoverTilt className="h-full">
                <div className="glass-panel p-6 h-full flex flex-col border border-white/5 hover:border-white/10 transition-colors duration-300"
                  style={{ borderTop: `2px solid ${kart.color}` }}>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[9px] font-mono uppercase tracking-widest" style={{ color: kart.color }}>{kart.level}</span>
                    <span className="text-[9px] font-mono text-white/30 uppercase tracking-wider">{kart.audience}</span>
                  </div>
                  <div className="text-4xl font-black mb-1" style={{ color: kart.color }}>{kart.bhp}</div>
                  <div className="text-xs text-white font-bold uppercase tracking-wider mb-3">{kart.type}</div>
                  <div className="flex-grow" />
                  <div className="pt-4 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[9px] text-[#9ea3ae] uppercase tracking-wider font-mono">Top Speed</span>
                    <span className="text-xs font-black text-white font-display">{kart.top}</span>
                  </div>
                </div>
              </HoverTilt>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. TRACK LAYOUT SPLIT SECTION */}
      <section className="py-20 px-6 bg-black/40 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
            <img src="/images/lakeview_aerial_drone.png" alt="Lakeview Track Aerial View"
              className="w-full rounded-2xl object-cover shadow-[0_0_60px_rgba(0,240,255,0.1)]" />
            {/* Corner Labels */}
            <div className="absolute top-4 left-4 glass-panel px-3 py-1.5 text-[10px] font-mono text-[#00f0ff] uppercase tracking-widest">
              📍 NH 48, Aladahalli — Aerial View
            </div>
          </motion.div>

          {/* Text */}
          <div>
            <span className="text-[#00f0ff] font-display text-xs font-black uppercase tracking-widest mb-3 block">TRACK DETAILS</span>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-6 leading-tight">
              14 CORNERS · <span className="text-[#00f0ff] text-glow-cyan">95M STRAIGHT</span>
            </h2>
            <p className="text-[#9ea3ae] text-sm leading-relaxed mb-8">
              The Lakeview circuit is one of Bengaluru's most technical outdoor tracks, featuring 6 right-hand and 8 left-hand corners across a challenging layout designed to test both beginner and expert karters equally.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: <Flag className="w-4 h-4 text-[#ff1e27]" />, label: '14 Corners', sub: '6R · 8L layout' },
                { icon: <Zap className="w-4 h-4 text-[#d4ff00]" />, label: '95m Straight', sub: 'Full throttle zone' },
                { icon: <Clock className="w-4 h-4 text-[#00f0ff]" />, label: '10-Min Sessions', sub: '~10–12 laps' },
                { icon: <Shield className="w-4 h-4 text-[#bd00ff]" />, label: 'Full Safety Gear', sub: 'Helmet + Bib' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3 glass-panel p-4">
                  <div className="mt-0.5">{item.icon}</div>
                  <div>
                    <div className="text-sm font-black text-white">{item.label}</div>
                    <div className="text-[10px] text-[#9ea3ae] uppercase tracking-wider mt-0.5">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <Magnetic>
              <button
                className="px-8 py-3.5 rounded-full bg-[#00f0ff] text-black font-display font-black text-xs uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.25)]">
                View Full Gallery →
              </button>
            </Magnetic>
          </div>
        </div>
      </section>

      {/* 5. GOOGLE REVIEWS */}
      <section className="py-20 border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-14">
          <div className="text-center">
            <span className="text-[#ffb800] font-display text-xs font-black uppercase tracking-widest mb-3 block">KARTER FEEDBACK</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-wider">
              REAL <span className="text-[#ffb800]">REVIEWS</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {driverReviews.map((review, idx) => (
              <AnimatedBorderCard key={idx} color="#ffb800" className="h-full">
                <div className="flex flex-col h-full relative z-10">
                  <div className="absolute top-0 right-0 text-5xl text-[#ffb800]/10 font-serif leading-none select-none">"</div>
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 text-[#ffb800] fill-[#ffb800]" />)}
                  </div>
                  <p className="text-white/80 text-sm mb-8 leading-relaxed italic flex-grow">
                    "{review.quote}"
                  </p>
                  <div className="border-t border-white/10 pt-5 mt-auto flex items-center justify-between">
                    <div>
                      <div className="text-white font-black font-display text-sm uppercase tracking-wider">{review.name}</div>
                      <div className="text-[9px] text-[#ffb800] uppercase tracking-widest mt-1">Google Review</div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#ffb800]/10 flex items-center justify-center text-[#ffb800] font-bold text-xs">
                      {review.name.charAt(0)}
                    </div>
                  </div>
                </div>
              </AnimatedBorderCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
