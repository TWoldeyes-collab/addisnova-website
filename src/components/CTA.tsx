import { motion } from 'framer-motion';
import { Mail, Globe, Clock } from 'lucide-react';
import { Container } from './ui/Container';
import { ContactForm } from './ContactForm';
import { company } from '../data/navigation';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

export function CTA() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-navy-900 py-20 sm:py-28"
    >
      {/* nova glow accent */}
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -z-0 h-80 w-[40rem] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(245,158,11,0.3), rgba(37,99,235,0.2) 50%, transparent 75%)',
        }}
      />
      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Pitch */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <motion.h2
              variants={fadeUp}
              className="text-3xl font-bold leading-tight text-white sm:text-4xl"
            >
              Ready to build smarter and scale faster?
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-md text-lg leading-relaxed text-slate-300"
            >
              Book a consultation and we’ll map the fastest path to the team and
              technology your goals require.
            </motion.p>

            <motion.ul variants={stagger} className="mt-10 space-y-5">
              <motion.li variants={fadeUp} className="flex items-center gap-4">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white/5 text-cyan">
                  <Mail className="size-5" aria-hidden />
                </span>
                <a
                  href={`mailto:${company.email}`}
                  className="text-slate-200 hover:text-cyan"
                >
                  {company.email}
                </a>
              </motion.li>
              <motion.li variants={fadeUp} className="flex items-center gap-4">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white/5 text-cyan">
                  <Globe className="size-5" aria-hidden />
                </span>
                <span className="text-slate-200">{company.domain}</span>
              </motion.li>
              <motion.li variants={fadeUp} className="flex items-center gap-4">
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-white/5 text-cyan">
                  <Clock className="size-5" aria-hidden />
                </span>
                <span className="text-slate-200">
                  U.S. business hours · overlapping global delivery
                </span>
              </motion.li>
            </motion.ul>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
          >
            <ContactForm />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
