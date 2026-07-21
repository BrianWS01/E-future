import { useState, useEffect } from 'react';
import { Sun, Battery, Car, Home, Globe, Info } from 'lucide-react';

export default function EnergySimulator() {
  const [solarActive, setSolarActive] = useState(true);
  const [bessActive, setBessActive] = useState(true);
  const [evActive, setEvActive] = useState(true);
  
  // Simulated dynamic values
  const [batteryCharge, setBatteryCharge] = useState(72);

  // Node parameters
  const solarGen = solarActive ? 8.2 : 0;
  const houseLoad = 2.4;
  const evLoad = evActive ? 7.2 : 0;
  
  // Flow logic
  let netPower = solarGen - houseLoad - evLoad;
  let bessFlow = 0; // 0 = standby, positive = charging, negative = discharging
  let gridFlow = 0; // positive = exporting (feeding grid), negative = importing

  if (bessActive) {
    if (netPower > 0) {
      // Solar surplus: charge battery up to max rate (e.g. 5kW)
      bessFlow = Math.min(netPower, 5.0);
      gridFlow = netPower - bessFlow;
    } else {
      // Deficit: discharge battery to cover deficit up to max discharge rate (e.g. 6kW)
      bessFlow = Math.max(netPower, -6.0);
      gridFlow = netPower - bessFlow;
    }
  } else {
    bessFlow = 0;
    gridFlow = netPower;
  }

  // Round values
  const formattedSolar = solarGen.toFixed(1);
  const formattedHouse = houseLoad.toFixed(1);
  const formattedEV = evLoad.toFixed(1);
  const formattedBess = Math.abs(bessFlow).toFixed(1);
  const formattedGrid = Math.abs(gridFlow).toFixed(1);

  // Environmental metric / Daily savings estimation
  const dailySavings = ((solarGen * 5.5 * 0.85) + (evActive ? 15.0 : 0)).toFixed(2);

  // Dynamic status messages
  const getBessStatusText = () => {
    if (!bessActive) return 'Desconectado';
    if (bessFlow > 0.1) return `Recarregando (+${formattedBess} kW)`;
    if (bessFlow < -0.1) return `Descarregando (-${formattedBess} kW)`;
    return 'Standby / Carregado';
  };

  const getGridStatusText = () => {
    if (gridFlow > 0.1) return `Injetando na Rede (+${formattedGrid} kW)`;
    if (gridFlow < -0.1) return `Consumindo da Rede (-${formattedGrid} kW)`;
    return 'Rede Equilibrada (0.0 kW)';
  };

  // Slowly animate battery status if discharging or charging
  useEffect(() => {
    const interval = setInterval(() => {
      setBatteryCharge((prev) => {
        if (bessActive && bessFlow > 0.1 && prev < 100) {
          return Math.min(prev + 1, 100);
        }
        if (bessActive && bessFlow < -0.1 && prev > 10) {
          return Math.max(prev - 1, 10);
        }
        return prev;
      });
    }, 8000);
    return () => clearInterval(interval);
  }, [bessActive, bessFlow]);

  return (
    <section id="simulator" className="py-24 bg-transparent border-y border-white/5 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/3 left-10 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-semibold text-electric-cyan uppercase tracking-wider">
            Tecnologia Interativa
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white mt-3 mb-6">
            Ecossistema de Energia em Tempo Real
          </h2>
          <p className="text-slate-400 text-lg">
            Veja como a E Future integra geração solar, baterias inteligentes (BESS) e mobilidade elétrica em um único fluxo de consumo gerenciável. Ative ou desative os módulos para simular diferentes cenários.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Column 1: Controller Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl glass-panel border border-white/5 space-y-6">
              <h3 className="font-display font-bold text-lg text-white border-b border-white/5 pb-3">
                Controle do Sistema
              </h3>

              {/* Solar Toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${solarActive ? 'bg-amber-500/10 text-amber-400' : 'bg-slate-800 text-slate-500'}`}>
                    <Sun className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">Geração Solar</h4>
                    <p className="text-xs text-slate-400">Placas Solares no Telhado</p>
                  </div>
                </div>
                <button
                  onClick={() => setSolarActive(!solarActive)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none cursor-pointer ${
                    solarActive ? 'bg-electric-cyan' : 'bg-slate-800'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-slate-950 transition-transform duration-200 ${
                      solarActive ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* BESS Battery Toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${bessActive ? 'bg-emerald-500/10 text-electric-emerald' : 'bg-slate-800 text-slate-500'}`}>
                    <Battery className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">Bateria BESS</h4>
                    <p className="text-xs text-slate-400">Armazenamento Residencial</p>
                  </div>
                </div>
                <button
                  onClick={() => setBessActive(!bessActive)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none cursor-pointer ${
                    bessActive ? 'bg-electric-emerald' : 'bg-slate-800'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-slate-950 transition-transform duration-200 ${
                      bessActive ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* EV Wallbox Toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 hover:border-electric-cyan/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${evActive ? 'bg-electric-cyan/10 text-electric-cyan' : 'bg-slate-800 text-slate-500'}`}>
                    <Car className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-white">Carregador EV</h4>
                    <p className="text-xs text-slate-400">Wallbox Veículo Elétrico</p>
                  </div>
                </div>
                <button
                  onClick={() => setEvActive(!evActive)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-200 focus:outline-none cursor-pointer ${
                    evActive ? 'bg-electric-cyan' : 'bg-slate-800'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full bg-slate-950 transition-transform duration-200 ${
                      evActive ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Live Metrics Widget */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="font-semibold text-sm text-slate-300">Simulação de Retorno</h4>
                <div className="flex items-center gap-1 text-slate-400 text-xs">
                  <Info className="w-3.5 h-3.5" /> Est. Diária
                </div>
              </div>
              <div className="text-3xl font-display font-extrabold text-white">
                R$ {dailySavings} <span className="text-sm font-normal text-slate-400">/ dia poupados</span>
              </div>
              <div className="text-xs text-slate-400 leading-relaxed">
                *Cálculo aproximado baseado em radiação solar média de 5.5 horas diárias e substituição de combustível fóssil no veículo elétrico.
              </div>
            </div>
          </div>

          {/* Column 2: The Interactive SVG Canvas */}
          <div className="lg:col-span-8 flex justify-center items-center">
            <div className="relative w-full max-w-2xl bg-slate-900/60 p-8 rounded-3xl border border-white/5 shadow-inner">
              
              {/* Telemetry HUD display */}
              <div className="absolute top-4 left-4 right-4 flex justify-between bg-obsidian-dark/95 border border-white/10 rounded-xl px-4 py-2 text-xs font-mono text-slate-300 backdrop-blur-md">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-electric-cyan animate-pulse" />
                  STATUS: ONLINE
                </span>
                <span>GERAÇÃO SOLAR NET: {netPower > 0 ? `EXCEDENTE (+${netPower.toFixed(1)} kW)` : `CONSUMO (-${Math.abs(netPower).toFixed(1)} kW)`}</span>
              </div>

              {/* SVG Diagram Canvas */}
              <svg viewBox="0 0 600 400" className="w-full h-auto mt-6">
                {/* Connection energy flow paths */}
                
                {/* Solar to Hub */}
                <path
                  d="M 120 100 L 300 200"
                  fill="none"
                  stroke={solarActive ? "#f5b600" : "#1e293b"}
                  strokeWidth="3"
                  className={solarActive ? "energy-line text-electric-cyan" : ""}
                />
                
                {/* Battery to Hub */}
                <path
                  d="M 120 300 L 300 200"
                  fill="none"
                  stroke={bessActive && Math.abs(bessFlow) > 0.1 ? "#f5b600" : "#1e293b"}
                  strokeWidth="3"
                  className={bessActive && bessFlow > 0.1 ? "energy-line" : bessActive && bessFlow < -0.1 ? "energy-line text-electric-emerald" : ""}
                  style={{ animationDirection: bessFlow < -0.1 ? 'reverse' : 'normal' }}
                />

                {/* Hub to House */}
                <path
                  d="M 300 200 L 480 100"
                  fill="none"
                  stroke="#f5b600"
                  strokeWidth="3"
                  className="energy-line-slow"
                />

                {/* Hub to EV */}
                <path
                  d="M 300 200 L 480 300"
                  fill="none"
                  stroke={evActive ? "#f5b600" : "#1e293b"}
                  strokeWidth="3"
                  className={evActive ? "energy-line" : ""}
                />

                {/* Grid to Hub */}
                <path
                  d="M 300 40 L 300 200"
                  fill="none"
                  stroke={Math.abs(gridFlow) > 0.1 ? "#f5b600" : "#1e293b"}
                  strokeWidth="3"
                  className={Math.abs(gridFlow) > 0.1 ? "energy-line" : ""}
                  style={{ animationDirection: gridFlow > 0.1 ? 'reverse' : 'normal' }}
                />

                {/* --- Interactive Nodes --- */}

                {/* Central Hub (Power Distribution Center) */}
                <circle cx="300" cy="200" r="28" fill="#1b263b" stroke="#f5b600" strokeWidth="2" className="drop-shadow-[0_0_10px_rgba(245,182,0,0.4)]" />
                <text x="300" y="204" textAnchor="middle" fill="#f5b600" fontSize="12" fontWeight="bold" fontFamily="monospace">EMS</text>

                {/* 1. Solar Panels Node */}
                <g className="cursor-pointer" onClick={() => setSolarActive(!solarActive)}>
                  <rect x="50" y="55" width="140" height="90" rx="12" fill={solarActive ? "#1b263b" : "#0d1527"} stroke={solarActive ? "#f5b600" : "#1e293b"} strokeWidth="2" className="transition-all duration-300" />
                  <circle cx="120" cy="90" r="18" fill="rgba(245, 182, 0, 0.1)" />
                  <g transform="translate(106, 76)">
                    <Sun className={`w-7 h-7 text-amber-500 transition-transform ${solarActive ? 'rotate-45' : ''}`} />
                  </g>
                  <text x="120" y="128" textAnchor="middle" fill="white" fontSize="11" fontWeight="600" fontFamily="sans-serif">Solar: {formattedSolar} kW</text>
                </g>

                {/* 2. Battery BESS Node */}
                <g className="cursor-pointer" onClick={() => setBessActive(!bessActive)}>
                  <rect x="50" y="255" width="140" height="90" rx="12" fill={bessActive ? "#1b263b" : "#0d1527"} stroke={bessActive ? "#f5b600" : "#1e293b"} strokeWidth="2" />
                  <circle cx="120" cy="290" r="18" fill="rgba(245, 182, 0, 0.1)" />
                  <g transform="translate(106, 276)">
                    <Battery className="w-7 h-7 text-electric-emerald" />
                  </g>
                  <text x="120" y="328" textAnchor="middle" fill="white" fontSize="11" fontWeight="600" fontFamily="sans-serif">BESS: {batteryCharge}%</text>
                </g>

                {/* 3. Grid Node */}
                <g>
                  <rect x="230" y="5" width="140" height="65" rx="12" fill="#1b263b" stroke="#f5b600" strokeWidth="2" />
                  <g transform="translate(288, 15)">
                    <Globe className="w-6 h-6 text-electric-cyan" />
                  </g>
                  <text x="300" y="58" textAnchor="middle" fill="white" fontSize="10" fontWeight="600" fontFamily="sans-serif">Rede: {formattedGrid} kW</text>
                </g>

                {/* 4. Smart House Node */}
                <g>
                  <rect x="410" y="55" width="140" height="90" rx="12" fill="#1b263b" stroke="#f5b600" strokeWidth="2" />
                  <circle cx="480" cy="90" r="18" fill="rgba(245, 182, 0, 0.1)" />
                  <g transform="translate(466, 76)">
                    <Home className="w-7 h-7 text-electric-cyan" />
                  </g>
                  <text x="480" y="128" textAnchor="middle" fill="white" fontSize="11" fontWeight="600" fontFamily="sans-serif">Residência: {formattedHouse} kW</text>
                </g>

                {/* 5. EV Charger Node */}
                <g className="cursor-pointer" onClick={() => setEvActive(!evActive)}>
                  <rect x="410" y="255" width="140" height="90" rx="12" fill={evActive ? "#1b263b" : "#0d1527"} stroke={evActive ? "#f5b600" : "#1e293b"} strokeWidth="2" />
                  <circle cx="480" cy="290" r="18" fill="rgba(245, 182, 0, 0.1)" />
                  <g transform="translate(466, 276)">
                    <Car className="w-7 h-7 text-electric-cyan" />
                  </g>
                  <text x="480" y="328" textAnchor="middle" fill="white" fontSize="11" fontWeight="600" fontFamily="sans-serif">Veículo: {formattedEV} kW</text>
                </g>
              </svg>

              {/* Status footer bar inside SVGs container */}
              <div className="grid grid-cols-2 gap-4 mt-6 pt-4 border-t border-white/5 text-xs">
                <div className="bg-white/5 rounded-lg p-2.5 text-left border border-white/5">
                  <div className="text-slate-400 font-semibold mb-1">ARMAZENAMENTO BESS</div>
                  <div className="font-bold text-white text-sm">{getBessStatusText()}</div>
                </div>
                <div className="bg-white/5 rounded-lg p-2.5 text-left border border-white/5">
                  <div className="text-slate-400 font-semibold mb-1">REDE ELÉTRICA</div>
                  <div className="font-bold text-white text-sm">{getGridStatusText()}</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
