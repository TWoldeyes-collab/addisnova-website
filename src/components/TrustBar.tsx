import { motion } from 'framer-motion';
import { Container } from './ui/Container';
import { trustStats } from '../data/values';
import { stagger, fadeUp, viewportOnce } from '../lib/motion';

export function TrustBar() {
  return (
    <section className="border-t border-white/10 bg-navy-800 py-10">
      <Container>
        <motion.dl
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4"
        >
          {trustStats.map((stat) => (
            <motion.div key={stat.label} variants={fadeUp} className="text-center">
              <dt className="order-2 mt-1 text-sm text-slate-400">{stat.label}</dt>
              <dd className="order-1 font-display text-2xl font-bold text-white sm:text-3xl">
                <span className="text-gradient">{stat.value}</span>
              </dd>
            </motion.div>
          ))}
        </motion.dl>
      </Container>
    </section>
  );
}
