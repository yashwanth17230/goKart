import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Settings, Zap, Compass, Cpu, Target } from 'lucide-react';
import { HoverTilt, Magnetic } from './ReactBits';

export default function InteractiveKart() {
  const [activeSpec, setActiveSpec] = useState(null);
  const [rotationAngle, setRotationAngle] = useState(0);
  const [activeSector, setActiveSector] = useState(1);
  const [lightsOn, setLightsOn] = useState(true);

  // Specifications hotspots overlay coordinates on the kart image
  const specs = [
    {
      id: 'motor',
      title: 'Power Unit',
      desc: '48V 45HP Brushless AC Vector Motor. Max 14,000 RPM.',
      top: '42%',
      left: '49%',
      icon: <Zap className="w-3.5 h-3.5" />,
    },
    {
      id: 'chassis',
      title: 'Monocoque',
      desc: 'High-modulus carbon fiber composite honeycomb chassis. Super lightweight & rigid.',
      top: '56%',
      left: '32%',
      icon: <Shield className="w-3.5 h-3.5" />,
    },
    {
      id: 'steering',
      title: 'Digital Wheel',
      desc: 'F1-style telemetry steering wheel with integrated lap-timer and mode switch.',
      top: '38%',
      left: '52%',
      icon: <Settings className="w-3.5 h-3.5" />,
    },
    {
      id: 'battery',
      title: 'E-Telemetry Pack',
      desc: '7.2 kWh Lithium-Ion battery with real-time temperature and cell-balance monitoring.',
      top: '65%',
      left: '73%',
      icon: <Cpu className="w-3.5 h-3.5" />,
    },
  ];

  // Stats percentages
  const stats = [
    { label: 'Top Speed', value: 92, unit: 'km/h', color: '#ff1e27' },
    { label: 'Acceleration', value: 98, unit: '0-60 in 2.6s', color: '#d4ff00' },
    { label: 'Lateral Grip', value: 89, unit: '2.4 Gs', color: '#00f0ff' },
    { label: 'Regen Braking', value: 75, unit: '40% recovery', color: '#bd00ff' },
  ];

  // Track sectors telemetry stats
  const trackSectors = [
    { sector: 1, name: 'Main Straightaway', speed: '92 km/h', force: '0.9 Gs', desc: 'Full throttle zone leading into Sector 2 sweepers.' },
    { sector: 2, name: 'S-Curve Sweepers', speed: '58 km/h', force: '2.4 Gs', desc: 'Double apex lateral load. Maximizes chassis torsional stiffness.' },
    { sector: 3, name: 'Hairpin Drift Corner', speed: '32 km/h', force: '1.8 Gs', desc: 'Late apex braking point. Ideal for controlled rear-axle slides.' },
  ];

  // Auto rotate simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setRotationAngle((prev) => (prev + 0.8) % 360);
    }, 40);
    return () => clearInterval(interval);
  }, []);

  // Complex SVG path for track map telemetry marker
  const trackPath = "M 50,45 C 50,15 150,15 170,45 C 190,75 220,85 240,55 C 260,25 290,25 290,55 C 290,85 240,115 170,115 C 100,115 50,75 50,45 Z";

  // Telemetry marker sector updates based on path position simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSector((prev) => (prev === 3 ? 1 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-layout w-full max-w-7xl mx-auto px-6 py-12">
      {/* 3D Model Display Stage (Left Column) */}
      <div className="col-span-1 md:col-span-8 flex flex-col items-center justify-center bg-[#090a0d] border border-white/5 rounded-2xl p-6 relative min-h-[500px] overflow-hidden">
        {/* Stage lighting halo */}
        <div 
          className="absolute inset-0 pointer-events-none transition-all duration-1000"
          style={{
            background: lightsOn 
              ? `radial-gradient(circle at 50% 30%, rgba(0, 240, 255, 0.08) 0%, transparent 60%),
                 radial-gradient(circle at 20% 70%, rgba(255, 30, 39, 0.05) 0%, transparent 50%),
                 radial-gradient(circle at 80% 70%, rgba(212, 255, 0, 0.05) 0%, transparent 50%)`
              : 'radial-gradient(circle at 50% 30%, rgba(255, 255, 255, 0.02) 0%, transparent 60%)'
          }}
        />

        {/* 3D Turntable grid rings */}
        <div 
          className="absolute bottom-12 w-[80%] aspect-[3/1] border border-white/5 rounded-[50%] flex items-center justify-center pointer-events-none"
          style={{ transform: 'rotateX(60deg)' }}
        >
          <div className="w-[80%] h-[80%] border border-dashed border-[#ff1e27]/25 rounded-[50%] animate-spin" style={{ animationDuration: '20s' }} />
          <div className="w-[60%] h-[60%] border border-[#00f0ff]/20 rounded-[50%] animate-spin" style={{ animationDuration: '10s', animationDirection: 'reverse' }} />
        </div>

        {/* Floating elements and 3D Kart view */}
        <HoverTilt className="w-full max-w-2xl relative z-10 flex items-center justify-center select-none">
          <motion.div
            animate={{
              y: [0, -8, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
            }}
            className="relative"
          >
            <img
              src="/images/kart_close_up.png"
              alt="Interactive Showroom Go-Kart"
              className={`w-full h-auto object-contain rounded-xl transition-all duration-700 ${
                lightsOn ? 'brightness-100 filter drop-shadow-[0_15px_30px_rgba(255,30,39,0.2)]' : 'brightness-[0.2] contrast-[1.2]'
              }`}
            />

            {/* Hotspots for specs */}
            {lightsOn && specs.map((spec) => (
              <div
                key={spec.id}
                className="absolute z-30"
                style={{ top: spec.top, left: spec.left }}
              >
                <button
                  onMouseEnter={() => setActiveSpec(spec.id)}
                  onMouseLeave={() => setActiveSpec(null)}
                  onClick={() => setActiveSpec(activeSpec === spec.id ? null : spec.id)}
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-white relative transition-colors duration-300 ${
                    activeSpec === spec.id ? 'bg-[#ff1e27] scale-110' : 'bg-black/80 border border-white/30 hover:border-[#ff1e27]'
                  }`}
                >
                  {spec.icon}
                  {/* Radar pulse effect */}
                  <span className="absolute inset-0 rounded-full border border-[#ff1e27] animate-ping opacity-60 pointer-events-none" />
                </button>

                {/* Glass spec popup */}
                <AnimatePresence>
                  {activeSpec === spec.id && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 10 }}
                      className="absolute bottom-8 left-1/2 -translate-x-1/2 w-56 p-3 glass-panel-glow-red z-50 text-left pointer-events-none"
                    >
                      <h4 className="text-xs font-display font-black text-[#ff1e27] mb-1">
                        {spec.title}
                      </h4>
                      <p className="text-[10px] text-[#9ea3ae] leading-relaxed">
                        {spec.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </HoverTilt>

        {/* Dashboard control selectors */}
        <div className="absolute top-4 left-4 flex gap-3 z-20">
          <Magnetic>
            <button
              onClick={() => setLightsOn(!lightsOn)}
              className={`px-3 py-1.5 rounded-md text-[10px] font-display font-bold uppercase tracking-wider transition-all border ${
                lightsOn
                  ? 'bg-[#ff1e27] border-[#ff1e27] text-black shadow-[0_0_10px_var(--accent-red-glow)]'
                  : 'bg-black/60 border-white/10 text-white/60 hover:border-white/30'
              }`}
            >
              Showroom Lights: {lightsOn ? 'ON' : 'OFF'}
            </button>
          </Magnetic>
        </div>

        {/* Spec help info text */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center text-[10px] text-white/30 uppercase tracking-widest pointer-events-none">
          Hover glowing beacons for component telemetry
        </div>
      </div>

      {/* Telemetry Stats & Track Map (Right Column) */}
      <div className="col-span-1 md:col-span-4 flex flex-col gap-6">
        {/* Dynamic Telemetry Specs */}
        <div className="glass-panel p-6 flex flex-col gap-6">
          <div className="flex justify-between items-center pb-4 border-b border-white/5">
            <h3 className="text-sm font-display font-black tracking-wider flex items-center gap-2">
              <Target className="w-4 h-4 text-[#ff1e27] animate-pulse" /> LIVE TELEMETRY
            </h3>
            <span className="text-[10px] font-mono text-[#00f0ff] uppercase tracking-wider animate-pulse">
              SYS STATUS: ACTIVE
            </span>
          </div>

          <div className="flex flex-col gap-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-white/60 uppercase tracking-wider">{stat.label}</span>
                  <span className="font-mono text-white flex items-center gap-1">
                    {stat.value}% <span className="text-[9px] text-white/30">({stat.unit})</span>
                  </span>
                </div>
                {/* Custom animated progress bar */}
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${stat.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
                    className="h-full rounded-full"
                    style={{
                      backgroundColor: stat.color,
                      boxShadow: `0 0 10px ${stat.color}80`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Live Track Map */}
        <div className="glass-panel p-6 flex flex-col gap-4 relative overflow-hidden">
          <h3 className="text-sm font-display font-black tracking-wider flex items-center gap-2">
            <Compass className="w-4 h-4 text-[#00f0ff] animate-spin" style={{ animationDuration: '6s' }} /> LAKE VIEW TRACK
          </h3>

          <div className="flex justify-center items-center py-4 bg-black/40 rounded-xl relative border border-white/5">
            {/* SVG Track */}
            <svg className="w-56 h-36" viewBox="0 0 340 150">
              <path
                d={trackPath}
                fill="none"
                stroke="rgba(255, 255, 255, 0.08)"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d={trackPath}
                fill="none"
                stroke="#00f0ff"
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{
                  strokeDasharray: '10, 8',
                  animation: 'dash 15s linear infinite',
                }}
              />
              
              {/* Telemetry sectors markers */}
              <circle cx="110" cy="30" r="3" fill="#ff1e27" />
              <circle cx="205" cy="65" r="3" fill="#d4ff00" />
              <circle cx="170" cy="115" r="3" fill="#bd00ff" />

              {/* Glowing drifting kart indicator */}
              <motion.circle
                r="5"
                fill="#ff1e27"
                style={{
                  offsetPath: `path("${trackPath}")`,
                  offsetRotate: 'auto',
                  animation: 'move-kart-along-path 12s linear infinite',
                  filter: 'drop-shadow(0 0 5px #ff1e27)',
                }}
              />
            </svg>

            {/* Micro sector cards */}
            <div className="absolute top-2 right-2 flex gap-1.5">
              {[1, 2, 3].map((sec) => (
                <button
                  key={sec}
                  onClick={() => setActiveSector(sec)}
                  className={`w-5 h-5 rounded flex items-center justify-center text-[9px] font-mono font-bold transition-colors ${
                    activeSector === sec ? 'bg-[#00f0ff] text-black' : 'bg-white/5 text-white/50 border border-white/10'
                  }`}
                >
                  S{sec}
                </button>
              ))}
            </div>
          </div>

          {/* Sector Details Panel */}
          <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg">
            <div className="flex justify-between items-center mb-1">
              <span className="text-[10px] font-display font-black text-[#00f0ff] uppercase tracking-wider">
                Sector {activeSector}: {trackSectors[activeSector - 1].name}
              </span>
              <span className="text-[9px] font-mono text-white/40">
                G-LOAD: {trackSectors[activeSector - 1].force}
              </span>
            </div>
            <p className="text-[10px] text-[#9ea3ae] leading-relaxed">
              {trackSectors[activeSector - 1].desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
