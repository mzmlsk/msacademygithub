'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, HelpCircle, ChevronDown } from 'lucide-react';

const COURSE_DROPDOWN_LINKS = [
  { label: 'Kindergarten–Grade 5', to: '/courses#grade-k-5' },
  { label: 'Grade 6–8', to: '/courses#grade-6-8' },
  { label: 'Grade 9–12', to: '/courses#grade-9-12' },
  { label: 'Test Prep', to: '/courses#test-prep' },
  { label: 'Browse All Subjects', to: '/courses' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const startCloseTimer = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => setCoursesOpen(false), 2000);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => () => clearCloseTimer(), []);

  useEffect(() => {
    if (!coursesOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCoursesOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, [coursesOpen]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5">
      <nav
        className={[
          'mx-auto flex h-[68px] max-w-[1280px] items-center justify-between rounded-2xl border px-4 transition-all duration-500 sm:px-5',
          scrolled
            ? 'border-[#c8c8c8]/70 bg-[#D8D8D8]/95 shadow-[0_8px_40px_-12px_rgba(0,0,0,0.14)] backdrop-blur-2xl'
            : 'border-[#c8c8c8]/50 bg-[#D8D8D8]/90 shadow-[0_4px_32px_-8px_rgba(0,0,0,0.10)] backdrop-blur-xl',
        ].join(' ')}
      >
        {/* Logo bubble */}
        <Link to="/" className="flex shrink-0 items-center gap-2.5" aria-label="MS Academy Global home">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F4F4F4] shadow-[0_4px_14px_-2px_rgba(0,0,0,0.10),0_1px_4px_rgba(0,0,0,0.06)] transition-transform duration-200 hover:-translate-y-0.5">
            <span className="font-display text-[0.72rem] font-extrabold text-blue-600">MS</span>
          </span>
          <span className="flex shrink-0 items-center rounded-full bg-[#F4F4F4] px-2.5 py-1.5 text-[0.78rem] font-bold tracking-tight text-[#2A2826] shadow-[0_4px_14px_-2px_rgba(0,0,0,0.10),0_1px_4px_rgba(0,0,0,0.06)] transition-transform duration-200 hover:-translate-y-0.5 sm:px-4 sm:text-[0.95rem]">
            MS Academy{' '}
            <span className="bg-gradient-to-r from-blue-500 to-blue-700 bg-clip-text text-transparent">
              Global
            </span>
          </span>
        </Link>

        {/* Nav link bubbles */}
        <div className="flex items-center gap-1 sm:gap-1.5 lg:gap-2">
          {/* Courses dropdown */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => { clearCloseTimer(); setCoursesOpen(true); }}
            onMouseLeave={() => { clearCloseTimer(); setCoursesOpen(false); }}
          >
            <button
              type="button"
              onClick={() => {
              setCoursesOpen((v) => {
                const next = !v;
                if (next) startCloseTimer(); else clearCloseTimer();
                return next;
              });
            }}
              className="flex items-center gap-1.5 rounded-full bg-[#F4F4F4] px-2.5 py-1.5 text-[0.70rem] font-semibold text-[#3a3a3a] shadow-[0_4px_14px_-2px_rgba(0,0,0,0.10),0_1px_4px_rgba(0,0,0,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_-2px_rgba(0,0,0,0.14)] active:scale-[0.97] sm:px-3 sm:text-[0.75rem] lg:px-4 lg:py-2 lg:text-[0.80rem]"
            >
              <GraduationCap className="hidden h-3.5 w-3.5 shrink-0 text-blue-500 lg:block" />
              Courses
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-[#3a3a3a] transition-transform duration-200 ${coursesOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Dropdown panel */}
            {coursesOpen && (
              <div className="absolute right-0 top-full z-50 mt-2 w-56 origin-top overflow-hidden rounded-2xl border border-[#c8c8c8]/60 bg-white/95 p-1.5 shadow-[0_12px_40px_-8px_rgba(0,0,0,0.18)] backdrop-blur-xl [animation:dropdown-in_0.18s_ease-out]">
                {COURSE_DROPDOWN_LINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => { clearCloseTimer(); setCoursesOpen(false); }}
                    className="block rounded-xl px-3.5 py-2.5 text-[0.78rem] font-semibold text-[#3a3a3a] transition-colors hover:bg-blue-50 hover:text-blue-700"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Common Questions link */}
          <Link
            to="/#faq"
            className="flex items-center gap-1.5 rounded-full bg-[#F4F4F4] px-2.5 py-1.5 text-[0.70rem] font-semibold text-[#3a3a3a] shadow-[0_4px_14px_-2px_rgba(0,0,0,0.10),0_1px_4px_rgba(0,0,0,0.05)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_6px_18px_-2px_rgba(0,0,0,0.14)] active:scale-[0.97] sm:px-3 sm:text-[0.75rem] lg:px-4 lg:py-2 lg:text-[0.80rem]"
          >
            <HelpCircle className="hidden h-3.5 w-3.5 shrink-0 text-blue-500 lg:block" />
            FAQ
          </Link>
        </div>
      </nav>
    </header>
  );
}
