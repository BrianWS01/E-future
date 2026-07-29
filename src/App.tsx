import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import TechStats from './components/TechStats';
import BusinessModels from './components/BusinessModels';
import ElectricalInstallations from './components/ElectricalInstallations';
import EnergySimulator from './components/EnergySimulator';
import Calculator from './components/Calculator';
import ContactForm from './components/ContactForm';
import Partners from './components/Partners';
import Footer from './components/Footer';
import TechBackground from './components/TechBackground';
import PowerSwitcher from './components/PowerSwitcher';

function App() {
  const [isSolar, setIsSolar] = useState(true);

  return (
    <div className="bg-obsidian-dark text-slate-100 min-h-screen flex flex-col relative">
      {/* Carbon alert top banner if solar is disabled */}
      {!isSolar && (
        <div className="bg-red-950/80 border-b border-red-500/30 text-red-200 text-center py-2 text-xs font-bold relative z-[100] animate-pulse">
          🚨 Site operando via Rede Elétrica Convencional (Termelétrica / Combustíveis Fósseis).
          <button 
            onClick={() => setIsSolar(true)} 
            className="underline ml-2 hover:text-white cursor-pointer font-extrabold uppercase tracking-wide"
          >
            Ligar Energia Solar E Future &rarr;
          </button>
        </div>
      )}
      <TechBackground isSolar={isSolar} />
      <Header />
      <main className="flex-grow relative z-10">
        <Hero />
        <Solutions />
        <ElectricalInstallations />
        <TechStats />
        <BusinessModels />
        <EnergySimulator />
        <Calculator />
        <ContactForm />
        <Partners />
      </main>
      <PowerSwitcher isSolar={isSolar} onToggle={setIsSolar} />
      <Footer />
    </div>
  );
}

export default App;
