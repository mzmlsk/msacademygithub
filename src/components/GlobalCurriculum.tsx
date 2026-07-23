'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

type Curriculum = { name: string };
type Country = { name: string; code: string };

const CURRICULA: Curriculum[] = [
  { name: 'IB' },
  { name: 'IGCSE' },
  { name: 'GCSE' },
  { name: 'Cambridge' },
  { name: 'Pearson Edexcel' },
  { name: 'A Levels' },
  { name: 'AP' },
  { name: 'Digital SAT' },
  { name: 'ACT' },
  { name: 'CBSE' },
  { name: 'ICSE' },
  { name: 'State Boards' },
  { name: 'American Common Core' },
  { name: 'Australian Curriculum' },
  { name: 'Singapore Curriculum' },
];

const COUNTRIES: Country[] = [
  { name: 'United States', code: 'us' },
  { name: 'United Kingdom', code: 'gb' },
  { name: 'Singapore', code: 'sg' },
  { name: 'India', code: 'in' },
  { name: 'United Arab Emirates', code: 'ae' },
  { name: 'Saudi Arabia', code: 'sa' },
  { name: 'Qatar', code: 'qa' },
  { name: 'Bangladesh', code: 'bd' },
  { name: 'Japan', code: 'jp' },
  { name: 'Canada', code: 'ca' },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const PALETTE = {
  warmWhite: '#FAF9F6',
  warmGrey: '#F2F1ED',
  navy: '#0F172A',
  yellow: '#F5C242',
  blue: '#3B82F6',
} as const;

export default function GlobalCurriculum() {
  const reduce = useReducedMotion();

  return (
    <section
      id="curricula"
      className="relative w-full overflow-hidden px-5 py-10 sm:px-8 sm:py-14"
      style={{ background: PALETTE.warmWhite }}
    >
      <GlobeParticles reduce={!!reduce} />

      <div className="relative mx-auto grid max-w-[1280px] grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
        {/* ── LEFT COLUMN ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <SectionTag>Global Curriculum</SectionTag>
            <h2 className="mt-4 font-display text-[1.7rem] font-extrabold leading-[1.12] tracking-tight sm:text-[2.1rem] lg:text-[2.3rem]"
                style={{ color: PALETTE.navy }}>
              We Teach Every Major
              <span className="block" style={{ color: PALETTE.blue }}>
                International Curriculum
              </span>
            </h2>
          </motion.div>

          <div className="mt-7 grid grid-cols-5 gap-x-1 gap-y-1.5 sm:gap-x-2 sm:gap-y-2">
            {CURRICULA.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 14, rotate: -1.5 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, ease: EASE, delay: (i % 5) * 0.06 }}
                whileHover={{ y: -6, rotate: reduce ? 0 : 2, scale: 1.03 }}
                className="group relative"
              >
                <GlowBorder />
                <div
                  className="relative flex min-h-[40px] items-center justify-center overflow-hidden rounded-2xl border border-[#E2E8F0] px-1 py-1.5 transition-shadow duration-300 group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.15)] sm:px-2 sm:py-2"
                  style={{
                    background: '#76A8F9',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.10)',
                  }}
                >
                  <span
                    className="relative text-center text-[8px] font-semibold leading-tight sm:text-[11px] lg:text-[12.5px]"
                    style={{ color: '#FFFFFF' }}
                  >
                    {c.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          >
            <SectionTag>Worldwide Reach</SectionTag>
            <h2 className="mt-4 font-display text-[1.7rem] font-extrabold leading-[1.12] tracking-tight sm:text-[2.1rem] lg:text-[2.3rem]"
                style={{ color: PALETTE.navy }}>
              Students From Around
              <span className="block" style={{ color: PALETTE.yellow }}>
                the World
              </span>
            </h2>
          </motion.div>

          <div className="mt-7 grid grid-cols-5 gap-x-1 gap-y-1.5 sm:gap-x-2 sm:gap-y-2">
            {COUNTRIES.map((c, i) => (
              <motion.div
                key={c.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, ease: EASE, delay: (i % 5) * 0.08 }}
                whileHover={{ y: -5, scale: 1.03 }}
                className="group relative"
              >
                <CountryGlow />
                <div
                  className="relative flex min-h-[40px] items-center justify-center overflow-hidden rounded-2xl border border-[#E2E8F0] px-1 py-1.5 transition-shadow duration-300 group-hover:shadow-[0_12px_32px_rgba(0,0,0,0.15)] sm:px-2 sm:py-2"
                  style={{
                    backgroundImage: `url(https://flagcdn.com/${c.code}.svg)`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    boxShadow: '0 8px 20px rgba(0,0,0,0.10)',
                  }}
                >
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-white"
                    style={{ opacity: 0.5 }}
                  />
                  <span
                    className="relative text-center text-[8px] font-bold leading-tight sm:text-[11px] lg:text-[12.5px]"
                    style={{
                      color: '#111827',
                      textShadow: '0 1px 4px rgba(255,255,255,0.9), 0 0 8px rgba(255,255,255,0.65)',
                    }}
                  >
                    {c.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 text-center text-[14px] font-medium italic"
            style={{ color: '#64748b' }}
          >
            and many more…
          </motion.p>
        </div>
      </div>
    </section>
  );
}

/* ─── Sub-components ─── */

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-widest backdrop-blur-md"
      style={{
        borderColor: 'rgba(59,130,246,0.25)',
        background: 'rgba(59,130,246,0.08)',
        color: PALETTE.blue,
      }}
    >
      <Sparkles className="h-3.5 w-3.5" />
      {children}
    </span>
  );
}

/** Animated gradient border that appears on hover (curriculum cards). */
function GlowBorder() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{
        padding: '1.5px',
        background:
          'linear-gradient(130deg, rgba(245,194,66,0.9), rgba(59,130,246,0.9), rgba(245,194,66,0.9))',
        backgroundSize: '220% 220%',
        WebkitMask:
          'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
        WebkitMaskComposite: 'xor',
        maskComposite: 'exclude',
        animation: 'gborder-pan 3s linear infinite',
      }}
    />
  );
}

/** Soft glow that blooms behind country cards on hover. */
function CountryGlow() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 blur-md transition-opacity duration-400 group-hover:opacity-70"
      style={{
        background:
          'radial-gradient(60% 60% at 50% 50%, rgba(245,194,66,0.35), rgba(59,130,246,0.25) 70%, transparent)',
      }}
    />
  );
}

/** Lightweight canvas globe-particle field — no Three.js needed, fast & smooth. */
function GlobeParticles({ reduce }: { reduce: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <canvas
        ref={(canvas) => {
          if (!canvas) return;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          let raf = 0;
          let w = 0;
          let h = 0;
          const dpr = Math.min(window.devicePixelRatio || 1, 2);

          type P = { x: number; y: number; z: number; r: number; a: number; s: number };
          let pts: P[] = [];

          const build = () => {
            w = canvas.clientWidth;
            h = canvas.clientHeight;
            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            // Points on a sphere, projected to 2D for a "globe" feel
            const N = 70;
            const R = Math.min(w, h) * 0.32;
            pts = [];
            for (let i = 0; i < N; i++) {
              const phi = Math.acos(1 - (2 * i) / N);
              const theta = Math.PI * (1 + Math.sqrt(5)) * i;
              pts.push({
                x: R * Math.cos(theta) * Math.sin(phi),
                y: R * Math.sin(theta) * Math.sin(phi),
                z: R * Math.cos(phi),
                r: 0,
                a: 0,
                s: 0.6 + Math.random() * 0.6,
              });
            }
          };

          let t = 0;
          const draw = () => {
            ctx.clearRect(0, 0, w, h);
            t += reduce ? 0 : 0.0035;
            const cx = w * 0.5;
            const cy = h * 0.5;
            const cosY = Math.cos(t);
            const sinY = Math.sin(t);
            const tilt = 0.45;
            const cosT = Math.cos(tilt);
            const sinT = Math.sin(tilt);

            for (const p of pts) {
              // Rotate around Y axis
              const x1 = p.x * cosY - p.z * sinY;
              const z1 = p.x * sinY + p.z * cosY;
              // Tilt
              const y2 = p.y * cosT - z1 * sinT;
              const z2 = p.y * sinT + z1 * cosT;

              const scale = (z2 + 200) / 400; // depth fade
              const px = cx + x1;
              const py = cy + y2;
              p.r = Math.max(0.4, 1.8 * scale * p.s);
              p.a = Math.max(0.05, Math.min(0.55, scale * 0.55));

              const isFront = z2 > 0;
              ctx.beginPath();
              ctx.arc(px, py, p.r, 0, Math.PI * 2);
              ctx.fillStyle = isFront
                ? `rgba(59,130,246,${p.a})`
                : `rgba(245,194,66,${p.a * 0.5})`;
              ctx.fill();
            }
            raf = requestAnimationFrame(draw);
          };

          build();
          draw();
          const onResize = () => build();
          window.addEventListener('resize', onResize);

          // Cleanup on React unmount via closure
          const obs = new MutationObserver(() => {
            if (!canvas.isConnected) {
              cancelAnimationFrame(raf);
              window.removeEventListener('resize', onResize);
              obs.disconnect();
            }
          });
          obs.observe(canvas.parentElement || document.body, { childList: true });
        }}
        className="absolute inset-0 h-full w-full"
      />
    </div>
  );
}
