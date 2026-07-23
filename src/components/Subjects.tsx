'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;
const NAVY = '#0F172A';
const SECTION_BG = '#FFFDF8';

type Subject = {
  id: string;
  name: string;
  accent: string;
  Icon: (props: { reduce: boolean }) => JSX.Element;
};

/* ───────────────────────── 3D-styled canvas icons ─────────────────────────
   Each icon is a lightweight <canvas> animation: low poly, capped rAF, paused
   when offscreen via a shared IntersectionObserver. No Three.js — just 2D
   canvas with pseudo-3D shading (gradients, depth scale, orbit math). */

function useIconCanvas(
  draw: (ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => void,
  deps: unknown[]
) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    let raf = 0;
    let start = performance.now();
    let running = true;

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Pause when offscreen
    const io = new IntersectionObserver(
      (entries) => {
        running = entries[0].isIntersecting;
        if (running && !raf) loop();
        else if (!running) { cancelAnimationFrame(raf); raf = 0; }
      },
      { threshold: 0 }
    );
    io.observe(canvas);

    const loop = () => {
      if (!running) { raf = 0; return; }
      const t = (performance.now() - start) / 1000;
      ctx.clearRect(0, 0, w, h);
      draw(ctx, t, w, h);
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

/* shared helpers */
function sphere(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, c1: string, c2: string, alpha = 1) {
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, r * 0.1, x, y, r);
  g.addColorStop(0, c1);
  g.addColorStop(1, c2);
  ctx.globalAlpha = alpha;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.globalAlpha = 1;
}
function glow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string, alpha = 0.5) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, 'transparent');
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}

/* draws an orbiting math symbol — text (π, e), square outline, or parabola curve */
function drawOrbitSym(
  ctx: CanvasRenderingContext2D,
  sym: string, col: string,
  px: number, py: number, scale: number, alpha: number, size: number,
) {
  ctx.globalAlpha = alpha;
  if (sym === 'π' || sym === 'e') {
    ctx.fillStyle = col;
    ctx.font = `bold ${Math.round(size * scale)}px 'Space Grotesk', sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(sym, px, py);
  } else if (sym === 'square') {
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.5 * scale;
    const s = size * scale;
    ctx.beginPath();
    ctx.rect(px - s / 2, py - s / 2, s, s);
    ctx.stroke();
  } else { // parabola
    ctx.strokeStyle = col;
    ctx.lineWidth = 2.5 * scale;
    const s = size * scale;
    ctx.beginPath();
    ctx.moveTo(px - s, py + s * 0.5);
    ctx.quadraticCurveTo(px, py - s * 0.8, px + s, py + s * 0.5);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

/* ── Mathematics: 3D boy character + large orbiting math symbols ── */
function MathIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const cx = w / 2, cy = h / 2;

    // orbit definitions — each on its own independent slow path, larger than before
    const orbits = [
      { sym: 'π',         col: '#F5C242', rx: 54, ry: 42, speed: 0.45, phase: 0,                 size: 22 },
      { sym: 'e',         col: '#3B82F6', rx: 50, ry: 38, speed: 0.55, phase: Math.PI / 2,       size: 20 },
      { sym: 'square',    col: '#10B981', rx: 52, ry: 40, speed: 0.40, phase: Math.PI,           size: 17 },
      { sym: 'parabola',  col: '#EF4444', rx: 56, ry: 44, speed: 0.50, phase: 3 * Math.PI / 2,  size: 17 },
    ];
    const pos = orbits.map(o => {
      const a = reduce ? o.phase : t * o.speed + o.phase;
      const depth = (Math.sin(a) + 1) / 2;
      return { ...o, a, px: cx + Math.cos(a) * o.rx, py: cy + Math.sin(a) * o.ry, depth, scale: 0.7 + depth * 0.4 };
    });

    // back-half symbols pass behind the brain
    pos.filter(p => Math.sin(p.a) < 0)
      .forEach(p => drawOrbitSym(ctx, p.sym, p.col, p.px, p.py, p.scale, 0.25 + p.depth * 0.75, p.size));

    // ── 3D boy character (simplified geometric / low-poly style) ──
    glow(ctx, cx, cy, 48, 'rgba(96,165,250,0.25)', 0.5);
    const bob = reduce ? 0 : Math.sin(t * 1.2) * 2;
    ctx.save();
    ctx.translate(cx, cy + bob);

    // torso — blue shirt with 3D cylindrical shading
    const bg = ctx.createLinearGradient(-12, 0, 12, 0);
    bg.addColorStop(0, '#3B82F6');
    bg.addColorStop(0.5, '#60A5FA');
    bg.addColorStop(1, '#2563EB');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(-11, -2);
    ctx.quadraticCurveTo(-14, 10, -10, 22);
    ctx.lineTo(10, 22);
    ctx.quadraticCurveTo(14, 10, 11, -2);
    ctx.quadraticCurveTo(0, -5, -11, -2);
    ctx.closePath();
    ctx.fill();

    // arms — rounded shapes on sides
    ctx.fillStyle = '#3B82F6';
    ctx.beginPath();
    ctx.ellipse(-13, 9, 3.5, 8, 0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(13, 9, 3.5, 8, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // hands
    sphere(ctx, -14, 17, 3.2, '#FFEDD5', '#F0A868');
    sphere(ctx, 14, 17, 3.2, '#FFEDD5', '#F0A868');

    // collar — lighter triangular strip at neck
    ctx.fillStyle = '#93C5FD';
    ctx.beginPath();
    ctx.moveTo(-5, -2);
    ctx.lineTo(0, 2);
    ctx.lineTo(5, -2);
    ctx.closePath();
    ctx.fill();

    // neck
    ctx.fillStyle = '#FFEDD5';
    ctx.fillRect(-3, -8, 6, 6);

    // head — friendly round sphere with skin-tone 3D shading
    sphere(ctx, 0, -18, 12, '#FFEDD5', '#F0A868');

    // specular highlight on face
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, -18, 12, 0, Math.PI * 2);
    ctx.clip();
    const fg = ctx.createRadialGradient(-4, -22, 1, -3, -20, 10);
    fg.addColorStop(0, 'rgba(255,255,255,0.45)');
    fg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(-14, -32, 28, 24);
    ctx.restore();

    // hair — dark cap on top
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(0, -20, 12, Math.PI + 0.1, -0.1);
    ctx.lineTo(10, -19);
    ctx.quadraticCurveTo(0, -14, -10, -19);
    ctx.closePath();
    ctx.fill();

    // eyes
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(-4, -17, 1.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4, -17, 1.6, 0, Math.PI * 2);
    ctx.fill();
    // eye sparkles
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-3.5, -17.5, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4.5, -17.5, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // smile
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -14, 3.5, 0.3, Math.PI - 0.3);
    ctx.stroke();

    // rosy cheeks
    ctx.globalAlpha = 0.35;
    ctx.fillStyle = '#F87171';
    ctx.beginPath();
    ctx.arc(-6.5, -14, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(6.5, -14, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.restore();

    // front-half symbols pass in front of the brain
    pos.filter(p => Math.sin(p.a) >= 0)
      .forEach(p => drawOrbitSym(ctx, p.sym, p.col, p.px, p.py, p.scale, 0.25 + p.depth * 0.75, p.size));
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── Physics: rocket on parabolic arc + trail ── */
function PhysicsIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const tt = reduce ? 0.25 : (t * 0.35) % 1;
    // parabolic projectile arc: x sweeps across, y peaks mid (launch up, curve back down)
    const arc = (p: number) => ({
      x: 18 + p * (w - 36),
      y: h - 16 - Math.sin(p * Math.PI) * (h - 44),
    });
    // tangent along the arc → orient the rocket nose along travel + emit smoke from the back
    const dir = (p: number) => {
      const d = 0.001;
      const f = arc(Math.min(1, p + d)), b = arc(Math.max(0, p - d));
      return Math.atan2(f.y - b.y, f.x - b.x);
    };
    const pos = arc(tt);
    const a = dir(tt);

    // ── smoke trail: soft gray-white puffs that expand + fade behind the rocket ──
    if (!reduce) {
      const puffs = 16;
      const nx = Math.cos(a + Math.PI / 2), ny = Math.sin(a + Math.PI / 2);
      for (let i = 1; i <= puffs; i++) {
        const p = Math.max(0, tt - i * 0.016);
        const cp = arc(p);
        const age = i / puffs; // 0 fresh .. 1 oldest
        const drift = Math.sin(t * 2.3 + i * 1.7) * (0.8 + age * 6);
        const px = cp.x + nx * drift;
        const py = cp.y + ny * drift;
        const r = 2 + age * 8;
        const al = (1 - age) * 0.55;
        const pg = ctx.createRadialGradient(px - r * 0.3, py - r * 0.3, 0, px, py, r);
        pg.addColorStop(0, `rgba(248,250,252,${al})`);
        pg.addColorStop(0.45, `rgba(203,213,225,${al * 0.55})`);
        pg.addColorStop(1, 'rgba(148,163,184,0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // ── colorful 3D rocket ──
    ctx.save();
    ctx.translate(pos.x, pos.y);
    ctx.rotate(a + Math.PI / 2); // nose follows the travel direction

    const bw = 7, bh = 22; // body half-width, half-height

    // fins — blue (left) + red (right) accents, behind the body
    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.moveTo(-bw, 3); ctx.lineTo(-bw - 6, bh); ctx.lineTo(-bw, bh - 3); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.moveTo(bw, 3); ctx.lineTo(bw + 6, bh); ctx.lineTo(bw, bh - 3); ctx.closePath();
    ctx.fill();

    // white body with glossy 3D cylindrical shading
    const g = ctx.createLinearGradient(-bw, 0, bw, 0);
    g.addColorStop(0, '#CBD5E1');
    g.addColorStop(0.34, '#F8FAFC');
    g.addColorStop(0.5, '#FFFFFF');
    g.addColorStop(0.68, '#F1F5F9');
    g.addColorStop(1, '#94A3B8');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, -bh);
    ctx.quadraticCurveTo(bw, -bh * 0.3, bw, 0);
    ctx.lineTo(bw, bh); ctx.lineTo(-bw, bh); ctx.lineTo(-bw, 0);
    ctx.quadraticCurveTo(-bw, -bh * 0.3, 0, -bh);
    ctx.closePath();
    ctx.fill();

    // red nose-cone tip accent
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.moveTo(0, -bh);
    ctx.quadraticCurveTo(bw * 0.5, -bh * 0.5, bw * 0.4, -bh * 0.32);
    ctx.lineTo(-bw * 0.4, -bh * 0.32);
    ctx.quadraticCurveTo(-bw * 0.5, -bh * 0.5, 0, -bh);
    ctx.closePath();
    ctx.fill();

    // porthole window
    sphere(ctx, 0, -bh * 0.08, 3.2, '#BFDBFE', '#1D4ED8');

    // body seam line for definition
    ctx.strokeStyle = 'rgba(100,116,139,0.25)';
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(-bw, 0); ctx.lineTo(bw, 0);
    ctx.stroke();

    // engine flame from the back end
    if (!reduce) {
      ctx.globalAlpha = 0.65 + Math.sin(t * 20) * 0.2;
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.moveTo(0, bh);
      ctx.lineTo(3, bh + 6 + Math.sin(t * 20) * 2);
      ctx.lineTo(-3, bh + 6 + Math.cos(t * 20) * 2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.moveTo(0, bh);
      ctx.lineTo(1.6, bh + 3 + Math.sin(t * 20) * 1);
      ctx.lineTo(-1.6, bh + 3 + Math.cos(t * 20) * 1);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── Chemistry: nucleus + orbiting electrons on tilted rings ── */
function ChemistryIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const cx = w / 2, cy = h / 2;
    glow(ctx, cx, cy, 30, 'rgba(139,92,246,0.4)', 0.6);
    sphere(ctx, cx, cy, 12, '#C4B5FD', '#6D28D9');
    const rings = [
      { rx: 42, ry: 16, tilt: 0.4, n: 1, col: '#22D3EE' },
      { rx: 38, ry: 22, tilt: -0.6, n: 1, col: '#A78BFA' },
      { rx: 30, ry: 28, tilt: 1.2, n: 1, col: '#22D3EE' },
    ];
    rings.forEach((r, i) => {
      // ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(r.tilt);
      ctx.strokeStyle = 'rgba(148,163,184,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(0, 0, r.rx, r.ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      // electron
      const a = reduce ? i : t * (1.5 + i * 0.4) + i * 2;
      const depth = (Math.sin(a) + 1) / 2;
      ctx.restore();
      sphere(ctx, cx + Math.cos(a) * r.rx * Math.cos(r.tilt) - Math.sin(a) * r.ry * Math.sin(r.tilt),
        cy + Math.cos(a) * r.rx * Math.sin(r.tilt) + Math.sin(a) * r.ry * Math.cos(r.tilt),
        3 + depth * 1.5, r.col, r.col);
    });
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── Biology: morphing amoeba drifting sideways ── */
function BiologyIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const drift = reduce ? 0 : Math.sin(t * 0.3) * 10;
    const cx = w / 2 + drift, cy = h / 2;
    glow(ctx, cx, cy, 34, 'rgba(20,184,166,0.3)', 0.6);
    const segs = 24;
    ctx.beginPath();
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const wob = reduce ? 1 : 1 + Math.sin(a * 2 + t * 1.5) * 0.12 + Math.cos(a * 3 + t * 0.8) * 0.08;
      const rr = 24 * wob;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr * 0.9;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    const g = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, 30);
    g.addColorStop(0, '#99F6E4');
    g.addColorStop(1, '#0D9488');
    ctx.fillStyle = g;
    ctx.fill();
    // nucleus
    sphere(ctx, cx, cy, 7, '#A7F3D0', '#047857');
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── English: open book with fluttering pages ── */
function EnglishIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const cx = w / 2, cy = h / 2;
    const flutter = reduce ? 0 : Math.sin(t * 1.5) * 0.12;
    // base pages
    for (let side = -1; side <= 1; side += 2) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.transform(1, 0, side * flutter, 1, 0, 0);
      const g = ctx.createLinearGradient(0, -16, 0, 16);
      g.addColorStop(0, '#FEF3C7');
      g.addColorStop(1, '#FDE68A');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.quadraticCurveTo(side * 20, -10, side * 36, -6);
      ctx.lineTo(side * 36, 12);
      ctx.quadraticCurveTo(side * 20, 8, 0, 14);
      ctx.closePath();
      ctx.fill();
      // page lines
      ctx.strokeStyle = 'rgba(180,83,9,0.25)';
      ctx.lineWidth = 1;
      for (let l = 0; l < 4; l++) {
        ctx.beginPath();
        ctx.moveTo(side * 6, -8 + l * 5);
        ctx.lineTo(side * 30, -6 + l * 5);
        ctx.stroke();
      }
      ctx.restore();
    }
    // spine
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 14);
    ctx.lineTo(cx, cy + 14);
    ctx.stroke();
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── Computer Science: microchip with traveling light pulses ── */
function CSIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const cx = w / 2, cy = h / 2;
    glow(ctx, cx, cy, 34, 'rgba(59,130,246,0.35)', 0.5);
    // chip body
    const g = ctx.createLinearGradient(cx - 20, cy - 20, cx + 20, cy + 20);
    g.addColorStop(0, '#1E293B');
    g.addColorStop(1, '#0F172A');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(cx - 20, cy - 20, 40, 40, 6);
    ctx.fill();
    // pins
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      [-1, 1].forEach(s => {
        ctx.beginPath();
        ctx.moveTo(cx + i * 10, cy + s * 20);
        ctx.lineTo(cx + i * 10, cy + s * 26);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx + s * 20, cy + i * 10);
        ctx.lineTo(cx + s * 26, cy + i * 10);
        ctx.stroke();
      });
    }
    // inner circuit lines
    ctx.strokeStyle = 'rgba(59,130,246,0.4)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy - 8); ctx.lineTo(cx + 4, cy - 8); ctx.lineTo(cx + 4, cy + 12);
    ctx.moveTo(cx - 12, cy + 4); ctx.lineTo(cx + 12, cy + 4);
    ctx.stroke();
    // traveling pulses
    if (!reduce) {
      const pulses = [
        { x0: cx - 12, y0: cy - 8, x1: cx + 4, y1: cy - 8, ph: 0 },
        { x0: cx + 4, y0: cy - 8, x1: cx + 4, y1: cy + 12, ph: 0.33 },
        { x0: cx - 12, y0: cy + 4, x1: cx + 12, y1: cy + 4, ph: 0.66 },
      ];
      pulses.forEach(p => {
        const tt = (t * 0.6 + p.ph) % 1;
        ctx.globalAlpha = Math.sin(tt * Math.PI);
        glow(ctx, p.x0 + (p.x1 - p.x0) * tt, p.y0 + (p.y1 - p.y0) * tt, 6, '#60A5FA', 0.9);
        ctx.globalAlpha = 1;
      });
    }
    // core glow
    sphere(ctx, cx, cy, 5, '#93C5FD', '#1D4ED8');
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── Social Studies / History: rotating globe with engraved lines ── */
function HistoryIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const cx = w / 2, cy = h / 2, R = 30;
    glow(ctx, cx, cy, 38, 'rgba(245,158,11,0.3)', 0.5);
    const rot = reduce ? 0 : t * 0.5;
    // sphere
    const g = ctx.createRadialGradient(cx - 10, cy - 10, 4, cx, cy, R);
    g.addColorStop(0, '#FCD34D');
    g.addColorStop(1, '#B45309');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    // meridians (engraved)
    ctx.strokeStyle = 'rgba(120,53,15,0.45)';
    ctx.lineWidth = 1;
    for (let m = 0; m < 4; m++) {
      const off = Math.cos(rot + m * Math.PI / 4) * R;
      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.abs(off), R, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    // latitudes
    for (let l = -1; l <= 1; l++) {
      ctx.beginPath();
      ctx.ellipse(cx, cy + l * 12, R, R * 0.3, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── Test Prep: trophy with pulsing glow ── */
function TestPrepIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const cx = w / 2, cy = h / 2;
    const pulse = reduce ? 0.5 : 0.5 + Math.sin(t * 2) * 0.5;
    glow(ctx, cx, cy, 36 + pulse * 8, 'rgba(245,158,11,0.4)', 0.4 + pulse * 0.3);
    // cup
    const g = ctx.createLinearGradient(cx, cy - 24, cx, cy + 12);
    g.addColorStop(0, '#FDE68A');
    g.addColorStop(1, '#D97706');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy - 22);
    ctx.lineTo(cx + 14, cy - 22);
    ctx.lineTo(cx + 10, cy - 2);
    ctx.quadraticCurveTo(cx, cy + 4, cx - 10, cy - 2);
    ctx.closePath();
    ctx.fill();
    // handles
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 3;
    [-1, 1].forEach(s => {
      ctx.beginPath();
      ctx.arc(cx + s * 16, cy - 14, 6, s > 0 ? -0.6 : Math.PI + 0.6, s > 0 ? Math.PI + 0.6 : -0.6);
      ctx.stroke();
    });
    // stem + base
    ctx.fillStyle = '#B45309';
    ctx.fillRect(cx - 3, cy - 2, 6, 10);
    ctx.fillRect(cx - 10, cy + 8, 20, 5);
    // star spark
    ctx.fillStyle = '#FEF3C7';
    ctx.font = '14px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★', cx, cy - 8);
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── Foreign Languages: rotating globe + orbiting speech bubbles ── */
function LanguagesIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const cx = w / 2, cy = h / 2, R = 24;
    glow(ctx, cx, cy, 34, 'rgba(59,130,246,0.3)', 0.5);
    const rot = reduce ? 0 : t * 0.4;
    const g = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, R);
    g.addColorStop(0, '#93C5FD');
    g.addColorStop(1, '#1D4ED8');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    // meridians
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1;
    for (let m = 0; m < 3; m++) {
      const off = Math.cos(rot + m * Math.PI / 3) * R;
      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.abs(off), R, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    // orbiting speech bubbles
    const bubbles = 3;
    for (let i = 0; i < bubbles; i++) {
      const a = reduce ? i * 2.1 : t * 0.8 + (i * Math.PI * 2) / bubbles;
      const rx = 42, ry = 26;
      const px = cx + Math.cos(a) * rx;
      const py = cy + Math.sin(a) * ry;
      const depth = (Math.sin(a) + 1) / 2;
      ctx.globalAlpha = 0.4 + depth * 0.6;
      ctx.fillStyle = '#F5C242';
      ctx.beginPath();
      ctx.roundRect(px - 7, py - 5, 14, 10, 4);
      ctx.fill();
      // tail
      ctx.beginPath();
      ctx.moveTo(px - 2, py + 5);
      ctx.lineTo(px - 5, py + 9);
      ctx.lineTo(px + 1, py + 5);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── Art & Design: palette with floating color drops ── */
function ArtIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const cx = w / 2, cy = h / 2;
    // palette body
    const g = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, 28);
    g.addColorStop(0, '#F1F5F9');
    g.addColorStop(1, '#CBD5E1');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 28, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    // thumb hole
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.ellipse(cx + 16, cy + 6, 6, 5, 0.3, 0, Math.PI * 2);
    ctx.fill();
    // paint dabs
    const dabs = ['#EF4444', '#F59E0B', '#3B82F6', '#10B981'];
    dabs.forEach((c, i) => {
      const ang = i * 1.6 - 0.3;
      const px = cx + Math.cos(ang) * 14;
      const py = cy + Math.sin(ang) * 12;
      sphere(ctx, px, py, 4, c, c);
    });
    // floating drops
    if (!reduce) {
      const drops = ['#EF4444', '#3B82F6', '#10B981', '#F59E0B'];
      drops.forEach((c, i) => {
        const a = t * 0.6 + i * 1.7;
        const px = cx + Math.cos(a) * 38;
        const py = cy + Math.sin(a * 1.3) * 30 - 6;
        ctx.globalAlpha = 0.5 + Math.sin(a) * 0.3;
        sphere(ctx, px, py, 2.5, c, c);
        ctx.globalAlpha = 1;
      });
    }
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── Geography: rotating globe + orbiting glowing pin ── */
function GeographyIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const cx = w / 2, cy = h / 2, R = 28;
    glow(ctx, cx, cy, 38, 'rgba(34,197,94,0.3)', 0.5);
    const rot = reduce ? 0 : t * 0.4;
    const g = ctx.createRadialGradient(cx - 9, cy - 9, 4, cx, cy, R);
    g.addColorStop(0, '#86EFAC');
    g.addColorStop(1, '#15803D');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    // meridians
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 1;
    for (let m = 0; m < 3; m++) {
      const off = Math.cos(rot + m * Math.PI / 3) * R;
      ctx.beginPath();
      ctx.ellipse(cx, cy, Math.abs(off), R, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    // orbiting glowing pin
    const a = reduce ? 0.6 : t * 0.9;
    const px = cx + Math.cos(a) * R;
    const py = cy + Math.sin(a) * R * 0.5;
    glow(ctx, px, py, 10, 'rgba(239,68,68,0.8)', 0.8);
    ctx.fillStyle = '#EF4444';
    ctx.beginPath();
    ctx.arc(px, py, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FCA5A5';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px, py + 6);
    ctx.stroke();
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ── Economics & Business: bar chart with rising bars ── */
function EconIcon({ reduce }: { reduce: boolean }) {
  const draw = useCallback((ctx: CanvasRenderingContext2D, t: number, w: number, h: number) => {
    const cx = w / 2, cy = h / 2 + 6;
    const bars = [
      { x: -24, baseH: 10, col: '#93C5FD' },
      { x: -8, baseH: 18, col: '#60A5FA' },
      { x: 8, baseH: 26, col: '#3B82F6' },
      { x: 24, baseH: 34, col: '#1D4ED8' },
    ];
    // base line
    ctx.strokeStyle = '#94A3B8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 32, cy);
    ctx.lineTo(cx + 32, cy);
    ctx.stroke();
    bars.forEach((b, i) => {
      const grow = reduce ? 1 : 0.8 + Math.sin(t * 1.2 + i * 0.5) * 0.2;
      const bh = b.baseH * grow;
      const g = ctx.createLinearGradient(0, cy - bh, 0, cy);
      g.addColorStop(0, b.col);
      g.addColorStop(1, b.col + '88');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.roundRect(cx + b.x - 6, cy - bh, 12, bh, 3);
      ctx.fill();
    });
    // upward arrow
    ctx.strokeStyle = '#F5C242';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 28, cy - 8);
    ctx.lineTo(cx + 28, cy - 32);
    ctx.stroke();
    // arrowhead
    ctx.beginPath();
    ctx.moveTo(cx + 28, cy - 32);
    ctx.lineTo(cx + 22, cy - 30);
    ctx.moveTo(cx + 28, cy - 32);
    ctx.lineTo(cx + 26, cy - 26);
    ctx.stroke();
  }, []);
  const ref = useIconCanvas(draw, [reduce]);
  return <canvas ref={ref} className="h-[110px] w-full" />;
}

/* ───────────────────────── Subjects data ───────────────────────── */
const ROW1: Subject[] = [
  { id: 'math',       name: 'Mathematics',          accent: '#3B82F6', Icon: MathIcon },
  { id: 'physics',    name: 'Physics',              accent: '#64748B', Icon: PhysicsIcon },
  { id: 'chemistry',  name: 'Chemistry',            accent: '#8B5CF6', Icon: ChemistryIcon },
  { id: 'biology',    name: 'Biology',              accent: '#14B8A6', Icon: BiologyIcon },
  { id: 'english',    name: 'English & Literature', accent: '#D97706', Icon: EnglishIcon },
  { id: 'cs',         name: 'Computer Science',     accent: '#2563EB', Icon: CSIcon },
];
const ROW2: Subject[] = [
  { id: 'history',    name: 'Social Studies',       accent: '#B45309', Icon: HistoryIcon },
  { id: 'testprep',   name: 'Test Prep',            accent: '#F59E0B', Icon: TestPrepIcon },
  { id: 'languages',  name: 'Foreign Languages',    accent: '#3B82F6', Icon: LanguagesIcon },
  { id: 'art',        name: 'Art & Design',         accent: '#EF4444', Icon: ArtIcon },
  { id: 'geography',  name: 'Geography',            accent: '#16A34A', Icon: GeographyIcon },
  { id: 'economics',  name: 'Economics & Business', accent: '#1D4ED8', Icon: EconIcon },
];

/* ───────────────────────── Card ───────────────────────── */
function SubjectCard({ subject, reduce }: { subject: Subject; reduce: boolean }) {
  return (
    <div
      className="group relative flex w-[230px] shrink-0 snap-start flex-col items-center overflow-hidden rounded-3xl px-5 pb-6 pt-7 sm:w-[250px]"
      style={{
        background: 'linear-gradient(160deg, #FEF3C7 0%, #FDE68A 100%)',
        boxShadow: '0 10px 24px rgba(0,0,0,0.10)',
      }}
    >
      {/* sheen */}
      <span
        aria-hidden
        className="pointer-events-none absolute -top-12 left-0 right-0 h-24 opacity-40"
        style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.7), transparent)' }}
      />
      {/* 3D icon */}
      <div className="relative w-full">
        <subject.Icon reduce={reduce} />
      </div>
      {/* name + accent underline */}
      <div className="relative mt-2 flex flex-col items-center">
        <h3
          className="text-center font-display text-[15px] font-bold leading-tight tracking-tight sm:text-[16px]"
          style={{ color: NAVY }}
        >
          {subject.name}
        </h3>
        <span
          className="mt-2 h-[3px] w-10 rounded-full transition-all duration-300 group-hover:w-16"
          style={{ background: subject.accent }}
        />
      </div>
    </div>
  );
}

/* ───────────────────────── Auto-scroll row ───────────────────────── */
function SubjectRow({ subjects, reduce }: { subjects: Subject[]; reduce: boolean }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // auto-scroll via scrollLeft animation; manual drag pauses it
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // For seamless infinite loop, duplicate the 12 cards
    // Auto-scroll is handled by framer-motion-like rAF on scrollLeft
    let raf = 0;
    let pos = track.scrollLeft || 0;
    let last = performance.now();
    const SPEED = 72; // px per second — calm but visible glide

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05); // clamp dt to avoid jumps
      last = now;
      if (!paused) {
        pos += SPEED * dt;
        const half = track.scrollWidth / 2;
        if (pos >= half) pos -= half;
        track.scrollLeft = pos;
      } else {
        // keep position synced after manual drag so resume is seamless
        pos = track.scrollLeft;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => cancelAnimationFrame(raf);
  }, [paused]);

  const pauseTemporarily = useCallback(() => {
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 2000);
  }, []);

  // mouse drag
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let dragging = false;
    let startX = 0;
    let startScroll = 0;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX;
      startScroll = track.scrollLeft;
      track.setPointerCapture(e.pointerId);
      setPaused(true);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      track.scrollLeft = startScroll - (e.clientX - startX);
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      pauseTemporarily();
    };

    track.addEventListener('pointerdown', onDown);
    track.addEventListener('pointermove', onMove);
    track.addEventListener('pointerup', onUp);
    track.addEventListener('pointercancel', onUp);
    track.addEventListener('pointerleave', onUp);

    return () => {
      track.removeEventListener('pointerdown', onDown);
      track.removeEventListener('pointermove', onMove);
      track.removeEventListener('pointerup', onUp);
      track.removeEventListener('pointercancel', onUp);
      track.removeEventListener('pointerleave', onUp);
    };
  }, [pauseTemporarily]);

  // touch swipe also pauses (pointer events cover touch, but keep wheel)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > 4 || Math.abs(e.deltaY) > 4) pauseTemporarily();
    };
    track.addEventListener('wheel', onWheel, { passive: true });
    return () => track.removeEventListener('wheel', onWheel);
  }, [pauseTemporarily]);

  const items = [...subjects, ...subjects]; // duplicate for seamless loop

  return (
    <div
      ref={trackRef}
      className="flex w-full gap-3 overflow-x-auto px-5 py-2 sm:px-8"
      style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        cursor: 'grab',
      }}
    >
      {items.map((s, i) => (
        <SubjectCard key={`${s.id}-${i}`} subject={s} reduce={reduce} />
      ))}
    </div>
  );
}

/* ───────────────────────── Section ───────────────────────── */
export default function Subjects() {
  const reduce = useReducedMotion();

  return (
    <section
      id="subjects"
      className="relative w-full px-0 py-20 sm:py-24"
      style={{ background: SECTION_BG }}
    >
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: EASE }}
        className="mx-auto max-w-[1280px] px-5 text-center sm:px-8"
      >
        <h2
          className="font-display text-[2rem] font-extrabold leading-[1.12] tracking-tight sm:text-[2.5rem] lg:text-[2.8rem]"
          style={{ color: NAVY }}
        >
          Explore Our Subjects
        </h2>
        <p
          className="mx-auto mt-3 max-w-[520px] text-[15px] leading-[1.6] sm:text-[16px]"
          style={{ color: '#64748B' }}
        >
          From foundational concepts to advanced mastery.
        </p>
      </motion.div>

      {/* Auto-scrolling rows */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        className="relative mt-10 sm:mt-12 space-y-2"
      >
        <SubjectRow subjects={ROW1} reduce={!!reduce} />
        <SubjectRow subjects={ROW2} reduce={!!reduce} />
      </motion.div>
    </section>
  );
}
