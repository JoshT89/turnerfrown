'use client';

import { useEffect, useRef, useState } from 'react';
import { Zap, ShieldCheck } from 'lucide-react';

// Generate Fibonacci sphere vertices + nearby neural edges in pure 3D space
function buildNeuralSphere(nodeCount = 56, maxEdgeDist = 0.72) {
  const nodes = [];
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < nodeCount; i++) {
    const y = 1 - (i / (nodeCount - 1)) * 2;
    const radius = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;
    nodes.push({
      x: Math.cos(theta) * radius,
      y,
      z: Math.sin(theta) * radius,
      phase: i * 0.55,
      isAmber: i % 3 === 0,
    });
  }

  const edges = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].x - nodes[j].x;
      const dy = nodes[i].y - nodes[j].y;
      const dz = nodes[i].z - nodes[j].z;
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist <= maxEdgeDist) {
        edges.push([i, j]);
      }
    }
  }

  return { nodes, edges };
}

export default function BrainModel() {
  const canvasRef = useRef(null);
  const modeRef = useRef('clarity');
  const pointerRef = useRef({ x: 0, y: 0 });
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);
  const [mode, setMode] = useState('clarity');

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { nodes, edges } = buildNeuralSphere(58, 0.74);
    let animationId;
    let rotY = 0;
    let rotX = 0.25;
    let ringAngle = 0;
    let blendSpiral = modeRef.current === 'spiral' ? 1 : 0; // 0 = clarity, 1 = spiral
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(240, rect.width || 340);
      const h = Math.max(240, rect.height || 340);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const lerp = (a, b, t) => a + (b - a) * t;

    const project = (x, y, z, w, h, scale, fov = 4.2) => {
      const perspective = fov / (fov + z);
      return {
        sx: w / 2 + x * scale * perspective,
        sy: h / 2 + y * scale * perspective,
        depth: z,
        scale: perspective,
      };
    };

    const rotatePoint = (x, y, z, ax, ay) => {
      // Rotate around Y
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      // Rotate around X
      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      return { x: x1, y: y2, z: z2 };
    };

    const render = (now) => {
      if (!paused) animationId = requestAnimationFrame(render);
      const t = (now - startTime) * 0.001;
      const isSpiral = modeRef.current === 'spiral';

      // Smoothly transition between clarity (0) and anxious spiral (1)
      blendSpiral += ((isSpiral ? 1 : 0) - blendSpiral) * 0.06;

      const rect = canvas.getBoundingClientRect();
      const w = Math.max(240, rect.width || 340);
      const h = Math.max(240, rect.height || 340);
      const radiusScale = Math.min(w, h) * 0.31;

      ctx.clearRect(0, 0, w, h);

      // Dynamic speed & jitter
      rotY += lerp(0.0065, 0.026, blendSpiral);
      const targetRotX = 0.22 + pointerRef.current.y * 0.55;
      rotX += (targetRotX - rotX) * 0.05;
      ringAngle += lerp(0.009, -0.04, blendSpiral);

      const jitterX = blendSpiral > 0.05 ? Math.sin(t * 28) * 3.2 * blendSpiral : 0;
      const jitterY =
        blendSpiral > 0.05
          ? Math.cos(t * 24) * 3.2 * blendSpiral
          : Math.sin(t * 1.5) * 4;

      // Ambient inner core glow
      const glowR = Math.round(lerp(56, 239, blendSpiral));
      const glowG = Math.round(lerp(189, 68, blendSpiral));
      const glowB = Math.round(lerp(248, 68, blendSpiral));

      const grad = ctx.createRadialGradient(
        w / 2 + jitterX,
        h / 2 + jitterY,
        radiusScale * 0.1,
        w / 2 + jitterX,
        h / 2 + jitterY,
        radiusScale * 1.25
      );
      grad.addColorStop(0, `rgba(${glowR}, ${glowG}, ${glowB}, 0.22)`);
      grad.addColorStop(0.55, `rgba(${glowR}, ${glowG}, ${glowB}, 0.06)`);
      grad.addColorStop(1, 'rgba(10, 12, 16, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Transform all nodes
      const transformed = nodes.map((n) => {
        const pulseAmt =
          1 + Math.sin(t * lerp(2.2, 8.5, blendSpiral) + n.phase) * lerp(0.025, 0.075, blendSpiral);
        const r = rotatePoint(
          n.x * pulseAmt,
          n.y * pulseAmt,
          n.z * pulseAmt,
          rotX,
          rotY + pointerRef.current.x * 0.45
        );
        const p = project(r.x, r.y, r.z, w, h, radiusScale);
        return {
          ...n,
          sx: p.sx + jitterX,
          sy: p.sy + jitterY,
          depth: r.z,
          scale: p.scale,
        };
      });

      // Draw orbital focus ring (back half then front half via segments)
      const ringSteps = 64;
      const ringRadius = 1.38;
      ctx.lineWidth = 1.4;
      for (let i = 0; i < ringSteps; i++) {
        const a1 = (i / ringSteps) * Math.PI * 2 + ringAngle;
        const a2 = ((i + 1) / ringSteps) * Math.PI * 2 + ringAngle;
        const p1r = rotatePoint(
          Math.cos(a1) * ringRadius,
          Math.sin(a1) * 0.36,
          Math.sin(a1) * ringRadius,
          rotX * 0.6 + 0.35,
          ringAngle * 0.4
        );
        const p2r = rotatePoint(
          Math.cos(a2) * ringRadius,
          Math.sin(a2) * 0.36,
          Math.sin(a2) * ringRadius,
          rotX * 0.6 + 0.35,
          ringAngle * 0.4
        );
        const s1 = project(p1r.x, p1r.y, p1r.z, w, h, radiusScale);
        const s2 = project(p2r.x, p2r.y, p2r.z, w, h, radiusScale);
        const alpha = Math.max(0.08, (0.55 - p1r.z * 0.28) * 0.75);
        ctx.strokeStyle = `rgba(245, 158, 11, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(s1.sx + jitterX, s1.sy + jitterY);
        ctx.lineTo(s2.sx + jitterX, s2.sy + jitterY);
        ctx.stroke();
      }

      // Draw neural edges
      for (let i = 0; i < edges.length; i++) {
        const a = transformed[edges[i][0]];
        const b = transformed[edges[i][1]];
        const avgZ = (a.depth + b.depth) * 0.5;
        const depthAlpha = Math.max(0.06, Math.min(0.45, 0.34 - avgZ * 0.22));

        ctx.strokeStyle = `rgba(${glowR}, ${glowG}, ${glowB}, ${depthAlpha.toFixed(3)})`;
        ctx.lineWidth = avgZ < 0 ? 1.15 : 0.7;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Sort nodes back-to-front and draw glowing synapses
      const sortedNodes = [...transformed].sort((a, b) => b.depth - a.depth);
      for (let i = 0; i < sortedNodes.length; i++) {
        const n = sortedNodes[i];
        const pulse = 0.5 + 0.5 * Math.sin(t * lerp(2.4, 9.5, blendSpiral) + n.phase);
        const size = (n.isAmber ? 3.2 : 2.3) * n.scale * (0.85 + pulse * 0.45);
        const alpha = Math.max(0.18, Math.min(1, 0.78 - n.depth * 0.42));

        const r = n.isAmber ? 245 : glowR;
        const g = n.isAmber ? Math.round(lerp(158, 115, blendSpiral)) : glowG;
        const b = n.isAmber ? 11 : glowB;

        // Soft outer halo for front-facing nodes
        if (n.depth < 0.25) {
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.26).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.sx, n.sy, size * 2.4, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(n.sx, n.sy, size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
    };
  }, [paused, mode]);

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x, y };
  };

  return (
    <div className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col items-center">
      <div className="w-full flex items-center justify-between mb-3">
        <span className="text-[11px] font-mono uppercase tracking-widest text-sky-400">
          3D Mindset Visualiser
        </span>
        <button className="text-xs text-sky-300 underline" onClick={() => setPaused(!paused)}>{paused ? 'Play animation' : 'Pause animation'}</button>
      </div>

      <div
        onMouseMove={handlePointerMove}
        onMouseLeave={() => (pointerRef.current = { x: 0, y: 0 })}
        className="relative w-full max-w-[340px] aspect-square rounded-2xl bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.12)_0%,rgba(10,12,16,0.94)_72%)] border border-white/[0.08] overflow-hidden cursor-grab"
      >
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0A0C10]/85 border border-white/10 text-[11px] font-mono text-slate-200 whitespace-nowrap">
          {mode === 'spiral' ? 'Anxious Loop — High Noise' : 'Locked-In Clarity'}
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 gap-2 w-full mt-4">
        <button
          aria-pressed={mode === 'spiral'} onClick={() => setMode('spiral')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-semibold border transition-all ${
            mode === 'spiral'
              ? 'bg-red-500/15 border-red-500/50 text-red-300'
              : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          <Zap className="w-3.5 h-3.5" />
          Anxious Loop
        </button>
        <button
          aria-pressed={mode === 'clarity'} onClick={() => setMode('clarity')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-3 text-xs font-semibold border transition-all ${
            mode === 'clarity'
              ? 'bg-sky-500/15 border-sky-500/50 text-sky-300'
              : 'bg-white/[0.03] border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          Locked-In Clarity
        </button>
      </div>
    </div>
  );
}
