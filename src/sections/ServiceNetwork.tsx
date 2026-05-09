import { motion } from 'motion/react';
import { MapPin, Search, Navigation, ShieldCheck, Clock, LifeBuoy, ArrowRight } from 'lucide-react';

export default function ServiceNetwork() {
  const benefits = [
    { 
      title: 'Expert Technicians', 
      desc: 'Trained by Royal Enfield to handle every nut and bolt with factory precision.' 
    },
    { 
      title: 'Fast Service', 
      desc: 'Express maintenance bays to get you back on the road in no time.' 
    },
    { 
      title: '24/7 Roadside', 
      desc: 'Comprehensive support across the country, because adventures can happen anywhere.' 
    }
  ];

  return (
    <section id="service" className="py-32 bg-paper relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-12">
        <div className="flex flex-col lg:flex-row gap-24 items-center">
          <div className="lg:w-1/2 space-y-12">
            <div className="space-y-6">
              <span className="text-brand-red font-bold uppercase tracking-[0.4em] text-[9px]">Service & Care</span>
              <h2 className="text-7xl font-serif italic tracking-tighter leading-none text-ink">Peace <br /> of Mind</h2>
              <p className="text-ink opacity-60 max-w-md text-lg font-light leading-relaxed">
                Our global network of service centers is dedicated to maintaining the soul of your machine.
              </p>
            </div>

            <div className="space-y-8 border-t border-ink/5 pt-12">
              {benefits.map((benefit, index) => (
                <motion.div 
                  key={benefit.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <h4 className="text-[11px] font-bold uppercase tracking-widest mb-2 flex items-center gap-4">
                    <span className="w-8 h-px bg-brand-red" />
                    {benefit.title}
                  </h4>
                  <p className="text-ink opacity-40 font-light text-sm pl-12">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:w-1/2 bg-ink p-16 text-paper space-y-12 shadow-2xl relative"
          >
            <div className="space-y-6">
              <h3 className="text-4xl font-serif italic">Locate Us</h3>
              <p className="text-paper opacity-50 font-light text-sm">Find authorized workshops and showroom touchpoints worldwide.</p>
              
              <div className="flex bg-paper/5 rounded-none p-2 items-center border-b border-paper/20 focus-within:border-paper transition-colors py-4">
                <Search size={18} className="text-paper/30" />
                <input 
                  type="text" 
                  placeholder="Enter City or Postcode" 
                  className="bg-transparent border-none outline-none text-sm px-4 w-full text-paper placeholder-paper/20"
                />
                <button className="text-paper opacity-30 hover:opacity-100 transition-opacity">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-12 pt-12 border-t border-paper/10">
              <div className="space-y-2">
                <p className="text-5xl font-serif italic text-brand-red">2,500+</p>
                <p className="text-[9px] uppercase font-bold tracking-[0.3em] text-paper opacity-30">Global Stores</p>
              </div>
              <div className="space-y-2">
                <p className="text-5xl font-serif italic text-brand-red">15m+</p>
                <p className="text-[9px] uppercase font-bold tracking-[0.3em] text-paper opacity-30">Happy Riders</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
