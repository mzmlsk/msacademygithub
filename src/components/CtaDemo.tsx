'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useReducedMotion, useMotionValue, useSpring } from 'framer-motion';
import {
  CalendarDays,
  BookOpen,
  Pencil,
  GraduationCap,
  Calculator,
  FlaskConical,
  Atom,
  Sparkles,
  MessageCircle,
  PhoneCall,
  type LucideIcon,
} from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;
const PALETTE = {
  warmWhite: '#FAF9F6',
  warmGrey: '#F2F1ED',
  navy: '#0F172A',
  yellow: '#F5C242',
  blue: '#3B82F6',
} as const;

type FloatItem = {
  id: number;
  Icon: LucideIcon;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  color: string;
  rotate: number;
};

const FLOAT_ITEMS: FloatItem[] = [
  { id: 1, Icon: CalendarDays, x: 6, y: 18, size: 64, duration: 9, delay: 0, drift: 14, color: PALETTE.yellow, rotate: -8 },
  { id: 2, Icon: BookOpen, x: 16, y: 68, size: 56, duration: 11, delay: 1.2, drift: 18, color: PALETTE.blue, rotate: 6 },
  { id: 3, Icon: Pencil, x: 84, y: 22, size: 52, duration: 10, delay: 0.6, drift: 16, color: PALETTE.yellow, rotate: 12 },
  { id: 4, Icon: GraduationCap, x: 90, y: 72, size: 68, duration: 12, delay: 0.3, drift: 20, color: PALETTE.blue, rotate: -5 },
  { id: 5, Icon: Calculator, x: 28, y: 40, size: 48, duration: 9.5, delay: 1.8, drift: 12, color: PALETTE.yellow, rotate: 10 },
  { id: 6, Icon: FlaskConical, x: 72, y: 48, size: 50, duration: 11.5, delay: 0.9, drift: 15, color: PALETTE.blue, rotate: -10 },
  { id: 7, Icon: Atom, x: 48, y: 14, size: 54, duration: 10.5, delay: 2.1, drift: 13, color: PALETTE.yellow, rotate: 4 },
  { id: 8, Icon: Sparkles, x: 62, y: 86, size: 44, duration: 9, delay: 1.5, drift: 17, color: PALETTE.blue, rotate: -6 },
  { id: 9, Icon: BookOpen, x: 38, y: 88, size: 46, duration: 12, delay: 0.4, drift: 14, color: PALETTE.yellow, rotate: 8 },
  { id: 10, Icon: GraduationCap, x: 8, y: 52, size: 50, duration: 10, delay: 1.1, drift: 16, color: PALETTE.blue, rotate: -12 },
];

const PARTICLES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: Math.random() * 6 + 4,
  delay: Math.random() * 5,
  opacity: Math.random() * 0.5 + 0.2,
}));

export default function CtaDemo() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Mouse-follow radial glow
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = ((e.clientX - r.left) / r.width) * 100;
      const py = ((e.clientY - r.top) / r.height) * 100;
      mx.set(Math.max(0, Math.min(100, px)));
      my.set(Math.max(0, Math.min(100, py)));
    };
    el.addEventListener('mousemove', onMove);
    return () => el.removeEventListener('mousemove', onMove);
  }, [mx, my]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden px-5 py-24 sm:px-8 sm:py-32 lg:py-36"
      style={{ background: PALETTE.navy }}
    >
      {/* Animated gradient base */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        animate={reduce ? {} : {
          background: [
            'radial-gradient(80% 80% at 20% 30%, rgba(59,130,246,0.22), transparent 60%), radial-gradient(70% 70% at 80% 70%, rgba(245,194,66,0.16), transparent 60%)',
            'radial-gradient(80% 80% at 70% 20%, rgba(245,194,66,0.18), transparent 60%), radial-gradient(70% 70% at 30% 80%, rgba(59,130,246,0.20), transparent 60%)',
            'radial-gradient(80% 80% at 20% 30%, rgba(59,130,246,0.22), transparent 60%), radial-gradient(70% 70% at 80% 70%, rgba(245,194,66,0.16), transparent 60%)',
          ],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Mouse-follow radial glow */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: useGlowBg(sx, sy),
        }}
      />

      {/* Particles */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: p.id % 2 === 0 ? PALETTE.yellow : PALETTE.blue,
              opacity: p.opacity,
            }}
            animate={reduce ? {} : { y: [0, -22, 0], opacity: [p.opacity, p.opacity * 0.3, p.opacity] }}
            transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: 'easeInOut' }}
          />
        ))}
      </div>

      {/* Floating education elements */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        {FLOAT_ITEMS.map((item) => (
          <motion.div
            key={item.id}
            className="absolute"
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={reduce ? { opacity: 0.22, scale: 1 } : {
              opacity: [0, 0.28, 0.18, 0.28, 0],
              scale: 1,
              y: [0, -item.drift, 0],
              x: [0, item.drift / 3, 0],
              rotate: [item.rotate, item.rotate + 6, item.rotate],
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              delay: item.delay,
              ease: 'easeInOut',
            }}
          >
            <item.Icon
              className="h-auto w-auto"
              style={{
                width: item.size,
                height: item.size,
                color: item.color,
                filter: `drop-shadow(0 6px 18px ${item.color}55)`,
                strokeWidth: 1.4,
              }}
            />
          </motion.div>
        ))}
      </div>

      {/* Subtle grid overlay */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.04]"
           style={{
             backgroundImage:
               'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
             backgroundSize: '48px 48px',
           }} />

      {/* Content */}
      <div className="relative mx-auto max-w-[1100px] text-center">
        <motion.span
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE }}
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest backdrop-blur-md"
          style={{ borderColor: 'rgba(245,194,66,0.40)', background: 'rgba(245,194,66,0.10)', color: PALETTE.yellow }}
        >
          <Sparkles className="h-3.5 w-3.5" style={{ fill: 'currentColor' }} />
          Limited Time Offer
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
          className="mt-5 font-display text-[2.1rem] font-extrabold leading-[1.1] tracking-tight sm:text-[3rem] lg:text-[3.6rem]"
          style={{ color: PALETTE.warmWhite }}
        >
          Book Your{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: `linear-gradient(90deg, ${PALETTE.yellow}, #FFD976)` }}
          >
            FREE
          </span>{' '}
          Trial Class Today
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.16 }}
          className="mx-auto mt-5 max-w-[620px] text-[15px] leading-[1.7] sm:text-[16px]"
          style={{ color: 'rgba(250,249,246,0.78)' }}
        >
          Discover personalized learning with expert teachers from the world's leading curricula.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.24 }}
          className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
        >
          {/* Primary: Book Free Demo */}
          <motion.a
            href="#demo"
            whileHover={reduce ? {} : { scale: 1.05, boxShadow: `0 0 32px ${PALETTE.yellow}99` }}
            whileTap={reduce ? {} : { scale: 0.96 }}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-7 py-4 text-[15px] font-bold sm:w-auto"
            style={{
              background: PALETTE.yellow,
              color: PALETTE.navy,
              boxShadow: '0 10px 30px -8px rgba(245,194,66,0.50)',
            }}
          >
            <Sparkles className="h-4 w-4" style={{ fill: 'currentColor' }} />
            Book Free Demo
          </motion.a>

          {/* WhatsApp Us */}
          <motion.a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reduce ? {} : { scale: 1.05, borderColor: 'rgba(245,194,66,0.7)' }}
            whileTap={reduce ? {} : { scale: 0.96 }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border px-7 py-4 text-[15px] font-bold backdrop-blur-md transition-colors sm:w-auto"
            style={{
              borderColor: 'rgba(250,249,246,0.25)',
              background: 'rgba(255,255,255,0.04)',
              color: PALETTE.warmWhite,
            }}
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </motion.a>

          {/* Book Consultation */}
          <motion.a
            href="#demo"
            whileHover={reduce ? {} : { scale: 1.05, borderColor: 'rgba(59,130,246,0.7)' }}
            whileTap={reduce ? {} : { scale: 0.96 }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border px-7 py-4 text-[15px] font-bold backdrop-blur-md transition-colors sm:w-auto"
            style={{
              borderColor: 'rgba(250,249,246,0.25)',
              background: 'rgba(255,255,255,0.04)',
              color: PALETTE.warmWhite,
            }}
          >
            <PhoneCall className="h-4 w-4" />
            Book Consultation
          </motion.a>
        </motion.div>

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-[12.5px] font-medium"
          style={{ color: 'rgba(250,249,246,0.5)' }}
        >
          No credit card required · 30-minute session · Expert tutor of your choice
        </motion.p>
      </div>
    </section>
  );
}

// Helper to build the radial glow background string from motion values.
// We read .get() at render; Framer Motion re-renders on spring update via useTransform-free approach.
function useGlowBg(sx: ReturnType<typeof useSpring>, sy: ReturnType<typeof useSpring>) {
  const [bg, setBg] = useState(
    'radial-gradient(30% 40% at 50% 50%, rgba(245,194,66,0.18), transparent 70%)'
  );
  useEffect(() => {
    const update = () => {
      const x = sx.get();
      const y = sy.get();
      setBg(
        `radial-gradient(28% 38% at ${x}% ${y}%, rgba(245,194,66,0.22), rgba(59,130,246,0.14) 50%, transparent 70%)`
      );
    };
    const ux = sx.on('change', update);
    const uy = sy.on('change', update);
    return () => { ux?.(); uy?.(); };
  }, [sx, sy]);
  return bg;
}
