import {
  Code2,
  BrainCircuit,
  Cloud,
  Database,
  Users,
  UserPlus,
  Lightbulb,
  Boxes,
} from 'lucide-react';
import type { Service } from '../types';

export const services: Service[] = [
  {
    icon: Code2,
    title: 'Custom Software Development',
    description:
      'Web, mobile, and platform engineering built to your domain — from greenfield products to modernizing legacy systems.',
  },
  {
    icon: BrainCircuit,
    title: 'AI & Automation Solutions',
    description:
      'Practical AI: LLM-powered features, intelligent document processing, and workflow automation that ship to production.',
  },
  {
    icon: Cloud,
    title: 'Cloud Engineering',
    description:
      'Cloud-native architecture, migration, and cost optimization across Azure and AWS, designed to scale securely.',
  },
  {
    icon: Database,
    title: 'Data Engineering & Analytics',
    description:
      'Pipelines, lakehouses, and BI on Microsoft Fabric, Databricks, and Power BI that turn raw data into decisions.',
  },
  {
    icon: Users,
    title: 'Dedicated Development Teams',
    description:
      'A long-term, fully managed squad that works as an extension of your company, aligned to your roadmap and culture.',
  },
  {
    icon: UserPlus,
    title: 'Staff Augmentation',
    description:
      'Vetted engineers who plug into your existing team to add velocity exactly where and when you need it.',
  },
  {
    icon: Lightbulb,
    title: 'Technology Consulting',
    description:
      'Architecture reviews, technical due diligence, and digital strategy led by senior U.S.-based advisors.',
  },
  {
    icon: Boxes,
    title: 'Product Engineering',
    description:
      'End-to-end ownership from discovery and design through delivery, QA, and continuous iteration.',
  },
];
