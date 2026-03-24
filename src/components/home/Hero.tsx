"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image / Video with Parallax (simplified as scale animation for now) */}
      <motion.div 
        className="absolute inset-0 z-0"
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <div className="absolute inset-0 bg-charcoal/50 z-10" /> {/* Dark overlay */}
        <img 
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=2574&auto=format&fit=crop" 
          alt="Luxury Salon Background"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        <div className="overflow-hidden mb-2">
          <motion.h1 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.33, 1, 0.68, 1] }}
            className="text-6xl md:text-8xl lg:text-9xl font-display font-light text-cream tracking-tighter"
          >
            LUMIÈRE
          </motion.h1>
        </div>
        
        <div className="overflow-hidden mb-10">
          <motion.p 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.7, ease: [0.33, 1, 0.68, 1] }}
            className="text-sm md:text-lg text-cream/80 max-w-xl mx-auto font-light tracking-[0.3em] uppercase"
          >
            A New Era of Parisian Elegance
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <a
            href="#booking"
            className="inline-block px-10 py-4 bg-gold text-charcoal font-bold tracking-widest uppercase text-xs sm:text-sm magnetic transition-transform hover:scale-105 hover:bg-cream hover:text-charcoal duration-300"
          >
            Book Your Session
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-cream/50">Scroll</span>
        <motion.div 
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gold/50"
        />
      </motion.div>
    </section>
  );
}
