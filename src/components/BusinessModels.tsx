import { useState } from 'react';
import { ShieldAlert, Award, CheckCircle, ArrowRight } from 'lucide-react';

export default function BusinessModels() {
  const [activeTab, setActiveTab] = useState(0);

  const models = [
    {
      title: "Energia Solar por Investimento",
      tagline: "Geração Solar sem Desembolso de Caixa (Capex Zero)",
      description: "Um investidor parceiro financia 100% dos equipamentos e da instalação. Sua empresa ou residência passa a economizar na conta de luz imediatamente. Parte da economia gerada é usada para pagar o investidor, e a E Future gerencia toda a operação técnica e contratual.",
      points: [
        "Investimento inicial R$ 0,00",
        "Redução imediata na conta de energia",
        "Operação técnica gerenciada pela E Future",
        "Contratos seguros e auditados"
      ],
      highlight: "Ideal para: Empresas comerciais, indústrias e clientes residenciais de médio/alto consumo."
    },
    {
      title: "Aquisição Programada",
      tagline: "Performance e Transferência de Patrimônio",
      description: "Modelo financeiro similar ao leasing. Durante o contrato (cerca de 10 anos), a economia gerada é dividida entre o cliente e o investidor. Ao final do contrato, a usina solar passa a pertencer integralmente ao cliente, e 100% da economia passa a ser sua.",
      points: [
        "Transferência definitiva do sistema ao final do contrato",
        "Participação financeira reduzida do cliente durante a vigência",
        "Valorização imobiliária imediata do imóvel",
        "Equipamentos premium com garantia estendida de fabricante"
      ],
      highlight: "Ideal para: Proprietários de imóveis comerciais e residenciais com foco em patrimônio de longo prazo."
    },
    {
      title: "Mercado Livre de Energia",
      tagline: "Negociação Direta e Economia de até 35%",
      description: "Consultoria e assessoria completa para a migração ao Ambiente de Contratação Livre (ACL). Analisamos a viabilidade jurídica e financeira, estruturamos a compra estratégica de energia incentivada e gerimos as obrigações mensais junto à CCEE.",
      points: [
        "Liberdade para escolher seu fornecedor de energia",
        "Contratos de curto, médio ou longo prazo",
        "Isenção ou redução de taxas de distribuição",
        "Gestão mensal especializada do portfólio"
      ],
      highlight: "Ideal para: Empresas conectadas na média ou alta tensão com contas de energia acima de R$ 10.000/mês."
    },
    {
      title: "Gestão de Energia (EMS)",
      tagline: "Monitoramento Ativo e Redução de Perdas",
      description: "Integramos medidores de alta precisão ao nosso Energy Management System. Otimizamos demandas contratadas, mitigamos multas de fator de potência (reativos) e identificamos desperdícios operacionais nas suas instalações.",
      points: [
        "Auditoria de contas e detecção de cobranças indevidas",
        "Gráficos de consumo e demanda em tempo real",
        "Alertas automatizados de desvios e sobrecargas",
        "Ajuste automático de contratos de demanda junto à concessionária"
      ],
      highlight: "Ideal para: Redes de supermercados, shoppings, indústrias e redes hoteleiras."
    }
  ];

  return (
    <section id="business-models" className="py-24 bg-transparent border-y border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 text-left">
            <span className="text-sm font-semibold text-electric-emerald uppercase tracking-wider">
              Área 02 — Investimentos e Mercado
            </span>
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3">
              Modelos Financeiros & Inteligência de Mercado
            </h2>
          </div>
          <div className="lg:col-span-4 text-left lg:text-right">
            <p className="text-slate-400 text-sm max-w-sm">
              Operações estruturadas sob criteriosa análise técnica, jurídica e tributária, garantindo a rentabilidade do investidor e o ganho real do cliente.
            </p>
          </div>
        </div>

        {/* Tab System Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Tabs Selector List */}
          <div className="lg:col-span-4 space-y-4">
            {models.map((model, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left p-5 rounded-xl border transition-all duration-300 flex items-center justify-between cursor-pointer ${
                  activeTab === idx
                    ? 'bg-cyan-500/10 border-electric-cyan text-white shadow-[0_0_15px_rgba(0,229,255,0.1)]'
                    : 'bg-white/5 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/10'
                }`}
              >
                <span className="font-display font-semibold text-base">{model.title}</span>
                <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${activeTab === idx ? 'translate-x-1 text-electric-cyan' : 'text-slate-500'}`} />
              </button>
            ))}

            {/* Regulatory compliance footer note */}
            <div className="p-5 rounded-xl bg-amber-500/5 border border-amber-500/20 text-left space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-semibold text-xs">
                <ShieldAlert className="w-4 h-4 flex-shrink-0" />
                PROCESSO DE APROVAÇÃO E SEGURANÇA
              </div>
              <p className="text-slate-400 text-xs leading-relaxed">
                Os modelos de investimento e mercado livre passam por análise criteriosa de score financeiro e viabilidade de rede. Garantimos mitigação total de riscos operacionais.
              </p>
            </div>
          </div>

          {/* Active Tab View details */}
          <div className="lg:col-span-8">
            <div className="glass-panel p-8 sm:p-10 rounded-2xl text-left border border-white/5 flex flex-col justify-between h-full min-h-[450px]">
              <div>
                <span className="text-xs font-bold text-electric-cyan bg-electric-cyan/10 px-3 py-1 rounded-full uppercase tracking-wider">
                  {models[activeTab].tagline}
                </span>

                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-6 mb-4">
                  {models[activeTab].title}
                </h3>

                <p className="text-slate-400 text-base leading-relaxed mb-8">
                  {models[activeTab].description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {models[activeTab].points.map((point, index) => (
                    <div key={index} className="flex items-start gap-2.5">
                      <CheckCircle className="w-5 h-5 text-electric-emerald flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-300">{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom footer tag */}
              <div className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center gap-3">
                <Award className="w-5 h-5 text-electric-emerald flex-shrink-0" />
                <span className="text-sm text-slate-300 font-medium">{models[activeTab].highlight}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
