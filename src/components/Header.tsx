import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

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
          className="flex items-center gap-3 cursor-pointer group"
        >
          {/* Símbolo F Dourado do Mockup */}
          <div className="relative w-8 h-8 flex-shrink-0 text-electric-cyan">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-current drop-shadow-[0_0_8px_rgba(245,182,0,0.5)]">
              <path d="M20 15 h55 v14 H36 v18 h40 v14 H36 v24 H20 Z" />
            </svg>
          </div>
          <div className="flex flex-col items-start leading-none select-none">
            <span className="font-display font-black text-lg tracking-wider text-white">
              E-FUTURE
            </span>
            <span className="text-[7.5px] font-bold text-slate-400 tracking-[0.25em] uppercase mt-0.5">
              Energia Inteligente
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-7">
          <button
            onClick={() => scrollToSection('solutions')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Soluções
          </button>
          <button
            onClick={() => scrollToSection('instalacoes')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Instalações
          </button>
          <button
            onClick={() => scrollToSection('segments')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Segmentos
          </button>
          <button
            onClick={() => scrollToSection('simulator')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Tecnologias
          </button>
          <button
            onClick={() => scrollToSection('partners')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Cases
          </button>
          <button
            onClick={() => scrollToSection('calculator')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Inteligência
          </button>
          <button
            onClick={() => scrollToSection('business-models')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan transition-colors cursor-pointer"
          >
            Empresa
          </button>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <button
            onClick={() => scrollToSection('contact')}
            className="px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider text-electric-cyan border border-electric-cyan hover:bg-electric-cyan hover:text-slate-950 transition-all duration-300 cursor-pointer"
          >
            Fale com um Especialista &rarr;
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2 text-slate-300 hover:text-white transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-obsidian-dark/95 border-b border-white/10 py-6 px-6 flex flex-col gap-4 backdrop-blur-lg text-left">
          <button
            onClick={() => scrollToSection('solutions')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan py-1.5"
          >
            Soluções
          </button>
          <button
            onClick={() => scrollToSection('instalacoes')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan py-1.5"
          >
            Instalações
          </button>
          <button
            onClick={() => scrollToSection('segments')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan py-1.5"
          >
            Segmentos
          </button>
          <button
            onClick={() => scrollToSection('simulator')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan py-1.5"
          >
            Tecnologias
          </button>
          <button
            onClick={() => scrollToSection('partners')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan py-1.5"
          >
            Cases
          </button>
          <button
            onClick={() => scrollToSection('calculator')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan py-1.5"
          >
            Inteligência
          </button>
          <button
            onClick={() => scrollToSection('business-models')}
            className="text-xs font-bold uppercase tracking-wider text-slate-300 hover:text-electric-cyan py-1.5"
          >
            Empresa
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="w-full text-center px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-wider text-slate-950 bg-electric-cyan hover:bg-cyan-400 transition-colors"
          >
            Fale com um Especialista
          </button>
        </div>
      )}
    </header>
  );
}
