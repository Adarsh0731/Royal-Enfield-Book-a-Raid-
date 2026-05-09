import Navbar from './layout/Navbar';
import Hero from './sections/Hero';
import Models from './sections/Models';
import Accessories from './sections/Accessories';
import ServiceNetwork from './sections/ServiceNetwork';
import Heritage from './sections/Heritage';
import Footer from './layout/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-red-600 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Models />
        <Accessories />
        <ServiceNetwork />
        <Heritage />
      </main>
      <Footer />
    </div>
  );
}
