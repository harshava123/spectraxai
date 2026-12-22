import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from '../brand/Logo';
import { Button } from '../ui';
import ThemeToggle from '../ui/ThemeToggle';
import { navigation } from '../../config/site';
import { services } from '../../data/services';
import { industries } from '../../data/industries';
import { technologies } from '../../data/technologies';

const menus = {
  services: {
    detailed: true,
    allLabel: 'All services',
    items: services.map((s) => ({ name: s.short, text: s.summary, icon: s.icon, path: `/services/${s.slug}` })),
  },
  industries: {
    allLabel: 'All industries',
    items: industries.map((i) => ({ name: i.name, icon: i.icon, path: `/industries/${i.slug}` })),
  },
  technologies: {
    allLabel: 'All technologies',
    items: technologies.map((t) => ({ name: t.short, icon: t.icon, path: `/technologies/${t.slug}` })),
  },
};

function Dropdown({ menu, path }) {
  const { detailed, items, allLabel } = menus[menu];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
      className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 ${detailed ? 'w-[26rem]' : 'w-[34rem]'}`}
    >
      <div className="rounded-2xl border border-white/10 bg-ink-900/95 p-3 shadow-2xl backdrop-blur-xl">
        <div className={`grid gap-1 ${detailed ? '' : 'grid-cols-2'}`}>
          {items.map(({ name, text, icon: Icon, path: to }) => (
            <Link
              key={to}
              to={to}
              className={`group flex gap-3 rounded-xl transition-colors hover:bg-white/[0.05] ${detailed ? 'p-3' : 'items-center px-3 py-2.5'}`}
            >
              <span
                className={`flex shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] ${
                  detailed ? 'mt-0.5 h-9 w-9' : 'h-8 w-8'
                }`}
              >
                <Icon className="h-4 w-4 text-white/80 group-hover:text-white" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-white/90 group-hover:text-white">{name}</span>
                {text && <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-white/50">{text}</span>}
              </span>
            </Link>
          ))}
        </div>
        <Link
          to={path}
          className="mt-2 flex items-center justify-between border-t border-white/10 px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-widest text-white/50 hover:text-white"
        >
          {allLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </motion.div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileSection, setMobileSection] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }, [mobileOpen]);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-1 whitespace-nowrap rounded-full px-1.5 py-2 text-[13px] font-medium transition-colors xl:px-3 xl:text-sm ${
      isActive ? 'text-white' : 'text-white/60 hover:text-white'
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen ? 'border-b border-white/10 bg-ink-950/80 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-6 xl:px-8">
        <Logo />

        <nav className="hidden items-center lg:flex" aria-label="Main">
          {navigation.map((item) =>
            item.menu ? (
              <div
                key={item.path}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.menu)}
                onMouseLeave={() => setOpenMenu(null)}
              >
                <NavLink to={item.path} className={linkClass} aria-expanded={openMenu === item.menu}>
                  {item.name}
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openMenu === item.menu ? 'rotate-180' : ''}`} />
                </NavLink>
                <AnimatePresence>{openMenu === item.menu && <Dropdown menu={item.menu} path={item.path} />}</AnimatePresence>
              </div>
            ) : (
              <NavLink key={item.path} to={item.path} end={item.path === '/'} className={linkClass}>
                {item.name}
              </NavLink>
            )
          )}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden lg:block">
            <Button to="/contact" className="!px-5 !py-2.5">
              Get Started
            </Button>
          </div>
          <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100dvh - 4.5rem)' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-y-auto border-t border-white/10 bg-ink-950 lg:hidden"
            aria-label="Mobile"
          >
            <div className="px-5 py-6">
              {navigation.map((item) =>
                item.menu ? (
                  <div key={item.path}>
                    <button
                      type="button"
                      onClick={() => setMobileSection((s) => (s === item.menu ? null : item.menu))}
                      className="flex w-full items-center justify-between py-3 font-display text-2xl font-medium text-white"
                      aria-expanded={mobileSection === item.menu}
                    >
                      {item.name}
                      <ChevronDown className={`h-5 w-5 transition-transform ${mobileSection === item.menu ? 'rotate-180' : ''}`} />
                    </button>
                    {mobileSection === item.menu && (
                      <div className="mb-3 grid gap-1 border-l border-white/10 pl-4">
                        <Link to={item.path} className="py-1.5 text-sm font-semibold text-white/80">
                          {menus[item.menu].allLabel}
                        </Link>
                        {menus[item.menu].items.map((sub) => (
                          <Link key={sub.path} to={sub.path} className="py-1.5 text-sm text-white/60">
                            {sub.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    end={item.path === '/'}
                    className="block py-3 font-display text-2xl font-medium text-white"
                  >
                    {item.name}
                  </NavLink>
                )
              )}
              <div className="pt-6">
                <Button to="/contact" className="w-full">
                  Get Started
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
