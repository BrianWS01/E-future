import { useState, useEffect } from 'react';
import { Zap, Menu, X } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-obsidian-dark/80 backdrop-blur-md py-4 border-b border-white/5'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection('hero')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 group-hover:border-cyan-500/50 transition-colors">
            <Zap className="w-5 h-5 text-electric-cyan group-hover:scale-110 transition-transform" />
            <div className="absolute inset-0 rounded-lg bg-electric-cyan/20 blur opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="font-display font-bold text-2xl tracking-wider text-white">
            E<span className="text-electric-cyan">FUTURE</span>
          </span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('solutions')}
            className="text-sm font-medium text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Soluções
          </button>
          <button
            onClick={() => scrollToSection('business-models')}
            className="text-sm font-medium text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Modelos de Negócio
          </button>
          <button
            onClick={() => scrollToSection('simulator')}
            className="text-sm font-medium text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Simulador
          </button>
          <button
            onClick={() => scrollToSection('calculator')}
            className="text-sm font-medium text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Simulador Financeiro
          </button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => scrollToSection('contact')}
            className="relative px-6 py-2.5 rounded-lg text-sm font-semibold text-slate-950 bg-electric-cyan hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all cursor-pointer"
          >
            Falar com Consultor
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-slate-300 hover:text-white transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-obsidian-dark/95 border-b border-white/10 py-6 px-6 flex flex-col gap-5 backdrop-blur-lg">
          <button
            onClick={() => scrollToSection('solutions')}
            className="text-left text-base font-medium text-slate-300 hover:text-electric-cyan py-1"
          >
            Soluções
          </button>
          <button
            onClick={() => scrollToSection('business-models')}
            className="text-left text-base font-medium text-slate-300 hover:text-electric-cyan py-1"
          >
            Modelos de Negócio
          </button>
          <button
            onClick={() => scrollToSection('simulator')}
            className="text-left text-base font-medium text-slate-300 hover:text-electric-cyan py-1"
          >
            Simulador
          </button>
          <button
            onClick={() => scrollToSection('calculator')}
            className="text-left text-base font-medium text-slate-300 hover:text-electric-cyan py-1"
          >
            Simulador Financeiro
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="w-full text-center px-6 py-3 rounded-lg text-sm font-semibold text-slate-950 bg-electric-cyan hover:bg-cyan-400 transition-colors"
          >
            Falar com Consultor
          </button>
        </div>
      )}
    </header>
  );
}
