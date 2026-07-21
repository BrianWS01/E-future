import { useState } from 'react';
import { Leaf, RefreshCw, Send } from 'lucide-react';

export default function Calculator() {
  const [step, setStep] = useState(1); // 1 = Input Form, 2 = Results Report
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    profile: 'comercial',
    bill: 3500,
    funding: 'investimento'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Calculation parameters
  const solarPico = formData.bill / 140; // kWp
  let monthlySavings = 0;
  let payback = '';
  let modelText = '';

  if (formData.funding === 'compra') {
    monthlySavings = formData.bill * 0.90;
    payback = formData.profile === 'residencial' ? '4.1 anos' : '3.6 anos';
    modelText = 'Aquisição Direta (Usina Própria)';
  } else {
    monthlySavings = formData.bill * 0.22; // 22% direct reduction
    payback = 'Imediato (Capex Zero)';
    modelText = 'Solar por Investimento (Zero Capex)';
  }

  const yearlySavings = monthlySavings * 12;
  const tenYearSavings = yearlySavings * 10 * 1.08; // 8% inflation factor
  const co2Offset = (solarPico * 12 * 0.42).toFixed(0);
  const treesPlanted = (Number(co2Offset) / 10).toFixed(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(2); // Move to results report
    }, 1200);
  };

  const handleReset = () => {
    setStep(1);
    setFormData({
      name: '',
      email: '',
      phone: '',
      profile: 'comercial',
      bill: 3500,
      funding: 'investimento'
    });
  };

  return (
    <section id="calculator" className="py-24 bg-transparent relative border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Main Grid: Form on Left/Right, Hologram on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Column 1: Simulator Card (Form / Results) */}
          <div className="lg:col-span-7 text-left">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-electric-cyan/5 rounded-full blur-2xl pointer-events-none" />

              {step === 1 ? (
                /* Form Inputs Step */
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <span className="text-xs font-bold text-electric-cyan uppercase tracking-wider block mb-2">
                      Simulador de Viabilidade
                    </span>
                    <h3 className="font-display font-black text-3xl text-white leading-tight mb-3">
                      DESCUBRA O POTENCIAL DA SUA ECONOMIA.
                    </h3>
                    <p className="text-slate-400 text-xs">
                      Simule gratuitamente e receba uma análise de viabilidade detalhada e personalizada da sua fatura de energia.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Seu Nome</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Ex: Carlos Souza"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 focus:border-electric-cyan text-white text-xs outline-none transition-colors placeholder:text-slate-600"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Seu E-mail</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="carlos@empresa.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 focus:border-electric-cyan text-white text-xs outline-none transition-colors placeholder:text-slate-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Phone */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">WhatsApp / Celular</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="(11) 99999-9999"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 focus:border-electric-cyan text-white text-xs outline-none transition-colors placeholder:text-slate-600"
                      />
                    </div>

                    {/* Profile */}
                    <div className="space-y-1.5 text-left">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Perfil de Consumo</label>
                      <select
                        value={formData.profile}
                        onChange={(e) => setFormData({ ...formData, profile: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 focus:border-electric-cyan text-white text-xs outline-none transition-colors cursor-pointer"
                      >
                        <option value="residencial">Residencial</option>
                        <option value="comercial">Comercial / Comércio</option>
                        <option value="industrial">Industrial / Fábrica</option>
                        <option value="investidor">Investidor</option>
                      </select>
                    </div>
                  </div>

                  {/* Monthly Spend Slider */}
                  <div className="space-y-3 pt-3 border-t border-white/5">
                    <div className="flex justify-between items-end">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gasto Mensal Atual</label>
                      <span className="text-lg font-display font-black text-electric-cyan">
                        R$ {formData.bill.toLocaleString('pt-BR')}
                      </span>
                    </div>
                    <input
                      type="range"
                      min="300"
                      max="40000"
                      step="100"
                      value={formData.bill}
                      onChange={(e) => setFormData({ ...formData, bill: Number(e.target.value) })}
                      className="w-full h-1.5 rounded-lg bg-slate-800 appearance-none cursor-pointer accent-electric-cyan"
                    />
                    <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                      <span>R$ 300</span>
                      <span>R$ 20.000</span>
                      <span>R$ 40.000</span>
                    </div>
                  </div>

                  {/* Mode Selector */}
                  <div className="space-y-2 pt-3 border-t border-white/5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Modelo de Preferência</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, funding: 'investimento' })}
                        className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          formData.funding === 'investimento'
                            ? 'bg-cyan-500/5 border-electric-cyan text-white'
                            : 'bg-transparent border-white/5 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        Investimento Zero (Aluguel/Performance)
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, funding: 'compra' })}
                        className={`py-2.5 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          formData.funding === 'compra'
                            ? 'bg-cyan-500/5 border-electric-cyan text-white'
                            : 'bg-transparent border-white/5 text-slate-400 hover:text-slate-200'
                        }`}
                      >
                        Aquisição Direta (Usina Própria)
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-electric-cyan hover:bg-[#ffc21a] shadow-[0_0_20px_rgba(245,182,0,0.2)] disabled:bg-slate-800 disabled:text-slate-500 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-4 w-4 text-slate-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Calculando viabilidade...
                      </>
                    ) : (
                      <>
                        Iniciar Simulação Gratuita &rarr;
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Results Display Step */
                <div className="space-y-6">
                  <div className="flex justify-between items-start border-b border-white/5 pb-4">
                    <div>
                      <span className="text-[10px] font-bold text-electric-cyan uppercase tracking-wider">Viabilidade Estimada</span>
                      <h3 className="font-display font-black text-2xl text-white mt-1">Olá, {formData.name}</h3>
                    </div>
                    <button 
                      onClick={handleReset}
                      className="flex items-center gap-1 text-xs text-slate-400 hover:text-electric-cyan transition-colors bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5 cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Refazer
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Economia Mensal Estimada</span>
                      <span className="text-2xl font-display font-black text-electric-cyan">
                        R$ {monthlySavings.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                    <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-1">Economia Acumulada (10 anos)</span>
                      <span className="text-2xl font-display font-black text-electric-cyan">
                        R$ {tenYearSavings.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
                      </span>
                    </div>
                  </div>

                  <div className="bg-slate-900/60 p-5 rounded-xl border border-white/5 space-y-3">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Dimensionamento Preliminar</h4>
                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase tracking-wider">Potência Recomendada</span>
                        <span className="font-bold text-white text-sm">{solarPico.toFixed(1)} kWp</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block text-[9px] uppercase tracking-wider">Retorno do Investimento</span>
                        <span className="font-bold text-white text-sm">{payback}</span>
                      </div>
                    </div>
                    <div className="pt-2 border-t border-white/5 text-xs text-slate-300">
                      <span className="text-slate-400 text-[9px] block uppercase tracking-wider mb-0.5">Modelo Financeiro Recomendado</span>
                      <span className="font-semibold">{modelText}</span>
                    </div>
                  </div>

                  {/* Ecological impact */}
                  <div className="p-4 rounded-xl bg-[#f5b600]/5 border border-[#f5b600]/20 flex items-center justify-between gap-4">
                    <div className="flex gap-3 items-center">
                      <div className="p-2.5 rounded-lg bg-[#f5b600]/10 text-electric-cyan">
                        <Leaf className="w-5 h-5" />
                      </div>
                      <div>
                        <h5 className="font-bold text-sm text-white">Impacto Sustentável Anual</h5>
                        <p className="text-[10px] text-slate-400 leading-none mt-1">Estimativa de redução carbônica do seu projeto.</p>
                      </div>
                    </div>
                    <div className="flex gap-6 text-right">
                      <div>
                        <span className="text-sm font-bold text-white block">{co2Offset} kg</span>
                        <span className="text-[9px] text-slate-400 uppercase">CO₂ Evitado</span>
                      </div>
                      <div>
                        <span className="text-sm font-bold text-white block">{treesPlanted}</span>
                        <span className="text-[9px] text-slate-400 uppercase">Árvores Salvas</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const formContact = document.getElementById('contact');
                      if (formContact) formContact.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-4 rounded-xl text-xs font-bold uppercase tracking-wider text-slate-950 bg-electric-cyan hover:bg-[#ffc21a] shadow-[0_0_20px_rgba(245,182,0,0.2)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Confirmar Estudo Técnico Completo <Send className="w-3.5 h-3.5 text-slate-950" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Column 2: Holographic 3D House SVG Visual */}
          <div className="lg:col-span-5 flex justify-center items-center h-[400px] relative">
            {/* Background cyan nebula glow */}
            <div className="absolute w-80 h-80 rounded-full bg-electric-cyan/5 blur-[100px] pointer-events-none" />

            {/* Futuristic 3D Hologram Cube Container */}
            <div className="relative w-full max-w-[340px] h-[340px] flex items-center justify-center animate-bounce-slow">
              
              <svg viewBox="0 0 400 400" className="w-full h-full text-electric-cyan select-none">
                
                {/* 1. Perspective Glass Cube Cage */}
                {/* Back lines */}
                <polygon points="200,80 340,150 200,220 60,150" fill="none" stroke="rgba(245,182,0,0.15)" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="60" y1="150" x2="60" y2="270" stroke="rgba(245,182,0,0.15)" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="340" y1="150" x2="340" y2="270" stroke="rgba(245,182,0,0.15)" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="200" y1="80" x2="200" y2="200" stroke="rgba(245,182,0,0.15)" strokeWidth="1" strokeDasharray="3 3" />
                
                {/* 2. House Silhouette Inside */}
                {/* House Base Platform */}
                <polygon points="200,210 270,245 200,280 130,245" fill="rgba(27, 38, 59, 0.4)" stroke="rgba(245, 182, 0, 0.3)" strokeWidth="1" />
                
                {/* House walls in isometric perspective */}
                <polygon points="150,225 200,250 200,215 150,190" fill="rgba(27, 38, 59, 0.6)" stroke="#f5b600" strokeWidth="1.2" />
                <polygon points="200,250 250,225 250,190 200,215" fill="rgba(27, 38, 59, 0.7)" stroke="#f5b600" strokeWidth="1.2" />
                
                {/* House roof */}
                <polygon points="140,185 200,215 200,180 140,150" fill="rgba(245, 182, 0, 0.1)" stroke="#f5b600" strokeWidth="1.5" />
                <polygon points="200,215 260,185 260,150 200,180" fill="rgba(245, 182, 0, 0.2)" stroke="#f5b600" strokeWidth="1.5" />
                
                {/* Solar panels grid layout on roof */}
                <polygon points="205,182 250,160 250,172 205,194" fill="rgba(27, 38, 59, 0.9)" stroke="#f5b600" strokeWidth="0.8" />
                
                {/* Glowing windows (energy aura) */}
                <rect x="165" y="202" width="10" height="12" fill="#ffffff" className="animate-pulse" style={{ transform: 'skewY(26deg)' }} />
                <rect x="220" y="202" width="10" height="12" fill="#ffffff" className="animate-pulse" style={{ transform: 'skewY(-26deg)' }} />

                {/* 3. Front lines of Glass Cube (draw on top of house) */}
                <polygon points="200,200 340,270 200,340 60,270" fill="none" stroke="#f5b600" strokeWidth="1.5" className="drop-shadow-[0_0_8px_rgba(245,182,0,0.3)]" />
                <line x1="60" y1="270" x2="200" y2="340" stroke="#f5b600" strokeWidth="1.5" />
                <line x1="340" y1="270" x2="200" y2="340" stroke="#f5b600" strokeWidth="1.5" />
                <line x1="200" y1="200" x2="200" y2="340" stroke="#f5b600" strokeWidth="1.5" />

                {/* Floating energy particle spheres rising inside */}
                <circle cx="160" cy="170" r="3" fill="#ffffff" className="animate-ping" />
                <circle cx="240" cy="140" r="2.5" fill="#f5b600" className="animate-ping" style={{ animationDelay: '1s' }} />
                <circle cx="200" cy="100" r="2" fill="#f5b600" className="animate-ping" style={{ animationDelay: '0.5s' }} />
                
                {/* Laser scan line overlay */}
                <line x1="50" y1="180" x2="350" y2="180" stroke="rgba(245, 182, 0, 0.25)" strokeWidth="1" strokeDasharray="5 5" className="animate-pulse" />
              </svg>

              {/* Float helper label */}
              <div className="absolute bottom-2 bg-obsidian-dark/95 border border-[#f5b600]/20 rounded-lg px-3 py-1 text-[9px] font-mono text-slate-300 backdrop-blur-md uppercase tracking-widest">
                Modelo Holográfico 3D
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
