import React, { useEffect, useRef, useState } from 'react';

export default function PixelTrail() {
  const canvasRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    // Custom cursor class removed for native cursor visibility

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const maxParticles = 40;

    class Spark {
      constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 3 + 1.5;
        this.speedX = (Math.random() - 0.5) * 3;
        this.speedY = (Math.random() - 0.5) * 3;
        this.opacity = 1.0;
        this.fade = Math.random() * 0.04 + 0.02;
        // Racing colors: red, yellow, orange
        const colorPalette = ['#ff1e27', '#ffb800', '#d4ff00', '#00f0ff'];
        this.color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= this.fade;
      }

      draw() {
        ctx.save();
        ctx.globalAlpha = this.opacity;
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;
        
        // Render sparks as tiny square embers (cyberpunk racing feel)
        ctx.fillRect(this.x - this.size / 2, this.y - this.size / 2, this.size, this.size);
        ctx.restore();
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Filter and update/draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        if (p.opacity <= 0) {
          particles.splice(i, 1);
        } else {
          p.draw();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleMouseMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY });
      setIsVisible(true);

      // Add sparks when moving
      if (particles.length < maxParticles && Math.random() < 0.4) {
        particles.push(new Spark(e.clientX, e.clientY));
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    // Check if user is hovering interactive elements
    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.getAttribute('role') === 'button'
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('resize', handleResize);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Spark Trail Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-[9999]"
        style={{ mixBlendMode: 'screen' }}
      />

      {/* Cyber Steering Racing Cursor */}
      <div
        className="fixed pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out hidden md:block"
        style={{
          left: coords.x,
          top: coords.y,
          transform: `translate(-50%, -50%) scale(${isHovering ? 1.4 : 1})`,
        }}
      >
        {/* Core Dot */}
        <div
          className="w-1.5 h-1.5 rounded-full transition-all duration-300"
          style={{
            backgroundColor: isHovering ? '#00f0ff' : '#ff1e27',
            boxShadow: isHovering ? '0 0 10px #00f0ff' : '0 0 10px #ff1e27',
          }}
        />

        {/* Speedometer Ring */}
        <div
          className="absolute inset-0 -m-3 w-6 h-6 rounded-full border border-white/20 transition-all duration-300"
          style={{
            borderColor: isHovering ? 'rgba(0, 240, 255, 0.4)' : 'rgba(255, 30, 39, 0.4)',
            borderTopColor: isHovering ? '#00f0ff' : '#ff1e27',
            transform: isHovering ? 'rotate(180deg)' : 'rotate(45deg)',
          }}
        />

        {/* Tiny Crosshair Lines */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-[1px] bg-white/10"
          style={{ display: isHovering ? 'block' : 'none' }}
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-8 w-[1px] bg-white/10"
          style={{ display: isHovering ? 'block' : 'none' }}
        />
      </div>
    </>
  );
}
