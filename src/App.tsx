import Header from './components/Header';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import TechStats from './components/TechStats';
import BusinessModels from './components/BusinessModels';
import EnergySimulator from './components/EnergySimulator';
import Calculator from './components/Calculator';
import ContactForm from './components/ContactForm';
import Partners from './components/Partners';
import Footer from './components/Footer';
import TechBackground from './components/TechBackground';

function App() {
  return (
    <div className="bg-obsidian-dark text-slate-100 min-h-screen flex flex-col relative">
      <TechBackground />
      <Header />
      <main className="flex-grow relative z-10">
        <Hero />
        <Solutions />
        <TechStats />
        <BusinessModels />
        <EnergySimulator />
        <Calculator />
        <ContactForm />
        <Partners />
      </main>
      <Footer />
    </div>
  );
}

export default App;
