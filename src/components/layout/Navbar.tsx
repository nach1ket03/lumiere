"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Services", href: "#services" },
  { name: "Story", href: "#about" },
  { name: "Gallery", href: "#gallery" },
  { name: "Stylists", href: "#stylists" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled ? "bg-charcoal/80 backdrop-blur-md py-4 shadow-lg shadow-black/50" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-display font-bold text-cream tracking-widest magnetic">
          LUMIÈRE
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 items-center text-sm font-medium tracking-wide">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-cream/80 hover:text-gold transition-colors duration-300 relative group magnetic"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          <a
            href="#booking"
            className="px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-charcoal transition-all duration-300 magnetic uppercase text-xs tracking-widest"
          >
            Book Session
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-cream z-50 magnetic relative"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ type: "tween", ease: "easeInOut", duration: 0.5 }}
            className="fixed inset-0 z-30 bg-charcoal/95 backdrop-blur-xl flex flex-col items-center justify-center gap-8"
          >
            {links.map((link, i) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 + i * 0.1 }}
                className="text-4xl font-display font-medium text-cream hover:text-gold transition-colors"
              >
                {link.name}
              </motion.a>
            ))}
            <motion.a
               href="#booking"
               onClick={() => setMobileMenuOpen(false)}
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ delay: 0.6 }}
               className="mt-8 px-8 py-3 bg-gold text-charcoal font-bold tracking-widest uppercase text-sm magnetic"
            >
              Book Session
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
