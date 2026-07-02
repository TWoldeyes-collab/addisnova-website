import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { fadeUp, viewportOnce } from '../../lib/motion';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Use on dark (navy) backgrounds to flip text colors. */
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
}

/**
 * Shared heading block. The small gold star is the brand's "nova"
 * signature mark and appears on every section eyebrow for a
 * consistent, recognizable rhythm.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'center',
}: SectionHeadingProps) {
  const isDark = tone === 'dark';
  const isCenter = align === 'center';

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`max-w-2xl ${isCenter ? 'mx-auto text-center' : ''}`}
    >
      <span
        className={`inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] ${
          isDark ? 'text-gold-bright' : 'text-royal'
        }`}
      >
        <Star className="size-3.5 fill-gold text-gold" aria-hidden />
        {eyebrow}
      </span>
      <h2
        className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl ${
          isDark ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            isDark ? 'text-slate-300' : 'text-ink'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
