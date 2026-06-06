import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Clock, Shield, Flag, Award, Calendar, MapPin, Users, Star } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import { HoverTilt, AnimatedBorderCard, ShinyText } from '../components/ReactBits';

export default function About() {
  const timelineEvents = [
    {
      year: '2015',
      title: 'Track Founded',
      desc: 'Lake View GoKarting established on NH 48, Aladahalli, Bengaluru — a scenic lakeside location that instantly became a destination for motorsport enthusiasts.',
      icon: <Calendar className="w-5 h-5 text-[#ff1e27]" />,
      sector: 'Lap 1',
    },
    {
      year: '2018',
      title: 'Rotax Engines Added',
      desc: 'Introduced 16 BHP Pro Rotax karts, attracting experienced karting enthusiasts and motorsport professionals from across South India.',
      icon: <Flag className="w-5 h-5 text-[#00f0ff]" />,
      sector: 'Lap 2',
    },
    {
      year: '2021',
      title: 'Twin Seater Launch',
      desc: 'Launched two-seat co-pilot karts so couples, parents with children, and friends can share the thrill of go-karting together on the lakeside circuit.',
      icon: <Users className="w-5 h-5 text-[#d4ff00]" />,
      sector: 'Lap 3',
    },
    {
      year: '2024',
      title: '4.5★ Google Rating',
      desc: "Achieved a 4.5-star Google Maps rating, cementing Lake View GoKarting as Bengaluru's most loved and recommended outdoor karting venue.",
      icon: <Star className="w-5 h-5 text-[#ffb800]" />,
      sector: 'Finish Line',
    },
  ];

  const trackTimelinePath = "M 50,100 C 350,50 650,250 850,150 C 1050,50 1200,350 1350,200";

  return (
    <div className="w-full min-h-screen bg-[#050608] pb-24">
      {/* 1. HERO */}
      <HeroBanner
        title="ABOUT LAKEVIEW"
        subtitle="BENGALURU'S LAKESIDE GO-KART CIRCUIT"
        bgImage="/images/lakeview_aerial_drone.png"
        themeColor="#ff1e27"
        glowClass="text-glow-red"
      />

      {/* 2. STATS BAR */}
      <section className="max-w-7xl mx-auto px-6 -mt-16 relative z-30">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { value: '95M', label: 'Longest Straight' },
            { value: '16 BHP', label: 'Pro Rotax Karts' },
            { value: '14', label: 'Track Corners' },
            { value: '4.5 ★', label: 'Google Rating' },
          ].map((stat, idx) => (
            <HoverTilt key={idx} className="h-full">
              <div className="glass-panel p-6 text-center border-t border-t-[#ff1e27]/30 h-full flex flex-col justify-center">
                <span className="text-2xl md:text-4xl font-black text-white block mb-1 font-display tracking-tight">
                  <ShinyText>{stat.value}</ShinyText>
                </span>
                <span className="text-[10px] text-[#9ea3ae] uppercase tracking-widest font-semibold">{stat.label}</span>
              </div>
            </HoverTilt>
          ))}
        </div>
      </section>

      {/* 3. ABOUT SPLIT */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-[#ff1e27] font-display text-xs font-black uppercase tracking-widest mb-3 block">OUR STORY</span>
            <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight mb-6 leading-tight">
              WHERE THE LAKE <br /><span className="text-[#ff1e27] text-glow-red">MEETS THE TRACK</span>
            </h2>
            <p className="text-[#9ea3ae] text-sm leading-relaxed mb-5">
              Lake View GoKarting sits alongside a beautiful natural lake on <strong className="text-white">NH 48, Aladahalli, Karnataka 562111</strong>. Our 14-corner circuit offers both technical challenge and spectacular scenery — a rare combination.
            </p>
            <p className="text-[#9ea3ae] text-sm leading-relaxed mb-5">
              With a <strong className="text-white">95-metre main straight</strong> and four distinct kart levels (7, 9, and 16 BHP plus Twin Seater), we cater to absolute beginners all the way up to experienced club racers.
            </p>
            <p className="text-[#9ea3ae] text-sm leading-relaxed">
              Helmets and race bibs are provided for all sessions. Minimum age is 14 years for adult karts. On-site food and beverages available.
            </p>
          </div>

          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <img src="/images/lakeview_track_action.png" alt="Lakeview Go Karting Track"
              className="w-full rounded-2xl object-cover shadow-[0_0_60px_rgba(255,30,39,0.1)]" />
          </motion.div>
        </div>
      </section>

      {/* 4. DUAL IMAGE GRID */}
      <section className="py-8 px-6 max-w-7xl mx-auto pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {[
            { img: '/images/gokart_friends_fun.png', alt: 'Friends at Lakeview', tag: 'Group Sessions', title: 'Perfect for Friends & Family', color: '#d4ff00' },
            { img: '/images/gokart_driver_closeup.png', alt: 'Go-kart driver', tag: 'Pro Rotax · 16 BHP', title: 'Expert Level Sessions', color: '#00f0ff' },
          ].map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative rounded-2xl overflow-hidden">
              <img src={item.img} alt={item.alt} className="w-full h-72 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                <div>
                  <div className="text-xs font-mono uppercase tracking-widest mb-1" style={{ color: item.color }}>{item.tag}</div>
                  <div className="text-xl font-black text-white uppercase">{item.title}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. TIMELINE */}
      <section className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5 relative overflow-hidden">
        <div className="text-center mb-20">
          <span className="text-[#ff1e27] font-display text-xs font-black uppercase tracking-widest mb-2 block">CHRONOLOGY</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-wider">
            OUR <span className="text-[#00f0ff] text-glow-cyan">JOURNEY</span>
          </h2>
        </div>
        <div className="relative w-full max-w-5xl mx-auto py-12">
          <div className="absolute inset-0 w-full h-full pointer-events-none opacity-20 hidden md:block">
            <svg className="w-full h-full" viewBox="0 0 1400 400" preserveAspectRatio="none">
              <path d={trackTimelinePath} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" strokeLinecap="round" />
              <path d={trackTimelinePath} fill="none" stroke="#ff1e27" strokeWidth="6" strokeLinecap="round" className="racing-line-anim" />
            </svg>
            <div className="absolute w-4 h-4 rounded-full bg-[#ff1e27] shadow-[0_0_15px_#ff1e27]"
              style={{ offsetPath: `path("${trackTimelinePath}")`, offsetRotate: 'auto', animation: 'move-kart-along-path 16s linear infinite' }} />
          </div>
          <div className="relative z-10 flex flex-col gap-16 md:gap-24">
            {timelineEvents.map((event, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <motion.div key={idx}
                  initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-100px' }}
                  transition={{ duration: 0.8, delay: idx * 0.1 }}
                  className={`flex flex-col md:flex-row ${isEven ? 'md:justify-start' : 'md:justify-end'} w-full`}>
                  <div className="w-full md:w-[45%]">
                    <AnimatedBorderCard color={isEven ? '#ff1e27' : '#00f0ff'} className="h-full">
                      <div className="flex justify-between items-center mb-4">
                        <span className="px-3 py-1 rounded bg-white/5 border border-white/10 text-xs font-mono font-bold text-white">{event.year}</span>
                        <span className="text-[10px] font-display font-bold text-white/40 uppercase tracking-widest">{event.sector}</span>
                      </div>
                      <h3 className="text-xl font-black mb-3 text-white uppercase tracking-wider flex items-center gap-2">{event.icon} {event.title}</h3>
                      <p className="text-xs text-[#9ea3ae] leading-relaxed">{event.desc}</p>
                    </AnimatedBorderCard>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. TEAM */}
      <section className="max-w-7xl mx-auto px-6 py-12 border-t border-white/5">
        <div className="text-center mb-16">
          <span className="text-[#d4ff00] font-display text-xs font-black uppercase tracking-widest mb-2 block">THE TEAM</span>
          <h2 className="text-3xl md:text-5xl font-black uppercase tracking-wider">
            MEET THE <span className="text-[#d4ff00] text-glow-volt">CREW</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: 'Rajesh Kumar', role: 'Track Manager', stat: '10+ Years in Motorsport', initial: 'R' },
            { name: 'Anand Suresh', role: 'Chief Safety Officer', stat: 'Former National Karter', initial: 'A' },
            { name: 'Priya Nair', role: 'Customer Experience Head', stat: 'Motorsport Enthusiast', initial: 'P' },
          ].map((member, idx) => (
            <HoverTilt key={idx} className="h-full">
              <div className="glass-panel p-8 text-center flex flex-col justify-between h-full border border-white/5 hover:border-white/10 transition-all duration-300">
                <div>
                  <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#ff1e27] to-[#bd00ff] mx-auto mb-6 flex items-center justify-center text-3xl font-black text-white">
                    {member.initial}
                  </div>
                  <h3 className="text-lg font-black text-white uppercase tracking-wider mb-1">{member.name}</h3>
                  <span className="text-xs text-[#00f0ff] uppercase tracking-widest font-mono block mb-4">{member.role}</span>
                </div>
                <p className="text-[10px] font-mono text-[#9ea3ae] uppercase tracking-wider border-t border-white/5 pt-4">{member.stat}</p>
              </div>
            </HoverTilt>
          ))}
        </div>
      </section>

      <style>{`
        @keyframes move-kart-along-path {
          0% { offset-distance: 0%; }
          100% { offset-distance: 100%; }
        }
      `}</style>
    </div>
  );
}
