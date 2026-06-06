import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flag, Play, Award, Zap, Shield, Star, MapPin, Clock, Users, ChevronRight, Check } from 'lucide-react';
import {
  ParticlesBackground,
  BlurReveal,
  Magnetic,
  AnimatedBorderCard,
  ScrollVelocity,
  Floating,
  AnimatedTestimonials,
  InfiniteMarquee,
} from '../components/ReactBits';

const packages = [
  {
    id: 'level1',
    tag: 'BEGINNER',
    bhp: '7',
    title: 'Rookie Sprint',
    price: '₹1,050',
    color: '#00f0ff',
    glow: 'rgba(0,240,255,0.3)',
    features: ['~10–12 Laps', '10-Minute Session', 'Helmet & Bib Provided', 'Age 14+ Required', 'Briefing Included'],
    desc: 'Perfect entry-level kart for first-timers. Feel the thrill of the lakeside circuit without the pressure.',
  },
  {
    id: 'level2',
    tag: 'INTERMEDIATE',
    bhp: '9',
    title: 'Pro Drift',
    price: '₹1,300',
    color: '#ff1e27',
    glow: 'rgba(255,30,39,0.3)',
    features: ['~10–12 Laps', '10-Minute Session', 'Helmet & Bib Provided', 'Prior Experience Ideal', 'Timed Lap Recorded'],
    desc: 'Step up the power. Extra bite through the 14 corners and more speed down the 95m straight.',
    popular: true,
  },
  {
    id: 'rotax',
    tag: 'EXPERT',
    bhp: '16',
    title: 'Pro Rotax',
    price: '₹1,450',
    color: '#d4ff00',
    glow: 'rgba(212,255,0,0.3)',
    features: ['~10–12 Laps', '10-Minute Session', 'Helmet & Bib Provided', 'Experienced Drivers', 'Maximum Attack Mode'],
    desc: 'Full-send Rotax engine. Scream down the 95m straight and nail every apex at maximum attack.',
  },
  {
    id: 'twin',
    tag: 'DUO FUN',
    bhp: '2X',
    title: 'Twin Seater',
    price: '₹1,700',
    color: '#bd00ff',
    glow: 'rgba(189,0,255,0.3)',
    features: ['~10–12 Laps', '10-Minute Session', 'Helmet & Bib Provided', 'Couples / Parent-Child', 'Perfect for First-Timers'],
    desc: 'Ride together on the lakeside circuit. Perfect for couples, parent-child duos, or friends wanting to share the ride.',
  },
];

export default function Home({ setActiveTab }) {
  const [activePackage, setActivePackage] = useState('level2');

  const selectedPkg = packages.find(p => p.id === activePackage);

  const driverReviews = [
    {
      quote: "Absolutely the best go-karting experience in Bengaluru! The lakeside setting makes it so unique — you're literally zooming alongside the lake. The Pro Rotax karts are insanely fast. Totally worth it!",
      name: "Arjun Nair",
      title: "⭐⭐⭐⭐⭐ — Google Review",
    },
    {
      quote: "Came here for my birthday with 8 friends and it was an EPIC experience. The track has 14 corners which keeps it exciting the entire session. Staff was super helpful!",
      name: "Priya Sharma",
      title: "⭐⭐⭐⭐⭐ — Google Review",
    },
    {
      quote: "The 95-meter straight is where you really feel the speed on the Level 2 karts! Helmet and bib are provided. Must visit on NH 48 if you love speed.",
      name: "Vikram Reddy",
      title: "⭐⭐⭐⭐⭐ — Google Review",
    },
    {
      quote: "Took my son for the Twin Seater — such a great bonding experience. Clean facility, attentive staff, and the lakeside backdrop is absolutely stunning.",
      name: "Deepa Krishnan",
      title: "⭐⭐⭐⭐⭐ — Google Review",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-[#050608]">

      {/* ══════════════════════════════════════
          1. CINEMATIC HERO
      ══════════════════════════════════════ */}
      <section className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-black">
        <motion.div
          initial={{ scale: 1.15, filter: 'brightness(0.2) blur(4px)' }}
          animate={{ scale: 1.0, filter: 'brightness(0.42) blur(0px)' }}
          transition={{ duration: 3.5, ease: 'easeOut' }}
          className="absolute inset-0 w-full h-full bg-cover bg-center select-none pointer-events-none z-0"
          style={{ backgroundImage: `url('/images/lakeview_aerial_drone.png')` }}
        />
        <ParticlesBackground density={40} color="#ff1e27" speedMultiplier={1.2} className="z-10" />
        <div className="hero-gradient-overlay z-10" />

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center pt-28 pb-20">
          <div className="flex flex-col text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#ff1e27]/10 border border-[#ff1e27]/30 mb-6 w-fit"
            >
              <MapPin className="w-3.5 h-3.5 text-[#ff1e27]" />
              <span className="text-[10px] font-display uppercase tracking-widest text-[#ff1e27] font-black">
                NH 48, Aladahalli · Bengaluru
              </span>
            </motion.div>

            <h1 className="text-5xl sm:text-7xl font-black mb-6 leading-[0.9] tracking-tighter uppercase text-white">
              <BlurReveal text="LAKEVIEW" className="text-glow-red text-[#ff1e27]" delay={0.2} />
              <br />
              <BlurReveal text="GO KARTING" className="text-white" delay={0.45} />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 0.75, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="text-white text-sm md:text-base font-light max-w-lg mb-8 leading-relaxed"
            >
              Bengaluru's most scenic outdoor go-karting circuit. 14 technical corners, a 95-metre full-throttle straight, and a breathtaking lakeside backdrop. Karts from 7 BHP to 16 BHP Rotax.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}
              className="flex flex-wrap gap-3 mb-8">
              {[
                { icon: <Clock className="w-3 h-3" />, text: '10-Min Sessions' },
                { icon: <Flag className="w-3 h-3" />, text: '14 Corners' },
                { icon: <Zap className="w-3 h-3" />, text: 'Up to 16 BHP' },
                { icon: <Users className="w-3 h-3" />, text: 'Age 14+' },
              ].map((pill, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono text-white/70 uppercase tracking-wider">
                  <span className="text-[#ff1e27]">{pill.icon}</span> {pill.text}
                </span>
              ))}
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.5 }}
              className="flex flex-wrap gap-4 items-center">
              <Magnetic>
                <button onClick={() => setActiveTab('contact')}
                  className="px-8 py-3.5 rounded-full bg-[#ff1e27] text-black font-display font-black text-xs uppercase tracking-widest hover:bg-[#d4ff00] transition-all duration-300 shadow-[0_0_20px_rgba(255,30,39,0.4)]">
                  Book a Session
                </button>
              </Magnetic>
              <Magnetic>
                <button onClick={() => setActiveTab('gallery')}
                  className="px-6 py-3.5 rounded-full bg-white/5 border border-white/20 text-white font-display text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all duration-300 flex items-center gap-2">
                  <Play className="w-3.5 h-3.5 fill-current" /> View Gallery
                </button>
              </Magnetic>
            </motion.div>
          </div>

          <div className="hidden lg:flex items-center justify-center">
            <motion.div
              initial={{ x: 600, rotate: -15, opacity: 0 }}
              animate={{ x: 0, rotate: 0, opacity: 1 }}
              transition={{ duration: 1.6, ease: [0.19, 1, 0.22, 1], delay: 0.3 }}>
              <Floating duration={5} yOffset={12}>
                <img src="/images/gokart_driver_closeup.png" alt="Go-Kart at Lakeview"
                  className="w-full max-w-lg rounded-2xl object-cover shadow-[0_0_60px_rgba(255,30,39,0.25)]" />
              </Floating>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          2. VELOCITY TICKER
      ══════════════════════════════════════ */}
      <section className="py-6 bg-[#ff1e27]/5 border-y border-[#ff1e27]/20 overflow-hidden">
        <ScrollVelocity baseSpeed={4}>
          GO KARTING · LAKEVIEW · BENGALURU · 14 CORNERS · 95M STRAIGHT · 16 BHP ROTAX · NH 48 ALADAHALLI · BOOK NOW ·
        </ScrollVelocity>
      </section>

      {/* ══════════════════════════════════════
          3. ABOUT THE TRACK
      ══════════════════════════════════════ */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}
            className="relative rounded-2xl overflow-hidden">
            <img src="/images/lakeview_track_action.png" alt="Lakeview GoKarting Track"
              className="w-full h-auto object-cover rounded-2xl" />
            <div className="absolute bottom-4 left-4 glass-panel px-4 py-2 flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#ff1e27] animate-pulse" />
              <span className="text-[10px] font-mono text-white uppercase tracking-widest">Live Track — NH 48, Aladahalli</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <span className="text-[#ff1e27] font-display text-xs font-black uppercase tracking-widest mb-3 block">ABOUT THE TRACK</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6 leading-tight">
              BENGALURU'S BEST <br /><span className="text-[#ff1e27] text-glow-red">OUTDOOR CIRCUIT</span>
            </h2>
            <p className="text-[#9ea3ae] text-sm leading-relaxed mb-5">
              Nestled alongside a serene lake on NH 48 in Aladahalli, Lake View GoKarting is Bengaluru's premier outdoor go-kart circuit. The track features <strong className="text-white">14 technical corners</strong> — 6 right-handers and 8 left-handers — with a <strong className="text-white">95-metre main straight</strong> where you push flat-out.
            </p>
            <p className="text-[#9ea3ae] text-sm leading-relaxed mb-8">
              Whether you're a complete beginner or an experienced driver pushing a 16 BHP Pro Rotax to the limit — helmets and race bibs are provided for all sessions. Minimum age is 14 years for adult karts.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: '14 Corners', sub: '6 Right · 8 Left' },
                { label: '95 Metres', sub: 'Longest Straight' },
                { label: '7–16 BHP', sub: '4 Kart Levels' },
                { label: 'Age 14+', sub: 'Adult Karts' },
              ].map((s, i) => (
                <div key={i} className="glass-panel p-4 border-l-2 border-[#ff1e27]">
                  <div className="text-lg font-black text-white font-display">{s.label}</div>
                  <div className="text-[10px] text-[#9ea3ae] uppercase tracking-wider mt-1">{s.sub}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          4. REDESIGNED PACKAGE SELECTOR
      ══════════════════════════════════════ */}
      <section className="py-24 px-6 bg-black/50 border-t border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 70% 50%, ${selectedPkg.glow} 0%, transparent 60%)`, transition: 'background 0.6s ease' }} />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <span className="text-[#ff1e27] font-display text-xs font-black uppercase tracking-widest mb-3 block">SESSION PACKAGES</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight">
              PICK YOUR <span className="text-glow-cyan" style={{ color: selectedPkg.color, transition: 'color 0.4s' }}>KART LEVEL</span>
            </h2>
            <p className="text-[#9ea3ae] text-sm mt-3">All sessions run ~10–12 laps over 10 minutes · Prices vary on weekends & holidays</p>
          </div>

          {/* Tab Selector */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {packages.map(pkg => (
              <button key={pkg.id} onClick={() => setActivePackage(pkg.id)}
                className={`relative px-5 py-2.5 rounded-full text-xs font-display font-black uppercase tracking-widest transition-all duration-300 border ${activePackage === pkg.id
                  ? 'text-black border-transparent shadow-lg'
                  : 'text-white/60 border-white/10 hover:border-white/30 hover:text-white bg-transparent'
                  }`}
                style={activePackage === pkg.id ? { backgroundColor: pkg.color, boxShadow: `0 0 20px ${pkg.glow}` } : {}}>
                {pkg.popular && activePackage === pkg.id && (
                  <span className="absolute -top-2 -right-2 bg-[#ff1e27] text-white text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider">HOT</span>
                )}
                {pkg.bhp} BHP · {pkg.tag}
              </button>
            ))}
          </div>

          {/* Animated Package Detail Card */}
          <AnimatePresence mode="wait">
            <motion.div key={activePackage}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="max-w-4xl mx-auto">
              <div className="rounded-2xl overflow-hidden border"
                style={{ borderColor: `${selectedPkg.color}40`, background: 'rgba(13,14,18,0.8)', backdropFilter: 'blur(20px)' }}>

                {/* Card Header */}
                <div className="p-8 pb-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[10px] font-display font-black uppercase tracking-widest px-3 py-1 rounded-full"
                        style={{ backgroundColor: `${selectedPkg.color}20`, color: selectedPkg.color, border: `1px solid ${selectedPkg.color}40` }}>
                        {selectedPkg.tag}
                      </span>
                      {selectedPkg.popular && (
                        <span className="text-[10px] font-black uppercase tracking-widest bg-[#ff1e27] text-black px-3 py-1 rounded-full">Most Popular</span>
                      )}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wider">{selectedPkg.title}</h3>
                    <p className="text-[#9ea3ae] text-sm mt-2 max-w-md leading-relaxed">{selectedPkg.desc}</p>
                  </div>

                  {/* BHP Gauge Visual */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="relative w-28 h-28 flex items-center justify-center">
                      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                        <motion.circle cx="50" cy="50" r="42" fill="none" stroke={selectedPkg.color} strokeWidth="8"
                          strokeLinecap="round" strokeDasharray="264"
                          initial={{ strokeDashoffset: 264 }}
                          animate={{ strokeDashoffset: selectedPkg.bhp === '2X' ? 80 : 264 - (parseInt(selectedPkg.bhp) / 16) * 264 }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                          style={{ filter: `drop-shadow(0 0 6px ${selectedPkg.color})` }} />
                      </svg>
                      <div className="text-center z-10">
                        <div className="text-2xl font-black text-white font-display" style={{ color: selectedPkg.color }}>{selectedPkg.bhp}</div>
                        <div className="text-[8px] text-white/40 uppercase tracking-wider font-mono">BHP</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Features + Price */}
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <ul className="flex flex-col gap-3">
                    {selectedPkg.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-3 text-sm text-white/80">
                        <Check className="w-4 h-4 shrink-0" style={{ color: selectedPkg.color }} />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col items-center md:items-end gap-4">
                    <div className="text-center md:text-right">
                      <div className="text-[10px] text-[#9ea3ae] uppercase tracking-widest mb-1">Per Session</div>
                      <div className="text-5xl font-black" style={{ color: selectedPkg.color }}>{selectedPkg.price}</div>
                      <div className="text-[10px] text-[#9ea3ae] mt-1">*Weekend prices may vary</div>
                    </div>
                    <Magnetic>
                      <button onClick={() => setActiveTab('contact')}
                        className="px-8 py-3.5 rounded-full font-display font-black text-xs uppercase tracking-widest transition-all duration-300 text-black"
                        style={{ backgroundColor: selectedPkg.color, boxShadow: `0 0 20px ${selectedPkg.glow}` }}>
                        Book This Session →
                      </button>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ══════════════════════════════════════
          5. FRIENDS / GROUP SECTION
      ══════════════════════════════════════ */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#d4ff00] font-display text-xs font-black uppercase tracking-widest mb-3 block">THE EXPERIENCE</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tight mb-6 leading-tight">
              FUN FOR <br /><span className="text-[#d4ff00] text-glow-volt">EVERYONE</span>
            </h2>
            <p className="text-[#9ea3ae] text-sm leading-relaxed mb-8">
              Lakeview GoKarting is perfect for birthday parties, corporate team outings, friend groups, couples, and solo speed enthusiasts. Our friendly staff ensures every driver is briefed on safety before hitting the track.
            </p>
            <div className="flex flex-col gap-4">
              {[
                { icon: <Star className="w-4 h-4 text-[#ffb800]" />, title: 'Birthday Parties', desc: 'Make it unforgettable with group sessions and friendly lap time battles.' },
                { icon: <Users className="w-4 h-4 text-[#00f0ff]" />, title: 'Corporate Outings', desc: 'Team bonding experiences on a world-class lakeside circuit.' },
                { icon: <Award className="w-4 h-4 text-[#d4ff00]" />, title: 'Food & Beverages', desc: 'On-site food and drinks available to refuel after your session.' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 glass-panel p-4">
                  <div className="w-9 h-9 rounded bg-white/5 flex items-center justify-center shrink-0">{item.icon}</div>
                  <div>
                    <div className="text-sm font-black text-white mb-1">{item.title}</div>
                    <div className="text-xs text-[#9ea3ae]">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
            <img src="/images/gokart_friends_fun.png" alt="Friends at Lakeview GoKarting"
              className="w-full rounded-2xl object-cover shadow-[0_0_60px_rgba(212,255,0,0.1)]" />
            <div className="absolute top-4 right-4 glass-panel px-4 py-2 flex items-center gap-2">
              <Star className="w-3.5 h-3.5 text-[#ffb800] fill-[#ffb800]" />
              <span className="text-xs font-black text-white">4.5 · Google Reviews</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          6. GOOGLE REVIEWS / TESTIMONIALS
      ══════════════════════════════════════ */}
      <section className="py-24 px-6 bg-black/40 border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-[#ffb800] font-display text-xs font-black uppercase tracking-widest mb-3 block">Google Reviews</span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-wider">
              WHAT KARTERS <span className="text-[#ffb800]">SAY</span>
            </h2>
            <div className="flex items-center justify-center gap-1 mt-4">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 text-[#ffb800] fill-[#ffb800]" />)}
              <span className="text-sm text-[#9ea3ae] ml-2">4.5 / 5 on Google Maps</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
