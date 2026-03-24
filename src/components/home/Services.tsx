"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Make sure to register plugin conditionally or inside useEffect if Next.js hydration complains, 
// but usually at root is fine for Client Components.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    id: 1,
    title: "Signature Haircut",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=800&auto=format&fit=crop",
    price: "$120",
    description: "Tailored precision cut accompanied by a relaxing scalp massage and styling.",
  },
  {
    id: 2,
    title: "Balayage & Color",
    category: "Hair",
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop",
    price: "$250+",
    description: "Custom hand-painted highlights for a natural, sun-kissed dimension.",
  },
  {
    id: 3,
    title: "Radiance Facial",
    category: "Spa",
    image: "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=800&auto=format&fit=crop",
    price: "$180",
    description: "Deep cleansing and hydration using premium Parisian skincare serums.",
  },
  {
    id: 4,
    title: "Luxury Manicure",
    category: "Nails",
    image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=800&auto=format&fit=crop",
    price: "$85",
    description: "Immaculate nail care, cuticle treatment, and lasting gel finish.",
  },
  {
    id: 5,
    title: "Bridal Styling",
    category: "Events",
    image: "https://images.unsplash.com/photo-1512496015851-a1dc8f41cd41?q=80&w=800&auto=format&fit=crop",
    price: "$300+",
    description: "Complete hair and makeup trial and day-of perfection for your special day.",
  },
];

const ServiceCard = ({ service }: { service: typeof services[0] }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="relative w-[85vw] md:w-[380px] h-[50vh] md:h-[520px] max-h-[500px] md:max-h-none shrink-0 magnetic cursor-pointer group"
      style={{ perspective: "1000px" }}
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="w-full h-full relative"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.3 }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Front */}
        <div 
          className="absolute inset-0 rounded-2xl overflow-hidden border border-white/5 bg-white/5 backdrop-blur-md shadow-2xl"
          style={{ backfaceVisibility: "hidden" }}
        >
          <img 
            src={service.image} 
            alt={service.title} 
            className="w-full h-2/3 object-cover opacity-70 group-hover:opacity-100 transition-opacity duration-700 grayscale-[0.3] group-hover:grayscale-0" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent h-full w-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 p-8 w-full">
            <span className="text-gold text-[10px] sm:text-xs tracking-[0.2em] uppercase mb-2 block">{service.category}</span>
            <h3 className="text-xl sm:text-3xl font-display text-cream">{service.title}</h3>
          </div>
        </div>

        {/* Back */}
        <div 
          className="absolute inset-0 rounded-2xl border border-gold/20 bg-charcoal/95 backdrop-blur-xl p-6 md:p-8 flex flex-col items-center justify-center text-center shadow-2xl"
          style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
        >
          <h3 className="text-2xl md:text-3xl font-display text-gold mb-2 md:mb-4 italic">{service.title}</h3>
          <p className="text-cream/70 font-light leading-relaxed mb-6 md:mb-8 text-xs md:text-sm">{service.description}</p>
          <p className="text-2xl md:text-3xl font-display text-cream mb-6 md:mb-8 font-light">{service.price}</p>
          <a href="#booking" className="px-6 md:px-8 py-2 md:py-3 bg-gold text-charcoal font-bold tracking-widest uppercase text-xs transition-colors hover:bg-cream">
            Select
          </a>
        </div>
      </motion.div>
    </div>
  );
};

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;

      const getScrollAmount = () => {
        const trackWidth = track.scrollWidth;
        const windowWidth = window.innerWidth;
        // Scroll horizontally enough to see the last item
        return -(trackWidth - windowWidth + 100); 
      };

      const tween = gsap.to(track, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${track.scrollWidth}`, // Scroll duration equals width of track
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
        }
      });

      return () => {
        tween.kill(); // cleanup
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="services" className="relative h-screen bg-charcoal flex items-center overflow-hidden z-20">
      <div className="absolute top-24 md:top-20 left-6 md:left-20 z-10 pointer-events-none">
        <h2 className="text-4xl md:text-7xl font-display font-light text-cream/10">The Art of</h2>
        <h3 className="text-3xl md:text-6xl font-display text-gold italic translate-x-4 md:translate-x-8 -translate-y-2 md:-translate-y-4">Refinement</h3>
      </div>
      
      <div 
        ref={trackRef} 
        className="flex gap-6 md:gap-16 px-6 md:px-[20vw] w-max items-center h-full pt-16 md:pt-20"
      >
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
