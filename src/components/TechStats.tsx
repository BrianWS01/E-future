import { useEffect, useRef } from 'react';

interface Point3D {
  x: number;
  y: number;
  z: number;
  color: string;
}

export default function TechStats() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = 450);
    let height = (canvas.height = 400);
    const radius = 130; // Radius of the globe
    const particles: Point3D[] = [];
    let angleY = 0.002; // Rotation speed
    let currentAngleY = 0;

    const handleResize = () => {
      if (!canvas) return;
      // Fixed aspect ratio container
      width = canvas.width = canvas.parentElement?.clientWidth || 450;
      height = canvas.height = 400;
    };
    
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call

    // Generate points on a sphere using Fibonacci lattice (Spiral)
    const pointsCount = 350;
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle in radians

    for (let i = 0; i < pointsCount; i++) {
      const y = 1 - (i / (pointsCount - 1)) * 2; // y goes from 1 to -1
      const rad = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i; // golden angle increment

      const x = Math.cos(theta) * rad;
      const z = Math.sin(theta) * rad;

      // Group points slightly to simulate continents / land clusters
      const isLand = (Math.sin(x * 3) * Math.cos(y * 3) + Math.sin(z * 2)) > -0.2;

      particles.push({
        x: x * radius,
        y: y * radius,
        z: z * radius,
        color: isLand ? 'rgba(245, 182, 0, 0.65)' : 'rgba(71, 85, 105, 0.15)', // Land: brand yellow. Ocean: faint blue/slate.
      });
    }

    // Animation loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const fov = 400; // Perspective zoom field of view

      currentAngleY += angleY;
      const cosY = Math.cos(currentAngleY);
      const sinY = Math.sin(currentAngleY);

      // Tilt the globe slightly on X-axis (23 degrees)
      const cosX = Math.cos(0.4);
      const sinX = Math.sin(0.4);

      // Sort particles by Z index (depth) for proper 3D rendering (back to front)
      const projected = particles
        .map((p) => {
          // 1. Rotate around Y-axis
          let x1 = p.x * cosY - p.z * sinY;
          let z1 = p.z * cosY + p.x * sinY;

          // 2. Rotate around X-axis (tilt)
          let y2 = p.y * cosX - z1 * sinX;
          let z2 = z1 * cosX + p.y * sinX;

          // 3. Perspective projection calculation
          const scale = fov / (fov + z2);
          const screenX = cx + x1 * scale;
          const screenY = cy + y2 * scale;

          return {
            x: screenX,
            y: screenY,
            z: z2,
            scale,
            color: p.color,
          };
        })
        // Sort: draw particles furthest away first
        .sort((a, b) => b.z - a.z);

      // Render the points
      projected.forEach((p) => {
        // Fade out nodes that are on the back side of the sphere (Z > 0)
        const alpha = p.z > 0 ? 0.3 : 1.0;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.6, p.scale * 1.5), 0, Math.PI * 2);
        
        // Apply glow to land nodes
        if (p.color.includes('245')) {
          ctx.fillStyle = `rgba(245, 182, 0, ${alpha * 0.7})`;
          ctx.shadowColor = '#f5b600';
          ctx.shadowBlur = p.z < 0 ? 4 : 0; // Only glow front nodes
        } else {
          ctx.fillStyle = `rgba(71, 85, 105, ${alpha * 0.25})`;
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      });

      // Render glowing energy arcs connecting random points on the front of the globe
      ctx.shadowBlur = 0; // Reset shadow
      ctx.strokeStyle = 'rgba(245, 182, 0, 0.18)';
      ctx.lineWidth = 0.8;

      // Draw faint connections between nearby front nodes to simulate energy grid meshes
      for (let i = 0; i < projected.length; i += 8) {
        const p1 = projected[i];
        if (p1.z > 0) continue; // Skip back nodes

        for (let j = i + 1; j < projected.length; j += 15) {
          const p2 = projected[j];
          if (p2.z > 0) continue; // Skip back nodes

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 60) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section id="partners" className="py-20 bg-transparent border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Stats Details */}
        <div className="lg:col-span-7 text-left space-y-8">
          <div>
            <span className="text-sm font-semibold text-electric-cyan uppercase tracking-wider block mb-3">
              Resultados que Geram Impacto
            </span>
            <h2 className="font-display font-black text-4xl sm:text-5xl text-white leading-tight">
              NÚMEROS QUE REFLETEM NOSSO COMPROMISSO.
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-8 pt-4">
            {/* Stat 1 */}
            <div className="space-y-2 border-l border-white/10 pl-6">
              <div className="font-display font-black text-4xl sm:text-5xl text-electric-cyan tracking-tight">
                +250
              </div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Projetos Entregues
              </div>
            </div>

            {/* Stat 2 */}
            <div className="space-y-2 border-l border-white/10 pl-6">
              <div className="font-display font-black text-4xl sm:text-5xl text-electric-cyan tracking-tight">
                +180 <span className="text-lg font-bold text-white">MWp</span>
              </div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Instalados
              </div>
            </div>

            {/* Stat 3 */}
            <div className="space-y-2 border-l border-white/10 pl-6">
              <div className="font-display font-black text-4xl sm:text-5xl text-electric-cyan tracking-tight">
                +120
              </div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Empresas Atendidas
              </div>
            </div>

            {/* Stat 4 */}
            <div className="space-y-2 border-l border-white/10 pl-6">
              <div className="font-display font-black text-4xl sm:text-5xl text-electric-cyan tracking-tight">
                +95%
              </div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Índice de Satisfação
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Rotating Globe canvas */}
        <div className="lg:col-span-5 flex justify-center items-center relative h-[400px]">
          {/* Ambient space glow behind globe */}
          <div className="absolute w-72 h-72 rounded-full bg-electric-cyan/5 blur-[80px] pointer-events-none" />
          <canvas
            ref={canvasRef}
            className="w-full max-w-[450px] h-[400px] pointer-events-none z-10"
          />
        </div>

      </div>
    </section>
  );
}
