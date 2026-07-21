import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';

interface Scenario {
  tabLabel: string;
  subtitle: string;
  titleBeforeGold: string;
  goldText: string;
  titleAfterGold: string;
  description: string;
  ctaText: string;
  graphic: React.ReactNode;
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState(0);
  const [fadeState, setFadeState] = useState('opacity-100 translate-y-0');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Trigger smooth fade transition on tab change
  const handleTabChange = (index: number) => {
    if (index === activeTab) return;
    setFadeState('opacity-0 translate-y-4');
    setTimeout(() => {
      setActiveTab(index);
      setFadeState('opacity-100 translate-y-0');
    }, 250);
  };

  // Auto rotate tabs every 10 seconds if user is idle
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTab((prev) => (prev + 1) % scenarios.length);
    }, 12000);
    return () => clearInterval(timer);
  }, []);

  const scenarios: Scenario[] = [
    {
      tabLabel: "Energia Solar",
      subtitle: "INFRAESTRUTURA ENERGÉTICA DO FUTURO",
      titleBeforeGold: "CONSTRUÍMOS O ",
      goldText: "FUTURO DA ENERGIA",
      titleAfterGold: ".",
      description: "Soluções completas e integradas em energia solar para residências, indústrias, comércio e condomínios. Reduza drasticamente seus custos operacionais com máxima performance.",
      ctaText: "Simular Meu Projeto",
      graphic: (
        <svg viewBox="0 0 400 300" className="w-full h-full text-electric-cyan">
          {/* Animated background sun rays */}
          <circle cx="200" cy="130" r="80" fill="none" stroke="rgba(245, 182, 0, 0.15)" strokeWidth="1" strokeDasharray="5 5" className="animate-spin-slow" />
          <circle cx="200" cy="130" r="110" fill="none" stroke="rgba(245, 182, 0, 0.05)" strokeWidth="1.5" strokeDasharray="10 15" className="animate-spin-slow" style={{ animationDirection: 'reverse' }} />
          
          {/* Glowing central sun node */}
          <circle cx="200" cy="130" r="45" fill="rgba(245, 182, 0, 0.08)" stroke="rgba(245, 182, 0, 0.4)" strokeWidth="2" className="drop-shadow-[0_0_15px_rgba(245,182,0,0.3)]" />
          <circle cx="200" cy="130" r="30" fill="rgba(245, 182, 0, 0.15)" stroke="rgba(245, 182, 0, 0.6)" strokeWidth="1.5" />
          <circle cx="200" cy="130" r="10" fill="#ffffff" />

          {/* Perspective Solar Panel grid */}
          <g transform="translate(0, 40)">
            <polygon points="100,200 300,200 360,250 40,250" fill="rgba(27, 38, 59, 0.7)" stroke="#f5b600" strokeWidth="1.5" />
            {/* Grid lines */}
            <line x1="165" y1="200" x2="140" y2="250" stroke="rgba(245, 182, 0, 0.4)" strokeWidth="1" />
            <line x1="200" y1="200" x2="200" y2="250" stroke="rgba(245, 182, 0, 0.4)" strokeWidth="1" />
            <line x1="235" y1="200" x2="260" y2="250" stroke="rgba(245, 182, 0, 0.4)" strokeWidth="1" />
            <line x1="75" y1="225" x2="325" y2="225" stroke="rgba(245, 182, 0, 0.4)" strokeWidth="1" />
          </g>

          {/* Energy flows */}
          <path d="M 200 130 L 200 240" fill="none" stroke="#f5b600" strokeWidth="2.5" className="energy-line" />
        </svg>
      )
    },
    {
      tabLabel: "Carregadores EV",
      subtitle: "MOBILIDADE ELÉTRICA INTELIGENTE",
      titleBeforeGold: "RECARGA RÁPIDA PARA ",
      goldText: "QUALQUER APLICAÇÃO",
      titleAfterGold: ".",
      description: "Fornecimento de carregadores AC e DC. Equipamentos inteligentes, rápidos e ultrarrápidos para residências, condomínios, frotas corporativas e postos de serviço.",
      ctaText: "Conhecer Carregadores",
      graphic: (
        <svg viewBox="0 0 400 300" className="w-full h-full text-electric-cyan">
          {/* EV Charging Station silhouette */}
          <rect x="140" y="50" width="120" height="200" rx="16" fill="rgba(27, 38, 59, 0.6)" stroke="#f5b600" strokeWidth="2" className="drop-shadow-[0_0_10px_rgba(245,182,0,0.1)]" />
          
          {/* Display screen */}
          <rect x="160" y="75" width="80" height="50" rx="6" fill="#0d1b2a" stroke="rgba(245,182,0,0.3)" strokeWidth="1.5" />
          <path d="M 180 100 H 220" stroke="#f5b600" strokeWidth="2" strokeLinecap="round" className="animate-pulse" />
          <circle cx="200" cy="112" r="3" fill="#00fa9a" className="animate-ping" />

          {/* Glowing lightning icon in center */}
          <g transform="translate(188, 155) scale(0.6)">
            <path d="M19 2L1 21h12l-2 17 18-19h-12z" fill="#f5b600" className="drop-shadow-[0_0_10px_rgba(245,182,0,0.5)]" />
          </g>

          {/* Charging cable animation */}
          <path d="M 240 180 C 310 180, 310 240, 200 240" fill="none" stroke="#f5b600" strokeWidth="3" strokeLinecap="round" className="energy-line-slow" />
          <circle cx="200" cy="240" r="5" fill="#ffffff" stroke="#f5b600" strokeWidth="1.5" />
        </svg>
      )
    },
    {
      tabLabel: "Investidores",
      subtitle: "EMPREENDIMENTOS TURNKEY",
      titleBeforeGold: "SEU NEGÓCIO DE RECARGA ",
      goldText: "PRONTO PARA OPERAR",
      titleAfterGold: ".",
      description: "Monte seu posto de recarga comercial. Entregamos a infraestrutura completa de mobilidade elétrica: estudo de viabilidade, engenharia, carregadores rápidos e software de gestão.",
      ctaText: "Falar com Especialista",
      graphic: (
        <svg viewBox="0 0 400 300" className="w-full h-full text-electric-cyan">
          {/* Network and growth paths */}
          <path d="M 50 250 L 120 180 L 200 210 L 280 120 L 350 70" fill="none" stroke="rgba(245, 182, 0, 0.15)" strokeWidth="2" />
          <path d="M 50 250 L 120 180 L 200 210 L 280 120 L 350 70" fill="none" stroke="#f5b600" strokeWidth="3" className="energy-line" />
          
          {/* Chart Nodes */}
          <circle cx="50" cy="250" r="6" fill="#1b263b" stroke="#f5b600" strokeWidth="2" />
          <circle cx="120" cy="180" r="6" fill="#1b263b" stroke="#f5b600" strokeWidth="2" />
          <circle cx="200" cy="210" r="6" fill="#1b263b" stroke="#f5b600" strokeWidth="2" />
          <circle cx="280" cy="120" r="6" fill="#1b263b" stroke="#f5b600" strokeWidth="2" />
          
          {/* Glowing Peak Goal point */}
          <circle cx="350" cy="70" r="10" fill="rgba(245, 182, 0, 0.2)" stroke="#f5b600" strokeWidth="2" className="drop-shadow-[0_0_12px_rgba(245,182,0,0.6)]" />
          <circle cx="350" cy="70" r="4" fill="#ffffff" />
          
          {/* Finance dashboard box */}
          <rect x="75" y="60" width="130" height="70" rx="10" fill="rgba(27, 38, 59, 0.75)" stroke="rgba(255,255,255,0.05)" strokeWidth="1.5" />
          <text x="90" y="85" fill="rgba(255,255,255,0.4)" fontSize="9" fontWeight="600" fontFamily="sans-serif">ROI ESTIMADO</text>
          <text x="90" y="112" fill="#ffffff" fontSize="20" fontWeight="bold" fontFamily="monospace">+24.5%</text>
        </svg>
      )
    },
    {
      tabLabel: "Carport Solar",
      subtitle: "ESTACIONAMENTO DO AMANHÃ",
      titleBeforeGold: "ESTRUTURAS COM ",
      goldText: "GERAÇÃO SOLAR",
      titleAfterGold: " INTEGRADA.",
      description: "Estacionamentos de alta performance que geram energia limpa enquanto protegem veículos. Design premium ideal para condomínios, frotas e sedes corporativas.",
      ctaText: "Conhecer Carport",
      graphic: (
        <svg viewBox="0 0 400 300" className="w-full h-full text-electric-cyan">
          {/* Carport slanted roof structure */}
          <line x1="80" y1="230" x2="80" y2="120" stroke="#f5b600" strokeWidth="4" strokeLinecap="round" />
          <line x1="280" y1="230" x2="280" y2="120" stroke="#f5b600" strokeWidth="4" strokeLinecap="round" />
          
          {/* Slanted Solar Canopy */}
          <polygon points="40,110 320,70 360,110 80,150" fill="rgba(27, 38, 59, 0.85)" stroke="#f5b600" strokeWidth="2.5" className="drop-shadow-[0_0_15px_rgba(245,182,0,0.2)]" />
          
          {/* Grid detailing on roof */}
          <line x1="110" y1="100" x2="150" y2="140" stroke="rgba(245, 182, 0, 0.3)" strokeWidth="1.5" />
          <line x1="180" y1="90" x2="220" y2="130" stroke="rgba(245, 182, 0, 0.3)" strokeWidth="1.5" />
          <line x1="250" y1="80" x2="290" y2="120" stroke="rgba(245, 182, 0, 0.3)" strokeWidth="1.5" />

          {/* Car silhouette outline under structure */}
          <path d="M 120 230 H 260 V 195 C 260 185, 230 180, 210 180 H 170 C 150 180, 120 185, 120 195 Z" fill="rgba(27, 38, 59, 0.5)" stroke="rgba(245, 182, 0, 0.3)" strokeWidth="1.5" />
          <circle cx="150" cy="230" r="14" fill="#0d1b2a" stroke="rgba(245, 182, 0, 0.3)" strokeWidth="1.5" />
          <circle cx="230" cy="230" r="14" fill="#0d1b2a" stroke="rgba(245, 182, 0, 0.3)" strokeWidth="1.5" />
          
          {/* Connection flow */}
          <path d="M 200 95 L 200 180" fill="none" stroke="#f5b600" strokeWidth="2" className="energy-line" />
        </svg>
      )
    },
    {
      tabLabel: "Baterias BESS",
      subtitle: "ARMAZENAMENTO INTELIGENTE",
      titleBeforeGold: "ENERGIA SEMPRE ",
      goldText: "DISPONÍVEL",
      titleAfterGold: " QUANDO PRECISAR.",
      description: "Sistemas BESS (baterias de alta escala) para peak shaving, backup crítico contra bleocautes e gestão ativa do consumo energético da sua empresa ou indústria.",
      ctaText: "Ver Soluções BESS",
      graphic: (
        <svg viewBox="0 0 400 300" className="w-full h-full text-electric-cyan">
          {/* Battery Rack cabinet */}
          <rect x="130" y="40" width="140" height="220" rx="16" fill="rgba(27, 38, 59, 0.6)" stroke="#f5b600" strokeWidth="2.5" className="drop-shadow-[0_0_15px_rgba(245,182,0,0.15)]" />
          
          {/* Battery cell levels (glowing blocks) */}
          <rect x="150" y="65" width="100" height="25" rx="4" fill="rgba(245, 182, 0, 0.8)" className="animate-pulse" />
          <rect x="150" y="105" width="100" height="25" rx="4" fill="rgba(245, 182, 0, 0.6)" />
          <rect x="150" y="145" width="100" height="25" rx="4" fill="rgba(245, 182, 0, 0.4)" />
          <rect x="150" y="185" width="100" height="25" rx="4" fill="rgba(245, 182, 0, 0.2)" />
          
          {/* Energy indicators */}
          <circle cx="165" cy="235" r="4" fill="#00fa9a" />
          <circle cx="180" cy="235" r="4" fill="#00fa9a" />
          <circle cx="195" cy="235" r="4" fill="rgba(71,85,105,0.4)" />
          <circle cx="210" cy="235" r="4" fill="rgba(71,85,105,0.4)" />
          <circle cx="225" cy="235" r="4" fill="rgba(71,85,105,0.4)" />
          
          {/* Lightning symbol overlay */}
          <path d="M 235 60 L 255 40 L 245 40 L 255 20" stroke="#f5b600" strokeWidth="2" fill="none" className="hidden" />
        </svg>
      )
    }
  ];

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-24 overflow-hidden bg-transparent">
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-electric-cyan/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] rounded-full bg-electric-cyan/5 blur-[120px] pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,rgba(245,182,0,0.06),rgba(0,0,0,0))]" />

      {/* Main content grid */}
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex-grow grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-16">
        
        {/* Left Info Column */}
        <div className={`lg:col-span-7 flex flex-col items-start text-left transition-all duration-300 transform ${fadeState}`}>
          
          {/* Tagline Subtitle */}
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-electric-cyan mb-6 uppercase tracking-[0.2em] backdrop-blur-sm">
            {scenarios[activeTab].subtitle}
          </span>

          {/* Title */}
          <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.08] mb-6">
            {scenarios[activeTab].titleBeforeGold}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-white font-black drop-shadow-[0_0_15px_rgba(245,182,0,0.15)]">
              {scenarios[activeTab].goldText}
            </span>
            {scenarios[activeTab].titleAfterGold}
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg text-slate-400 max-w-xl mb-8 leading-relaxed">
            {scenarios[activeTab].description}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-8">
            <button
              onClick={() => scrollToSection('calculator')}
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-electric-cyan hover:bg-[#ffc21a] shadow-[0_4px_20px_rgba(245,182,0,0.25)] hover:shadow-[0_4px_25px_rgba(245,182,0,0.45)] transition-all cursor-pointer"
            >
              {scenarios[activeTab].ctaText} <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-bold text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
            >
              Falar com Especialista
            </button>
          </div>
        </div>

        {/* Right Graphic/Illustration Column */}
        <div className={`lg:col-span-5 flex justify-center items-center transition-all duration-300 transform ${fadeState}`}>
          <div className="relative w-full max-w-md h-[320px] p-6 rounded-3xl glass-panel border border-white/5 shadow-2xl overflow-hidden flex justify-center items-center">
            {/* Soft inner glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-electric-cyan/5 rounded-full blur-2xl pointer-events-none" />
            
            {/* Scenario specific dynamic illustration SVG */}
            {scenarios[activeTab].graphic}
          </div>
        </div>

      </div>

      {/* Interactive Tabs Menu at the bottom of the fold */}
      <div className="w-full bg-slate-950/40 border-t border-white/5 py-5 relative z-10 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-6">
            {scenarios.map((scenario, index) => (
              <button
                key={index}
                onClick={() => handleTabChange(index)}
                className={`py-3.5 px-4 rounded-xl text-left border transition-all duration-300 relative overflow-hidden group cursor-pointer ${
                  activeTab === index
                    ? 'bg-cyan-500/5 border-electric-cyan text-white'
                    : 'bg-transparent border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-0.5">
                    0{index + 1}
                  </span>
                  <span className="font-display font-extrabold text-sm sm:text-xs tracking-wide">
                    {scenario.tabLabel}
                  </span>
                </div>

                {/* Micro-loading progress bar active tab indicator */}
                {activeTab === index && (
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-electric-cyan animate-[width-load_12s_linear_infinite]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
