import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';
import Hero from '../components/Hero';
import GlobalCurriculum from '../components/GlobalCurriculum';
import Subjects from '../components/Subjects';
import HowItWorks from '../components/HowItWorks';
import WhyParentsLove from '../components/WhyParentsLove';
import Teachers from '../components/Teachers';
import Testimonials from '../components/Testimonials';
import Pricing from '../components/Pricing';
import Faq from '../components/Faq';
import CtaDemo from '../components/CtaDemo';
import Footer from '../components/Footer';
import FloatingActions from '../components/FloatingActions';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, [location.hash]);

  return (
    <main
      className="relative min-h-screen overflow-x-hidden"
      style={{ background: 'linear-gradient(180deg, #E4EBF5 0%, #CBD7EA 100%)' }}
    >
      {/* Subtle blue ambient glow for depth */}
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-blue-300/20 blur-[160px]" />
      </div>
      <div className="relative z-10">
      <Header />
      {/* Teal-to-mint backdrop with a framed white container holding the Hero */}
      <section
        className="relative overflow-hidden px-3 pb-8 pt-[88px] sm:px-5 sm:pb-10 sm:pt-[92px]"
        style={{ background: 'linear-gradient(135deg, #2DD4BF 0%, #5EEAD4 28%, #99F6E4 55%, #F0FDFA 82%, #ECFEFF 100%)' }}
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-10 -top-10 h-[360px] w-[460px] rounded-full bg-teal-300/40 blur-[110px]" />
          <div className="absolute -right-12 bottom-0 h-[300px] w-[420px] rounded-full bg-emerald-200/35 blur-[100px]" />
        </div>
        <div className="relative mx-auto max-w-[1280px]">
          <div className="rounded-[36px] bg-white p-6 shadow-[0_30px_80px_-20px_rgba(13,148,136,0.35),0_12px_40px_-12px_rgba(0,0,0,0.12)] sm:p-8">
            <Hero />
          </div>
        </div>
      </section>
      <GlobalCurriculum />
      <Subjects />
      <WhyParentsLove />
      <Teachers />
      <Testimonials />
      <HowItWorks />
      <Pricing />
      <Faq />
      <CtaDemo />
      <Footer />
      </div>
      <FloatingActions />
    </main>
  );
}
