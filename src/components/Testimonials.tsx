'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;
const PALETTE = {
  warmGrey: '#F2F1ED',
  navy: '#0F172A',
  blue: '#3B82F6',
  indigo: '#4F46E5',
  purple: '#8B5CF6',
  amber: '#F59E0B',
} as const;

type Testimonial = {
  name: string;
  location: string;
  photo: string;
  color: string;
  quote: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Priya Nair',
    location: 'Dubai, UAE',
    photo: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    color: 'linear-gradient(135deg, #3B82F6, #2563EB)',
    quote: 'Finding a tutor who could work with our schedule in Dubai was our biggest worry, but the flexibility here has been incredible. Our teacher shows up energized and engaged every single session, no matter the time difference. My daughter actually reminds me when it\u2019s class time now.',
  },
  {
    name: 'Rohan Malhotra',
    location: 'Toronto, Canada',
    photo: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    color: 'linear-gradient(135deg, #0EA5E9, #0284C7)',
    quote: 'The progress tracking is what sold me. Every two weeks I get a detailed update showing exactly where my son has improved and what\u2019s next. He\u2019s gone from a 75 to an 89 in math over one semester \u2014 the numbers speak for themselves.',
  },
  {
    name: 'Ananya Iyer',
    location: 'Bangalore, India',
    photo: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    color: 'linear-gradient(135deg, #8B5CF6, #6D28D9)',
    quote: 'My son used to freeze up during exams despite knowing the material. The one-on-one attention here changed that \u2014 his tutor figured out his anxiety triggers and built his confidence step by step. He walked into his last test smiling, and scored his highest yet.',
  },
  {
    name: 'Emily Johnson',
    location: 'Austin, USA',
    photo: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    color: 'linear-gradient(135deg, #F59E0B, #D97706)',
    quote: 'When my daughter fell behind in math after switching schools, I didn\u2019t know where to start. The personalized learning plan they built picked up exactly where her gaps were. Three months later she\u2019s not just caught up \u2014 she\u2019s helping her classmates.',
  },
  {
    name: 'Arjun Mehta',
    location: 'London, UK',
    photo: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    color: 'linear-gradient(135deg, #10B981, #059669)',
    quote: 'Between rugby practice and school, my son\u2019s schedule is a nightmare. Being able to book sessions around his existing commitments without any back-and-forth has been a game-changer. And the tutor quality is genuinely impressive \u2014 his physics teacher actually asked what changed.',
  },
  {
    name: 'Sarah Thompson',
    location: 'New York, USA',
    photo: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    color: 'linear-gradient(135deg, #EC4899, #DB2777)',
    quote: 'I was skeptical about online tutoring, honestly. But the free demo class completely changed my mind \u2014 within thirty minutes the tutor had identified exactly where my daughter was struggling and explained it in a way she finally understood. I signed up before the session ended.',
  },
  {
    name: 'Kavya Reddy',
    location: 'Mumbai, India',
    photo: 'https://images.pexels.com/photos/1858175/pexels-photo-1858175.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    color: 'linear-gradient(135deg, #F97316, #EA580C)',
    quote: 'My daughter\u2019s JEE prep was going nowhere with her old coaching class. The focused exam prep here targeted her weak areas instead of drilling the stuff she already knew. Her mock test scores jumped sixty points in two months, and she walked into the real exam feeling prepared.',
  },
  {
    name: 'Michael Davis',
    location: 'San Francisco, USA',
    photo: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    color: 'linear-gradient(135deg, #6366F1, #4F46E5)',
    quote: 'What sets this apart is what happens between classes. My son texts a question at 9 PM and gets a clear explanation back the same evening. That kind of responsive doubt resolution has kept him from getting stuck and falling behind. It\u2019s like having a tutor on call.',
  },
];

export default function Testimonials() {
  const reduce = useReducedMotion();
  const [currentPage, setCurrentPage] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(1);
  const [paused, setPaused] = useState(false);
  const dragState = useRef({ startX: 0, dragging: false });
  const resumeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const totalPages = Math.max(1, Math.ceil(TESTIMONIALS.length / cardsPerView));

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setCardsPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    setCurrentPage((p) => Math.min(p, totalPages - 1));
  }, [totalPages]);

  const pauseTemporarily = useCallback(() => {
    setPaused(true);
    if (resumeTimer.current) clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), 4000);
  }, []);

  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setCurrentPage((p) => (p + 1) % totalPages);
    }, 5000);
    return () => clearInterval(interval);
  }, [paused, totalPages]);

  const goToPage = useCallback((page: number) => {
    setCurrentPage(((page % totalPages) + totalPages) % totalPages);
  }, [totalPages]);

  const next = useCallback(() => goToPage(currentPage + 1), [currentPage, goToPage]);
  const prev = useCallback(() => goToPage(currentPage - 1), [currentPage, goToPage]);

  const onPointerDown = (e: React.PointerEvent) => {
    dragState.current = { startX: e.clientX, dragging: true };
    setPaused(true);
  };
  const onPointerUp = (e: React.PointerEvent) => {
    if (!dragState.current.dragging) return;
    dragState.current.dragging = false;
    const delta = e.clientX - dragState.current.startX;
    if (Math.abs(delta) > 50) {
      if (delta < 0) next();
      else prev();
    }
    pauseTemporarily();
  };

  return (
    <section
      id="testimonials"
      className="relative w-full overflow-hidden px-5 py-20 sm:px-8 sm:py-28"
      style={{ background: PALETTE.warmGrey }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-16 h-[320px] w-[320px] rounded-full blur-[120px]"
             style={{ background: 'rgba(79,70,229,0.07)' }} />
        <div className="absolute -right-16 bottom-10 h-[300px] w-[300px] rounded-full blur-[120px]"
             style={{ background: 'rgba(139,92,246,0.07)' }} />
      </div>

      <div className="relative mx-auto max-w-[1100px]">
        {/* Rating badge — glass/gradient style matching Hero */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex justify-center"
        >
          <span
            className="inline-flex items-center gap-2.5 rounded-full border bg-[#EFF6FF] px-4 py-2 shadow-[0_0_22px_4px_rgba(59,130,246,0.15)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_28px_6px_rgba(59,130,246,0.25)]"
            style={{ borderColor: 'rgba(59,130,246,0.25)' }}
          >
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[13.5px] font-bold text-[#1e293b]">
              4.9/5 Average Parent Rating
            </span>
          </span>
        </motion.div>

        {/* Heading — gradient text matching site style */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
          className="mx-auto mt-5 max-w-[760px] text-center font-display text-[1.7rem] font-extrabold leading-[1.15] tracking-tight sm:text-[2.1rem] lg:text-[2.3rem]"
        >
          <span className="bg-gradient-to-r from-[#4F46E5] to-[#8B5CF6] bg-clip-text text-transparent">
            Hear It From Families Like Yours
          </span>
        </motion.h2>

        {/* Carousel */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.2 }}
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Arrows */}
          <button
            onClick={prev}
            aria-label="Previous testimonials"
            className="absolute -left-2 top-1/2 z-10 hidden -translate-y-1/2 place-items-center rounded-full border border-black/5 bg-white p-2.5 shadow-[0_4px_14px_-2px_rgba(0,0,0,0.12)] transition-all hover:-translate-y-[calc(50%+2px)] hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.16)] sm:grid"
          >
            <ChevronLeft className="h-5 w-5" style={{ color: PALETTE.navy }} />
          </button>
          <button
            onClick={next}
            aria-label="Next testimonials"
            className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 place-items-center rounded-full border border-black/5 bg-white p-2.5 shadow-[0_4px_14px_-2px_rgba(0,0,0,0.12)] transition-all hover:-translate-y-[calc(50%+2px)] hover:shadow-[0_8px_20px_-2px_rgba(0,0,0,0.16)] sm:grid"
          >
            <ChevronRight className="h-5 w-5" style={{ color: PALETTE.navy }} />
          </button>

          {/* Track */}
          <div
            className="overflow-hidden px-1"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            style={{ touchAction: 'pan-y' }}
          >
            <div
              className="flex transition-transform duration-500"
              style={{
                transform: `translateX(-${currentPage * 100}%)`,
                transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)',
              }}
            >
              {TESTIMONIALS.map((t) => (
                <div
                  key={t.name}
                  className="shrink-0 px-3"
                  style={{ width: `${100 / cardsPerView}%` }}
                >
                  <TestimonialCard testimonial={t} reduce={!!reduce} />
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Dot navigation — blue/purple accent */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="mt-8 flex items-center justify-center gap-2"
        >
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => goToPage(i)}
              aria-label={`Go to page ${i + 1}`}
              className="h-2.5 rounded-full transition-all duration-300"
              style={{
                width: i === currentPage ? 28 : 10,
                background:
                  i === currentPage
                    ? 'linear-gradient(90deg, #4F46E5, #8B5CF6)'
                    : 'rgba(139,92,246,0.22)',
              }}
            />
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-4 text-center text-[13px] font-medium"
          style={{ color: '#94a3b8' }}
        >
          Swipe or use arrows to read more · auto-advancing
        </motion.p>
      </div>
    </section>
  );
}

/* ───────────────────────── Profile photo with fallback ───────────────────────── */
function ProfilePhoto({ name, photo, color }: { name: string; photo: string; color: string }) {
  const [error, setError] = useState(false);
  const initials = name.split(' ').map((n) => n[0]).join('').slice(0, 2);

  if (error) {
    return (
      <div
        className="grid h-12 w-12 place-items-center rounded-xl text-[16px] font-bold text-white"
        style={{ background: color, border: '2px solid rgba(139,92,246,0.25)' }}
      >
        {initials}
      </div>
    );
  }

  return (
    <img
      src={photo}
      alt={name}
      onError={() => setError(true)}
      className="h-12 w-12 rounded-xl object-cover"
      style={{
        border: '2px solid rgba(139,92,246,0.25)',
        boxShadow: '0 2px 8px rgba(79,70,229,0.15)',
      }}
      loading="lazy"
    />
  );
}

/* ───────────────────────── Testimonial card ───────────────────────── */
function TestimonialCard({
  testimonial,
  reduce,
}: {
  testimonial: Testimonial;
  reduce: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: EASE }}
      whileHover={reduce ? {} : { y: -4 }}
      className="mx-auto flex max-w-[380px] flex-col rounded-[20px] p-7 sm:p-8"
      style={{
        background: 'linear-gradient(145deg, rgba(255,255,255,0.96), rgba(248,245,255,0.82))',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(139,92,246,0.14)',
        boxShadow:
          '0 12px 36px -18px rgba(79,70,229,0.22), 0 4px 12px -6px rgba(15,23,42,0.08)',
      }}
    >
      {/* Large quotation mark */}
      <Quote
        className="h-10 w-10 shrink-0"
        style={{ color: PALETTE.purple, opacity: 0.85 }}
        strokeWidth={1.5}
      />

      {/* Quote */}
      <p className="mt-3 flex-1 text-[14.5px] leading-[1.65]" style={{ color: '#334155' }}>
        {testimonial.quote}
      </p>

      {/* Bottom row: photo + name/location + small stars */}
      <div className="mt-6 flex items-center gap-3 border-t pt-5" style={{ borderColor: 'rgba(139,92,246,0.10)' }}>
        <ProfilePhoto name={testimonial.name} photo={testimonial.photo} color={testimonial.color} />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[14.5px] font-bold" style={{ color: PALETTE.navy }}>
            {testimonial.name}
          </p>
          <p className="mt-0.5 truncate text-[12.5px] font-medium text-[#64748b]">
            {testimonial.location}
          </p>
        </div>
        {/* Small understated gold stars */}
        <div className="flex shrink-0 items-center gap-0.5">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="h-3 w-3 fill-amber-400 text-amber-400" />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
