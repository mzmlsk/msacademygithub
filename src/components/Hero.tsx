import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles, CheckCircle2, Loader2, ArrowRight, Volume2,
  Star, Users, Globe2, User, Mail, Phone, MapPin, GraduationCap,
  BookOpen, TrendingUp, CalendarDays,
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useCountUp } from '../hooks/useCountUp';

const GRADES = ['Kindergarten', 'Grade 1–2', 'Grade 3–5', 'Grade 6–8', 'Grade 9–10', 'Grade 11–12'];
const SUBJECTS = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Computer Science', 'Economics', 'Other / Multiple'];

const INITIAL_FORM = { student_name: '', parent_email: '', mobile: '', country: '', grade: '', subject: '' };
type FormState = typeof INITIAL_FORM;

const EASE = [0.22, 1, 0.36, 1] as const;

const inputCls =
  'w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 pl-10 text-sm text-slate-900 placeholder-[#111827] transition-all duration-200 hover:border-slate-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20';

export default function Hero() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((p) => ({ ...p, [field]: value }));
    if (status === 'error') setStatus('idle');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'loading') return;
    if (!form.student_name || !form.parent_email || !form.country || !form.grade || !form.subject) {
      setStatus('error');
      setErrorMsg('Please complete all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.parent_email)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setStatus('loading');
    setErrorMsg('');
    const { error } = await supabase.from('demo_bookings').insert({
      student_name: form.student_name.trim(),
      parent_email: form.parent_email.trim(),
      mobile: form.mobile.trim() || null,
      country: form.country.trim(),
      grade: form.grade,
      subject: form.subject,
    });
    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again.');
      return;
    }
    setStatus('success');
    setForm(INITIAL_FORM);
  };

  return (
    <section id="top" className="relative">
      <div className="relative">

        {/* 2-column grid — items-stretch so left card fills the row height */}
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[1fr_400px] lg:gap-6">

          {/* ── LEFT white card ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.05 }}
            className="flex"
          >
            <div className="relative flex w-full flex-col rounded-[22px] px-7 py-7 sm:px-9 sm:py-8"
                 style={{
                   background: '#FFFBF5',
                   boxShadow: '0 16px 48px rgba(23,40,75,0.12), inset 0 2px 10px rgba(255,255,255,0.04)',
                   border: '1px solid rgba(226,232,240,0.80)',
                 }}>
              {/* Soft ambient blue lighting behind the card */}
              <div aria-hidden className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] bg-blue-300/20 blur-[60px]" />

              {/* Enrolling badge — moved above headline */}
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: EASE, delay: 0.05 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#EFF6FF] px-4 py-1.5 text-[13px] font-medium text-[#3B82F6] shadow-[0_0_22px_4px_rgba(59,130,246,0.15)] transition-shadow duration-300 hover:shadow-[0_0_28px_6px_rgba(59,130,246,0.25)]">
                  <Volume2 className="h-3.5 w-3.5 text-[#3B82F6]" />
                  Now Enrolling K–12 Students Worldwide
                </span>
              </motion.div>

              {/* Headline */}
              <h1 className="font-display text-[1.9rem] font-extrabold leading-[1.1] tracking-tight text-[#111827] sm:text-[2.2rem] lg:text-[2.4rem]">
                We provide Expert Tutors for Every
                <span className="mt-1 block bg-gradient-to-r from-[#4F46E5] to-[#8B5CF6] bg-clip-text text-transparent">
                  Subject and Every Grade...
                </span>
              </h1>

              {/* Rating row */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pb-3.5">
                <span className="inline-flex items-center gap-1.5">
                  {[0,1,2,3,4].map((i) => (
                    <Star key={i} className="h-[17px] w-[17px] fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-1.5 text-[13px] font-medium text-[#6B7280]">4.9 Parent Rating</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-[#DCFCE7] px-3 py-1 text-[12px] font-semibold text-[#15803D] shadow-[0_0_16px_3px_rgba(245,158,11,0.18)]">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                  98% Satisfaction
                </span>
              </div>

              {/* Description */}
              <p className="mt-4 max-w-[90%] text-[15px] leading-[1.65] text-[#111827]">
                Personalized <span className="font-bold text-blue-600">1-on-1 online tutoring</span> for K–12 students across all major subjects and international curricula.
              </p>

            </div>
          </motion.div>

          {/* ── RIGHT white card: booking form ── */}
          <motion.div
            id="demo"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
          >
            <div className="relative overflow-hidden rounded-[22px] p-[2.5px]"
                 style={{ boxShadow: '0 16px 48px -8px rgba(79,70,229,0.26), 0 6px 20px -6px rgba(0,0,0,0.14)' }}>
              <div
                aria-hidden
                className="animate-spin-border absolute inset-[-50%]"
                style={{
                  background: 'conic-gradient(from 0deg, transparent 0deg, transparent 220deg, rgba(251,191,36,0.2) 245deg, rgba(251,191,36,0.6) 265deg, #FBBF24 275deg, #F59E0B 285deg, #FBBF24 295deg, rgba(251,191,36,0.6) 305deg, rgba(251,191,36,0.2) 325deg, transparent 350deg, transparent 360deg)',
                  filter: 'blur(1.5px)',
                }}
              />
              <div className="relative rounded-[19.5px] px-6 py-4 sm:px-7 sm:py-5"
                   style={{ background: '#FFFBF5', border: '1px solid rgba(240,200,60,0.85)' }}>
              {/* Label */}
              <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#4F46E5]">
                <Sparkles className="h-3.5 w-3.5" />
                Get a Personalized Learning Plan
              </div>

              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center py-8 text-center"
                >
                  <div className="grid h-14 w-14 place-items-center rounded-full border border-emerald-200 bg-emerald-50">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">Demo request received!</h3>
                  <p className="mt-2 max-w-xs text-sm text-slate-500">
                    Our team will reach out within 24 hours to schedule your child's free demo class.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-5 text-xs font-medium text-blue-600 hover:text-blue-500"
                  >
                    Book another demo
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-3 space-y-2" noValidate>

                  <FieldIcon icon={<User className="h-4 w-4" />}>
                    <input type="text" placeholder="Full Name" value={form.student_name}
                      onChange={(e) => handleChange('student_name', e.target.value)}
                      className={inputCls} autoComplete="name" />
                  </FieldIcon>

                  <FieldIcon icon={<Mail className="h-4 w-4" />}>
                    <input type="email" placeholder="Email Address" value={form.parent_email}
                      onChange={(e) => handleChange('parent_email', e.target.value)}
                      className={inputCls} autoComplete="email" />
                  </FieldIcon>

                  <FieldIcon icon={<Phone className="h-4 w-4" />}>
                    <input type="tel" placeholder="Mobile Number" value={form.mobile}
                      onChange={(e) => handleChange('mobile', e.target.value)}
                      className={inputCls} autoComplete="tel" />
                  </FieldIcon>

                  <div className="grid grid-cols-2 gap-3">
                    <FieldIcon icon={<MapPin className="h-4 w-4" />}>
                      <input type="text" placeholder="Country" value={form.country}
                        onChange={(e) => handleChange('country', e.target.value)}
                        className={inputCls} autoComplete="country-name" />
                    </FieldIcon>
                    <FieldIcon icon={<GraduationCap className="h-4 w-4" />}>
                      <select value={form.grade} onChange={(e) => handleChange('grade', e.target.value)}
                        className={`${inputCls} cursor-pointer appearance-none pr-7 ${!form.grade ? 'text-[#111827]' : ''}`}>
                        <option value="" disabled>Grade</option>
                        {GRADES.map((g) => <option key={g} value={g}>{g}</option>)}
                      </select>
                      <ChevronIcon />
                    </FieldIcon>
                  </div>

                  <FieldIcon icon={<BookOpen className="h-4 w-4" />}>
                    <select value={form.subject} onChange={(e) => handleChange('subject', e.target.value)}
                      className={`${inputCls} cursor-pointer appearance-none pr-7 ${!form.subject ? 'text-[#111827]' : ''}`}>
                      <option value="" disabled>Subject of Interest</option>
                      {SUBJECTS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    <ChevronIcon />
                  </FieldIcon>

                  {status === 'error' && (
                    <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-600">
                      {errorMsg}
                    </motion.p>
                  )}

                  <div className="flex items-center gap-2 pt-0.5 text-sm text-green-600">
                    <CalendarDays className="h-4 w-4 shrink-0 text-green-500" />
                    Free 45 Minute Trial Lesson
                  </div>

                  <button type="submit" disabled={status === 'loading'}
                    className="group flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-[12px] text-[15px] font-bold text-white shadow-[0_8px_24px_-6px_rgba(37,99,235,0.6)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_12px_32px_-6px_rgba(37,99,235,0.7)] disabled:cursor-not-allowed disabled:opacity-70 active:scale-[0.98]">
                    {status === 'loading' ? (
                      <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Booking…</>
                    ) : (
                      <>Book My Free Trial Lesson
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </>
                    )}
                  </button>
                </form>
              )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* ── Statistics row ── */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.4 }}
          className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          <StatCard icon={<Users className="h-4 w-4 text-[#2563EB]" />}        value={300} suffix="+" label="Students Taught"            delay={0}    accent="#2563EB" iconBg="bg-[#DBEAFE]" />
          <StatCard icon={<TrendingUp className="h-4 w-4 text-[#16A34A]" />}  value={31}  suffix="%"  label="Average Grade Improvement" delay={0.06} accent="#16A34A" iconBg="bg-[#DCFCE7]" />
          <StatCard icon={<BookOpen className="h-4 w-4 text-[#2563EB]" />}      value={12}  suffix="+"  label="Subjects Covered"            delay={0.12} accent="#2563EB" iconBg="bg-[#DBEAFE]" />
          <StatCard icon={<Globe2 className="h-4 w-4 text-[#16A34A]" />}        value={15}  suffix="+"  label="Countries Served"            delay={0.18} accent="#16A34A" iconBg="bg-[#DCFCE7]" />
        </motion.div>

      </div>
    </section>
  );
}

function StatCard({ icon, value, suffix, label, delay, iconBg }: {
  icon: React.ReactNode; value: number; suffix: string; label: string; delay: number; accent: string; iconBg: string;
}) {
  const { ref, value: animated } = useCountUp(value, 1400);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: EASE, delay }}
      whileHover={{ y: -3, transition: { duration: 0.2 } }}
      className="relative flex flex-col items-center rounded-2xl px-4 py-2.5 transition-shadow duration-300 hover:shadow-[0_12px_36px_-8px_rgba(0,0,0,0.18)] sm:py-3"
      style={{ background: '#FFFBF5', border: '1px solid rgba(226,232,240,0.80)', boxShadow: '0 16px 48px -6px rgba(0,0,0,0.28), 0 6px 16px -4px rgba(0,0,0,0.16)' }}
    >

      <div className={`mb-1 grid h-8 w-8 place-items-center rounded-full ${iconBg}`}>
        {icon}
      </div>
      <div className="font-display text-[1.3rem] font-extrabold leading-tight text-slate-900 sm:text-[1.4rem]">
        <span ref={ref}>{animated}</span>{suffix}
      </div>
      <div className="mt-0.5 text-center text-[11px] font-medium leading-snug text-slate-400">{label}</div>
    </motion.div>
  );
}

function FieldIcon({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>
      {children}
    </div>
  );
}

function ChevronIcon() {
  return (
    <svg className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
      fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );
}
