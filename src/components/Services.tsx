import { motion } from 'framer-motion';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { services } from '../data/services';
import { stagger, fadeUp, viewportOnce } from '../lib/motion';

export function Services() {
  return (
    <section id="services" className="bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Services"
          title="Engineering across the full product lifecycle"
          description="From a single specialist to a fully managed team, we cover the capabilities modern companies need to build and scale."
        />

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.li
                key={service.title}
                variants={fadeUp}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-royal/30 hover:shadow-xl hover:shadow-royal/5"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-royal to-cyan text-white shadow-md shadow-royal/20">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-navy-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink">
                  {service.description}
                </p>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}
