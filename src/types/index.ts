import type { LucideIcon } from 'lucide-react';

/** A capability offered under "Services". */
export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

/** A way clients can engage AddisNova. */
export interface EngagementModel {
  icon: LucideIcon;
  title: string;
  description: string;
  bestFor: string;
}

/** A reason-to-believe shown in "Why AddisNova". */
export interface ValueProp {
  icon: LucideIcon;
  title: string;
  description: string;
}

/** A compact stat/value card in the trust bar. */
export interface TrustStat {
  value: string;
  label: string;
}

/** A technology in the stack grid. */
export interface Technology {
  name: string;
  category: TechCategory;
}

export type TechCategory =
  | 'Frontend'
  | 'Backend'
  | 'Cloud'
  | 'Data & AI'
  | 'DevOps';

/** An industry served. */
export interface Industry {
  icon: LucideIcon;
  name: string;
  description: string;
}

/** A primary navigation link (anchors to a homepage section). */
export interface NavLink {
  label: string;
  href: string;
}
