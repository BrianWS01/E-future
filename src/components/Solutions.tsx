import { Sun, Battery, Zap, Gauge, BarChart3, Factory, Building2, Tractor, ShieldCheck } from 'lucide-react';

export default function Solutions() {
  const categories = [
    {
      icon: <Sun className="w-6 h-6 text-electric-cyan" />,
      title: "Energia Solar",
      description: "Projetos fotovoltaicos personalizados para máxima geração e retorno financeiro imediato."
    },
    {
      icon: <Battery className="w-6 h-6 text-electric-cyan" />,
      title: "Armazenamento (BESS)",
      description: "Sistemas inteligentes de armazenamento para segurança, estabilidade e redução de pico de demanda."
    },
    {
      icon: <Zap className="w-6 h-6 text-electric-cyan" />,
      title: "Mobilidade Elétrica",
      description: "Soluções de recarga completas para residências, condomínios, frotas e estacionamentos."
    },
    {
      icon: <Gauge className="w-6 h-6 text-electric-cyan" />,
      title: "Eficiência Energética",
      description: "Gestão e otimização do consumo para reduzir desperdícios e aumentar a performance operacional."
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-electric-cyan" />,
      title: "Inteligência Energética",
      description: "Monitoramento de dados em tempo real para auditoria de faturas e decisões estratégicas de mercado."
    }
  ];

  const segments = [
    {
      id: "industrial",
      icon: <Factory className="w-6 h-6 text-electric-cyan" />,
      title: "Industrial",
      description: "Soluções robustas de alta potência e contratos sob medida para indústrias que não podem parar.",
      gradient: "from-[#1b263b]/90 via-[#0d1b2a]/95 to-[#0d1b2a]/100"
    },
    {
      id: "comercial",
      icon: <Building2 className="w-6 h-6 text-electric-cyan" />,
      title: "Comercial",
      description: "Reduza custos fixos operacionais e aumente a sustentabilidade e apelo ecológico do seu negócio.",
      gradient: "from-[#1b263b]/90 via-[#0d1b2a]/95 to-[#0d1b2a]/100"
    },
    {
      id: "agronegocio",
      icon: <Tractor className="w-6 h-6 text-electric-cyan" />,
      title: "Agronegócio",
      description: "Garantia de energia confiável e autônoma para sistemas de irrigação, ordenha, armazenagem e produção.",
      gradient: "from-[#1b263b]/90 via-[#0d1b2a]/95 to-[#0d1b2a]/100"
    },
    {
      id: "condominios",
      icon: <ShieldCheck className="w-6 h-6 text-electric-cyan" />,
      title: "Condomínios",
      description: "Infraestrutura compartilhada de recarga veicular com rateio inteligente e usinas solares integradas.",
      gradient: "from-[#1b263b]/90 via-[#0d1b2a]/95 to-[#0d1b2a]/100"
    }
  ];

  return (
    <div className="bg-transparent relative">
      
      {/* SECTION 1: Technology Categories Grid (Horizontal Cards below Hero) */}
      <section className="py-16 border-b border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {categories.map((cat, idx) => (
              <div 
                key={idx}
                className="glass-panel glass-panel-hover p-6 rounded-2xl flex flex-col items-start text-left group"
              >
                {/* Minimal line icon */}
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-electric-cyan/30 transition-all mb-5">
                  {cat.icon}
                </div>
                <h3 className="font-display font-extrabold text-sm text-white uppercase tracking-wider mb-2">
                  {cat.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {cat.description}
                </p>
                <div className="mt-4 text-xs font-bold text-electric-cyan group-hover:translate-x-1 transition-transform cursor-pointer inline-flex items-center gap-1">
                  Saiba mais &rarr;
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: Segment-specific Solutions */}
      <section id="segments" className="py-24 border-b border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="text-left max-w-3xl mb-16">
            <span className="text-xs font-bold text-electric-cyan bg-electric-cyan/10 px-3 py-1 rounded-full uppercase tracking-wider">
              Tecnologia para todos os setores
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white mt-4 mb-5">
              SOLUÇÕES SOB MEDIDA PARA CADA REALIDADE.
            </h2>
            <p className="text-slate-400 text-base">
              Desenvolvemos engenharia integrada e inteligência financeira customizadas para atender os requisitos de cada mercado.
            </p>
          </div>

          {/* Segments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {segments.map((seg, idx) => (
              <div 
                key={idx}
                className="glass-panel group relative overflow-hidden rounded-2xl border border-white/5 hover:border-electric-cyan/30 transition-all duration-300 p-8 h-[250px] flex flex-col justify-between text-left shadow-2xl"
              >
                {/* Background Tech design/gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#1b263b]/10 to-[#0d1b2a]/90 z-0" />
                <div className="absolute bottom-0 right-0 w-24 h-24 bg-electric-cyan/5 rounded-full blur-2xl pointer-events-none group-hover:bg-electric-cyan/10 transition-colors" />

                <div className="relative z-10 space-y-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-electric-cyan/30 transition-colors">
                    {seg.icon}
                  </div>
                  <h3 className="font-display font-black text-xl text-white tracking-wide">
                    {seg.title}
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed max-w-xs">
                    {seg.description}
                  </p>
                </div>

                <div className="relative z-10 text-xs font-bold text-electric-cyan group-hover:translate-x-1.5 transition-transform cursor-pointer">
                  Explorar Setor &rarr;
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
