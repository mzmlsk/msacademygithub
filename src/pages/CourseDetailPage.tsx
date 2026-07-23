import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  GraduationCap,
  HelpCircle,
  LineChart,
  Sparkles,
  Users,
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FloatingActions from '../components/FloatingActions';
import { getCourseBySlug } from '../data/courses';
import { getSyllabus } from '../data/syllabi';

const EASE = [0.22, 1, 0.36, 1] as const;

const TEACHING_STEPS = [
  { icon: ClipboardList, title: 'Initial Assessment', desc: 'We gauge current understanding with a short diagnostic to pinpoint strengths and gaps.' },
  { icon: Users, title: 'Personalized Learning Plan', desc: 'A tailored roadmap is built around the student\u2019s curriculum, pace, and goals.' },
  { icon: GraduationCap, title: 'Weekly Live Lessons', desc: 'One-on-one live sessions with an expert tutor, focused on active problem-solving.' },
  { icon: LineChart, title: 'Progress Tracking & Results', desc: 'Regular checkpoints and parent updates keep growth visible and on track.' },
];

export default function CourseDetailPage() {
  const { courseId } = useParams();
  const course = courseId ? getCourseBySlug(courseId) : undefined;

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#F7F8FA]">
      <Header />

      <div className="mx-auto max-w-[920px] px-4 pb-20 pt-[100px] sm:px-6">
        {/* Back to Courses */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: EASE }}
        >
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-blue-600 transition-colors hover:text-blue-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Courses
          </Link>
        </motion.div>

        {course ? (
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE, delay: 0.05 }}
            className="mt-6"
          >
            {/* Tag */}
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1.5 text-[12px] font-semibold text-blue-700 ring-1 ring-blue-100">
              {course.tag}
            </span>

            {/* Heading */}
            <h1 className="mt-4 font-display text-[2rem] font-extrabold tracking-tight text-[#2A2826] sm:text-[2.6rem]">
              {course.name}
            </h1>

            {/* Short description */}
            <p className="mt-4 max-w-[680px] text-[15.5px] leading-[1.7] text-[#6b6b6b]">
              {course.longDescription}
            </p>

            {/* ───────────────────────── 1. COURSE OVERVIEW ───────────────────────── */}
            <section className="mt-12">
              <h2 className="font-display text-[1.3rem] font-bold tracking-tight text-[#2A2826]">
                Course Overview
              </h2>
              <div className="mt-4 space-y-3 text-[15px] leading-[1.75] text-[#3a3a3a]">
                <p>{course.overview}</p>
              </div>
            </section>

            {/* ───────────────────────── 2. SYLLABUS ───────────────────────── */}
            <section className="mt-12">
              <h2 className="font-display text-[1.3rem] font-bold tracking-tight text-[#2A2826]">
                Syllabus
              </h2>

              <div className="mt-6 space-y-6">
                {getSyllabus(course.slug).map((unit, idx) => (
                  <motion.div
                    key={unit.unit}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.35, ease: EASE, delay: idx * 0.06 }}
                    className="rounded-2xl border border-black/5 bg-white p-5 shadow-[0_1px_6px_-2px_rgba(0,0,0,0.06)] sm:p-6"
                  >
                    <div className="flex items-center gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-blue-50 text-[13px] font-bold text-blue-700 ring-1 ring-blue-100">
                        {idx + 1}
                      </span>
                      <h3 className="font-display text-[1.05rem] font-bold text-[#2A2826]">
                        {unit.unit}: {unit.title}
                      </h3>
                    </div>
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {unit.topics.map((topic) => (
                        <li
                          key={topic}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#3a3a3a]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>

              {/* REPLACE WITH FINAL SYLLABUS CONTENT */}
              <p className="mt-5 text-[12.5px] italic text-[#9ca3af]">
                Sample syllabus shown above — finalize per curriculum before publishing.
              </p>
            </section>

            {/* ───────────────────────── 3. OUR TEACHING APPROACH ───────────────────────── */}
            <section className="mt-14">
              <h2 className="font-display text-[1.3rem] font-bold tracking-tight text-[#2A2826]">
                Our Teaching Approach
              </h2>
              <p className="mt-2 max-w-[620px] text-[14.5px] leading-[1.65] text-[#6b6b6b]">
                Every student follows a clear, supported path from first lesson to measurable results.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {TEACHING_STEPS.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.35, ease: EASE, delay: i * 0.08 }}
                      className="relative rounded-2xl border border-black/5 bg-white p-5 shadow-[0_1px_6px_-2px_rgba(0,0,0,0.06)]"
                    >
                      {/* Step connector arrow (desktop) */}
                      {i < TEACHING_STEPS.length - 1 && (
                        <ArrowRight className="absolute -right-3 top-1/2 hidden h-5 w-5 -translate-y-1/2 text-blue-300 lg:block" />
                      )}
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-100">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-blue-600">
                        Step {i + 1}
                      </p>
                      <h3 className="mt-1 font-display text-[15px] font-bold text-[#2A2826]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-[13px] leading-[1.55] text-[#6b6b6b]">
                        {step.desc}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </section>

            {/* Topics (kept) */}
            <div className="mt-14">
              <h2 className="font-display text-[1.15rem] font-bold text-[#2A2826]">
                What you'll learn
              </h2>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {course.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2.5 rounded-xl border border-black/5 bg-white px-4 py-3 text-[14px] leading-[1.5] text-[#3a3a3a] shadow-[0_1px_6px_-2px_rgba(0,0,0,0.06)]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    {topic}
                  </li>
                ))}
              </ul>
            </div>

            {/* ─── 4. BOOK A FREE DEMO CTA ─── */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, ease: EASE }}
              className="mt-14 overflow-hidden rounded-[24px] px-6 py-12 text-center sm:px-12 sm:py-16"
              style={{ background: '#0F172A' }}
            >
              <Sparkles className="mx-auto h-7 w-7" style={{ color: '#F5C242' }} />
              <h2 className="mt-4 font-display text-[1.7rem] font-extrabold tracking-tight sm:text-[2.1rem]"
                  style={{ color: '#FAF9F6' }}>
                Ready to Get Started?
              </h2>
              <p className="mx-auto mt-3 max-w-[520px] text-[14.5px] leading-[1.65]"
                 style={{ color: 'rgba(250,249,246,0.72)' }}>
                Book a free 30-minute demo class and see how personalized one-on-one tutoring can transform your child's learning.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  to="/#demo"
                  className="inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-[15px] font-bold transition-all hover:-translate-y-0.5"
                  style={{
                    background: '#F5C242',
                    color: '#0F172A',
                    boxShadow: '0 10px 28px -8px rgba(245,194,66,0.50)',
                  }}
                >
                  <Sparkles className="h-4 w-4" />
                  Book a Free Demo Class
                </Link>
                <Link
                  to="/courses"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border px-7 py-3.5 text-[15px] font-bold backdrop-blur-md transition-all hover:-translate-y-0.5"
                  style={{ borderColor: 'rgba(250,249,246,0.25)', background: 'rgba(255,255,255,0.04)', color: '#FAF9F6' }}
                >
                  Explore other courses
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <p className="mt-6 text-[12.5px] font-medium" style={{ color: 'rgba(250,249,246,0.45)' }}>
                No credit card required · 30-minute session · Expert tutor of your choice
              </p>
            </motion.section>

            {/* ─── 5. CONTACT / SUPPORT ROW ─── */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.35, ease: EASE }}
              className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-black/5 bg-white px-6 py-5 shadow-[0_1px_6px_-2px_rgba(0,0,0,0.06)] sm:flex-row"
            >
              <Link
                to="/#faq"
                className="inline-flex items-center gap-2 text-[14.5px] font-bold text-[#2A2826] transition-colors hover:text-blue-600"
              >
                <HelpCircle className="h-5 w-5 text-blue-600" />
                Have Questions? Contact Us
              </Link>
              <span className="text-[13px] font-medium text-[#9ca3af]">
                We typically reply within 24 hours
              </span>
            </motion.div>
          </motion.article>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="mt-12 rounded-2xl border border-black/5 bg-white p-10 text-center shadow-[0_2px_12px_-4px_rgba(0,0,0,0.08)]"
          >
            <h1 className="font-display text-[1.8rem] font-bold text-[#2A2826]">
              Course not found
            </h1>
            <p className="mt-3 text-[14.5px] text-[#6b6b6b]">
              We couldn't find a course at this URL. Browse the full catalog to
              find what you're looking for.
            </p>
            <Link
              to="/courses"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-[14px] font-bold text-white transition hover:bg-blue-700"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Courses
            </Link>
          </motion.div>
        )}
      </div>

      <Footer />
      <FloatingActions />
    </main>
  );
}
