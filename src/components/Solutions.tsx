import { Sun, Battery, Zap, Shield, Cpu, Activity } from 'lucide-react';

export default function Solutions() {
  const solutions = [
    {
      icon: <Sun className="w-6 h-6 text-electric-cyan" />,
      title: "Energia Solar Fotovoltaica",
      description: "Do dimensionamento técnico e homologação à instalação e monitoramento em tempo real. Soluções de alta performance para residências, empresas, indústrias e agronegócio.",
      details: ["Estudo de viabilidade técnica", "Projetos e Homologação na concessionária", "Instalação técnica especializada", "Monitoramento via App 24/7"]
    },
    {
      icon: <Battery className="w-6 h-6 text-electric-emerald" />,
      title: "BESS — Armazenamento de Energia",
      description: "Bancos de baterias inteligentes para backup automático em quedas de rede, Peak Shaving (redução de pico de demanda) e armazenamento do excedente solar diurno para uso à noite.",
      details: ["Backup crítico imediato", "Peak Shaving corporativo", "Microrredes e sistemas híbridos", "Integração inteligente com painéis"]
    },
    {
      icon: <Zap className="w-6 h-6 text-blue-400" />,
      title: "Mobilidade Elétrica (AC / DC)",
      description: "Portfólio completo de carregadores para veículos elétricos. De wallboxes residenciais (AC) a carregadores rápidos e ultrarrápidos de corrente contínua (DC) para frotas e comércios.",
      details: ["Wallboxes residenciais inteligentes", "Carregadores corporativos AC", "Estações DC rápidas e ultrarrápidas", "Compatibilidade universal de plugs"]
    },
    {
      icon: <Shield className="w-6 h-6 text-purple-400" />,
      title: "Projeto Turn-Key (Pontos de Recarga)",
      description: "Entregamos a infraestrutura de recarga pronta para uso. Cuidamos do projeto elétrico, cabeamento estruturado, proteções, obra civil, comissionamento e sinalização visual.",
      details: ["Infraestrutura e cabeamento", "Quadros de distribuição dedicados", "Pintura e adequação civil", "Homologação e treinamento"]
    },
    {
      icon: <Cpu className="w-6 h-6 text-pink-400" />,
      title: "Integração Solar + Veículo Elétrico",
      description: "Projetamos sistemas de geração considerando o consumo do seu veículo elétrico. Abasteça seu automóvel de forma 100% sustentável e reduza seu custo de combustível a quase zero.",
      details: ["Dimensionamento integrado", "Otimização de consumo no telhado", "Independência total de combustíveis", "Retorno de investimento acelerado"]
    },
    {
      icon: <Activity className="w-6 h-6 text-amber-400" />,
      title: "Carregadores Inteligentes & EMS",
      description: "Equipamentos de recarga de última geração conectados a sistemas de gerenciamento ativo. Permitem balanceamento de carga dinâmico e priorização do uso de energia solar direta.",
      details: ["Priorização de energia solar", "Balanceamento de carga dinâmico", "Controle e agendamento via aplicativo", "Relatórios e rateio em condomínios"]
    }
  ];

  return (
    <section id="solutions" className="py-24 bg-transparent relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-1/4 left-10 w-72 h-72 bg-electric-cyan/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-10 w-72 h-72 bg-purple-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm font-semibold text-electric-cyan uppercase tracking-wider">
            Área 01 — Soluções Energéticas
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3 mb-6">
            Construindo o Ecossistema do Amanhã
          </h2>
          <p className="text-slate-400 text-lg">
            Combinamos geração, acúmulo e consumo inteligente em soluções de engenharia completas para pessoas, condomínios e negócios.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((item, index) => (
            <div 
              key={index}
              className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col justify-between text-left group"
            >
              <div>
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-white/20 transition-all mb-6">
                  {item.icon}
                </div>

                <h3 className="font-display font-bold text-xl text-white mb-4">
                  {item.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {/* Specs Check */}
              <ul className="space-y-2 border-t border-white/5 pt-4">
                {item.details.map((detail, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-electric-cyan" />
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
