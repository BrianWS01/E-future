import { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, RefreshCw, Leaf } from 'lucide-react';

export default function Calculator() {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<'residencial' | 'comercial' | 'industrial' | 'investidor'>('residencial');
  const [monthlyBill, setMonthlyBill] = useState(1200);
  const [fundingPreference, setFundingPreference] = useState<'compra' | 'investimento'>('investimento');

  // Logic calculation variables
  const solarPico = (monthlyBill / 135); // Estimated kWp based on monthly spending
  
  // Economy and payback calculations
  let monthlySavings = 0;
  let payback = '';
  let recommendedModel = '';

  if (fundingPreference === 'compra') {
    monthlySavings = monthlyBill * 0.90; // Up to 90% savings
    payback = profile === 'residencial' ? '4.2 anos' : '3.8 anos';
    recommendedModel = 'Aquisição Direta (Sistema Próprio)';
  } else {
    // Investment model (no initial investment)
    monthlySavings = monthlyBill * 0.20; // 20% direct reduction immediately
    payback = 'Retorno Imediato (Capex Zero)';
    recommendedModel = 'Energia Solar por Investimento (Zero Capex)';
  }

  const yearlySavings = monthlySavings * 12;
  const tenYearSavings = yearlySavings * 10 * 1.08; // factoring in 8% energy inflation
  const co2Offset = (solarPico * 12 * 0.42).toFixed(0); // kg of CO2 per year
  const treesPlanted = (Number(co2Offset) / 10).toFixed(0); // 1 tree absorbs ~10kg of CO2 per year

  const handleNextStep = () => {
    if (step < 3) setStep(step + 1);
  };

  const handlePrevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleReset = () => {
    setStep(1);
    setProfile('residencial');
    setMonthlyBill(1200);
    setFundingPreference('investimento');
  };

  const fillContactForm = () => {
    // Fill values in the contact form by dispatching a custom event or focusing
    const formElement = document.getElementById('contact');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
      // We can also auto-select fields
      const messageField = document.getElementById('contact-message') as HTMLTextAreaElement;
      if (messageField) {
        messageField.value = `Gostaria de uma proposta formal. Perfil: ${profile.toUpperCase()}, Gasto Mensal: R$ ${monthlyBill}, Modelo de interesse: ${fundingPreference === 'compra' ? 'Aquisição Direta' : 'Solar por Investimento'}.`;
      }
    }
  };

  return (
    <section id="calculator" className="py-24 bg-transparent relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-10 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-electric-cyan uppercase tracking-wider">
            Simulador de Viabilidade
          </span>
          <h2 className="font-display font-extrabold text-4xl text-white mt-3 mb-6">
            Calcule sua Economia em Poucos Cliques
          </h2>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            Descubra o tamanho recomendado para sua usina, a economia estimada de energia e o modelo financeiro mais adequado ao seu bolso.
          </p>
        </div>

        {/* Wizard Container */}
        <div className="glass-panel border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
          
          {/* Progress Bar */}
          <div className="w-full h-1 bg-white/5 relative">
            <div 
              className="absolute h-full bg-gradient-to-r from-electric-cyan to-electric-emerald transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>

          <div className="p-8 sm:p-12 text-left">
            
            {/* STEP 1: Profile Selection */}
            {step === 1 && (
              <div className="space-y-8">
                <div>
                  <span className="text-xs font-mono text-slate-400">PASSO 01 DE 03</span>
                  <h3 className="font-display font-bold text-2xl text-white mt-2">Qual é o seu perfil de consumo?</h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { id: 'residencial', title: 'Residencial', desc: 'Casas, condomínios e pequenas propriedades.' },
                    { id: 'comercial', title: 'Comercial', desc: 'Lojas, escritórios, hotéis e clínicas.' },
                    { id: 'industrial', title: 'Industrial', desc: 'Fábricas, galpões e grandes infraestruturas.' },
                    { id: 'investidor', title: 'Investidor', desc: 'Busca aplicar capital em ativos de energia.' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setProfile(p.id as any)}
                      className={`p-6 rounded-2xl border text-left transition-all cursor-pointer ${
                        profile === p.id
                          ? 'bg-cyan-500/10 border-electric-cyan text-white shadow-[0_0_15px_rgba(0,229,255,0.1)]'
                          : 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10'
                      }`}
                    >
                      <h4 className="font-semibold text-lg text-white mb-2">{p.title}</h4>
                      <p className="text-xs text-slate-400 leading-relaxed">{p.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* STEP 2: Monthly Bill Input & Funding Preference */}
            {step === 2 && (
              <div className="space-y-8">
                <div>
                  <span className="text-xs font-mono text-slate-400">PASSO 02 DE 03</span>
                  <h3 className="font-display font-bold text-2xl text-white mt-2">Consumo mensal e Modelo de Contratação</h3>
                </div>

                {/* Slider */}
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <span className="text-sm font-semibold text-slate-300">Gasto Médio Mensal com Energia:</span>
                    <span className="text-2xl font-display font-bold text-electric-cyan">
                      R$ {monthlyBill.toLocaleString('pt-BR')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="300"
                    max="50000"
                    step="100"
                    value={monthlyBill}
                    onChange={(e) => setMonthlyBill(Number(e.target.value))}
                    className="w-full h-2 rounded-lg bg-slate-800 appearance-none cursor-pointer accent-electric-cyan"
                  />
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>R$ 300</span>
                    <span>R$ 25.000</span>
                    <span>R$ 50.000</span>
                  </div>
                </div>

                {/* Funding Preference */}
                <div className="space-y-4 pt-4 border-t border-white/5">
                  <h4 className="text-sm font-semibold text-slate-300">Como prefere estruturar a operação?</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      onClick={() => setFundingPreference('investimento')}
                      className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                        fundingPreference === 'investimento'
                          ? 'bg-emerald-500/10 border-electric-emerald text-white'
                          : 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <h5 className="font-semibold text-white mb-1">Sem Investimento (Capex Zero)</h5>
                      <p className="text-xs text-slate-400">Investidores pagam a usina, você divide a economia.</p>
                    </button>
                    <button
                      onClick={() => setFundingPreference('compra')}
                      className={`p-5 rounded-xl border text-left transition-all cursor-pointer ${
                        fundingPreference === 'compra'
                          ? 'bg-cyan-500/10 border-electric-cyan text-white'
                          : 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <h5 className="font-semibold text-white mb-1">Aquisição Própria</h5>
                      <p className="text-xs text-slate-400">Você adquire o sistema e colhe 100% da economia.</p>
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Results Summary */}
            {step === 3 && (
              <div className="space-y-8">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-mono text-slate-400">RELATÓRIO ESTIMADO</span>
                    <h3 className="font-display font-bold text-2xl text-white mt-2">Sua Análise Energética</h3>
                  </div>
                  <button 
                    onClick={handleReset}
                    className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-electric-cyan transition-colors bg-white/5 px-3 py-1.5 rounded-lg border border-white/5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Refazer
                  </button>
                </div>

                {/* Main Savings Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                    <span className="text-xs text-slate-400 font-semibold block mb-1">ECONOMIA MENSAL</span>
                    <span className="text-2xl font-display font-extrabold text-electric-cyan">
                      R$ {monthlySavings.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                    <span className="text-xs text-slate-400 font-semibold block mb-1">ECONOMIA EM 10 ANOS</span>
                    <span className="text-2xl font-display font-extrabold text-electric-emerald">
                      R$ {tenYearSavings.toLocaleString('pt-BR', { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="bg-white/5 p-5 rounded-2xl border border-white/5">
                    <span className="text-xs text-slate-400 font-semibold block mb-1">RETORNO ESTIMADO</span>
                    <span className="text-lg font-display font-extrabold text-white">
                      {payback}
                    </span>
                  </div>
                </div>

                {/* Tech Specs Panel */}
                <div className="bg-slate-900/60 p-6 rounded-2xl border border-white/5 space-y-4">
                  <h4 className="font-semibold text-sm text-slate-300 border-b border-white/5 pb-2">Especificações da Solução Sugerida</h4>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-400 block text-xs">MODELO SUGERIDO</span>
                      <span className="font-semibold text-white">{recommendedModel}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-xs">POTÊNCIA ESTIMADA</span>
                      <span className="font-semibold text-white">{solarPico.toFixed(1)} kWp</span>
                    </div>
                  </div>
                </div>

                {/* Environmental Impact Widget */}
                <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex gap-3 items-center">
                    <div className="p-2.5 rounded-lg bg-emerald-500/10 text-electric-emerald">
                      <Leaf className="w-6 h-6" />
                    </div>
                    <div>
                      <h5 className="font-semibold text-sm text-white">Compensação Ambiental</h5>
                      <p className="text-xs text-slate-400">Seu impacto ecológico anual gerado.</p>
                    </div>
                  </div>
                  <div className="flex justify-around items-center border-t sm:border-t-0 sm:border-l border-emerald-500/20 pt-4 sm:pt-0">
                    <div className="text-center">
                      <span className="text-lg font-bold text-white block">{co2Offset} kg</span>
                      <span className="text-xs text-slate-400">CO₂ Reduzido</span>
                    </div>
                    <div className="text-center">
                      <span className="text-lg font-bold text-white block">{treesPlanted}</span>
                      <span className="text-xs text-slate-400">Árvores Plantadas</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* Navigation Buttons inside footer of calculator */}
            <div className="mt-10 pt-6 border-t border-white/5 flex justify-between">
              {step > 1 ? (
                <button
                  onClick={handlePrevStep}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-300 hover:text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Voltar
                </button>
              ) : (
                <div />
              )}

              {step < 3 ? (
                <button
                  onClick={handleNextStep}
                  className="flex items-center gap-1.5 px-6 py-3 rounded-xl text-sm font-bold text-slate-950 bg-electric-cyan hover:bg-cyan-400 shadow-[0_0_15px_rgba(0,229,255,0.2)] transition-colors cursor-pointer"
                >
                  Próximo <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={fillContactForm}
                  className="flex items-center gap-1.5 px-8 py-3.5 rounded-xl text-sm font-bold text-slate-950 bg-electric-cyan hover:bg-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.3)] transition-colors cursor-pointer"
                >
                  Solicitar Proposta Formal <Sparkles className="w-4 h-4 text-slate-950" />
                </button>
              )}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
