import Header from './components/Header';
import Hero from './components/Hero';
import EnergySimulator from './components/EnergySimulator';
import Solutions from './components/Solutions';
import BusinessModels from './components/BusinessModels';
import Calculator from './components/Calculator';
import ContactForm from './components/ContactForm';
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
        <BusinessModels />
        <EnergySimulator />
        <Calculator />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
