import { useState, useEffect } from 'react';
import { Sun, AlertTriangle, Battery, ShieldAlert, X } from 'lucide-react';

interface PowerSwitcherProps {
  isSolar: boolean;
  onToggle: (val: boolean) => void;
}

export default function PowerSwitcher({ isSolar, onToggle }: PowerSwitcherProps) {
  const [co2Saved, setCo2Saved] = useState(0.0);
  const [co2Emitted, setCo2Emitted] = useState(0.0);
  const [isMobileOpen, setIsMobileOpen] = useState(false); // Controls mobile modal expansion

  // Counter logic for telemetry demo
  useEffect(() => {
    const timer = setInterval(() => {
      if (isSolar) {
        setCo2Saved((prev) => prev + 0.014);
      } else {
        setCo2Emitted((prev) => prev + 0.042);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [isSolar]);

  const toggleModal = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const renderCardContent = (showCloseButton = false) => (
    <div className="glass-panel border border-white/10 p-5 rounded-2xl w-[280px] text-left shadow-2xl flex flex-col gap-4 backdrop-blur-md relative overflow-hidden bg-slate-950/95">
      {/* Close button for mobile modal */}
      {showCloseButton && (
        <button 
          onClick={toggleModal}
          className="absolute top-3 right-3 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}

      {/* Glow behind */}
      <div className={`absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl pointer-events-none transition-all duration-500 ${
        isSolar ? 'bg-[#f5b600]/10' : 'bg-red-500/10'
      }`} />

      {/* Live Status Header */}
      <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${
            isSolar ? 'bg-[#00fa9a] animate-pulse' : 'bg-red-500 animate-pulse'
          }`} />
          <span className={`text-[9px] font-black uppercase tracking-wider ${
            isSolar ? 'text-[#00fa9a]' : 'text-red-400'
          }`}>
            {isSolar ? 'Carbono Zero (Solar + BESS)' : 'Rede Elétrica Comum'}
          </span>
        </div>
        {isSolar ? (
          <Sun className="w-3.5 h-3.5 text-[#f5b600] animate-spin-slow" />
        ) : (
          <AlertTriangle className="w-3.5 h-3.5 text-red-500 animate-bounce" />
        )}
      </div>

      {/* Action Toggle Switch */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="text-xs font-extrabold text-white">Alimentação do Site</span>
          <span className="text-[9px] text-slate-400 mt-0.5">Clique para simular a fonte</span>
        </div>

        {/* Custom toggle slider */}
        <button
          onClick={() => onToggle(!isSolar)}
          className={`w-12 h-6.5 rounded-full p-1 transition-all duration-300 relative focus:outline-none border border-white/10 cursor-pointer ${
            isSolar ? 'bg-[#f5b600]/25' : 'bg-slate-800'
          }`}
        >
          <div
            className={`w-4.5 h-4.5 rounded-full transition-all duration-300 transform flex items-center justify-center ${
              isSolar 
                ? 'translate-x-5.5 bg-[#f5b600]' 
                : 'translate-x-0 bg-slate-400'
            }`}
          >
            {isSolar ? (
              <Battery className="w-2.5 h-2.5 text-slate-950" />
            ) : (
              <ShieldAlert className="w-2.5 h-2.5 text-slate-900" />
            )}
          </div>
        </button>
      </div>

      {/* Live session statistics */}
      <div className="bg-slate-900/80 p-3 rounded-xl border border-white/5 flex flex-col gap-1 text-[11px] font-mono">
        {isSolar ? (
          <div className="flex justify-between items-center text-[#00fa9a]">
            <span>CO₂ Evitado na sessão:</span>
            <span className="font-bold">{co2Saved.toFixed(3)}g</span>
          </div>
        ) : (
          <div className="flex justify-between items-center text-red-400">
            <span>Pegada de Carbono:</span>
            <span className="font-bold">+{co2Emitted.toFixed(3)}g CO₂</span>
          </div>
        )}
        <div className="flex justify-between items-center text-slate-400 text-[9px] pt-1.5 border-t border-white/5">
          <span>Eficiência do site:</span>
          <span className={isSolar ? 'text-white' : 'text-slate-500'}>
            {isSolar ? 'A+ (100% Renovável)' : 'D (Combustíveis Fósseis)'}
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. DESKTOP VIEW: Always expanded in the bottom-right corner */}
      <div className="hidden lg:block fixed bottom-6 right-6 z-50">
        {renderCardContent(false)}
      </div>

      {/* 2. MOBILE VIEW: Collapsed floating round action button */}
      <div className="lg:hidden fixed bottom-6 right-6 z-50">
        <button
          onClick={toggleModal}
          className={`w-12 h-12 rounded-full border shadow-2xl flex items-center justify-center focus:outline-none transition-all duration-300 cursor-pointer ${
            isSolar 
              ? 'bg-slate-950/90 border-[#f5b600]/40 text-[#f5b600] hover:bg-[#f5b600]/10 shadow-[0_0_15px_rgba(245,182,0,0.3)] animate-pulse' 
              : 'bg-slate-950/90 border-red-500/40 text-red-500 hover:bg-red-500/10 shadow-[0_0_15px_rgba(239,68,68,0.3)]'
          }`}
        >
          {isSolar ? (
            <Sun className="w-6 h-6 animate-spin-slow" />
          ) : (
            <AlertTriangle className="w-6 h-6 animate-bounce" />
          )}
        </button>
      </div>

      {/* 3. MOBILE MODAL OVERLAY: Displayed when mobile FAB is clicked */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="animate-scale-up relative">
            {renderCardContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
