import { motion } from 'framer-motion';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { industries } from '../data/industries';
import { stagger, fadeUp, viewportOnce } from '../lib/motion';

export function Industries() {
  return (
    <section id="industries" className="bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Industries"
          title="Domain depth where it counts"
          description="We bring engineering rigor and an understanding of the regulations and realities each sector operates in."
        />

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <motion.li
                key={industry.name}
                variants={fadeUp}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg hover:shadow-gold/5"
              >
                <span className="inline-flex size-11 items-center justify-center rounded-xl bg-navy-900 text-gold transition-colors group-hover:bg-navy-800">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold text-navy-900">
                  {industry.name}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink">
                  {industry.description}
                </p>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}
