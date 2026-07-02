import { motion } from 'framer-motion';
import { Star, MapPin, Sparkles } from 'lucide-react';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { fadeUp, stagger, viewportOnce } from '../lib/motion';

export function About() {
  return (
    <section id="about" className="bg-white py-20 sm:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Story */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="About"
              title="A bridge between U.S. ambition and Ethiopian talent"
            />
            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="mt-6 space-y-4 text-lg leading-relaxed text-ink"
            >
              <motion.p variants={fadeUp}>
                AddisNova Technologies is a U.S.-based technology company built to
                connect global clients with excellent Ethiopian engineering talent.
                Our leadership owns strategy and accountability; our engineers bring
                the depth, drive, and craft to deliver.
              </motion.p>
              <motion.p variants={fadeUp}>
                The result is a partnership that feels local in its communication and
                global in its capability — reliable, transparent, and built for the
                long term.
              </motion.p>
            </motion.div>
          </div>

          {/* Brand meaning panel */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="relative overflow-hidden rounded-3xl bg-navy-900 p-8 sm:p-10"
          >
            <div
              aria-hidden
              className="absolute -right-10 -top-10 h-48 w-48 rounded-full opacity-50 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(245,158,11,0.5), transparent 70%)',
              }}
            />
            <div className="relative space-y-6">
              <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-gold-bright">
                <Star className="size-3.5 fill-gold text-gold" aria-hidden />
                The name
              </span>
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 size-6 shrink-0 text-cyan" aria-hidden />
                <p className="text-slate-200">
                  <span className="font-semibold text-white">Addis</span> — Ethiopian
                  roots and new beginnings.
                </p>
              </div>
              <div className="flex items-start gap-4">
                <Sparkles className="mt-1 size-6 shrink-0 text-gold" aria-hidden />
                <p className="text-slate-200">
                  <span className="font-semibold text-white">Nova</span> — a new star:
                  innovation and future growth.
                </p>
              </div>
              <p className="border-t border-white/10 pt-6 text-slate-300">
                Together, AddisNova stands for a rising team building what comes next —
                grounded in heritage, focused on the future.
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
