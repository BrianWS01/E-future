export default function Partners() {
  const brands = [
    { name: "ambev", font: "font-sans font-black tracking-tighter" },
    { name: "GrupoBoticário", font: "font-serif italic font-bold tracking-tight text-xs" },
    { name: "brf", font: "font-sans font-extrabold tracking-widest uppercase text-sm" },
    { name: "Porto", font: "font-sans font-black tracking-tight" },
    { name: "vivo", font: "font-sans font-light tracking-wide italic" },
    { name: "SCANIA", font: "font-sans font-extrabold tracking-[0.2em] uppercase text-[10px]" },
    { name: "weg", font: "font-sans font-bold tracking-tighter text-sm uppercase" },
    { name: "Coca-Cola", font: "font-serif italic font-semibold tracking-tight" }
  ];

  return (
    <section className="py-12 bg-slate-950/20 border-b border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Caption */}
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] md:text-left select-none">
          Empresas que Confiam na E-Future
        </div>

        {/* Brand line list */}
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {brands.map((brand, idx) => (
            <span 
              key={idx}
              className={`${brand.font} text-slate-500 hover:text-electric-cyan transition-colors select-none duration-300`}
            >
              {brand.name}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}
