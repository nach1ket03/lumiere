"use client";

import { motion } from "framer-motion";

const testimonials = [
  "A truly transformative experience.",
  "The pinnacle of Parisian luxury styling.",
  "My hair has never looked so vibrant.",
  "An oasis of refinement in the city.",
  "Exquisite attention to every single detail.",
  "Unparalleled mastery and artistry.",
];

export default function Testimonials() {
  return (
    <section className="w-full bg-gold text-charcoal py-24 overflow-hidden z-20 relative border-y border-gold/50">
      <div className="flex w-[200vw] sm:w-max">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
          className="flex gap-16 whitespace-nowrap px-8"
        >
          {[...testimonials, ...testimonials, ...testimonials].map((text, i) => (
            <span 
              key={i} 
              className={`text-5xl md:text-7xl font-display ${i % 2 === 0 ? "font-light" : "font-bold italic"}`}
            >
              • {text}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
