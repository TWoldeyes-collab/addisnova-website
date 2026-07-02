import { Star } from 'lucide-react';
import { Container } from './ui/Container';
import { navLinks, company } from '../data/navigation';
import { services } from '../data/services';

export function Footer() {
  const year = new Date().getFullYear();
  const topServices = services.slice(0, 5);

  return (
    <footer className="border-t border-white/10 bg-navy-950 text-slate-300">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <a
              href="#home"
              className="flex items-center gap-2 text-lg font-bold text-white"
            >
              <Star className="size-5 fill-gold text-gold" aria-hidden />
              <span className="font-display">
                Addis<span className="text-gradient">Nova</span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              {company.tagline} U.S.-led technology consulting powered by Ethiopian
              engineering talent.
            </p>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-slate-400 hover:text-cyan">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.14em] text-white">
              Services
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {topServices.map((s) => (
                <li key={s.title}>
                  <a href="#services" className="text-slate-400 hover:text-cyan">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row">
          <p>
            © {year} {company.legalName}. All rights reserved.
          </p>
          <p>
            <a href="#contact" className="hover:text-cyan">
              Book a consultation
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
