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

export default function TechBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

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
    window.addEventListener('mouseleave', handleMouseLeave);

    // Helper to interpolate between points for moving pulse
    const getPointOnPath = (points: Point[], progress: number): Point => {
      if (points.length < 2) return points[0] || { x: 0, y: 0 };

      // Calculate total path length
      const lengths: number[] = [];
      let totalLength = 0;
      for (let i = 0; i < points.length - 1; i++) {
        const dx = points[i + 1].x - points[i].x;
        const dy = points[i + 1].y - points[i].y;
        const len = Math.sqrt(dx * dx + dy * dy);
        lengths.push(len);
        totalLength += len;
      }

      const targetLen = progress * totalLength;
      let currentLen = 0;

      for (let i = 0; i < lengths.length; i++) {
        if (currentLen + lengths[i] >= targetLen) {
          const segmentProgress = (targetLen - currentLen) / lengths[i];
          const p1 = points[i];
          const p2 = points[i + 1];
          return {
            x: p1.x + (p2.x - p1.x) * segmentProgress,
            y: p1.y + (p2.y - p1.y) * segmentProgress,
          };
        }
        currentLen += lengths[i];
      }

      return points[points.length - 1];
    };

    // Initialize PCB-style traces
    const initTraces = () => {
      traces = [];
      const numTraces = Math.max(15, Math.floor((width * height) / 40000));
      const traceLimit = Math.min(numTraces, 35); // Cap to preserve CPU performance

      for (let i = 0; i < traceLimit; i++) {
        // Start random position
        const startX = Math.random() * width;
        const startY = Math.random() * height;
        
        const points: Point[] = [{ x: startX, y: startY }];
        
        // Pick initial direction (horizontal or vertical)
        let isHorizontal = Math.random() > 0.5;
        let currentX = startX;
        let currentY = startY;

        // Number of segments in trace (usually 2 or 3)
        const segmentsCount = Math.floor(Math.random() * 2) + 2;

        for (let j = 0; j < segmentsCount; j++) {
          const length = Math.random() * 100 + 60; // Segment length
          const dir = Math.random() > 0.5 ? 1 : -1;

          if (j === 1) {
            // Diagonal 45-degree turn
            const bendSize = Math.random() * 30 + 20;
            const dirX = Math.random() > 0.5 ? 1 : -1;
            const dirY = Math.random() > 0.5 ? 1 : -1;
            currentX += bendSize * dirX;
            currentY += bendSize * dirY;
          } else {
            // Straight segment
            if (isHorizontal) {
              currentX += length * dir;
            } else {
              currentY += length * dir;
            }
          }

          // Constrain within borders
          currentX = Math.max(20, Math.min(width - 20, currentX));
          currentY = Math.max(20, Math.min(height - 20, currentY));
          
          points.push({ x: currentX, y: currentY });
          isHorizontal = !isHorizontal; // Alternating segments
        }

        // Initialize pulses on trace
        const pulses: number[] = [];
        const pulseSpeeds: number[] = [];
        const numPulses = Math.floor(Math.random() * 2) + 1; // 1 or 2 pulses per trace

        for (let p = 0; p < numPulses; p++) {
          pulses.push(Math.random() * -1.5); // Random delay offset (negative start)
          pulseSpeeds.push(Math.random() * 0.002 + 0.0015); // Velocity of pulse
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

      traces.forEach((trace) => {
        // Check mouse proximity to make it interactive
        let nearestToMouse = false;
        if (mouse.x !== null && mouse.y !== null) {
          // If mouse is near the start of the trace, trigger active state
          const startPt = trace.points[0];
          const dx = mouse.x - startPt.x;
          const dy = mouse.y - startPt.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            nearestToMouse = true;
          }
        }
        trace.isActive = nearestToMouse;

        // 1. Draw static copper circuit lines (faint background layout)
        ctx.beginPath();
        ctx.moveTo(trace.points[0].x, trace.points[0].y);
        for (let k = 1; k < trace.points.length; k++) {
          ctx.lineTo(trace.points[k].x, trace.points[k].y);
        }
        ctx.strokeStyle = trace.isActive 
          ? 'rgba(245, 182, 0, 0.25)' 
          : 'rgba(71, 85, 105, 0.12)'; // Faint slate/gold trace lines
        ctx.lineWidth = trace.isActive ? 2 : 1.2;
        ctx.stroke();

        // 2. Draw connector pads (circles at joints and ends)
        trace.points.forEach((pt, index) => {
          ctx.beginPath();
          if (index === 0) {
            // Start node: solid circle
            ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = trace.isActive ? 'rgba(245, 182, 0, 0.6)' : 'rgba(71, 85, 105, 0.25)';
            ctx.fill();
          } else if (index === trace.points.length - 1) {
            // End node: hollow via ring
            ctx.arc(pt.x, pt.y, 4.5, 0, Math.PI * 2);
            ctx.strokeStyle = trace.isActive ? 'rgba(245, 182, 0, 0.6)' : 'rgba(71, 85, 105, 0.25)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        });

        // 3. Draw animated current pulse nodes traveling along paths
        trace.pulses.forEach((pulseProgress, pIdx) => {
          // Increment progress of pulse
          let newProgress = pulseProgress + trace.pulseSpeeds[pIdx];

          // If mouse is near and active, speed up the electrical charge slightly
          if (trace.isActive) {
            newProgress += 0.001;
          }

          // Reset pulse if it reaches the end of the trace path
          if (newProgress >= 1) {
            newProgress = -Math.random() * 1.5; // Reset with random delay
          }
          trace.pulses[pIdx] = newProgress;

          // Only draw if pulse is currently visible (progress > 0)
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
            gradient.addColorStop(0, 'rgba(245, 182, 0, 0.9)'); // Hot core
            gradient.addColorStop(0.3, 'rgba(245, 182, 0, 0.4)'); // Mid glow
            gradient.addColorStop(1, 'rgba(245, 182, 0, 0.0)');  // Outer fade

            ctx.beginPath();
            ctx.arc(currentPos.x, currentPos.y, 8, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();

            // Draw solid inner core
            ctx.beginPath();
            ctx.arc(currentPos.x, currentPos.y, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = '#ffffff'; // White electric hot core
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
      window.removeEventListener('mouseleave', handleMouseLeave);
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
