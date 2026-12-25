import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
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

const drawerEase = [0.22, 1, 0.36, 1];

function Dropdown({ menu, path }) {
  const { detailed, items, allLabel } = menus[menu];
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.2 }}
      className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${detailed ? 'w-[min(26rem,calc(100vw-2rem))]' : 'w-[min(34rem,calc(100vw-2rem))]'}`}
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

function MobileDrawer({ open, section, onClose, onOpenSection, onBack }) {
  const activeMenu = section ? menus[section] : null;
  const activeItem = navigation.find((item) => item.menu === section);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            type="button"
            aria-label="Close menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-auto fixed inset-0 z-[60] bg-[#071428]/45 backdrop-blur-[2px] lg:hidden"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.38, ease: drawerEase }}
            className="site-header-drawer pointer-events-auto fixed inset-y-0 left-0 z-[70] flex w-[min(22.5rem,88vw)] flex-col overflow-hidden lg:hidden"
            aria-label="Mobile"
          >
            <div className="flex items-center justify-between border-b border-black/8 px-5 pb-4 pt-[max(1.1rem,env(safe-area-inset-top))]">
              <Logo onLight />
              <button
                type="button"
                onClick={onClose}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#111111] hover:bg-black/[0.04]"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative min-h-0 flex-1 overflow-hidden">
              <motion.nav
                animate={{ x: section ? '-18%' : '0%', opacity: section ? 0.35 : 1 }}
                transition={{ duration: 0.34, ease: drawerEase }}
                className="absolute inset-0 overflow-y-auto px-4 py-5"
                aria-hidden={Boolean(section)}
              >
                {navigation.map((item) =>
                  item.menu ? (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => onOpenSection(item.menu)}
                      className="site-header-link flex w-full items-center justify-between rounded-2xl px-3 py-3.5 text-left font-display text-xl font-medium"
                    >
                      {item.name}
                      <ChevronRight className="h-5 w-5 text-[#111111]/55" />
                    </button>
                  ) : (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `site-header-link block rounded-2xl px-3 py-3.5 font-display text-xl font-medium ${isActive ? 'is-active' : ''}`
                      }
                    >
                      {item.name}
                    </NavLink>
                  )
                )}
              </motion.nav>

              <AnimatePresence>
                {section && activeMenu && (
                  <motion.div
                    key={section}
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={{ duration: 0.34, ease: drawerEase }}
                    className="absolute inset-0 flex flex-col bg-white"
                  >
                    <div className="flex items-center gap-2 border-b border-black/8 px-4 py-3">
                      <button
                        type="button"
                        onClick={onBack}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#111111] hover:bg-black/[0.04]"
                        aria-label="Back to main menu"
                      >
                        <ArrowLeft className="h-5 w-5" />
                      </button>
                      <p className="font-display text-lg font-semibold text-[#111111]">{activeItem?.name}</p>
                    </div>
                    <div className="min-h-0 flex-1 overflow-y-auto px-3 py-3">
                      <Link
                        to={activeItem.path}
                        className="site-header-link mb-2 flex items-center justify-between rounded-2xl px-3 py-3 text-sm font-semibold"
                      >
                        {activeMenu.allLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      {activeMenu.items.map(({ name, text, icon: Icon, path }) => (
                        <Link key={path} to={path} className="site-header-link flex gap-3 rounded-2xl px-3 py-3">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-black/10 bg-white">
                            <Icon className="h-4 w-4 text-[#111111]" />
                          </span>
                          <span>
                            <span className="block text-sm font-semibold text-[#111111]">{name}</span>
                            {text && <span className="mt-0.5 line-clamp-2 block text-xs leading-relaxed text-[#374151]">{text}</span>}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="border-t border-black/8 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <HeaderCta className="w-full justify-between" />
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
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
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) setMobileSection(null);
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        if (mobileSection) setMobileSection(null);
        else setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileSection]);

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const onChange = () => {
      if (media.matches) setMobileOpen(false);
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const linkClass = ({ isActive }) =>
    `site-header-link flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[12px] font-medium xl:px-3 xl:text-sm ${
      isActive ? 'is-active' : ''
    }`;

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5 sm:pt-[max(1rem,env(safe-area-inset-top))]">
      <div
        className={`site-header-glass pointer-events-auto mx-auto flex h-[4.25rem] max-w-7xl items-center justify-between gap-2 rounded-full px-3 transition-all duration-300 sm:px-4 ${
          scrolled ? 'is-scrolled' : ''
        }`}
      >
        <Logo onLight />

        <nav className="hidden min-w-0 items-center lg:flex" aria-label="Main">
          {navigation.map((item) =>
            item.menu ? (
              <div
                key={item.path}
                className="relative"
                onMouseEnter={() => setOpenMenu(item.menu)}
                onMouseLeave={() => setOpenMenu(null)}
                onFocus={() => setOpenMenu(item.menu)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setOpenMenu(null);
                }}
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
          <div className="hidden md:block">
            <HeaderCta />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/10 text-[#111111] hover:bg-white hover:text-black lg:hidden ${
              mobileOpen ? 'invisible' : ''
            }`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <MobileDrawer
        open={mobileOpen}
        section={mobileSection}
        onClose={() => setMobileOpen(false)}
        onOpenSection={setMobileSection}
        onBack={() => setMobileSection(null)}
      />
    </header>
  );
}
