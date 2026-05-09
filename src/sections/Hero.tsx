import { motion } from 'motion/react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-paper">
      {/* Background with subtle refined overlay */}
      <div className="absolute inset-0 z-0">
        <video 
          className="w-full h-full object-cover opacity-80 scale-105 grayscale"
          autoPlay 
          loop 
          muted 
          playsInline
        >
          <source src="https://player.vimeo.com/external/494252666.sd.mp4?s=72fa1361c379a1f5164f9c5d1e2e1a3b1156687a&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-paper via-paper/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-12 w-full grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-20">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-12"
        >
          <div className="space-y-6">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              transition={{ delay: 0.3 }}
              className="text-ink text-[10px] uppercase tracking-[0.5em] block font-bold"
            >
              ESTABLISHED 1901 — REDDITCH
            </motion.span>
            <h1 className="text-8xl md:text-[8rem] lg:text-[10rem] font-serif italic text-ink leading-[0.8] tracking-tighter">
              The <br />
              <span className="not-italic text-brand-red">Shotgun</span>
              <span className="not-italic ml-4 text-7xl md:text-[6rem]">650</span>
            </h1>
          </div>
          
          <p className="text-ink text-lg md:text-xl font-light leading-relaxed max-w-md opacity-70">
            A custom-inspired roadster that breaks the mold. Built on the 650 Twin platform, it's a motorcycle designed to be a canvas for self-expression.
          </p>

          <div className="flex items-center gap-12">
            <button className="editorial-pill px-10 py-4 text-xs">
              Configure Now
            </button>
            <div className="flex gap-8 items-center border-l border-ink/10 pl-12">
              <div className="flex flex-col">
                <span className="text-[10px] uppercase opacity-40 mb-1 tracking-tighter">Power</span>
                <span className="font-semibold text-xs">47 BHP</span>
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase opacity-40 mb-1 tracking-tighter">Torque</span>
                <span className="font-semibold text-xs">52.3 NM</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Vertical Side Element */}
        <aside className="hidden lg:flex flex-col items-center justify-center py-12 border-l border-ink/5">
          <div className="vertical-label uppercase text-[10px] tracking-[0.4em] font-light opacity-30 whitespace-nowrap">
            PURE MOTORCYCLING — SINCE 1901
          </div>
        </aside>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-12 flex items-center space-x-4"
      >
        <div className="w-8 h-px bg-ink/20" />
        <span className="text-[9px] text-zinc-400 uppercase tracking-[0.3em] font-bold">Scroll Down</span>
      </motion.div>
    </section>
  );
}
