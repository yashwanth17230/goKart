import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import { HoverTilt, Magnetic } from '../components/ReactBits';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="w-full min-h-screen bg-[#050608] pb-24">
      {/* 1. NIGHT HERO BANNER */}
      <HeroBanner
        title="PITS CONTROL HQ"
        subtitle="ESTABLISH TEAM CONNECTION"
        bgImage="/images/night_racing.png"
        themeColor="#ff1e27"
        glowClass="text-glow-red"
      />

      {/* 2. CONTACT GRID & MAP */}
      <section className="max-w-7xl mx-auto px-6 py-20 relative z-20">
        <div className="grid grid-layout gap-12">
          {/* Left: Glass Contact Form */}
          <div className="col-span-1 md:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel p-8 md:p-10 border-t border-t-[#ff1e27]/30"
            >
              <h3 className="text-2xl font-black mb-2 text-white uppercase tracking-wider">
                SEND MESSAGE
              </h3>
              <p className="text-xs text-[#9ea3ae] mb-8 leading-relaxed">
                Connect directly with our race directors for corporate track days, team championships bookings, or press events.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-display font-black text-white/50 uppercase tracking-widest">
                      Racer Name
                    </label>
                    <input
                      type="text"
                      placeholder="ENTER FULL NAME"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-xs font-mono uppercase tracking-wider text-white placeholder-white/20 outline-none focus:border-[#ff1e27] focus:ring-1 focus:ring-[#ff1e27] transition-all"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5 text-left">
                    <label className="text-[10px] font-display font-black text-white/50 uppercase tracking-widest">
                      Telemetry Email
                    </label>
                    <input
                      type="email"
                      placeholder="ENTER EMAIL"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-xs font-mono uppercase tracking-wider text-white placeholder-white/20 outline-none focus:border-[#ff1e27] focus:ring-1 focus:ring-[#ff1e27] transition-all"
                    />
                  </div>
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-1.5 text-left">
                  <label className="text-[10px] font-display font-black text-white/50 uppercase tracking-widest">
                    Transmission Details
                  </label>
                  <textarea
                    rows="4"
                    placeholder="ENTER YOUR MESSAGE DETAILS HERE..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-xs font-mono uppercase tracking-wider text-white placeholder-white/20 outline-none focus:border-[#ff1e27] focus:ring-1 focus:ring-[#ff1e27] transition-all resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="flex justify-end">
                  <Magnetic>
                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded-full bg-[#ff1e27] text-black font-display font-black text-xs uppercase tracking-widest hover:bg-[#d4ff00] hover:shadow-[0_0_20px_var(--accent-volt-glow)] transition-all duration-300 shadow-[0_0_15px_var(--accent-red-glow)] flex items-center gap-2"
                    >
                      {submitted ? (
                        <>TRANSMITTED OK</>
                      ) : (
                        <>
                          TRANSMIT HUD <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </Magnetic>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Right: Telemetry HQ details & map */}
          <div className="col-span-1 md:col-span-5 flex flex-col gap-6">
            {/* Interactive location coords card */}
            <HoverTilt className="w-full">
              <div className="glass-panel p-6 border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#ff1e27]/10 border border-[#ff1e27]/30 flex items-center justify-center text-[#ff1e27]">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-[#ff1e27] block tracking-widest uppercase">TRACK ADDRESS</span>
                    <h4 className="text-sm font-display font-black text-white">NH 48, ALADAHALLI, BENGALURU</h4>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#00f0ff]/10 border border-[#00f0ff]/30 flex items-center justify-center text-[#00f0ff]">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-[#00f0ff] block tracking-widest uppercase">HOTLINE TELEMETRY</span>
                    <h4 className="text-sm font-display font-black text-white">+91 99999 99999</h4>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#bd00ff]/10 border border-[#bd00ff]/30 flex items-center justify-center text-[#bd00ff]">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-[#bd00ff] block tracking-widest uppercase">EMAIL HQ</span>
                    <h4 className="text-sm font-display font-black text-white">PITS@GOKART.COM</h4>
                  </div>
                </div>
              </div>
            </HoverTilt>

            {/* Google Maps Embed */}
            <div className="glass-panel overflow-hidden rounded-xl border border-white/5">
              <div className="flex justify-between items-center px-5 py-3 border-b border-white/5">
                <h4 className="text-xs font-display font-black tracking-widest uppercase flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#ff1e27]" /> FIND US ON MAP
                </h4>
                <a
                  href="https://maps.google.com/?q=Lake+View+GoKarting,+NH+48,+Aladahalli,+Bengaluru"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[9px] font-mono text-[#00f0ff] uppercase tracking-widest hover:text-white transition-colors"
                >
                  Open in Maps ↗
                </a>
              </div>
              <div className="relative w-full" style={{ height: '280px' }}>
                <iframe
                  title="Lake View GoKarting Location"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3889.587!2d77.5!3d12.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f6c1e1b7b6d%3A0xabcdef1234567890!2sLake+View+GoKarting!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="280"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.6) brightness(0.8)' }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="px-5 py-3 border-t border-white/5 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#ff1e27] animate-pulse" />
                <span className="text-[9px] font-mono text-[#9ea3ae] uppercase tracking-widest">NH 48, Aladahalli, Bengaluru, Karnataka 562111</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
