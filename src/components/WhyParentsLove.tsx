'use client';

import { motion, useReducedMotion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  ShieldCheck,
  Monitor,
  GraduationCap,
  Target,
  Gift,
  RefreshCw,
  BarChart3,
  HelpCircle,
} from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;
const NAVY = '#0F172A';

type Accent = { color: string; bg: string };

const ACCENTS: Accent[] = [
  { color: '#3B82F6', bg: 'rgba(59,130,246,0.12)' }, // blue
  { color: '#F5C242', bg: 'rgba(245,194,66,0.16)' }, // gold
  { color: '#10B981', bg: 'rgba(16,185,129,0.12)' }, // green
  { color: '#8B5CF6', bg: 'rgba(139,92,246,0.12)' }, // purple
];

type Reason = {
  Icon: LucideIcon;
  title: string;
  text: string;
  accent: Accent;
};

const REASONS: Reason[] = [
  {
    Icon: ShieldCheck,
    title: 'Rigorously Vetted Tutors',
    text: 'Fewer than 10% of applicants pass our screening process — only proven, passionate teachers make the cut.',
    accent: ACCENTS[0],
  },
  {
    Icon: Monitor,
    title: 'A Purpose-Built Digital Classroom',
    text: 'Every class runs on the best online classroom apps, designed for real engagement — not just a video call.',
    accent: ACCENTS[1],
  },
  {
    Icon: GraduationCap,
    title: 'Top-Tier Academic Credentials',
    text: 'Our tutors hold degrees from leading universities, chosen for genuine subject mastery.',
    accent: ACCENTS[2],
  },
  {
    Icon: Target,
    title: 'True 1-on-1 Personalization',
    text: "Every lesson adapts to your child's pace, strengths, and learning style — never a one-size-fits-all script.",
    accent: ACCENTS[3],
  },
  {
    Icon: Gift,
    title: 'Try Before You Commit',
    text: 'Meet your tutor and experience a full lesson free, with zero obligation to continue.',
    accent: ACCENTS[0],
  },
  {
    Icon: RefreshCw,
    title: 'Effortless Rescheduling',
    text: 'Life happens — reschedule any class at no extra cost, whenever you need to.',
    accent: ACCENTS[1],
  },
  {
    Icon: BarChart3,
    title: 'Transparent Progress Reports',
    text: 'Regular, honest updates so you always know exactly how your child is progressing.',
    accent: ACCENTS[2],
  },
  {
    Icon: HelpCircle,
    title: 'Fast Doubt Resolution',
    text: 'Support during and after every class, so no question ever goes unanswered.',
    accent: ACCENTS[3],
  },
];

export default function WhyParentsLove() {
  const reduce = useReducedMotion();

  return (
    <section
      id="why-parents-love"
      className="relative w-full overflow-hidden px-0 py-20 sm:py-28"
      style={{ background: '#FAF9F6' }}
    >
      {/* Ambient glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-20 h-[340px] w-[340px] rounded-full blur-[120px]"
             style={{ background: 'rgba(59,130,246,0.08)' }} />
        <div className="absolute -right-16 bottom-10 h-[320px] w-[320px] rounded-full blur-[120px]"
             style={{ background: 'rgba(245,194,66,0.10)' }} />
      </div>

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center"
        >
          <h2 className="font-display text-[1.8rem] font-extrabold leading-[1.12] tracking-tight sm:text-[2.2rem] lg:text-[2.4rem]"
              style={{ color: NAVY }}>
            Why Parents Love MS Academy Global
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[15px] leading-[1.7]" style={{ color: '#475569' }}>
            Every detail is built around one goal — helping your child learn, and helping you feel confident every step of the way.
          </p>
        </motion.div>

        {/* Card grid — 4 per row desktop, 2 tablet, 2 mobile */}
        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-4">
          {REASONS.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, ease: EASE, delay: (i % 4) * 0.08 }}
              whileHover={reduce ? {} : { y: -6 }}
              className="group relative"
            >
              {/* Soft shade behind the card */}
              <span
                aria-hidden
                className="pointer-events-none absolute -inset-1.5 rounded-[22px] blur-md"
                style={{ background: 'rgba(59,130,246,0.08)' }}
              />

              <div
                className="relative flex aspect-square flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[#0F172A]/8 p-5 text-center sm:p-6"
                style={{
                  background: '#FFFFFF',
                  boxShadow:
                    '0 16px 40px -18px rgba(15,23,42,0.18), 0 6px 14px -8px rgba(15,23,42,0.08), inset 0 1px 0 rgba(255,255,255,0.55)',
                }}
              >
                {/* Top sheen */}
                <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[20px]"
                     style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.45), transparent)' }} />

                {/* Icon circle */}
                <span
                  className="relative grid h-14 w-14 place-items-center rounded-full"
                  style={{ background: r.accent.bg, boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.6)' }}
                >
                  <r.Icon className="h-7 w-7" style={{ color: r.accent.color }} />
                </span>

                {/* Title */}
                <h3 className="relative mt-4 font-display text-[15px] font-bold leading-tight tracking-tight sm:text-[16px]"
                    style={{ color: NAVY }}>
                  {r.title}
                </h3>

                {/* Supporting text */}
                <p className="relative mt-2 text-[12.5px] leading-[1.6]" style={{ color: '#475569' }}>
                  {r.text}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
