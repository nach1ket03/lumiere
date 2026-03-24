"use client";

import { useEffect, useRef } from "react";
import VanillaTilt from "vanilla-tilt";

const stylists = [
  {
    name: "Aurélie Dubois",
    specialty: "Master Colorist",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Jean-Paul Renard",
    specialty: "Precision Cuts",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "Céline Laurent",
    specialty: "Bridal & Editorial",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
  },
];

const StylistCard = ({ stylist }: { stylist: typeof stylists[0] }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      VanillaTilt.init(cardRef.current, {
        max: 15,
        speed: 400,
        glare: true,
        "max-glare": 0.2,
      });
    }
  }, []);

  return (
    <div ref={cardRef} className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden cursor-pointer group shadow-xl">
      <img src={stylist.image} alt={stylist.name} className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent flex flex-col justify-end p-8">
        <h3 className="text-3xl font-display text-cream mb-1">{stylist.name}</h3>
        <p className="text-gold tracking-widest uppercase text-xs font-bold">{stylist.specialty}</p>
      </div>
    </div>
  );
};

export default function Stylists() {
  return (
    <section id="stylists" className="w-full bg-cream py-16 md:py-32 px-6 md:px-16 z-20 relative text-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-16 gap-6">
          <div>
            <span className="uppercase tracking-[0.3em] text-xs font-bold text-gold mb-4 block">The Artisans</span>
            <h2 className="text-4xl md:text-6xl font-display leading-tight">Masters of<br/><span className="italic text-charcoal/70">their craft</span></h2>
          </div>
          <p className="max-w-md text-charcoal/70 font-light text-base md:text-lg">
            Our internationally trained stylists bring unparalleled expertise and a visionary approach to every client session.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stylists.map((stylist, index) => (
            <StylistCard key={index} stylist={stylist} />
          ))}
        </div>
      </div>
    </section>
  );
}
