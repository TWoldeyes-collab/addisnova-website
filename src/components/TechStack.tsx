import { motion } from 'framer-motion';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { technologies, techCategories } from '../data/technologies';
import { stagger, fadeUp, viewportOnce } from '../lib/motion';

export function TechStack() {
  return (
    <section
      id="technologies"
      className="relative overflow-hidden bg-navy-950 py-20 sm:py-28"
    >
      <div className="absolute inset-0 -z-0 bg-gradient-to-b from-navy-900 to-navy-950" />
      <Container className="relative z-10">
        <SectionHeading
          tone="dark"
          eyebrow="Technologies"
          title="A modern stack, applied with intent"
          description="We choose tools to fit the problem — proven, scalable, and maintainable across cloud, data, and AI."
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 space-y-10"
        >
          {techCategories.map((category) => {
            const items = technologies.filter((t) => t.category === category);
            return (
              <motion.div
                key={category}
                variants={fadeUp}
                className="grid gap-4 border-t border-white/10 pt-6 md:grid-cols-[12rem_1fr]"
              >
                <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-gold-bright">
                  {category}
                </h3>
                <ul className="flex flex-wrap gap-3">
                  {items.map((tech) => (
                    <li
                      key={tech.name}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-cyan/50 hover:text-cyan"
                    >
                      {tech.name}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </Container>
    </section>
  );
}
