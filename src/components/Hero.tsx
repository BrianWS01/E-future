import { ShieldCheck, ChevronRight, Cpu } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 overflow-hidden bg-transparent">
      {/* Background Neon Glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-electric-cyan/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[450px] h-[450px] rounded-full bg-electric-emerald/5 blur-[150px] pointer-events-none" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(0,127,255,0.08),rgba(255,255,255,0))]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center py-16">
        {/* Left Column: Brand & Headlines */}
        <div className="lg:col-span-7 flex flex-col items-start text-left">
          {/* Tagline / Subtitle */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-cyan-400 mb-6 uppercase tracking-wider backdrop-blur-sm">
            <Cpu className="w-3.5 h-3.5" /> Transição Energética Inteligente
          </div>

          <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[1.1] mb-6">
            O futuro da <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-electric-emerald">energia</span> começa agora.
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-xl mb-8 leading-relaxed">
            A E Future constrói o ecossistema integrado para a nova era da energia. Unimos geração fotovoltaica, mobilidade elétrica e armazenamento inteligente sem investimento inicial.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-12">
            <button
              onClick={() => scrollToSection('simulator')}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-slate-950 bg-electric-cyan hover:bg-cyan-400 shadow-[0_4px_20px_rgba(0,229,255,0.25)] hover:shadow-[0_4px_25px_rgba(0,229,255,0.45)] transition-all cursor-pointer"
            >
              Iniciar Simulador <ChevronRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => scrollToSection('solutions')}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all cursor-pointer"
            >
              Conhecer Soluções
            </button>
          </div>

          {/* Social Proof/Core Promise */}
          <div className="flex flex-wrap gap-6 items-center border-t border-white/10 pt-8 w-full">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-electric-emerald" />
              <span className="text-sm text-slate-300 font-medium">Economia Imediata</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-electric-cyan" />
              <span className="text-sm text-slate-300 font-medium">Investimento Inicial Zero</span>
            </div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-electric-cyan" />
              <span className="text-sm text-slate-300 font-medium">Tecnologia Inteligente</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Concept Card (The meaning of 'E') */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <div className="relative w-full max-w-md p-8 rounded-3xl glass-panel border border-white/10 shadow-2xl relative overflow-hidden">
            {/* Ambient overlay */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

            <h3 className="font-display font-bold text-xl text-white mb-6 border-b border-white/10 pb-4 tracking-wide">
              O Significado do <span className="text-electric-cyan">E</span>
            </h3>

            <div className="space-y-6">
              {/* Concept 1 */}
              <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors duration-300">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-electric-cyan/15 text-electric-cyan font-bold font-display text-lg">
                  E
                </div>
                <div>
                  <h4 className="font-semibold text-white text-base">Energy (Energia)</h4>
                  <p className="text-xs text-slate-400 mt-1">Sistemas fotovoltaicos de última geração projetados para sua total independência energética.</p>
                </div>
              </div>

              {/* Concept 2 */}
              <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors duration-300">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-emerald-500/15 text-electric-emerald font-bold font-display text-lg">
                  E
                </div>
                <div>
                  <h4 className="font-semibold text-white text-base">Electric (Elétrica)</h4>
                  <p className="text-xs text-slate-400 mt-1">Carregamento veicular inteligente integrado ao telhado solar e armazenamento BESS.</p>
                </div>
              </div>

              {/* Concept 3 */}
              <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors duration-300">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500/15 text-blue-400 font-bold font-display text-lg">
                  E
                </div>
                <div>
                  <h4 className="font-semibold text-white text-base">Evolution (Evolução)</h4>
                  <p className="text-xs text-slate-400 mt-1">Modelos financeiros disruptivos que mudam a forma como o mercado consome energia.</p>
                </div>
              </div>

              {/* Concept 4 */}
              <div className="flex items-start gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors duration-300">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-purple-500/15 text-purple-400 font-bold font-display text-lg">
                  E
                </div>
                <div>
                  <h4 className="font-semibold text-white text-base">Efficiency (Eficiência)</h4>
                  <p className="text-xs text-slate-400 mt-1">Gestão inteligente por software (EMS) para otimização em tempo real do seu consumo.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
