import {
  Stethoscope,
  Landmark,
  ShieldCheck,
  GraduationCap,
  ShoppingBag,
  Truck,
  Building2,
  Rocket,
} from 'lucide-react';
import type { Industry } from '../types';

export const industries: Industry[] = [
  {
    icon: Stethoscope,
    name: 'Healthcare',
    description: 'HIPAA-aware platforms, interoperability, and clinical workflow tools.',
  },
  {
    icon: Landmark,
    name: 'Finance',
    description: 'Secure, compliant systems for payments, lending, and reporting.',
  },
  {
    icon: ShieldCheck,
    name: 'Insurance',
    description: 'Claims automation, underwriting platforms, and policy modernization.',
  },
  {
    icon: GraduationCap,
    name: 'Education',
    description: 'Learning platforms, student systems, and data-driven engagement.',
  },
  {
    icon: ShoppingBag,
    name: 'Retail',
    description: 'Commerce experiences, inventory intelligence, and personalization.',
  },
  {
    icon: Truck,
    name: 'Logistics',
    description: 'Routing, tracking, and operations platforms built for scale.',
  },
  {
    icon: Building2,
    name: 'Government',
    description: 'Accessible, secure digital services and legacy modernization.',
  },
  {
    icon: Rocket,
    name: 'Startups',
    description: 'MVPs to scale — fast, pragmatic engineering for fast-moving teams.',
  },
];
