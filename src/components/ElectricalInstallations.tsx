import { Wrench, MapPin, ShieldCheck, CheckCircle2, Zap, ArrowRight, Building2, Cpu, Layers } from 'lucide-react';

export default function ElectricalInstallations() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const capabilities = [
    { title: "Instalações Elétricas", desc: "Residenciais, comerciais e industriais" },
    { title: "Sistemas Fotovoltaicos", desc: "Usinas e geradores de qualquer porte" },
    { title: "Carregadores EV (AC/DC)", desc: "Estações rápidas e ultrarrápidas" },
    { title: "Infraestrutura de Mobilidade", desc: "Postos, condomínios e frotas" },
    { title: "Bancos de Baterias (BESS)", desc: "Armazenamento e peak shaving" },
    { title: "Subestações & Transformadores", desc: "Média e alta tensão" },
    { title: "Quadros & Distribuição", desc: "Paineis elétricos e CCMs" },
    { title: "Infraestrutura para Galpões", desc: "Empresas e condomínios" },
    { title: "Adequações & Ampliações", desc: "Retrofit e adequação de carga" },
    { title: "Obras Industriais", desc: "Projetos de altíssima complexidade" },
  ];

  return (
    <section id="instalacoes" className="py-24 border-b border-white/5 relative z-10 bg-transparent overflow-hidden">
      {/* Background ambient glows */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-electric-cyan/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-[#f5b600]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16">
          <span className="inline-flex items-center gap-2 text-xs font-bold text-electric-cyan bg-electric-cyan/10 px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-electric-cyan/20 mb-4">
            <Wrench className="w-3.5 h-3.5" /> Sessão – Instalações Elétricas
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight leading-tight">
            INSTALAÇÕES ELÉTRICAS EM <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-white">TODO O BRASIL</span>.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mt-6 leading-relaxed">
            Na E Future, acreditamos que um projeto só é realmente completo quando a execução acompanha a mesma qualidade do planejamento.
          </p>
          <p className="text-slate-400 text-sm sm:text-base mt-4 leading-relaxed">
            Por isso, além do fornecimento de equipamentos e soluções em energia, disponibilizamos serviços de instalação elétrica em todo o território nacional, através de uma ampla rede de profissionais e empresas parceiras, cuidadosamente selecionadas pela experiência, capacidade técnica e compromisso com a qualidade.
          </p>
          <div className="mt-6 p-4 rounded-xl bg-cyan-500/10 border border-electric-cyan/30 text-electric-cyan font-semibold text-sm inline-flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>Atendemos clientes que necessitam apenas da execução dos serviços, independentemente da aquisição de equipamentos conosco.</span>
          </div>
        </div>

        {/* Feature Highlights Grid: Dimensão & Cobertura */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          
          {/* Card 1: Rigor Técnico */}
          <div className="glass-panel p-8 rounded-2xl border border-white/10 flex flex-col justify-between group hover:border-electric-cyan/40 transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 border border-electric-cyan/30 flex items-center justify-center text-electric-cyan mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white mb-3">
                Execução & Rigor Técnico
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Nossa equipe está preparada para executar desde pequenas instalações até projetos de grande porte, sempre seguindo as normas técnicas, os requisitos de segurança e as melhores práticas do mercado.
              </p>
            </div>
          </div>

          {/* Card 2: Qualquer Dimensão */}
          <div className="glass-panel p-8 rounded-2xl border border-white/10 flex flex-col justify-between group hover:border-electric-cyan/40 transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 border border-electric-cyan/30 flex items-center justify-center text-electric-cyan mb-6 group-hover:scale-110 transition-transform">
                <Building2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white mb-3">
                Projetos de Qualquer Dimensão
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Experiência comprovada desde instalações residenciais até empreendimentos de grande porte: hospitais, centros logísticos, indústrias, plantas fabris e operações de alta demanda energética.
              </p>
            </div>
          </div>

          {/* Card 3: Cobertura Nacional */}
          <div className="glass-panel p-8 rounded-2xl border border-white/10 flex flex-col justify-between group hover:border-electric-cyan/40 transition-all duration-300">
            <div>
              <div className="w-12 h-12 rounded-xl bg-electric-cyan/10 border border-electric-cyan/30 flex items-center justify-center text-electric-cyan mb-6 group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="font-display font-extrabold text-xl text-white mb-3">
                Cobertura Nacional
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Parceiros credenciados distribuídos em todas as regiões do Brasil, permitindo atendimento ágil, suporte local e execução padronizada com altíssimo nível técnico.
              </p>
            </div>
          </div>

        </div>

        {/* Capacidade de Atendimento Grid (10 items) */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-display font-black text-2xl sm:text-3xl text-white tracking-wide flex items-center gap-3">
              <Layers className="w-7 h-7 text-electric-cyan" />
              Nossa Capacidade de Atendimento
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="bg-slate-900/60 border border-white/5 hover:border-electric-cyan/40 p-5 rounded-xl transition-all duration-300 group flex flex-col justify-between backdrop-blur-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono font-bold text-electric-cyan bg-electric-cyan/10 px-2 py-0.5 rounded border border-electric-cyan/20">
                    #{String(idx + 1).padStart(2, '0')}
                  </span>
                  <Zap className="w-4 h-4 text-slate-500 group-hover:text-electric-cyan transition-colors" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white group-hover:text-electric-cyan transition-colors leading-snug mb-1">
                    {cap.title}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Special Banner: "Precisa Apenas da Instalação?" */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-electric-cyan/30 relative overflow-hidden bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950">
          <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-electric-cyan/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 text-left space-y-4">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-electric-cyan">
                Serviço Independente
              </span>
              <h3 className="font-display font-black text-3xl sm:text-4xl text-white">
                Precisa apenas da instalação? <span className="text-electric-cyan">Sem problemas.</span>
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Mesmo que você já possua os equipamentos ou tenha adquirido seu sistema com outro fornecedor, a <strong>E Future</strong> pode assumir toda a execução da instalação, garantindo mão de obra especializada, acompanhamento técnico e uma entrega profissional do início ao fim.
              </p>
              <div className="pt-2 text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Cpu className="w-4 h-4 text-electric-cyan" />
                <strong>E Future:</strong> Soluções completas em energia, com execução de alto nível em qualquer lugar do Brasil.
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <button
                onClick={scrollToContact}
                className="w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider text-slate-950 bg-electric-cyan hover:bg-[#ffc21a] shadow-[0_4px_25px_rgba(245,182,0,0.3)] hover:shadow-[0_4px_30px_rgba(245,182,0,0.5)] transition-all cursor-pointer inline-flex items-center justify-center gap-3"
              >
                Solicitar Instalação <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
