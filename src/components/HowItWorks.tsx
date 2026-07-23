'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { BookOpen, FileText, LineChart } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

/* ─── Premium green-focused palette ─── */
const PALETTE = {
  bg:          '#051A0F',   // very deep forest
  bgMid:       '#082515',   // rich dark green mid-tone
  pine:        '#0A3D1F',   // deep pine for surfaces
  emerald:     '#059669',   // premium emerald
  emeraldMid:  '#10B981',   // vibrant mid-green
  mint:        '#34D399',   // bright mint for highlights
  lime:        '#A3E635',   // electric lime accent
  white:       '#FFFFFF',
  offWhite:    '#E2FFF4',   // cool greenish white for headings
  mist:        '#6EE7B7',   // pale mint for body text
  fog:         '#A7F3D0',   // lighter mint for secondaries
} as const;

type Step = {
  Icon: typeof BookOpen;
  title: string;
  text: string;
  iconColor: string;
  iconGlow: string;
  badgeFrom: string;
  badgeTo: string;
  borderColor: string;
};

const STEPS: Step[] = [
  {
    Icon: BookOpen,
    title: 'Book a Free Demo',
    text: 'Schedule a no-obligation trial class at a time that works for you.',
    iconColor: PALETTE.mint,
    iconGlow: 'rgba(52,211,153,0.45)',
    badgeFrom: PALETTE.emerald,
    badgeTo: PALETTE.mint,
    borderColor: 'rgba(52,211,153,0.40)',
  },
  {
    Icon: FileText,
    title: 'Get Matched with Your Tutor',
    text: 'We pair your child with the right expert tutor based on subject, level, and learning style.',
    iconColor: PALETTE.lime,
    iconGlow: 'rgba(163,230,53,0.40)',
    badgeFrom: PALETTE.emeraldMid,
    badgeTo: PALETTE.lime,
    borderColor: 'rgba(163,230,53,0.35)',
  },
  {
    Icon: LineChart,
    title: 'Start Learning & Track Progress',
    text: 'Begin regular lessons and follow your child\u2019s growth with clear, ongoing progress updates.',
    iconColor: PALETTE.fog,
    iconGlow: 'rgba(167,243,208,0.38)',
    badgeFrom: PALETTE.mint,
    badgeTo: PALETTE.fog,
    borderColor: 'rgba(167,243,208,0.35)',
  },
];

export default function HowItWorks() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 70%', 'end 60%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative w-full overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
      style={{
        background: `radial-gradient(130% 100% at 50% 0%, ${PALETTE.bgMid} 0%, ${PALETTE.bg} 70%)`,
      }}
    >
      {/* Ambient glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-16 h-[400px] w-[400px] rounded-full blur-[140px]"
             style={{ background: 'rgba(16,185,129,0.18)' }} />
        <div className="absolute left-1/2 top-1/3 h-[480px] w-[480px] -translate-x-1/2 rounded-full blur-[160px]"
             style={{ background: 'rgba(52,211,153,0.10)' }} />
        <div className="absolute -right-20 bottom-10 h-[360px] w-[360px] rounded-full blur-[140px]"
             style={{ background: 'rgba(163,230,53,0.12)' }} />
        {/* Subtle hex-grid texture */}
        <div className="absolute inset-0 opacity-[0.025]" style={{
          backgroundImage: 'linear-gradient(rgba(52,211,153,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(52,211,153,0.8) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }} />
      </div>

      <div className="relative mx-auto max-w-[1080px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center"
        >
          <h2
            className="font-display text-[1.8rem] font-extrabold leading-[1.12] tracking-tight sm:text-[2.2rem] lg:text-[2.4rem]"
            style={{ color: PALETTE.offWhite }}
          >
            How It Works
          </h2>
          <p className="mx-auto mt-3 max-w-[520px] text-[15px] leading-[1.7]" style={{ color: PALETTE.mist }}>
            Three simple steps from sign-up to measurable progress.
          </p>
        </motion.div>

        {/* Desktop: horizontal timeline */}
        <div className="relative mt-16 hidden md:block">
          {/* Track */}
          <div className="absolute left-0 right-0 top-[44px] h-1 rounded-full"
               style={{ background: 'rgba(52,211,153,0.12)' }} />
          {!reduce && (
            <motion.div
              className="absolute left-0 top-[44px] h-1 rounded-full origin-left"
              style={{
                width: '100%',
                background: `linear-gradient(90deg, ${PALETTE.emerald}, ${PALETTE.mint}, ${PALETTE.lime})`,
                scaleX: lineScale,
                boxShadow: `0 0 12px 2px rgba(52,211,153,0.45)`,
              }}
            />
          )}

          <div className="relative grid grid-cols-3 gap-8">
            {STEPS.map((step, i) => (
              <StepCard key={step.title} step={step} index={i} reduce={!!reduce} />
            ))}
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="relative mt-12 md:hidden">
          <div className="absolute bottom-4 left-[43px] top-4 w-1 rounded-full"
               style={{ background: 'rgba(52,211,153,0.12)' }} />
          {!reduce && (
            <motion.div
              className="absolute bottom-4 left-[43px] top-4 w-1 rounded-full origin-top"
              style={{
                background: `linear-gradient(180deg, ${PALETTE.emerald}, ${PALETTE.mint}, ${PALETTE.lime})`,
                scaleY: lineScale,
                boxShadow: `0 0 10px 2px rgba(52,211,153,0.40)`,
              }}
            />
          )}

          <div className="relative space-y-8">
            {STEPS.map((step, i) => (
              <MobileStepCard key={step.title} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Icon orb shared styles ─── */
function IconOrb({ step, index }: { step: Step; index: number }) {
  return (
    <div
      className="relative grid h-[88px] w-[88px] shrink-0 place-items-center rounded-full border-2"
      style={{
        background: `radial-gradient(circle at 40% 35%, rgba(52,211,153,0.13) 0%, rgba(5,26,15,0.60) 100%)`,
        borderColor: step.borderColor,
        boxShadow: [
          `0 0 0 6px rgba(16,185,129,0.07)`,
          `0 0 24px 4px ${step.iconGlow}`,
          `0 16px 36px -10px ${step.iconGlow}`,
          `inset 0 1px 0 rgba(255,255,255,0.07)`,
        ].join(', '),
      }}
    >
      <step.Icon className="h-8 w-8" style={{ color: step.iconColor }} strokeWidth={1.8} />
      <span
        className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full text-[12px] font-bold"
        style={{
          background: `linear-gradient(135deg, ${step.badgeFrom}, ${step.badgeTo})`,
          color: PALETTE.bg,
          boxShadow: `0 2px 10px ${step.iconGlow}`,
        }}
      >
        {index + 1}
      </span>
    </div>
  );
}

/* ─── Desktop step card ─── */
function StepCard({ step, index, reduce }: { step: Step; index: number; reduce: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease: EASE, delay: index * 0.18 }}
      whileHover={reduce ? {} : { y: -4 }}
      className="flex flex-col items-center text-center"
    >
      <IconOrb step={step} index={index} />
      <h3 className="mt-5 font-display text-[16px] font-bold leading-tight tracking-tight"
          style={{ color: PALETTE.offWhite }}>
        {step.title}
      </h3>
      <p className="mt-2 max-w-[280px] text-[13.5px] leading-[1.65]" style={{ color: PALETTE.mist }}>
        {step.text}
      </p>
    </motion.div>
  );
}

/* ─── Mobile step card ─── */
function MobileStepCard({ step, index }: { step: Step; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: EASE, delay: index * 0.15 }}
      className="flex items-start gap-4"
    >
      <IconOrb step={step} index={index} />
      <div className="pt-3">
        <h3 className="font-display text-[16px] font-bold leading-tight tracking-tight"
            style={{ color: PALETTE.offWhite }}>
          {step.title}
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-[1.65]" style={{ color: PALETTE.mist }}>
          {step.text}
        </p>
      </div>
    </motion.div>
  );
}
