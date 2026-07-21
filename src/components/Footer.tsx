import { Zap, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-transparent border-t border-white/5 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12 text-left">
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <div 
              onClick={() => scrollToSection('hero')} 
              className="flex items-center gap-2 cursor-pointer group inline-flex"
            >
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 group-hover:border-cyan-500/50 transition-colors">
                <Zap className="w-4.5 h-4.5 text-electric-cyan" />
              </div>
              <span className="font-display font-bold text-xl tracking-wider text-white">
                E<span className="text-electric-cyan">FUTURE</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              Posicionados para a transição energética global. Integramos sistemas fotovoltaicos, carregamento elétrico inteligente e armazenamento de baterias (BESS) em novos modelos econômicos sem custo inicial.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/15 text-slate-400 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/15 text-slate-400 hover:text-white transition-colors" aria-label="GitHub">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
              <a href="mailto:contato@efuture.com.br" className="p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/15 text-slate-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links 1 Col */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-sm text-white tracking-wider uppercase">Soluções</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => scrollToSection('solutions')} className="text-slate-400 hover:text-electric-cyan transition-colors cursor-pointer">
                  Energia Solar PV
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('solutions')} className="text-slate-400 hover:text-electric-cyan transition-colors cursor-pointer">
                  Baterias BESS
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('solutions')} className="text-slate-400 hover:text-electric-cyan transition-colors cursor-pointer">
                  Pontos de Recarga
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('solutions')} className="text-slate-400 hover:text-electric-cyan transition-colors cursor-pointer">
                  Integração Solar + EV
                </button>
              </li>
            </ul>
          </div>

          {/* Links 2 Col */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-sm text-white tracking-wider uppercase">Modelos Financeiros</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => scrollToSection('business-models')} className="text-slate-400 hover:text-electric-cyan transition-colors cursor-pointer">
                  Solar por Investimento
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('business-models')} className="text-slate-400 hover:text-electric-cyan transition-colors cursor-pointer">
                  Aquisição Programada
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('business-models')} className="text-slate-400 hover:text-electric-cyan transition-colors cursor-pointer">
                  Mercado Livre (ACL)
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('business-models')} className="text-slate-400 hover:text-electric-cyan transition-colors cursor-pointer">
                  Gestão Inteligente EMS
                </button>
              </li>
            </ul>
          </div>

          {/* Links 3 Col: Institution */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-sm text-white tracking-wider uppercase">Contato Direto</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>Atendimento Comercial SP & Região</li>
              <li>+55 (11) 99999-9999</li>
              <li>contato@efuture.com.br</li>
              <li>Segunda a Sexta, 8h às 18h</li>
            </ul>
          </div>
        </div>

        {/* Footer Bottom info */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div>
            &copy; {currentYear} E Future. Todos os direitos reservados. CNPJ: 00.000.000/0001-00
          </div>
          <div className="font-medium text-slate-400">
            E Future &mdash; Conectando energia, mobilidade e inovação.
          </div>
        </div>

      </div>
    </footer>
  );
}
