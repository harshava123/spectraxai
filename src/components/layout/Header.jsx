import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import Logo from '../brand/Logo';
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
      className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${detailed ? 'w-[26rem]' : 'w-[34rem]'}`}
    >
      <div className="site-header-dropdown rounded-3xl p-3">
        <div className={`grid gap-1 ${detailed ? '' : 'grid-cols-2'}`}>
          {items.map(({ name, text, icon: Icon, path: to }) => (
            <Link
              key={to}
              to={to}
              className={`site-header-link group flex gap-3 rounded-2xl ${detailed ? 'p-3' : 'items-center px-3 py-2.5'}`}
            >
              <span
                className={`flex shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white ${
                  detailed ? 'mt-0.5 h-9 w-9' : 'h-8 w-8'
                }`}
              >
                <Icon className="h-4 w-4 text-[#111111]" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-[#111111]">{name}</span>
                {text && <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-[#374151]">{text}</span>}
              </span>
            </Link>
          ))}
        </div>
        <Link
          to={path}
          className="site-header-link mt-2 flex items-center justify-between rounded-2xl border-t border-black/10 px-3 pt-3 pb-1 text-xs font-semibold uppercase tracking-widest text-[#111111]"
        >
          {allLabel} <span aria-hidden="true">→</span>
        </Link>
      </div>
    </motion.div>
  );
}

function HeaderCta({ className = '' }) {
  return (
    <Link
      to="/contact"
      className={`group inline-flex items-center gap-2 rounded-full bg-[#1c1712] py-1.5 pl-5 pr-1.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02] ${className}`}
    >
      Get Started
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1c1712]">
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileSection, setMobileSection] = useState(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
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
    `site-header-link flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[12px] font-medium xl:px-3 xl:text-sm ${
      isActive ? 'is-active' : ''
    }`;

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        className={`site-header-glass pointer-events-auto mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-2 rounded-full px-3 transition-all duration-300 sm:px-4 ${
          scrolled ? 'is-scrolled' : ''
        }`}
      >
        <Logo onLight />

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
          <div className="hidden lg:block">
            <HeaderCta />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#111111] hover:bg-white hover:text-black lg:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="site-header-dropdown pointer-events-auto mx-auto mt-3 max-h-[calc(100dvh-6.5rem)] max-w-7xl overflow-y-auto rounded-[1.75rem] px-5 py-6 lg:hidden"
            aria-label="Mobile"
          >
            {navigation.map((item) =>
              item.menu ? (
                <div key={item.path}>
                  <button
                    type="button"
                    onClick={() => setMobileSection((s) => (s === item.menu ? null : item.menu))}
                    className="site-header-link flex w-full items-center justify-between rounded-2xl px-3 py-3 font-display text-2xl font-medium"
                    aria-expanded={mobileSection === item.menu}
                  >
                    {item.name}
                    <ChevronDown className={`h-5 w-5 transition-transform ${mobileSection === item.menu ? 'rotate-180' : ''}`} />
                  </button>
                  {mobileSection === item.menu && (
                    <div className="mb-3 grid gap-1 border-l border-black/10 pl-4">
                      <Link to={item.path} className="site-header-link rounded-xl px-3 py-1.5 text-sm font-semibold">
                        {menus[item.menu].allLabel}
                      </Link>
                      {menus[item.menu].items.map((sub) => (
                        <Link key={sub.path} to={sub.path} className="site-header-link rounded-xl px-3 py-1.5 text-sm">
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
                  className={({ isActive }) =>
                    `site-header-link block rounded-2xl px-3 py-3 font-display text-2xl font-medium ${isActive ? 'is-active' : ''}`
                  }
                >
                  {item.name}
                </NavLink>
              )
            )}
            <div className="pt-6">
              <HeaderCta className="w-full justify-between" />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
