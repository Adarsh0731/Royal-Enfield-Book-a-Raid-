import { motion } from 'motion/react';
import { accessories } from '../data/content';
import { ShoppingBag, ArrowRight } from 'lucide-react';

export default function Accessories() {
  return (
    <section id="accessories" className="py-32 bg-ink text-paper overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-24 items-start">
          <div className="space-y-16">
            <div className="space-y-8">
              <span className="text-brand-red font-bold uppercase tracking-[0.5em] text-[9px]">GMA Catalog</span>
              <h2 className="text-8xl font-serif italic tracking-tighter leading-[0.85]">
                Crafted for <br />
                the Journey
              </h2>
              <p className="text-paper opacity-50 text-lg font-light leading-relaxed max-w-md">
                From protective apparel to genuine motorcycle accessories, gear up for your next adventure with authenticity.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-paper/10 pt-12">
              {['Riding Gear', 'Apparel', 'Luggage', 'Protection'].map(item => (
                <div key={item} className="flex items-center justify-between py-6 border-b border-paper/10 group cursor-pointer">
                  <span className="text-[11px] font-bold uppercase tracking-widest">{item}</span>
                  <ArrowRight size={16} className="opacity-20 group-hover:opacity-100 group-hover:translate-x-1 group-hover:text-brand-red transition-all" />
                </div>
              ))}
            </div>

            <button className="editorial-pill border-paper hover:bg-paper hover:text-ink px-12 py-5">
              Visit Online Store
            </button>
          </div>

          <div className="relative pt-20 lg:pt-0">
            <div className="grid grid-cols-1 gap-12">
              {accessories.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: index * 0.2 }}
                  className="group relative"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-sm bg-neutral-800">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-all duration-1000 grayscale group-hover:grayscale-0 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="pt-6 flex justify-between items-start">
                    <div>
                      <p className="font-serif italic text-2xl text-paper mb-1">{item.name}</p>
                      <p className="text-[9px] text-paper opacity-40 uppercase tracking-widest">{item.category}</p>
                    </div>
                    <span className="text-[11px] font-bold text-brand-red">{item.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
