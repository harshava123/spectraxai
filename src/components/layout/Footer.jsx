import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Phone, Twitter } from 'lucide-react';
import Logo from '../brand/Logo';
import { Container } from '../ui';
import { site } from '../../config/site';
import { services } from '../../data/services';
import { industries } from '../../data/industries';
import { technologies } from '../../data/technologies';

const company = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Industries', path: '/industries' },
  { name: 'Technologies', path: '/technologies' },
  { name: 'Clients', path: '/clients' },
  { name: 'Careers', path: '/careers' },
  { name: 'Contact Us', path: '/contact' },
];

const socialIcons = { linkedin: Linkedin, x: Twitter, github: Github };

export default function Footer() {
  const socials = Object.entries(site.socials).filter(([, url]) => url);

  return (
    <footer className="relative border-t border-white/10 bg-ink-950">
      <div className="absolute inset-x-0 top-0 h-px bg-spectrum opacity-70" />
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-3 xl:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">{site.description}</p>
            <ul className="mt-6 space-y-3 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-2 break-all text-white/65 hover:text-white">
                  <Mail className="h-4 w-4 shrink-0" /> {site.email}
                </a>
              </li>
              {site.phone && (
                <li>
                  <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} className="flex items-center gap-2 text-white/65 hover:text-white">
                    <Phone className="h-4 w-4" /> {site.phone}
                  </a>
                </li>
              )}
              {site.offices.map((o) => (
                <li key={o.city} className="text-white/55">
                  <a href={o.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-white">
                    <span className="block font-medium text-white/80">
                      {o.city}, {o.country}
                    </span>
                    {o.address}
                  </a>
                </li>
              ))}
            </ul>
            {socials.length > 0 && (
              <div className="mt-6 flex gap-2">
                {socials.map(([key, url]) => {
                  const Icon = socialIcons[key];
                  return (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={key}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white/60 transition-colors hover:border-white/30 hover:text-white"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">Services</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to={`/services/${s.slug}`} className="text-white/65 transition-colors hover:text-white">
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">Industries</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {industries.slice(0, 6).map((i) => (
                <li key={i.slug}>
                  <Link to={`/industries/${i.slug}`} className="text-white/65 transition-colors hover:text-white">
                    {i.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">Technologies</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {technologies.slice(0, 6).map((t) => (
                <li key={t.slug}>
                  <Link to={`/technologies/${t.slug}`} className="text-white/65 transition-colors hover:text-white">
                    {t.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/40">Company</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {company.map((c) => (
                <li key={c.path}>
                  <Link to={c.path} className="text-white/65 transition-colors hover:text-white">
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:mt-16 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="font-display tracking-wide">{site.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}
