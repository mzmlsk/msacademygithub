'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
  Instagram,
  Facebook,
  Linkedin,
  Youtube,
  ArrowRight,
  GraduationCap,
} from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;
const PALETTE = {
  warmWhite: '#FAF9F6',
  warmGrey: '#F2F1ED',
  navy: '#0F172A',
  yellow: '#F5C242',
  blue: '#3B82F6',
} as const;

const QUICK_LINKS = [
  { label: 'Courses', href: '#subjects' },
  { label: 'International Boards', href: '#curricula' },
  { label: 'Countries', href: '#curricula' },
  { label: 'Teachers', href: '#teachers' },
  { label: 'Contact', href: '#contact' },
  { label: 'Common Questions', href: '#faq' },
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Terms', href: '#terms' },
];

const COURSES = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History',
  'Computer Science', 'Economics', 'SAT', 'ACT', 'AP', 'IB', 'IGCSE',
  'Cambridge', 'GCSE', 'A Levels', 'Homework Help', 'Exam Preparation',
  'One-to-One Tutoring', 'Small Group Classes',
];

const SOCIALS = [
  { Icon: MessageCircle, href: 'https://wa.me/919999999999', label: 'WhatsApp' },
  { Icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { Icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { Icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { Icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
];

export default function Footer() {
  const reduce = useReducedMotion();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden px-5 pb-10 pt-20 sm:px-8 sm:pt-24"
      style={{ background: PALETTE.navy }}
    >
      {/* Ambient glows */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-20 top-10 h-[300px] w-[300px] rounded-full blur-[120px]"
             style={{ background: 'rgba(245,194,66,0.10)' }} />
        <div className="absolute -right-16 top-1/3 h-[280px] w-[280px] rounded-full blur-[120px]"
             style={{ background: 'rgba(59,130,246,0.10)' }} />
      </div>

      {/* Subtle grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.03]"
           style={{
             backgroundImage:
               'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
             backgroundSize: '48px 48px',
           }} />

      <div className="relative mx-auto max-w-[1280px]">
        {/* Top: brand + newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="grid gap-10 rounded-[28px] border border-white/10 p-7 backdrop-blur-xl sm:p-10 lg:grid-cols-2 lg:items-center"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))' }}
        >
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <span
                className="grid h-12 w-12 place-items-center rounded-2xl"
                style={{
                  background: `linear-gradient(135deg, ${PALETTE.yellow}, ${PALETTE.blue})`,
                  boxShadow: '0 10px 24px -10px rgba(245,194,66,0.50)',
                }}
              >
                <GraduationCap className="h-6 w-6 text-white" />
              </span>
              <span className="font-display text-[1.5rem] font-extrabold tracking-tight" style={{ color: PALETTE.yellow }}>
                MS Academy Global
              </span>
            </div>
            <p className="mt-4 max-w-[460px] text-[14px] leading-[1.7]" style={{ color: 'rgba(250,249,246,0.70)' }}>
              World-class personalized tutoring for students across IB, CBSE, GCSE, AP, IGCSE,
              Cambridge, A Levels and more. Expert teachers. Proven results. A learning
              experience built around your child.
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
              {SOCIALS.map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={reduce ? {} : { y: -5, scale: 1.08 }}
                  whileTap={reduce ? {} : { scale: 0.94 }}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/15 backdrop-blur-md transition-colors"
                  style={{ background: 'rgba(255,255,255,0.05)', color: PALETTE.warmWhite }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = PALETTE.yellow;
                    (e.currentTarget as HTMLElement).style.color = PALETTE.yellow;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)';
                    (e.currentTarget as HTMLElement).style.color = PALETTE.warmWhite;
                  }}
                >
                  <Icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:pl-8 lg:border-l lg:border-white/10">
            <h3 className="font-display text-[1.3rem] font-bold tracking-tight" style={{ color: PALETTE.yellow }}>
              Stay in the loop
            </h3>
            <p className="mt-2 text-[13.5px] leading-[1.6]" style={{ color: 'rgba(250,249,246,0.65)' }}>
              Get learning tips, exam strategies, and exclusive offers delivered to your inbox.
            </p>
            <form onSubmit={onSubscribe} className="mt-5 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2" style={{ color: 'rgba(250,249,246,0.4)' }} />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-white/15 bg-white/5 py-3.5 pl-11 pr-4 text-[14px] outline-none transition-colors placeholder:text-white/40 focus:border-[#F5C242]"
                  style={{ color: PALETTE.warmWhite }}
                />
              </div>
              <motion.button
                type="submit"
                whileHover={reduce ? {} : { scale: 1.04 }}
                whileTap={reduce ? {} : { scale: 0.96 }}
                className="flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-[14px] font-bold"
                style={{
                  background: PALETTE.yellow,
                  color: PALETTE.navy,
                  boxShadow: '0 10px 26px -10px rgba(245,194,66,0.50)',
                }}
              >
                {submitted ? 'Joined!' : 'Join'}
                <ArrowRight className="h-4 w-4" />
              </motion.button>
            </form>
            {submitted && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2.5 text-[12.5px] font-medium"
                style={{ color: PALETTE.yellow }}
              >
                Thanks for subscribing! Check your inbox to confirm.
              </motion.p>
            )}
          </div>
        </motion.div>

        {/* Middle: link columns */}
        <div className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <h4 className="text-[12px] font-bold uppercase tracking-widest" style={{ color: PALETTE.yellow }}>
              About
            </h4>
            <p className="mt-4 text-[13.5px] leading-[1.7]" style={{ color: 'rgba(250,249,246,0.65)' }}>
              MS Academy Global connects students worldwide with expert tutors across every
              major international curriculum — delivering personalized, results-driven learning
              from the comfort of home.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.08 }}
          >
            <h4 className="text-[12px] font-bold uppercase tracking-widest" style={{ color: PALETTE.yellow }}>
              Quick Links
            </h4>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center text-[13.5px] transition-colors"
                    style={{ color: 'rgba(250,249,246,0.65)' }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = PALETTE.yellow)}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(250,249,246,0.65)')}
                  >
                    <span className="mr-1.5 h-px w-0 bg-[#F5C242] transition-all duration-300 group-hover:w-3" />
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Courses */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.16 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <h4 className="text-[12px] font-bold uppercase tracking-widest" style={{ color: PALETTE.yellow }}>
              Courses
            </h4>
            <ul className="mt-4 flex flex-wrap gap-2">
              {COURSES.map((c) => (
                <li key={c}>
                  <a
                    href="#subjects"
                    className="inline-flex items-center rounded-full border px-3 py-1.5 text-[12px] font-medium backdrop-blur-md transition-all"
                    style={{
                      borderColor: 'rgba(255,255,255,0.12)',
                      background: 'rgba(255,255,255,0.04)',
                      color: 'rgba(250,249,246,0.70)',
                    }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.borderColor = PALETTE.yellow;
                      el.style.color = PALETTE.yellow;
                      el.style.background = 'rgba(245,194,66,0.10)';
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLElement;
                      el.style.borderColor = 'rgba(255,255,255,0.12)';
                      el.style.color = 'rgba(250,249,246,0.70)';
                      el.style.background = 'rgba(255,255,255,0.04)';
                    }}
                  >
                    {c}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.24 }}
            className="sm:col-span-2 lg:col-span-1"
          >
            <h4 className="text-[12px] font-bold uppercase tracking-widest" style={{ color: PALETTE.yellow }}>
              Contact
            </h4>
            <ul className="mt-4 space-y-3.5">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10"
                      style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <Mail className="h-4 w-4" style={{ color: PALETTE.yellow }} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider" style={{ color: 'rgba(250,249,246,0.45)' }}>Email</p>
                  <a href="mailto:hello@msacademyglobal.com"
                     className="text-[13.5px] font-medium transition-colors"
                     style={{ color: 'rgba(250,249,246,0.80)' }}
                     onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = PALETTE.yellow)}
                     onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(250,249,246,0.80)')}>
                    hello@msacademyglobal.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10"
                      style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <Phone className="h-4 w-4" style={{ color: PALETTE.yellow }} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider" style={{ color: 'rgba(250,249,246,0.45)' }}>Phone</p>
                  <a href="tel:+919999999999"
                     className="text-[13.5px] font-medium transition-colors"
                     style={{ color: 'rgba(250,249,246,0.80)' }}
                     onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = PALETTE.yellow)}
                     onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(250,249,246,0.80)')}>
                    +91 99999 99999
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/10"
                      style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <MapPin className="h-4 w-4" style={{ color: PALETTE.yellow }} />
                </span>
                <div>
                  <p className="text-[11px] uppercase tracking-wider" style={{ color: 'rgba(250,249,246,0.45)' }}>Address</p>
                  <p className="text-[13.5px] font-medium" style={{ color: 'rgba(250,249,246,0.80)' }}>
                    221B Knowledge Park, Singapore 048583
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="my-10 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.12), transparent)' }} />

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[12.5px] font-medium" style={{ color: 'rgba(250,249,246,0.50)' }}>
            © {new Date().getFullYear()} MS Academy Global. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a href="#privacy" className="text-[12.5px] font-medium transition-colors"
               style={{ color: 'rgba(250,249,246,0.50)' }}
               onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = PALETTE.yellow)}
               onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(250,249,246,0.50)')}>
              Privacy
            </a>
            <a href="#terms" className="text-[12.5px] font-medium transition-colors"
               style={{ color: 'rgba(250,249,246,0.50)' }}
               onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = PALETTE.yellow)}
               onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'rgba(250,249,246,0.50)')}>
              Terms
            </a>
            <a href="#top" className="flex items-center gap-1.5 text-[12.5px] font-bold transition-colors"
               style={{ color: PALETTE.yellow }}
               onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = '#FFD976')}
               onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = PALETTE.yellow)}>
              Back to top
              <Send className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
