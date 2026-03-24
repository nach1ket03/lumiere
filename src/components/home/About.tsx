"use client";

import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section id="about" className="relative w-full bg-cream text-charcoal py-16 md:py-32 px-6 md:px-16 lg:px-32 overflow-hidden z-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-10 md:gap-16 lg:gap-32">
        {/* Left: Editorial Image */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full lg:w-1/2 relative h-[50vh] md:h-[80vh]"
        >
          <div className="absolute inset-0 bg-gold/20 -translate-x-4 translate-y-4" />
          <img 
            src="https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=1200&auto=format&fit=crop" 
            alt="Salon Interior" 
            className="w-full h-full object-cover relative z-10 grayscale-[0.2]"
          />
        </motion.div>

        {/* Right: Story Text */}
        <motion.div 
          className="w-full lg:w-1/2 flex flex-col justify-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.span variants={itemVariants} className="uppercase tracking-[0.3em] text-xs font-bold text-gold mb-6 block">
            Our Story
          </motion.span>
          <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl lg:text-6xl font-display mb-6 md:mb-8 leading-tight">
            Where Parisian Elegance Meets Modern Mastery.
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-charcoal/70 font-light mb-6 leading-relaxed">
            Founded on the principles of haute couture hair design, LUMIÈRE introduces a radically sophisticated approach to personal care. We blend time-honored techniques with forward-thinking aesthetics.
          </motion.p>
          <motion.p variants={itemVariants} className="text-lg text-charcoal/70 font-light mb-12 leading-relaxed">
            Every session is an intimate collaboration. We don't just transform your look; we elevate your entire aura. Step into our sanctuary and experience the zenith of luxury.
          </motion.p>
          <motion.div variants={itemVariants}>
             <a href="#stylists" className="inline-block border-b border-charcoal pb-1 text-sm uppercase tracking-widest font-bold magnetic hover:text-gold hover:border-gold transition-colors">
               Meet the Artisans
             </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
