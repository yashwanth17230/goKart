import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from 'framer-motion';

// ==========================================
// 1. AURORA BACKGROUND
// ==========================================
export const AuroraBackground = ({ children, className = '' }) => {
  return (
    <div className={`relative overflow-hidden bg-black w-full h-full min-h-screen ${className}`}>
      <div className="absolute inset-0 pointer-events-none opacity-30 mix-blend-screen filter blur-[80px]">
        <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-[#ff1e27] to-[#bd00ff] animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] rounded-full bg-gradient-to-tr from-[#00f0ff] to-[#d4ff00] animate-pulse" style={{ animationDuration: '12s' }} />
        <div className="absolute top-[20%] right-[10%] w-[60%] h-[60%] rounded-full bg-gradient-to-br from-[#ffb800] to-[#ff1e27] animate-pulse" style={{ animationDuration: '10s' }} />
      </div>
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};

// ==========================================
// 2. ANIMATED GRID BACKGROUND WITH SPOTLIGHT
// ==========================================
export const AnimatedGrid = ({ children, speed = 40, className = '' }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`relative w-full h-full bg-[#050608] overflow-hidden ${className}`}
    >
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.08]" 
        style={{
          backgroundImage: `
            linear-gradient(to right, #ffffff 1px, transparent 1px),
            linear-gradient(to bottom, #ffffff 1px, transparent 1px)
          `,
          backgroundSize: '45px 45px',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-60"
        style={{
          background: `radial-gradient(400px circle at ${mousePos.x}px ${mousePos.y}px, rgba(255, 30, 39, 0.15), transparent 80%)`,
        }}
      />
      <div className="relative z-10 w-full h-full">{children}</div>
    </div>
  );
};

// ==========================================
// 3. MOUSE FOLLOW GLOW
// ==========================================
export const MouseFollowGlow = ({ color = 'var(--accent-red)' }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX - 150);
      mouseY.set(e.clientY - 150);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const springX = useSpring(mouseX, { stiffness: 80, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 25 });

  return (
    <motion.div
      className="fixed pointer-events-none z-0 rounded-full blur-[100px] opacity-20"
      style={{
        width: 300,
        height: 300,
        x: springX,
        y: springY,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      }}
    />
  );
};

// ==========================================
// 4. PARTICLES BACKGROUND (Canvas Sparks & Embers)
// ==========================================
export const ParticlesBackground = ({ density = 60, color = '#ff1e27', speedMultiplier = 1.2, className = '' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles = [];

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * speedMultiplier;
        this.speedY = -Math.random() * 2 * speedMultiplier - 0.5; // rising
        this.opacity = Math.random() * 0.7 + 0.3;
        this.fadeSpeed = Math.random() * 0.005 + 0.002;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= this.fadeSpeed;

        if (this.opacity <= 0 || this.y < 0) {
          this.y = height + 10;
          this.x = Math.random() * width;
          this.opacity = Math.random() * 0.7 + 0.3;
          this.size = Math.random() * 2.5 + 0.5;
        }
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < density; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, [density, color, speedMultiplier]);

  return <canvas ref={canvasRef} className={`absolute inset-0 w-full h-full pointer-events-none z-0 ${className}`} />;
};

// ==========================================
// 5. BLUR REVEAL & TEXT REVEAL
// ==========================================
export const BlurReveal = ({ text, className = '', delay = 0 }) => {
  const words = text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: delay },
    }),
  };

  const child = {
    hidden: {
      opacity: 0,
      filter: 'blur(10px)',
      y: 20,
    },
    visible: {
      opacity: 1,
      filter: 'blur(0px)',
      y: 0,
      transition: {
        type: 'spring',
        damping: 15,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className={`flex flex-wrap ${className}`}
      style={{ display: 'inline-flex', flexWrap: 'wrap', gap: '0.25em' }}
    >
      {words.map((word, index) => (
        <motion.span key={index} variants={child} style={{ display: 'inline-block' }}>
          {word}
        </motion.span>
      ))}
    </motion.div>
  );
};

export const TextReveal = ({ children, className = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ==========================================
// 6. MAGNETIC BUTTONS
// ==========================================
export const Magnetic = ({ children, range = 50 }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

    if (distance < range) {
      // Pull towards cursor
      setPosition({ x: distanceX * 0.45, y: distanceY * 0.45 });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      style={{ display: 'inline-block' }}
    >
      {children}
    </motion.div>
  );
};

// ==========================================
// 7. ANIMATED BORDER CARDS
// ==========================================
export const AnimatedBorderCard = ({ children, color = '#ff1e27', className = '', onClick }) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`relative rounded-xl overflow-hidden bg-[#0d0e12] border border-transparent p-[1.5px] transition-all duration-300 ${className}`}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(150px circle at ${mousePos.x}px ${mousePos.y}px, ${color}, transparent 80%)`,
        }}
      />
      <div className="relative z-10 w-full h-full rounded-xl bg-[#090a0d] p-6 text-white">
        {children}
      </div>
    </div>
  );
};

// ==========================================
// 8. INFINITE MARQUEE
// ==========================================
export const InfiniteMarquee = ({ items, speed = 25, reverse = false, className = '' }) => {
  return (
    <div className={`marquee-container ${className}`}>
      <div className={`marquee-content ${reverse ? 'reverse' : ''}`} style={{ animationDuration: `${speed}s` }}>
        {items.map((item, idx) => (
          <div key={idx} className="inline-flex items-center mx-8">
            {item}
          </div>
        ))}
        {/* Duplicate for infinite effect */}
        {items.map((item, idx) => (
          <div key={`dup-${idx}`} className="inline-flex items-center mx-8">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 9. SHINY TEXT / GLOW TEXT
// ==========================================
export const ShinyText = ({ children, className = '' }) => {
  return <span className={`shiny-text font-bold ${className}`}>{children}</span>;
};

export const AnimatedGradientText = ({ children, className = '', colors = ['#ff1e27', '#bd00ff', '#00f0ff'] }) => {
  return (
    <span
      className={`font-black ${className}`}
      style={{
        backgroundImage: `linear-gradient(to right, ${colors.join(', ')})`,
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        animation: 'shiny 5s linear infinite',
      }}
    >
      {children}
    </span>
  );
};

// ==========================================
// 10. SCROLL VELOCITY EFFECTS
// ==========================================
export const ScrollVelocity = ({ children, baseSpeed = 5, className = '' }) => {
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 80, damping: 20 });
  
  // Transform scroll position into offset rate
  const xTranslation = useTransform(smoothY, [0, 5000], [0, -1000 * baseSpeed]);

  return (
    <div className={`overflow-hidden w-full flex whitespace-nowrap ${className}`}>
      <motion.div style={{ x: xTranslation }} className="flex">
        <div className="flex text-8xl font-black uppercase text-transparent stroke-text tracking-widest opacity-[0.05] whitespace-nowrap">
          {Array(10).fill(children).map((child, idx) => (
            <span key={idx} className="mr-12" style={{ WebkitTextStroke: '2px #ffffff' }}>
              {child}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

// ==========================================
// 11. HOVER DISTORTION / 3D PERSPECTIVE TILT
// ==========================================
export const HoverTilt = ({ children, className = '' }) => {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(0);
  const [glowY, setGlowY] = useState(0);
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Relative position normalized to [-0.5, 0.5]
    const relativeX = (x / rect.width) - 0.5;
    const relativeY = (y / rect.height) - 0.5;

    // Set rotation limit (e.g. 15 degrees max)
    setRotateX(-relativeY * 20);
    setRotateY(relativeX * 20);

    // Glow position
    setGlowX(x);
    setGlowY(y);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX,
        rotateY,
        transformPerspective: 800,
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className={`relative rounded-xl overflow-hidden ${className}`}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="relative h-full w-full z-10" style={{ transform: 'translateZ(10px)' }}>
        {children}
      </div>
      
      {/* Dynamic reflective gloss overlay */}
      {hovered && (
        <div
          className="absolute inset-0 pointer-events-none z-20 mix-blend-overlay transition-opacity duration-300"
          style={{
            background: `radial-gradient(150px circle at ${glowX}px ${glowY}px, rgba(255, 255, 255, 0.25), transparent 70%)`,
          }}
        />
      )}
    </motion.div>
  );
};

// ==========================================
// 12. FLOATING ELEMENTS
// ==========================================
export const Floating = ({ children, delay = 0, duration = 4, yOffset = 15, className = '' }) => {
  return (
    <motion.div
      animate={{
        y: [0, -yOffset, 0],
      }}
      transition={{
        duration,
        repeat: Infinity,
        repeatType: 'reverse',
        ease: 'easeInOut',
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ==========================================
// 13. ANIMATED BEAM CONNECTIONS & SVG TRACK PATH
// ==========================================
export const AnimatedBeam = ({ path, color = '#ff1e27', duration = 3, className = '' }) => {
  return (
    <svg className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}>
      {/* Background track line */}
      <path
        d={path}
        fill="none"
        stroke="rgba(255, 255, 255, 0.05)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Animated glowing beam pulse */}
      <motion.path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        initial={{ strokeDasharray: '0 1', strokeDashoffset: 0 }}
        animate={{
          strokeDasharray: ['20 120', '40 100', '20 120'],
          strokeDashoffset: [0, -300],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          filter: `drop-shadow(0 0 6px ${color})`,
        }}
      />
    </svg>
  );
};

// ==========================================
// 14. ANIMATED TESTIMONIALS (Stack slider)
// ==========================================
export const AnimatedTestimonials = ({ testimonials }) => {
  const [index, setIndex] = useState(0);

  const nextTestimonial = () => {
    setIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center">
      <div className="h-[280px] w-full flex items-center justify-center relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 100, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -100, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 glass-panel-glow-red"
          >
            <div className="text-glow-red text-6xl text-[#ff1e27] font-black leading-none mb-4">“</div>
            <p className="text-xl md:text-2xl font-light text-white max-w-2xl italic mb-6">
              {testimonials[index].quote}
            </p>
            <div className="font-display font-semibold tracking-wider text-[#ff1e27]">
              {testimonials[index].name}
            </div>
            <div className="text-sm text-glow-cyan text-[#00f0ff] uppercase tracking-widest mt-1">
              {testimonials[index].title}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex gap-4 mt-8 z-10">
        <Magnetic>
          <button
            onClick={prevTestimonial}
            className="w-12 h-12 rounded-full border border-white/20 bg-black/50 text-white flex items-center justify-center hover:border-[#ff1e27] hover:text-[#ff1e27] transition-all"
          >
            ←
          </button>
        </Magnetic>
        <Magnetic>
          <button
            onClick={nextTestimonial}
            className="w-12 h-12 rounded-full border border-white/20 bg-black/50 text-white flex items-center justify-center hover:border-[#ff1e27] hover:text-[#ff1e27] transition-all"
          >
            →
          </button>
        </Magnetic>
      </div>
    </div>
  );
};

// ==========================================
// 15. MOTION CARD STACK
// ==========================================
export const MotionCardStack = ({ cards }) => {
  return (
    <div className="relative flex items-center justify-center h-[400px] w-full max-w-md mx-auto">
      {cards.map((card, i) => {
        const rotate = (i - Math.floor(cards.length / 2)) * 6;
        const translateY = Math.abs(i - Math.floor(cards.length / 2)) * 8;

        return (
          <motion.div
            key={i}
            className="absolute w-[280px] h-[360px] rounded-2xl glass-panel-glow-red p-6 flex flex-col justify-between"
            style={{
              originX: 0.5,
              originY: 0.9,
              zIndex: i,
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{
              opacity: 1,
              scale: 1,
              rotate: rotate,
              y: translateY,
            }}
            whileHover={{
              scale: 1.05,
              rotate: rotate * 0.5,
              y: translateY - 20,
              zIndex: 10,
              boxShadow: '0 10px 40px rgba(255, 30, 39, 0.3)',
            }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          >
            <div className="flex justify-between items-start">
              <span className="text-[#ff1e27] font-display text-sm tracking-widest font-black uppercase">
                {card.tag}
              </span>
              <span className="text-white/30 text-xs font-mono">{card.number}</span>
            </div>
            <div className="my-auto">
              <h3 className="text-2xl font-black text-white leading-tight mb-2 uppercase">
                {card.title}
              </h3>
              <p className="text-sm text-[#9ea3ae]">{card.description}</p>
            </div>
            <div className="flex items-center justify-between text-xs text-white/50 pt-4 border-t border-white/10">
              <span>{card.footerLeft}</span>
              <span className="text-[#00f0ff]">{card.footerRight}</span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

// ==========================================
// 16. TYPEWRITER / GLITCHY COUNTER
// ==========================================
export const TypewriterText = ({ text, delay = 0, speed = 0.05 }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let timeoutId;
    let index = 0;
    
    const startTimeout = setTimeout(() => {
      const type = () => {
        if (index < text.length) {
          setDisplayedText((prev) => prev + text.charAt(index));
          index++;
          timeoutId = setTimeout(type, speed * 1000);
        }
      };
      type();
    }, delay * 1000);

    return () => {
      clearTimeout(startTimeout);
      clearTimeout(timeoutId);
    };
  }, [text, delay, speed]);

  return <span className="font-mono">{displayedText}</span>;
};
