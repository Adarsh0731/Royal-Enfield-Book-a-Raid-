import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { motorcycles } from '../data/content';
import { ArrowRight, Gauge, Zap, Wind } from 'lucide-react';

export default function Models() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Classic', 'Adventure', 'Twin', 'Cruiser'];
  
  const filteredBikes = filter === 'All' 
    ? motorcycles 
    : motorcycles.filter(bike => bike.category === filter);

  return (
    <section id="models" className="py-32 bg-paper border-y border-ink/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-20 border-b border-ink/5 pb-12">
          <div className="space-y-4">
            <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[9px]">Latest Models</span>
            <h2 className="text-7xl font-serif italic tracking-tighter text-ink leading-none">The Collection</h2>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {categories.map(cat => (
              <button 
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[10px] font-bold uppercase tracking-widest px-8 py-3 rounded-full transition-all border ${
                  filter === cat 
                    ? 'bg-ink text-paper border-ink' 
                    : 'bg-transparent text-ink/40 border-ink/10 hover:border-ink/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {filteredBikes.map((bike, index) => (
              <motion.div
                layout
                key={bike.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group flex flex-col bg-transparent overflow-hidden transition-all pb-8 border-b border-ink/5"
              >
                <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-zinc-200">
                  <img 
                    src={bike.image} 
                    alt={bike.name} 
                    className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-ink text-white px-3 py-1 text-[8px] font-bold uppercase tracking-[0.2em]">
                    {bike.category}
                  </div>
                </div>

                <div className="pt-8 space-y-6 flex-1 flex flex-col">
                  <div>
                    <h3 className="text-3xl font-serif italic mb-3 group-hover:text-brand-red transition-colors text-ink">{bike.name}</h3>
                    <p className="text-ink opacity-50 text-sm leading-relaxed font-light">
                      {bike.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-8 items-center border-t border-ink/5 pt-6">
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase opacity-40 tracking-tighter">Engine</p>
                      <p className="text-xs font-semibold text-ink">{bike.engine.split(' ')[0]}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase opacity-40 tracking-tighter">Power</p>
                      <p className="text-xs font-semibold text-ink">{bike.power.split(' ')[0]}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[10px] uppercase opacity-40 tracking-tighter">Torque</p>
                      <p className="text-xs font-semibold text-ink">{bike.torque.split(' ')[0]}</p>
                    </div>
                  </div>

                  <div className="mt-auto flex items-center justify-between pt-4">
                    <span className="text-[11px] font-bold text-ink uppercase tracking-widest">{bike.price}</span>
                    <button className="text-[10px] font-bold uppercase tracking-widest flex items-center space-x-2 group/btn">
                      <span>Explore</span>
                      <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
