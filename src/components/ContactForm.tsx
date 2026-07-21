import { useState } from 'react';
import { Send, CheckCircle2, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';

export default function ContactForm() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    profile: 'comercial',
    bill: '1000-5000',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 bg-transparent relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-electric-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-electric-emerald/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Context, credentials & text */}
          <div className="lg:col-span-5 text-left space-y-8">
            <div>
              <span className="text-sm font-semibold text-electric-cyan uppercase tracking-wider">
                Contato & Atendimento
              </span>
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3 mb-6">
                Pronto para o Futuro?
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Entre em contato com nossa equipe de engenharia e estruturação financeira. Avaliaremos o seu perfil e apresentaremos as opções ideais de economia sem investimento inicial.
              </p>
            </div>

            {/* Info cards */}
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="p-3 rounded-lg bg-electric-cyan/10 text-electric-cyan">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-white">Retorno Ágil</h4>
                  <p className="text-xs text-slate-400">Resposta técnica comercial em até 2 horas úteis.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                <div className="p-3 rounded-lg bg-electric-emerald/10 text-electric-emerald">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm text-white">Estudo de Viabilidade Grátis</h4>
                  <p className="text-xs text-slate-400">Dimensionamento solar preliminar sem custos adicionais.</p>
                </div>
              </div>
            </div>

            {/* Direct contact channels */}
            <div className="pt-6 border-t border-white/5 space-y-3">
              <a href="mailto:contato@efuture.com.br" className="flex items-center gap-2 text-slate-300 hover:text-electric-cyan transition-colors text-sm">
                <Mail className="w-4 h-4 text-electric-cyan" /> contato@efuture.com.br
              </a>
              <a href="tel:+5511999999999" className="flex items-center gap-2 text-slate-300 hover:text-electric-cyan transition-colors text-sm">
                <Phone className="w-4 h-4 text-electric-cyan" /> +55 (11) 99999-9999
              </a>
            </div>
          </div>

          {/* Right Column: Premium Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-8 sm:p-10 rounded-3xl border border-white/5 shadow-2xl relative">
              
              {isSubmitted ? (
                /* Success State */
                <div className="py-16 text-center space-y-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-electric-emerald/10 text-electric-emerald mb-4">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white">Solicitação Enviada!</h3>
                  <p className="text-slate-400 text-sm max-w-sm mx-auto leading-relaxed">
                    Sua viabilidade preliminar foi enviada aos nossos engenheiros. Um de nossos especialistas em estruturação energética entrará em contato em breve.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-slate-300 hover:text-white transition-colors cursor-pointer"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              ) : (
                /* Form State */
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="font-display font-bold text-xl text-white mb-4 border-b border-white/5 pb-3">
                    Estudo de Viabilidade Preliminar
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div className="space-y-2 text-left">
                      <label className="text-xs font-semibold text-slate-400 uppercase">Nome Completo</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formState.name}
                        onChange={handleInputChange}
                        placeholder="Ex: João da Silva"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-electric-cyan text-white text-sm outline-none transition-colors placeholder:text-slate-600"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2 text-left">
                      <label className="text-xs font-semibold text-slate-400 uppercase">E-mail</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formState.email}
                        onChange={handleInputChange}
                        placeholder="Ex: joao@suaempresa.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-electric-cyan text-white text-sm outline-none transition-colors placeholder:text-slate-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Phone */}
                    <div className="space-y-2 text-left">
                      <label className="text-xs font-semibold text-slate-400 uppercase">WhatsApp / Telefone</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formState.phone}
                        onChange={handleInputChange}
                        placeholder="Ex: (11) 99999-9999"
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-electric-cyan text-white text-sm outline-none transition-colors placeholder:text-slate-600"
                      />
                    </div>

                    {/* Profile */}
                    <div className="space-y-2 text-left">
                      <label className="text-xs font-semibold text-slate-400 uppercase">Seu Perfil</label>
                      <select
                        name="profile"
                        value={formState.profile}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-electric-cyan text-white text-sm outline-none transition-colors cursor-pointer"
                      >
                        <option value="residencial">Residencial</option>
                        <option value="comercial">Comercial / Empresa</option>
                        <option value="industrial">Industrial</option>
                        <option value="investidor">Investidor</option>
                      </select>
                    </div>
                  </div>

                  {/* Monthly Bill Select */}
                  <div className="space-y-2 text-left">
                    <label className="text-xs font-semibold text-slate-400 uppercase">Gasto Estimado Mensal com Energia</label>
                    <select
                      name="bill"
                      value={formState.bill}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-electric-cyan text-white text-sm outline-none transition-colors cursor-pointer"
                    >
                      <option value="under-1000">Até R$ 1.000 / mês</option>
                      <option value="1000-5000">De R$ 1.000 a R$ 5.000 / mês</option>
                      <option value="5000-15000">De R$ 5.000 a R$ 15.000 / mês</option>
                      <option value="above-15000">Mais de R$ 15.000 / mês</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div className="space-y-2 text-left">
                    <label className="text-xs font-semibold text-slate-400 uppercase">Detalhes Adicionais</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={formState.message}
                      onChange={handleInputChange}
                      placeholder="Fale mais sobre seu telhado, quantidade de carros ou objetivos com armazenamento..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/10 focus:border-electric-cyan text-white text-sm outline-none transition-colors resize-none placeholder:text-slate-600"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-xl text-base font-bold text-slate-950 bg-electric-cyan hover:bg-cyan-400 shadow-[0_0_20px_rgba(0,229,255,0.2)] disabled:bg-slate-800 disabled:text-slate-500 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-slate-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Processando dados...
                      </>
                    ) : (
                      <>
                        Enviar Solicitação <Send className="w-4 h-4 text-slate-950" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
