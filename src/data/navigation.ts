import type { NavLink } from '../types';

export const navLinks: NavLink[] = [
  { label: 'Services', href: '#services' },
  { label: 'Why AddisNova', href: '#why' },
  { label: 'Engagement', href: '#engagement' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
];

/** Single source of truth for company / contact details. */
export const company = {
  name: 'AddisNova Technologies',
  legalName: 'AddisNova Technologies LLC',
  domain: 'addisnova.com',
  email: 'hello@addisnova.com',
  tagline: 'Build Smarter. Scale Faster. Partner Globally.',
} as const;
