import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { COURSE_GROUPS } from '../data/courses';
import type { Course } from '../data/courses';

const EASE = [0.22, 1, 0.36, 1] as const;

function CourseCard({ course, delay }: { course: Course; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, ease: EASE, delay }}
    >
      <Link
        to={`/courses/${course.slug}`}
        className="group block h-full rounded-2xl border border-black/5 bg-white p-5 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.14)]"
      >
        <h3 className="text-[15px] font-bold leading-snug" style={{ color: '#1E3A8A' }}>
          {course.name}
        </h3>
        <p className="mt-2 text-[13px] leading-[1.55]" style={{ color: '#475569' }}>
          {course.description}
        </p>
        <span className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ color: '#0EA5E9' }}>
          View details
          <ArrowRight className="h-3.5 w-3.5" />
        </span>
      </Link>
    </motion.div>
  );
}

export default function CoursesPage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.hash]);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#F7F8FA]">
      <Header />

      {/* Page heading */}
      <section className="px-4 pt-[100px] pb-6 sm:px-6">
        <div className="mx-auto max-w-[1280px]">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="font-display text-[2rem] font-extrabold tracking-tight sm:text-[2.5rem]"
            style={{
              backgroundImage: 'linear-gradient(120deg, #1E3A8A 0%, #2563EB 45%, #0EA5E9 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Our Courses
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE, delay: 0.06 }}
            className="mt-3 max-w-[640px] text-[15px] leading-[1.6]"
            style={{ color: '#475569' }}
          >
            Personalized tutoring across every grade, exam, and subject — led by
            expert teachers who care about your child's progress.
          </motion.p>
        </div>
      </section>

      {/* Course groups */}
      {COURSE_GROUPS.map((group, gi) => (
        <section key={group.id} id={group.id} className="scroll-mt-[90px] px-4 py-8 sm:px-6">
          <div className="mx-auto max-w-[1280px]">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mb-5 flex flex-col gap-1 border-b border-black/5 pb-3 sm:flex-row sm:items-baseline sm:justify-between"
            >
              <h2 className="font-display text-[1.35rem] font-bold tracking-tight" style={{ color: '#0F766E' }}>
                {group.label}
              </h2>
              <p className="text-[13px] font-medium" style={{ color: '#64748B' }}>{group.blurb}</p>
            </motion.div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {group.courses.map((course, ci) => (
                <CourseCard
                  key={course.slug}
                  course={course}
                  delay={(ci % 4) * 0.05}
                />
              ))}
            </div>

            {gi < COURSE_GROUPS.length - 1 && (
              <div className="mt-10 h-px bg-black/5" />
            )}
          </div>
        </section>
      ))}

      <Footer />
    </main>
  );
}
