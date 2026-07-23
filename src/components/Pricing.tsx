'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Check, Sparkles, Crown, Rocket } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const PALETTE = {
  ink: '#0A0F1C',
  inkLight: '#121A2B',
  gold: '#C9A227',
  goldLight: '#E8C766',
  emerald: '#0E9F7A',
  emeraldLight: '#1BCE9C',
  cream: '#F5F1E8',
  slate: '#94A3B8',
  slateLight: '#CBD5E1',
  white: '#FFFFFF',
} as const;

type Plan = {
  name: string;
  tagline: string;
  Icon: (props: { className?: string }) => JSX.Element;
  features: string[];
  highlighted: boolean;
  badge?: string;
  accent: string;
  accentLight: string;
};

const PLANS: Plan[] = [
  {
    name: 'Starter',
    tagline: 'Perfect for students needing regular support.',
    Icon: RocketIcon,
    features: [
      '1 live class / week',
      'Homework assistance',
      'Progress tracking',
      'Email support',
    ],
    highlighted: false,
    accent: PALETTE.emerald,
    accentLight: PALETTE.emeraldLight,
  },
  {
    name: 'Popular',
    tagline: 'Best value for committed learners.',
    Icon: SparklesIcon,
    features: [
      '2–3 live classes / week',
      'Worksheets & assignments',
      'Weekly tests',
      'Parent progress reports',
      'Priority doubt solving',
    ],
    highlighted: true,
    badge: 'Best Value',
    accent: PALETTE.gold,
    accentLight: PALETTE.goldLight,
  },
  {
    name: 'Premium',
    tagline: 'Unlimited academic support.',
    Icon: CrownIcon,
    features: [
      'Customized learning plan',
      'Exam strategy sessions',
      'Priority scheduling',
      'Dedicated mentor',
      'Mock exams',
      'Progress analytics',
    ],
    highlighted: false,
    accent: PALETTE.gold,
    accentLight: PALETTE.goldLight,
  },
];

export default function Pricing() {
  const reduce = useReducedMotion();

  return (
    <section
      id="pricing"
      className="relative w-full overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
      style={{ background: `radial-gradient(120% 100% at 50% 0%, ${PALETTE.inkLight} 0%, ${PALETTE.ink} 60%)` }}
    >
      {/* Ambient glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-24 h-[340px] w-[340px] rounded-full blur-[130px]"
             style={{ background: 'rgba(201,162,39,0.10)' }} />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 rounded-full blur-[140px]"
             style={{ background: 'rgba(14,159,122,0.08)' }} />
        <div className="absolute -right-16 bottom-16 h-[320px] w-[320px] rounded-full blur-[130px]"
             style={{ background: 'rgba(201,162,39,0.07)' }} />
        {/* Subtle grid texture */}
        <div className="absolute inset-0 opacity-[0.03]"
             style={{
               backgroundImage: 'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
               backgroundSize: '56px 56px',
             }} />
      </div>

      <div className="relative mx-auto max-w-[1280px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-center"
        >
          <h2 className="font-display text-[1.8rem] font-extrabold leading-[1.12] tracking-tight sm:text-[2.2rem] lg:text-[2.4rem]"
              style={{ color: PALETTE.white }}>
            Choose Your Learning Plan
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-3 items-stretch gap-4 sm:gap-6 lg:gap-7">
          {PLANS.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} reduce={!!reduce} />
          ))}
        </div>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-center text-[13px] font-medium"
          style={{ color: PALETTE.slate }}
        >
          No credit card required · Cancel anytime · All plans include a free demo class
        </motion.p>
      </div>
    </section>
  );
}

function PricingCard({ plan, index, reduce }: { plan: Plan; index: number; reduce: boolean }) {
  const floatY = Math.sin(index * 1.5) * 4;
  const popular = plan.highlighted;
  const accent = plan.accent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: EASE, delay: index * 0.12 }}
      whileHover={reduce ? {} : { y: popular ? -14 : -10 }}
      className={`group relative ${popular ? 'sm:-mt-4 sm:mb-4' : ''}`}
    >
      {/* Floating glow */}
      <span
        aria-hidden
        className="pointer-events-none absolute -inset-3 rounded-[30px] opacity-30 blur-lg transition-opacity duration-500 group-hover:opacity-70"
        style={{
          background: popular
            ? `radial-gradient(70% 60% at 50% 40%, ${accent}40, ${PALETTE.emerald}20 70%, transparent)`
            : `radial-gradient(70% 60% at 50% 40%, ${accent}22, transparent 70%)`,
        }}
      />

      {/* Badge */}
      {plan.badge && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + index * 0.12, ease: EASE }}
          className="absolute -top-3.5 left-1/2 z-10 -translate-x-1/2"
        >
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider shadow-lg"
            style={{
              background: `linear-gradient(90deg, ${PALETTE.gold}, ${PALETTE.goldLight})`,
              color: PALETTE.ink,
              boxShadow: `0 8px 20px -6px ${PALETTE.gold}80`,
            }}
          >
            <Sparkles className="h-3.5 w-3.5" style={{ fill: 'currentColor' }} />
            {plan.badge}
          </span>
        </motion.div>
      )}

      <div
        className={`relative flex h-full flex-col overflow-hidden rounded-[24px] backdrop-blur-xl ${
          popular ? 'border' : 'border'
        }`}
        style={{
          background: popular
            ? `linear-gradient(160deg, rgba(18,26,43,0.85), rgba(10,15,28,0.92))`
            : `linear-gradient(160deg, rgba(18,26,43,0.60), rgba(10,15,28,0.75))`,
          borderColor: popular
            ? `${PALETTE.gold}55`
            : 'rgba(255,255,255,0.08)',
          borderWidth: '1px',
          boxShadow: popular
            ? `0 28px 60px -22px ${PALETTE.gold}40, 0 12px 28px -12px rgba(0,0,0,0.50), inset 0 1px 0 rgba(255,255,255,0.06)`
            : '0 20px 50px -22px rgba(0,0,0,0.60), 0 8px 18px -10px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.04)',
        }}
      >
        {/* Animated gradient border for popular */}
        {popular && (
          <span
            aria-hidden
            className="pointer-events-none absolute -inset-[1.5px] rounded-[24px]"
            style={{
              padding: '1.5px',
              background: `linear-gradient(140deg, ${PALETTE.gold}, ${PALETTE.goldLight}, ${PALETTE.emerald}, ${PALETTE.gold})`,
              backgroundSize: '220% 220%',
              WebkitMask:
                'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
              WebkitMaskComposite: 'xor',
              maskComposite: 'exclude',
              animation: 'gborder-pan 5s linear infinite',
            }}
          />
        )}

        {/* Top sheen */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[24px]"
             style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.04), transparent)' }} />

        {/* Icon + name */}
        <div className="relative flex flex-col items-center pt-7 pb-1 sm:pt-9 sm:pb-2">
          <motion.div
            animate={reduce ? {} : { y: [0, floatY, 0] }}
            transition={{ duration: 5 + index, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <span
              className="grid h-12 w-12 place-items-center rounded-2xl border sm:h-16 sm:w-16"
              style={{
                background: 'rgba(255,255,255,0.03)',
                borderColor: `${accent}30`,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.06), 0 8px 20px -10px ${accent}40`,
              }}
            >
              <plan.Icon className="h-6 w-6 sm:h-8 sm:w-8" />
            </span>
          </motion.div>

          <h3 className="mt-3 font-display text-[1.1rem] font-extrabold tracking-tight sm:mt-4 sm:text-[1.3rem]" style={{ color: PALETTE.white }}>
            {plan.name}
          </h3>
          <p className="mt-1 max-w-[200px] text-center text-[11px] leading-[1.45] sm:mt-1.5 sm:max-w-[220px] sm:text-[12.5px] sm:leading-[1.55]" style={{ color: PALETTE.slate }}>
            {plan.tagline}
          </p>
        </div>

        {/* Divider */}
        <div className="mx-4 my-1.5 h-px sm:mx-6 sm:my-2" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.10), transparent)' }} />

        {/* Features */}
        <ul className="relative flex flex-1 flex-col gap-2.5 px-4 py-4 sm:gap-3 sm:px-6 sm:py-5">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2 sm:gap-2.5">
              <span
                className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border sm:h-5 sm:w-5"
                style={{
                  background: popular
                    ? `${accent}18`
                    : 'rgba(255,255,255,0.04)',
                  borderColor: `${accent}40`,
                }}
              >
                <Check
                  className="h-2.5 w-2.5 sm:h-3 sm:w-3"
                  style={{ color: popular ? accent : PALETTE.slateLight, strokeWidth: 3 }}
                />
              </span>
              <span className="text-[11.5px] leading-[1.45] sm:text-[13.5px] sm:leading-[1.5]" style={{ color: PALETTE.slateLight }}>
                {f}
              </span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="relative px-4 pb-5 pt-1 sm:px-6 sm:pb-7">
          <motion.a
            href="#demo"
            whileHover={reduce ? {} : { scale: 1.04 }}
            whileTap={reduce ? {} : { scale: 0.97 }}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-[12px] font-bold transition-colors sm:px-5 sm:py-3.5 sm:text-[14px]"
            style={
              popular
                ? {
                    background: `linear-gradient(90deg, ${PALETTE.gold}, ${PALETTE.goldLight})`,
                    color: PALETTE.ink,
                    boxShadow: `0 12px 28px -10px ${PALETTE.gold}60`,
                  }
                : {
                    background: 'transparent',
                    color: PALETTE.white,
                    border: `1px solid rgba(255,255,255,0.18)`,
                  }
            }
          >
            Book Free Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

/* ─── Icons ─── */

function RocketIcon({ className }: { className?: string }) {
  return <Rocket className={className} style={{ color: PALETTE.emeraldLight }} strokeWidth={2} />;
}
function SparklesIcon({ className }: { className?: string }) {
  return <Sparkles className={className} style={{ color: PALETTE.goldLight }} strokeWidth={2} />;
}
function CrownIcon({ className }: { className?: string }) {
  return <Crown className={className} style={{ color: PALETTE.goldLight }} strokeWidth={2} />;
}
