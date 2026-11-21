import { useEffect } from 'react';
import Footer from './components/layout/Footer';
import Header from './components/layout/Header';
import Hero from './components/layout/Hero';
import SaaSGrid from './components/layout/SaaSGrid';
import GradientASCII from './components/ui/GradientASCII';
import { initAudioSystem } from './components/ui/sfx';

const SENS_LABS_ASCII_PALETTE = ['#3f3f46', '#71717a', '#52525b', '#27272a', '#09090b'];

function App() {
  useEffect(() => initAudioSystem(), []);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip text-ice">
      <GradientASCII colors={SENS_LABS_ASCII_PALETTE} shape="horizon" />

      <Header />
      <main>
        <Hero />
        <SaaSGrid />
      </main>
      <Footer />
    </div>
  );
}

export default App;
