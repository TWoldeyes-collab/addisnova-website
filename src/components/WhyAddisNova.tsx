import { motion } from 'framer-motion';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { valueProps } from '../data/values';
import { stagger, fadeUp, viewportOnce } from '../lib/motion';

export function WhyAddisNova() {
  return (
    <section id="why" className="relative overflow-hidden bg-navy-900 py-20 sm:py-28">
      {/* soft accent glow */}
      <div
        aria-hidden
        className="absolute right-[-15%] top-1/4 -z-0 h-96 w-96 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.4), transparent 70%)',
        }}
      />
      <Container className="relative z-10">
        <SectionHeading
          tone="dark"
          eyebrow="Why AddisNova"
          title="The reliability of a U.S. partner, the talent of a global hub"
          description="We pair senior, accountable leadership with one of the world’s most promising engineering talent pools."
        />

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {valueProps.map((vp) => {
            const Icon = vp.icon;
            return (
              <motion.li
                key={vp.title}
                variants={fadeUp}
                className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-gold/40"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gold/15 text-gold-bright">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-white">
                  {vp.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {vp.description}
                </p>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}
