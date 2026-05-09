import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-paper text-ink pt-32 pb-12 border-t border-ink/5">
      <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 md:grid-cols-[1.5fr_1fr_1fr_1fr] gap-20">
        <div className="space-y-8">
          <h2 className="text-3xl font-serif font-bold tracking-tighter uppercase italic">Royal Enfield</h2>
          <p className="text-ink opacity-50 text-sm leading-relaxed max-w-xs">
            The oldest motorcycle brand in continuous production. Since 1901, we have been crafting motorcycles that celebrate the pure motorcycling experience.
          </p>
          <div className="flex space-x-6">
            <Instagram size={18} className="hover:text-brand-red transition-colors cursor-pointer opacity-60 hover:opacity-100" />
            <Facebook size={18} className="hover:text-brand-red transition-colors cursor-pointer opacity-60 hover:opacity-100" />
            <Twitter size={18} className="hover:text-brand-red transition-colors cursor-pointer opacity-60 hover:opacity-100" />
            <Youtube size={18} className="hover:text-brand-red transition-colors cursor-pointer opacity-60 hover:opacity-100" />
          </div>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-10 opacity-30">Collection</h3>
          <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest">
            {['The Shotgun 650', 'Himalayan 450', 'Interceptor 650', 'Classic 350', 'Super Meteor'].map(bike => (
              <li key={bike} className="hover:text-brand-red transition-colors cursor-pointer">{bike}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-10 opacity-30">Care</h3>
          <ul className="space-y-4 text-[11px] font-bold uppercase tracking-widest">
            <li className="flex items-center space-x-2">Locate Store</li>
            <li className="flex items-center space-x-2">Owner's Manual</li>
            <li className="flex items-center space-x-2">Technical Support</li>
            <li className="flex items-center space-x-2">Warranty</li>
          </ul>
        </div>

        <div>
          <h3 className="text-[10px] uppercase tracking-[0.4em] font-bold mb-10 opacity-30">Digest</h3>
          <p className="text-ink opacity-40 text-xs mb-6">Receive the latest dispatches from the road.</p>
          <div className="flex border-b border-ink/10 py-3 group focus-within:border-brand-red transition-colors">
            <input 
              type="email" 
              placeholder="Your email" 
              className="bg-transparent border-none outline-none text-[11px] w-full font-bold uppercase"
            />
            <button className="text-[10px] uppercase font-bold text-ink/40 group-focus-within:text-brand-red tracking-widest">Join</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-12 mt-32 pt-12 border-t border-ink/5 flex flex-col md:row items-center justify-between space-y-6 md:space-y-0 text-[9px] uppercase tracking-[0.3em] font-bold opacity-30">
        <p>
          © {new Date().getFullYear()} Royal Enfield. Pure Motorcycling Since 1901.
        </p>
        <div className="flex space-x-12">
          <span className="hover:text-brand-red cursor-pointer transition-colors">Privacy</span>
          <span className="hover:text-brand-red cursor-pointer transition-colors">Legal</span>
          <span className="hover:text-brand-red cursor-pointer transition-colors">Security</span>
        </div>
      </div>
    </footer>
  );
}
