import { motion } from 'framer-motion';
import { Star, ArrowRight } from 'lucide-react';
import { Container } from './ui/Container';
import { fadeUp, stagger } from '../lib/motion';

/** Deterministic star positions so the nova field is stable across renders. */
const STARS = [
  { top: '12%', left: '8%', size: 2, delay: 0 },
  { top: '22%', left: '82%', size: 3, delay: 0.6 },
  { top: '38%', left: '18%', size: 2, delay: 1.1 },
  { top: '15%', left: '54%', size: 2, delay: 0.3 },
  { top: '64%', left: '12%', size: 3, delay: 0.9 },
  { top: '72%', left: '78%', size: 2, delay: 1.4 },
  { top: '48%', left: '90%', size: 2, delay: 0.2 },
  { top: '80%', left: '40%', size: 2, delay: 1.7 },
  { top: '30%', left: '70%', size: 2, delay: 0.8 },
  { top: '58%', left: '60%', size: 3, delay: 1.2 },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-navy-900 pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      {/* Background: deep navy gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800" />

      {/* Signature nova glow — a "new star" rising at top-right */}
      <div
        aria-hidden
        className="absolute -top-32 right-[-10%] -z-10 h-[36rem] w-[36rem] rounded-full opacity-60 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, rgba(245,158,11,0.35), rgba(37,99,235,0.18) 45%, transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="absolute bottom-[-20%] left-[-10%] -z-10 h-[28rem] w-[28rem] rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at center, rgba(6,182,212,0.25), transparent 70%)',
        }}
      />

      {/* Twinkling star field */}
      <div aria-hidden className="absolute inset-0 -z-10">
        {STARS.map((s, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full bg-gold-bright"
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
            }}
            animate={{ opacity: [0.15, 0.9, 0.15] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: s.delay,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <Container>
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="mx-auto max-w-3xl text-center"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-medium text-slate-200"
          >
            <Star className="size-3.5 fill-gold text-gold" aria-hidden />
            U.S.-led strategy · Ethiopian engineering talent
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-6xl"
          >
            Build Smarter.
            <br />
            <span className="text-gradient">Scale Faster.</span> Partner Globally.
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-slate-300"
          >
            AddisNova Technologies delivers software engineering, AI, cloud, and
            data solutions through U.S.-led strategy and high-performing Ethiopian
            engineering talent.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-royal px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-royal/30 transition-colors hover:bg-royal-bright sm:w-auto"
            >
              Book a Consultation
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#services"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-base font-semibold text-white transition-colors hover:border-cyan hover:text-cyan sm:w-auto"
            >
              Explore Services
            </a>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
