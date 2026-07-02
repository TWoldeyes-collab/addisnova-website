import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from './ui/Container';
import { SectionHeading } from './ui/SectionHeading';
import { engagementModels } from '../data/engagementModels';
import { stagger, fadeUp, viewportOnce } from '../lib/motion';

export function EngagementModels() {
  return (
    <section id="engagement" className="bg-paper py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Engagement Models"
          title="Work with us the way that fits your goals"
          description="Flexible models that flex with your stage, your team, and the outcome you’re aiming for."
        />

        <motion.ul
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {engagementModels.map((model) => {
            const Icon = model.icon;
            return (
              <motion.li
                key={model.title}
                variants={fadeUp}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-xl hover:shadow-cyan/5"
              >
                <span className="inline-flex size-12 items-center justify-center rounded-xl border border-slate-200 bg-paper text-royal transition-colors group-hover:border-cyan/40 group-hover:text-cyan">
                  <Icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-navy-900">
                  {model.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink">
                  {model.description}
                </p>
                <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-royal">
                  <ArrowRight className="size-4" aria-hidden />
                  {model.bestFor}
                </p>
              </motion.li>
            );
          })}
        </motion.ul>
      </Container>
    </section>
  );
}
