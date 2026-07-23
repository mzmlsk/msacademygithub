'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;
const PALETTE = {
  warmWhite: '#FAF9F6',
  warmGrey: '#F2F1ED',
  navy: '#0F172A',
  yellow: '#F5C242',
  blue: '#3B82F6',
} as const;

type Teacher = {
  name: string;
  qualification: string;
  description: string;
  gradient: string;
  Illustration: (props: { className?: string }) => JSX.Element;
  tags: string[];
};

const TEACHERS: Teacher[] = [
  {
    name: 'Miss Ramneet Kaur',
    qualification: 'PhD, MSc Mathematics, University of Delhi',
    description:
      'Experienced mathematics educator specializing in international curricula including IB, IGCSE, SAT, AP, Common Core, and Cambridge. Focused on conceptual understanding and high academic performance.',
    gradient: 'linear-gradient(150deg, rgba(59,130,246,0.20), rgba(96,165,250,0.10))',
    Illustration: MathIllustration,
    tags: ['IB', 'IGCSE', 'SAT', 'AP'],
  },
  {
    name: 'Sana Khan',
    qualification: 'MSc Biochemistry',
    description:
      'Specialized chemistry educator with strong expertise in simplifying complex concepts using visual learning and interactive teaching methods.',
    gradient: 'linear-gradient(150deg, rgba(59,130,246,0.20), rgba(96,165,250,0.10))',
    Illustration: ChemistryIllustration,
    tags: ['IB', 'IGCSE', 'A Levels'],
  },
  {
    name: 'Sheikh Sajjad',
    qualification: 'M.Tech, NIT Srinagar',
    description:
      'Experienced physics educator focused on conceptual clarity, numerical problem-solving, and exam preparation for international curricula.',
    gradient: 'linear-gradient(150deg, rgba(59,130,246,0.20), rgba(96,165,250,0.10))',
    Illustration: PhysicsIllustration,
    tags: ['IB', 'AP', 'Cambridge'],
  },
  {
    name: 'Miss Maryam',
    qualification: 'BSc Zoology',
    description:
      'Passionate biology educator with a strong foundation in zoology, bringing the living world to life through clear explanations, diagrams, and real-world examples.',
    gradient: 'linear-gradient(150deg, rgba(59,130,246,0.20), rgba(96,165,250,0.10))',
    Illustration: BiologyIllustration,
    tags: ['IB', 'IGCSE', 'A Levels'],
  },
];

export default function Teachers() {
  const reduce = useReducedMotion();

  return (
    <section
      id="teachers"
      className="relative w-full overflow-hidden px-0 py-20 sm:py-28"
      style={{ background: PALETTE.warmWhite }}
    >
      {/* Ambient glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-20 h-[340px] w-[340px] rounded-full blur-[120px]"
             style={{ background: 'rgba(245,194,66,0.10)' }} />
        <div className="absolute -right-16 bottom-10 h-[320px] w-[320px] rounded-full blur-[120px]"
             style={{ background: 'rgba(59,130,246,0.10)' }} />
      </div>

      <div className="relative mx-auto max-w-[1280px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="px-5 text-center sm:px-8"
        >
          <h2 className="font-display text-[1.8rem] font-extrabold leading-[1.12] tracking-tight sm:text-[2.2rem] lg:text-[2.4rem]"
              style={{ color: PALETTE.navy }}>
            Meet Our Top Performing Teachers
          </h2>
          <p className="mx-auto mt-3 max-w-[540px] text-[15px] leading-[1.7]" style={{ color: '#475569' }}>
            Highly qualified, deeply experienced, and relentlessly dedicated to your child's academic success.
          </p>
        </motion.div>
      </div>

      {/* Auto-scrolling single row */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        className="relative mt-10 sm:mt-12"
      >
        <TeacherRow reduce={!!reduce} />
      </motion.div>
    </section>
  );
}

/* ───────────────────────── Auto-scroll row ───────────────────────── */
function TeacherRow({ reduce }: { reduce: boolean }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let raf = 0;
    let pos = track.scrollLeft || 0;
    let last = performance.now();
    const SPEED = 60; // px per second — calm glide

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!paused) {
        pos += SPEED * dt;
        const half = track.scrollWidth / 2;
        if (pos >= half) pos -= half;
        track.scrollLeft = pos;
      } else {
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

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > 4 || Math.abs(e.deltaY) > 4) pauseTemporarily();
    };
    track.addEventListener('wheel', onWheel, { passive: true });
    return () => track.removeEventListener('wheel', onWheel);
  }, [pauseTemporarily]);

  const items = [...TEACHERS, ...TEACHERS]; // duplicate for seamless loop

  return (
    <div
      ref={trackRef}
      className="flex w-full gap-6 overflow-x-auto px-5 py-4 sm:px-8"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', cursor: 'grab' }}
    >
      {items.map((t, i) => (
        <TeacherCard key={`${t.name}-${i}`} teacher={t} index={i % TEACHERS.length} reduce={reduce} />
      ))}
    </div>
  );
}

function TeacherCard({
  teacher, index, reduce,
}: { teacher: Teacher; index: number; reduce: boolean }) {
  const floatY = Math.sin(index * 1.7) * 5;

  return (
    <div
      className="group relative w-[300px] shrink-0 snap-start sm:w-[330px]"
    >
      {/* Soft shade behind the card */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-2 rounded-[28px] blur-md"
        style={{ background: 'rgba(59,130,246,0.18)' }}
      />

      <div
        className="relative flex h-full flex-col overflow-hidden rounded-[24px] border border-[#3B82F6]/15 backdrop-blur-xl"
        style={{
          background: teacher.gradient,
          boxShadow:
            '0 20px 50px -20px rgba(59,130,246,0.35), 0 8px 18px -10px rgba(15,23,42,0.12), inset 0 1px 0 rgba(255,255,255,0.55)',
        }}
      >
        {/* Top sheen */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[24px]"
             style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.32), transparent)' }} />

        {/* Illustration */}
        <div className="relative flex flex-1 items-center justify-center pt-8 pb-2">
          <motion.div
            animate={reduce ? {} : { y: [0, floatY, 0] }}
            transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <motion.div
              animate={reduce ? {} : { rotateY: [0, 360] }}
              transition={{ duration: 16 + index * 2, repeat: Infinity, ease: 'linear' }}
            >
              <teacher.Illustration className="h-28 w-28 sm:h-32 sm:w-32" />
            </motion.div>
          </motion.div>
        </div>

        {/* Content */}
        <div className="relative px-6 pb-7 pt-2">
          <h3 className="font-display text-[1.2rem] font-bold tracking-tight sm:text-[1.3rem]"
              style={{ color: PALETTE.navy }}>
            {teacher.name}
          </h3>
          <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] font-semibold" style={{ color: PALETTE.blue }}>
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round"
                    d="M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.42A12 12 0 0 1 23 18H1a12 12 0 0 1 4.84-7.42L12 14z M12 14v8 M8 18.5l4 2.5 4-2.5" />
            </svg>
            {teacher.qualification}
          </p>
          <p className="mt-3 text-[13.5px] leading-[1.65]" style={{ color: '#475569' }}>
            {teacher.description}
          </p>

          {/* Curriculum tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            {teacher.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md"
                style={{
                  borderColor: 'rgba(59,130,246,0.20)',
                  background: 'rgba(255,255,255,0.55)',
                  color: PALETTE.navy,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Premium 3D-style SVG illustrations (no photos) ─── */

function SvgWrap({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 140 140" fill="none"
         style={{ filter: 'drop-shadow(0 12px 22px rgba(15,23,42,0.22))' }}>
      {children}
    </svg>
  );
}

function MathIllustration({ className }: { className?: string }) {
  return (
    <SvgWrap className={className}>
      {/* Calculator body */}
      <rect x="28" y="44" width="64" height="72" rx="10" fill="#FAF9F6" stroke="#0F172A" strokeWidth="3.5" />
      {/* Screen */}
      <rect x="36" y="52" width="48" height="18" rx="4" fill="#0F172A" />
      <text x="80" y="65" textAnchor="end" fontSize="11" fontWeight="700" fill="#F5C242" fontFamily="monospace">123</text>
      {/* Buttons */}
      <g fill="#3B82F6">
        <circle cx="44" cy="84" r="4" />
        <circle cx="60" cy="84" r="4" />
        <circle cx="76" cy="84" r="4" />
        <circle cx="44" cy="98" r="4" />
        <circle cx="60" cy="98" r="4" />
        <circle cx="76" cy="98" r="4" />
      </g>
      <circle cx="60" cy="110" r="5" fill="#F5C242" stroke="#0F172A" strokeWidth="2" />

      {/* Parabola + graph */}
      <path d="M100 120 Q120 60 138 120" stroke="#3B82F6" strokeWidth="4" strokeLinecap="round" fill="none" />
      <line x1="100" y1="120" x2="138" y2="120" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
      <line x1="100" y1="92" x2="100" y2="120" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
      <circle cx="120" cy="84" r="3.5" fill="#F5C242" />
    </SvgWrap>
  );
}

function ChemistryIllustration({ className }: { className?: string }) {
  return (
    <SvgWrap className={className}>
      {/* Large beaker */}
      <path d="M40 36 V64 L26 104 a6 6 0 0 0 6 8 H82 a6 6 0 0 0 6 -8 L68 64 V36"
            stroke="#0F172A" strokeWidth="3.5" strokeLinejoin="round" fill="rgba(59,130,246,0.20)" />
      <line x1="36" y1="36" x2="72" y2="36" stroke="#0F172A" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M32 86 H78" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
      <circle cx="48" cy="96" r="4" fill="#3B82F6" opacity="0.6" />
      <circle cx="62" cy="100" r="3" fill="#F5C242" opacity="0.8" />

      {/* Flask */}
      <path d="M96 40 V54 L86 78 a5 5 0 0 0 5 7 H117 a5 5 0 0 0 5 -7 L112 54 V40"
            stroke="#0F172A" strokeWidth="3" strokeLinejoin="round" fill="rgba(245,194,66,0.30)" />
      <line x1="93" y1="40" x2="115" y2="40" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
      <circle cx="104" cy="76" r="3" fill="#3B82F6" opacity="0.6" />

      {/* Molecule */}
      <g stroke="#0F172A" strokeWidth="2.5">
        <circle cx="104" cy="22" r="6" fill="#F5C242" />
        <line x1="104" y1="22" x2="92" y2="14" />
        <line x1="104" y1="22" x2="116" y2="14" />
        <circle cx="92" cy="14" r="4" fill="#3B82F6" />
        <circle cx="116" cy="14" r="4" fill="#3B82F6" />
      </g>
    </SvgWrap>
  );
}

function PhysicsIllustration({ className }: { className?: string }) {
  return (
    <SvgWrap className={className}>
      {/* Nucleus */}
      <circle cx="60" cy="70" r="9" fill="#F5C242" stroke="#0F172A" strokeWidth="2.5" />
      {/* Orbits */}
      <g stroke="#3B82F6" strokeWidth="3.5" fill="none">
        <ellipse cx="60" cy="70" rx="42" ry="18" />
        <ellipse cx="60" cy="70" rx="42" ry="18" transform="rotate(60 60 70)" />
        <ellipse cx="60" cy="70" rx="42" ry="18" transform="rotate(120 60 70)" />
      </g>
      {/* Electrons */}
      <circle cx="102" cy="70" r="5" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.5" />
      <circle cx="39" cy="106" r="5" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.5" />
      <circle cx="39" cy="34" r="5" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.5" />

      {/* Magnetic field lines */}
      <g stroke="#F5C242" strokeWidth="2.5" fill="none" opacity="0.8">
        <path d="M104 30 Q124 40 124 60 Q124 80 104 90" />
        <path d="M112 26 Q132 42 132 60 Q132 78 112 94" />
      </g>

      {/* Physics symbols */}
      <text x="60" y="22" textAnchor="middle" fontSize="13" fontWeight="700"
            fill="#0F172A" fontFamily="serif" fontStyle="italic">E=mc²</text>
    </SvgWrap>
  );
}

function BiologyIllustration({ className }: { className?: string }) {
  return (
    <SvgWrap className={className}>
      {/* DNA double helix */}
      <g stroke="#3B82F6" strokeWidth="3.5" fill="none" strokeLinecap="round">
        <path d="M50 18 Q86 38 50 58 Q14 78 50 98 Q86 118 50 138" />
        <path d="M78 18 Q42 38 78 58 Q114 78 78 98 Q42 118 78 138" />
      </g>
      {/* Rungs (base pairs) */}
      <g strokeWidth="2.5" strokeLinecap="round">
        <line x1="54" y1="28" x2="74" y2="28" stroke="#F5C242" />
        <line x1="68" y1="44" x2="60" y2="44" stroke="#14B8A6" />
        <line x1="50" y1="58" x2="78" y2="58" stroke="#F5C242" />
        <line x1="60" y1="72" x2="68" y2="72" stroke="#14B8A6" />
        <line x1="54" y1="88" x2="74" y2="88" stroke="#F5C242" />
        <line x1="68" y1="104" x2="60" y2="104" stroke="#14B8A6" />
        <line x1="50" y1="118" x2="78" y2="118" stroke="#F5C242" />
      </g>
      {/* Nucleotide nodes */}
      <g fill="#0F172A">
        <circle cx="50" cy="18" r="3.5" />
        <circle cx="78" cy="18" r="3.5" />
        <circle cx="50" cy="58" r="3.5" />
        <circle cx="78" cy="58" r="3.5" />
        <circle cx="50" cy="98" r="3.5" />
        <circle cx="78" cy="98" r="3.5" />
        <circle cx="50" cy="138" r="3.5" />
        <circle cx="78" cy="138" r="3.5" />
      </g>
      {/* Cell / leaf accent */}
      <circle cx="112" cy="40" r="10" fill="rgba(20,184,166,0.25)" stroke="#14B8A6" strokeWidth="2.5" />
      <circle cx="112" cy="40" r="4" fill="#14B8A6" />
    </SvgWrap>
  );
}
