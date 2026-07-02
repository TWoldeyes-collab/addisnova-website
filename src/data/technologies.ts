import type { Technology, TechCategory } from '../types';

export const technologies: Technology[] = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Go', category: 'Backend' },
  { name: '.NET', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'Azure', category: 'Cloud' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Microsoft Fabric', category: 'Data & AI' },
  { name: 'Databricks', category: 'Data & AI' },
  { name: 'SQL Server', category: 'Data & AI' },
  { name: 'PostgreSQL', category: 'Data & AI' },
  { name: 'Power BI', category: 'Data & AI' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Kubernetes', category: 'DevOps' },
];

/** Fixed display order for the category filter/legend. */
export const techCategories: TechCategory[] = [
  'Frontend',
  'Backend',
  'Cloud',
  'Data & AI',
  'DevOps',
];
