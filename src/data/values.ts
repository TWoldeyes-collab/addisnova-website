import {
  Globe2,
  Clock,
  ShieldCheck,
  Gauge,
  Handshake,
  Sparkles,
} from 'lucide-react';
import type { ValueProp, TrustStat } from '../types';

export const valueProps: ValueProp[] = [
  {
    icon: Globe2,
    title: 'U.S.-led, globally delivered',
    description:
      'Strategy and accountability sit with U.S.-based leadership, while delivery is powered by Ethiopia’s deep engineering talent.',
  },
  {
    icon: Clock,
    title: 'Real-time collaboration',
    description:
      'Overlapping working hours and async-first practices keep your team and ours moving in the same direction every day.',
  },
  {
    icon: ShieldCheck,
    title: 'Senior, vetted engineers',
    description:
      'Every engineer is rigorously assessed for technical depth, communication, and ownership before they join your team.',
  },
  {
    icon: Gauge,
    title: 'Speed without shortcuts',
    description:
      'We ship quickly while holding the line on testing, security, and maintainable architecture.',
  },
  {
    icon: Handshake,
    title: 'A true partner, not a vendor',
    description:
      'We measure success by your outcomes — adoption, reliability, and business impact, not hours billed.',
  },
  {
    icon: Sparkles,
    title: 'Cost-effective excellence',
    description:
      'Access world-class engineering at a structure that lets you invest more in building and less in overhead.',
  },
];

export const trustStats: TrustStat[] = [
  { value: 'U.S.-led', label: 'Strategy & accountability' },
  { value: 'Ethiopia', label: 'Engineering talent hub' },
  { value: '8+', label: 'Industries served' },
  { value: '15+', label: 'Core technologies' },
];
