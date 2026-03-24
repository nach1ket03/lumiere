export default function Footer() {
  return (
    <footer className="w-full bg-charcoal py-8 md:py-16 px-6 relative z-20">
      <div className="max-w-7xl mx-auto border-t border-white/10 pt-10 md:pt-16 flex flex-col md:flex-row justify-between items-center gap-6 md:gap-8">
        <h2 className="text-2xl md:text-3xl font-display tracking-widest text-cream magnetic cursor-pointer">LUMIÈRE</h2>
        <div className="flex gap-6 md:gap-8 text-cream/60 text-xs md:text-sm font-light uppercase tracking-widest">
          <a href="#" className="hover:text-gold transition-colors magnetic">Instagram</a>
          <a href="#" className="hover:text-gold transition-colors magnetic">TikTok</a>
          <a href="#" className="hover:text-gold transition-colors magnetic">Pinterest</a>
        </div>
        <p className="text-[10px] md:text-xs text-cream/30 uppercase tracking-[0.2em]">&copy; 2026 Lumière Salon.</p>
      </div>
    </footer>
  );
}
