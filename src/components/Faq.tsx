'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1] as const;

const FAQS = [
  {
    q: 'How do I book a free demo class?',
    a: 'Click any "Book a Free Demo" button, fill out the short form with your subject and preferred time, and we\u2019ll confirm your trial class within 24 hours \u2014 no payment required.',
  },
  {
    q: 'Which curricula do you support?',
    a: 'We tutor across IB, Cambridge IGCSE & A Levels, CBSE, AP, GCSE, and most national curricula. Our teachers tailor every session to your child\u2019s specific syllabus and exam board.',
  },
  {
    q: 'Are classes one-on-one or in groups?',
    a: 'Both options are available. One-to-one tutoring offers fully personalized attention, while our small group classes provide collaborative learning at a lower cost.',
  },
  {
    q: 'How are tutors selected?',
    a: 'Every tutor undergoes a rigorous vetting process: subject-mastery testing, a mock teaching demo, and background verification. Only the top 5% of applicants join our platform.',
  },
  {
    q: 'What technology do I need for online classes?',
    a: 'A laptop or tablet with a stable internet connection and a webcam is all you need. Classes run on our interactive whiteboard platform \u2014 no software installation required.',
  },
];

const NAVY = '#0F172A';
const GRAY = '#64748B';
const BLUE = '#2563EB';
const DIVIDER = 'rgba(15,23,42,0.08)';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  const toggle = (i: number) => setOpen((prev) => (prev === i ? null : i));

  return (
    <section id="faq" className="scroll-mt-[100px] w-full px-5 py-20 sm:px-8 sm:py-28" style={{ background: '#F7F8FA' }}>
      <div className="mx-auto max-w-[760px]">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: EASE }}
          className="text-center"
        >
          <h2 className="font-display text-[1.8rem] font-extrabold tracking-tight sm:text-[2.2rem]" style={{ color: NAVY }}>
            Common Questions
          </h2>
          <p className="mx-auto mt-3 max-w-[480px] text-[15px] leading-[1.7]" style={{ color: GRAY }}>
            Everything you need to know before getting started. Still have questions? Reach out any time.
          </p>
        </motion.div>

        {/* Accordion */}
        <div className="mt-10">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, ease: EASE, delay: i * 0.06 }}
              >
                {/* Question row */}
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center gap-3 py-5 text-left"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ background: BLUE, boxShadow: '0 0 0 3px rgba(37,99,235,0.12)' }}
                  />
                  <span
                    className="flex-1 text-[16px] font-bold leading-snug sm:text-[17px]"
                    style={{ color: NAVY }}
                  >
                    {item.q}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="shrink-0"
                    style={{ color: isOpen ? BLUE : '#94a3b8' }}
                  >
                    <ChevronDown className="h-5 w-5" strokeWidth={2.2} />
                  </motion.span>
                </button>

                {/* Answer */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pl-5 pr-8 pb-5 text-[14.5px] leading-[1.7]" style={{ color: GRAY }}>
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Divider */}
                <hr className="border-0 border-t" style={{ borderColor: DIVIDER }} />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
