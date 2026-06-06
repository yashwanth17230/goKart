import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, Eye, Image as ImageIcon } from 'lucide-react';
import HeroBanner from '../components/HeroBanner';
import { HoverTilt, InfiniteMarquee, BlurReveal, AnimatedGrid } from '../components/ReactBits';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);

  // Gallery items using our high resolution generated images plus beautiful themed color blocks
  const galleryImages = [
    { id: 1, title: 'Track Action — Hairpin', category: 'On Track', url: '/images/lakeview_track_action.png' },
    { id: 2, title: 'Driver Close-Up', category: 'Go-Kart', url: '/images/gokart_driver_closeup.png' },
    { id: 3, title: 'Aerial Circuit View', category: 'Drone Shot', url: '/images/lakeview_aerial_drone.png' },
    { id: 4, title: 'Post-Session Smiles', category: 'Group Fun', url: '/images/gokart_friends_fun.png' },
    { id: 5, title: 'Lakeside Straight', category: 'On Track', url: '/images/lakeview_track_action.png' },
    { id: 6, title: 'Night Session', category: 'Night Karting', url: '/images/gokart_driver_closeup.png' },
  ];

  const marqueeImages1 = [
    '/images/lakeview_track_action.png',
    '/images/gokart_driver_closeup.png',
    '/images/lakeview_aerial_drone.png',
    '/images/gokart_friends_fun.png',
  ];

  const marqueeImages2 = [
    '/images/gokart_friends_fun.png',
    '/images/lakeview_aerial_drone.png',
    '/images/lakeview_track_action.png',
    '/images/gokart_driver_closeup.png',
  ];

  return (
    <div className="w-full min-h-screen bg-[#050608] pb-24">
      {/* 1. HERO BANNER WITH FLYING COLLAGE BACKDROP */}
      <div className="relative min-h-[50vh] w-full flex items-center justify-center overflow-hidden bg-black">
        {/* Flying collage background preview */}
        <div className="absolute inset-0 grid grid-cols-4 gap-4 opacity-20 pointer-events-none select-none p-4">
          {[
            { y: -100, x: -100, img: '/images/gokart_racing.png' },
            { y: -150, x: 100, img: '/images/kart_close_up.png' },
            { y: 150, x: -100, img: '/images/night_racing.png' },
            { y: 100, x: 100, img: '/images/aerial_track.png' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: item.y, x: item.x, scale: 0.6 }}
              animate={{ opacity: 0.25, y: 0, x: 0, scale: 1.0 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full bg-cover bg-center rounded-xl"
              style={{ backgroundImage: `url(${item.img})` }}
            />
          ))}
        </div>

        <HeroBanner
          title="THE SPEED GALLERY"
          subtitle="KINETIC ACTION COLLAGE"
          bgImage="/images/gokart_racing.png"
          themeColor="#bd00ff"
          glowClass="text-glow-purple"
          heightClass="min-h-[50vh]"
        />
      </div>

      {/* 2. INFINITE MOVING GALLERY STRIPS */}
      <section className="py-16 bg-black/45 border-y border-white/5 overflow-hidden flex flex-col gap-6">
        {/* Row 1: Slide Left */}
        <InfiniteMarquee
          speed={30}
          items={marqueeImages1.map((imgUrl, index) => (
            <div key={index} className="w-[280px] h-[160px] rounded-xl overflow-hidden border border-white/10 group relative cursor-pointer" onClick={() => setSelectedImage(imgUrl)}>
              <img src={imgUrl} alt="Marquee Row 1" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Eye className="w-6 h-6 text-[#bd00ff]" />
              </div>
            </div>
          ))}
        />

        {/* Row 2: Slide Right */}
        <InfiniteMarquee
          speed={35}
          reverse={true}
          items={marqueeImages2.map((imgUrl, index) => (
            <div key={index} className="w-[280px] h-[160px] rounded-xl overflow-hidden border border-white/10 group relative cursor-pointer" onClick={() => setSelectedImage(imgUrl)}>
              <img src={imgUrl} alt="Marquee Row 2" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <Eye className="w-6 h-6 text-[#00f0ff]" />
              </div>
            </div>
          ))}
        />
      </section>

      {/* 3. MAIN GALLERY BENTO GRID (REDESIGNED) */}
      <AnimatedGrid className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[#bd00ff] font-display text-xs font-black uppercase tracking-widest mb-2 block">
              SHUTTER SECTOR
            </span>
            <h2 className="text-3xl md:text-5xl font-black uppercase tracking-wider text-white">
              GRID <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#bd00ff] to-[#00f0ff]">CLOSEUPS</span>
            </h2>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[300px]">
            {galleryImages.map((image, idx) => {
              // Create an interesting dynamic bento layout
              let spanClass = "col-span-1 row-span-1";
              if (idx === 0) spanClass = "md:col-span-2 md:row-span-2"; // Large hero image
              else if (idx === 3) spanClass = "md:col-span-2"; // Wide image
              else if (idx === 5) spanClass = "md:col-span-2"; // Wide image

              return (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.95, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  className={`relative overflow-hidden rounded-2xl group cursor-pointer border border-white/10 bg-[#090a0d] ${spanClass}`}
                  onClick={() => setSelectedImage(image.url)}
                >
                  <HoverTilt className="w-full h-full">
                    <img
                      src={image.url}
                      alt={image.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    />
                    
                    {/* Dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                    
                    {/* Info Overlay */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="text-[10px] md:text-xs font-mono text-[#00f0ff] uppercase tracking-widest mb-2 block drop-shadow-md">
                        {image.category}
                      </span>
                      <h3 className="text-xl md:text-3xl font-black text-white uppercase tracking-wider leading-none mb-4 drop-shadow-lg">
                        {image.title}
                      </h3>
                      
                      <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                        <div className="flex items-center gap-2 text-white/80 text-xs font-mono">
                          <Eye className="w-4 h-4 text-[#bd00ff]" /> VIEW HD
                        </div>
                        <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md text-white flex items-center justify-center hover:bg-[#00f0ff] hover:text-black transition-colors">
                          <Maximize2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </HoverTilt>
                </motion.div>
              );
            })}
          </div>
        </div>
      </AnimatedGrid>

      {/* 4. LIGHTBOX OVERLAY */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 bg-black/95 z-[999] flex items-center justify-center p-6 cursor-zoom-out"
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/5 border border-white/10 text-white flex items-center justify-center hover:border-white/30 transition-colors z-[1000]"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Lightbox Image Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 250, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl max-h-[85vh] rounded-xl overflow-hidden glass-panel-glow-purple p-2 cursor-default"
            >
              <img
                src={selectedImage}
                alt="Enlarged Telemetry Action"
                className="w-full max-h-[80vh] object-contain rounded-lg"
              />
              
              <div className="mt-3 flex justify-between items-center px-2 text-[10px] text-white/50 font-mono uppercase tracking-widest">
                <span className="flex items-center gap-1"><ImageIcon className="w-3.5 h-3.5 text-[#bd00ff]" /> HD GRAPHICS SECTOR</span>
                <span>TELEMETRY VERIFIED</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

