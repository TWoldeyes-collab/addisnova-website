import {
  Users,
  UserPlus,
  Target,
  Settings,
  LineChart,
} from 'lucide-react';
import type { EngagementModel } from '../types';

export const engagementModels: EngagementModel[] = [
  {
    icon: Users,
    title: 'Dedicated Teams',
    description:
      'A stable, cross-functional team that owns your product over the long term and scales with your roadmap.',
    bestFor: 'Best for ongoing product development',
  },
  {
    icon: UserPlus,
    title: 'Staff Augmentation',
    description:
      'Individual senior engineers who integrate into your existing team and ceremonies within days.',
    bestFor: 'Best for closing capacity gaps fast',
  },
  {
    icon: Target,
    title: 'Project-Based Delivery',
    description:
      'A defined scope, timeline, and budget with AddisNova accountable for shipping the outcome.',
    bestFor: 'Best for well-defined initiatives',
  },
  {
    icon: Settings,
    title: 'Managed Technology Services',
    description:
      'We run and continuously improve your platforms, releases, and SRE so your team can focus on the business.',
    bestFor: 'Best for ongoing operations',
  },
  {
    icon: LineChart,
    title: 'AI / Data Consulting',
    description:
      'Senior-led advisory and hands-on builds for AI adoption, data platforms, and analytics maturity.',
    bestFor: 'Best for data & AI strategy',
  },
];
