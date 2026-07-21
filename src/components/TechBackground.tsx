import { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
}

interface Trace {
  points: Point[];
  pulses: number[];      // Current progress of active pulses (0 to 1)
  pulseSpeeds: number[]; // Speed of each pulse
  isActive: boolean;     // Highlighted by mouse proximity
}

interface TechBackgroundProps {
  isSolar?: boolean;
}

export default function TechBackground({ isSolar = true }: TechBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isSolarRef = useRef(isSolar);

  // Sync ref to avoid rebuilding useEffect dependencies
  useEffect(() => {
    isSolarRef.current = isSolar;
  }, [isSolar]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let traces: Trace[] = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: null as number | null,
      y: null as number | null,
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initTraces();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Get point on a multi-segment line based on total length progress (0 to 1)
    const getPointOnPath = (points: Point[], progress: number): Point => {
      if (points.length < 2) return points[0] || { x: 0, y: 0 };
      
      const numSegments = points.length - 1;
      const targetSegment = Math.floor(progress * numSegments);
      const segmentProgress = (progress * numSegments) % 1;
      
      const start = points[Math.min(targetSegment, numSegments - 1)];
      const end = points[Math.min(targetSegment + 1, numSegments)];
      
      return {
        x: start.x + (end.x - start.x) * segmentProgress,
        y: start.y + (end.y - start.y) * segmentProgress,
      };
    };

    // Initialize random geometric paths representing copper PCB traces
    const initTraces = () => {
      traces = [];
      const numTraces = Math.min(25, Math.floor(width / 50)); // Responsive count

      for (let i = 0; i < numTraces; i++) {
        const points: Point[] = [];
        
        // Random starting point
        let currentX = Math.random() * width;
        let currentY = Math.random() * height;
        points.push({ x: currentX, y: currentY });

        // Add 3-5 random geometric orthogonal/diagonal segments (45 or 90 degrees)
        const segments = Math.floor(Math.random() * 3) + 3;
        let isHorizontal = Math.random() > 0.5;

        for (let s = 0; s < segments; s++) {
          const length = Math.random() * 120 + 50;
          const direction = Math.random() > 0.5 ? 1 : -1;

          if (isHorizontal) {
            // Horizontal move
            currentX += length * direction;
          } else {
            // 45 degrees diagonal move (aesthetic circuit design)
            currentX += length * direction * 0.707;
            currentY += length * direction * 0.707;
          }

          // Constrain within borders
          currentX = Math.max(20, Math.min(width - 20, currentX));
          currentY = Math.max(20, Math.min(height - 20, currentY));
          
          points.push({ x: currentX, y: currentY });
          isHorizontal = !isHorizontal;
        }

        // Initialize pulses on trace
        const pulses: number[] = [];
        const pulseSpeeds: number[] = [];
        const numPulses = Math.floor(Math.random() * 2) + 1; // 1 or 2 pulses per trace

        for (let p = 0; p < numPulses; p++) {
          pulses.push(Math.random() * -1.5); // Random delay offset
          pulseSpeeds.push(Math.random() * 0.002 + 0.0015); // Velocity
        }

        traces.push({
          points,
          pulses,
          pulseSpeeds,
          isActive: false,
        });
      }
    };

    // Draw and animate the circuit lines
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const isSolarActive = isSolarRef.current;
      const speedMultiplier = isSolarActive ? 1.0 : 0.2; // Dim, slow pulses if grid energy is active

      traces.forEach((trace) => {
        // Check mouse proximity
        let nearestToMouse = false;
        if (mouse.x !== null && mouse.y !== null && isSolarActive) {
          const startPt = trace.points[0];
          const dx = mouse.x - startPt.x;
          const dy = mouse.y - startPt.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            nearestToMouse = true;
          }
        }
        trace.isActive = nearestToMouse;

        // 1. Draw static copper circuit lines
        ctx.beginPath();
        ctx.moveTo(trace.points[0].x, trace.points[0].y);
        for (let k = 1; k < trace.points.length; k++) {
          ctx.lineTo(trace.points[k].x, trace.points[k].y);
        }
        
        const copperActiveColor = isSolarActive ? 'rgba(245, 182, 0, 0.25)' : 'rgba(156, 163, 175, 0.15)';
        const copperDefaultColor = isSolarActive ? 'rgba(71, 85, 105, 0.12)' : 'rgba(71, 85, 105, 0.04)';
        
        ctx.strokeStyle = trace.isActive ? copperActiveColor : copperDefaultColor;
        ctx.lineWidth = trace.isActive ? 2 : 1.2;
        ctx.stroke();

        // 2. Draw connector pads
        trace.points.forEach((pt, index) => {
          ctx.beginPath();
          if (index === 0) {
            ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = trace.isActive 
              ? (isSolarActive ? 'rgba(245, 182, 0, 0.6)' : 'rgba(156, 163, 175, 0.4)') 
              : 'rgba(71, 85, 105, 0.15)';
            ctx.fill();
          } else if (index === trace.points.length - 1) {
            ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
            ctx.strokeStyle = trace.isActive 
              ? (isSolarActive ? 'rgba(245, 182, 0, 0.6)' : 'rgba(156, 163, 175, 0.4)') 
              : 'rgba(71, 85, 105, 0.15)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        });

        // 3. Draw animated current pulse nodes
        trace.pulses.forEach((pulseProgress, pIdx) => {
          let newProgress = pulseProgress + trace.pulseSpeeds[pIdx] * speedMultiplier;

          if (trace.isActive && isSolarActive) {
            newProgress += 0.001;
          }

          if (newProgress >= 1) {
            newProgress = -Math.random() * 1.5;
          }
          trace.pulses[pIdx] = newProgress;

          if (newProgress > 0) {
            const currentPos = getPointOnPath(trace.points, newProgress);

            // Draw glowing halo around pulse
            const gradient = ctx.createRadialGradient(
              currentPos.x,
              currentPos.y,
              1,
              currentPos.x,
              currentPos.y,
              7
            );
            
            const haloColor0 = isSolarActive ? 'rgba(245, 182, 0, 0.9)' : 'rgba(148, 163, 184, 0.5)';
            const haloColor1 = isSolarActive ? 'rgba(245, 182, 0, 0.4)' : 'rgba(148, 163, 184, 0.2)';
            const haloColor2 = isSolarActive ? 'rgba(245, 182, 0, 0.0)' : 'rgba(148, 163, 184, 0.0)';

            gradient.addColorStop(0, haloColor0);
            gradient.addColorStop(0.3, haloColor1);
            gradient.addColorStop(1, haloColor2);

            ctx.beginPath();
            ctx.arc(currentPos.x, currentPos.y, 8, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();

            // Draw solid inner core
            ctx.beginPath();
            ctx.arc(currentPos.x, currentPos.y, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = isSolarActive ? '#ffffff' : '#64748b'; // White solar core vs dull grey coal core
            ctx.fill();
          }
        });
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    initTraces();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 bg-[#0d1b2a]"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
