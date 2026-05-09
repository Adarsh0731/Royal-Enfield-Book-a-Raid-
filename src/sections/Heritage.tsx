import { motion } from 'motion/react';

export default function Heritage() {
  return (
    <section className="py-40 bg-zinc-950 text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-20 grayscale pointer-events-none">
        <img 
          src="https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?auto=format&fit=crop&q=80&w=2000" 
          alt="Vintage bike" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
          className="space-y-12"
        >
          <span className="text-red-600 font-bold uppercase tracking-[0.6em] text-xs">Since 1901</span>
          
          <h2 className="text-8xl md:text-[12rem] font-serif italic tracking-tighter leading-none opacity-80">
            Heritage <br />
            <span className="text-zinc-600">&</span> Soul
          </h2>
          
          <div className="max-w-2xl mx-auto space-y-8">
            <p className="text-xl md:text-2xl font-light italic text-zinc-300 leading-relaxed">
              "The oldest motorcycle brand in continuous production. We don't just build machines; we preserve a way of life."
            </p>
            
            <div className="w-20 h-px bg-red-600 mx-auto" />
            
            <p className="text-xs uppercase tracking-[0.4em] font-bold text-zinc-500">
              Redditch • Chennai • The World
            </p>
          </div>
        </motion.div>
      </div>
      
      {/* Decorative vertical lines */}
      <div className="absolute left-1/4 top-0 w-px h-full bg-white/5" />
      <div className="absolute right-1/4 top-0 w-px h-full bg-white/5" />
    </section>
  );
}
