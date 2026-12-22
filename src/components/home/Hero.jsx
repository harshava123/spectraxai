import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { Button, Container, Eyebrow } from '../ui';
import { services } from '../../data/services';
import heroDark from '../../assets/images/hero.webp';

const W = 800;
const H = 520;
const CENTER_Y = 260;
const TILE = 132;
const TILE_X = 250;
const RAY_START = TILE_X + TILE / 2 + 6;
const RAY_END = 600;

const rays = [
  { slug: 'consulting', word: 'strategy.', color: 'var(--color-spectra-violet)', y: 70 },
  { slug: 'staffing', word: 'talent.', color: 'var(--color-spectra-blue)', y: 165 },
  { slug: 'training', word: 'skills.', color: 'var(--color-spectra-cyan)', y: 260 },
  { slug: 'it-solutions', word: 'AI.', color: 'var(--color-spectra-pink)', y: 355 },
  { slug: 'visa-sponsorship', word: 'global reach.', color: 'var(--color-spectra-amber)', y: 450 },
].map((r) => ({ ...r, service: services.find((s) => s.slug === r.slug) }));

const rayPath = (y) => `M${RAY_START} ${CENTER_Y} C ${RAY_START + 120} ${CENTER_Y}, ${RAY_END - 150} ${y}, ${RAY_END} ${y}`;

function SpectrumVisual({ active, setActive, setHovering }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 60, damping: 15 });
  const y = useSpring(my, { stiffness: 60, damping: 15 });

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 18);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 18);
  };

  return (
    <div
      className="relative mx-auto w-full max-w-[44rem]"
      style={{ aspectRatio: `${W} / ${H}` }}
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
    >
      <div className="absolute left-[31%] top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-spectra-violet/25 blur-[90px]" />
      <div className="absolute right-[10%] top-1/2 h-72 w-48 -translate-y-1/2 rounded-full bg-spectra-cyan/15 blur-[90px]" />

      <motion.svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full overflow-visible" style={{ x, y }} aria-hidden="true">
        <defs>
          <linearGradient id="hero-beam" x1="0" x2={TILE_X} y1="0" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="var(--color-white)" stopOpacity="0" />
            <stop offset="1" stopColor="var(--color-white)" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="hero-x-a" x1="-30" y1="-30" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#8B5CF6" />
            <stop offset=".5" stopColor="#3B82F6" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id="hero-x-b" x1="30" y1="-30" x2="-30" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#F472B6" />
            <stop offset="1" stopColor="#F59E0B" />
          </linearGradient>
          <filter id="hero-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <motion.path
          d={`M0 ${CENTER_Y} L${TILE_X - TILE / 2 - 6} ${CENTER_Y}`}
          stroke="url(#hero-beam)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        <path
          d={`M0 ${CENTER_Y} L${TILE_X - TILE / 2 - 6} ${CENTER_Y}`}
          stroke="var(--color-white)"
          strokeOpacity="0.9"
          strokeWidth="3"
          strokeDasharray="2 18"
          strokeLinecap="round"
          className={reduce ? '' : 'animate-flow'}
        />

        {rays.map((r, i) => {
          const isActive = active === i;
          return (
            <g key={r.slug} style={{ opacity: isActive ? 1 : 0.45, transition: 'opacity 400ms' }}>
              <path d={rayPath(r.y)} fill="none" style={{ stroke: r.color }} strokeWidth={isActive ? 10 : 6} filter="url(#hero-glow)" opacity={0.6} />
              <motion.path
                d={rayPath(r.y)}
                fill="none"
                style={{ stroke: r.color }}
                strokeWidth={isActive ? 3.5 : 2.5}
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.8 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              />
              <path
                d={rayPath(r.y)}
                fill="none"
                stroke="var(--color-snow)"
                strokeOpacity={isActive ? 0.95 : 0.5}
                strokeWidth="2"
                strokeDasharray="1.5 18.5"
                strokeLinecap="round"
                className={reduce ? '' : 'animate-flow'}
              />
              <circle cx={RAY_END} cy={r.y} r="6" style={{ fill: r.color }} />
              {isActive && !reduce && (
                <circle cx={RAY_END} cy={r.y} r="6" fill="none" style={{ stroke: r.color }} strokeWidth="2" className="animate-ping-ring" />
              )}
            </g>
          );
        })}

        <motion.g
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <g transform={`translate(${TILE_X} ${CENTER_Y})`}>
            <rect x={-TILE / 2} y={-TILE / 2} width={TILE} height={TILE} rx="32" fill="#0A0A12" stroke="rgb(255 255 255 / .14)" />
            <g className={reduce ? '' : 'animate-spin-slow'}>
              <path d="M-30 -30 30 30" stroke="url(#hero-x-a)" strokeWidth="17" strokeLinecap="round" />
              <path d="M30 -30 10 -10M-10 10 -30 30" stroke="url(#hero-x-b)" strokeWidth="17" strokeLinecap="round" />
              <rect x="-7.5" y="-7.5" width="15" height="15" rx="2.5" transform="rotate(45)" fill="#fff" />
            </g>
          </g>
        </motion.g>
      </motion.svg>

      {rays.map((r, i) => (
        <motion.div
          key={r.slug}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 1.4 + i * 0.1 }}
          className="absolute -translate-y-1/2"
          style={{ left: `calc(${(RAY_END / W) * 100}% + 14px)`, top: `${(r.y / H) * 100}%` }}
        >
          <Link
            to={`/services/${r.slug}`}
            onMouseEnter={() => {
              setHovering(true);
              setActive(i);
            }}
            onMouseLeave={() => setHovering(false)}
            onFocus={() => setActive(i)}
            className={`flex items-center gap-2 whitespace-nowrap rounded-full border px-2 py-1.5 text-xs font-semibold backdrop-blur transition-all duration-300 sm:px-3 sm:text-sm ${
              active === i ? 'border-white/25 bg-ink-900/90 text-white shadow-lg' : 'border-white/10 bg-ink-900/60 text-white/60'
            }`}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full" style={{ backgroundColor: r.color }}>
              <r.service.icon className="h-3 w-3 text-snow" />
            </span>
            <span className="hidden sm:inline">{r.service.short}</span>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}

const facts = [
  { label: 'Service lines', value: '5' },
  { label: 'Pilot to production', value: 'Weeks' },
  { label: 'LLM & cloud', value: 'Agnostic' },
];


function MobileHero({ active, ray }) {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden lg:hidden">
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img src={heroDark} alt="" className="h-full w-full object-cover object-[70%_12%]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-ink-950/75 via-transparent to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-[74%] bg-gradient-to-t from-ink-950 from-48% via-ink-950/90 via-72% to-transparent" />

      <div className="relative mt-auto px-5 pb-8 pt-44">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex items-center gap-2"
        >
          <span className="flex gap-1">
            {rays.map((r, i) => (
              <span
                key={r.slug}
                className="h-1.5 rounded-full transition-all duration-500"
                style={{ backgroundColor: r.color, width: active === i ? 22 : 6, opacity: active === i ? 1 : 0.45 }}
              />
            ))}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">{ray.service.short}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-4 text-[2.35rem] font-semibold leading-[1.04] min-[390px]:text-[2.7rem]"
        >
          One partner.
          <span className="block">Every spectrum</span>
          <span className="flex h-[1.12em] gap-[0.28em] overflow-hidden">
            <span>of</span>
            <span className="relative block min-w-0 flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={ray.word}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-0 whitespace-nowrap text-spectrum animate-spectrum"
                >
                  {ray.word}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/70"
        >
          AI, data, cloud and talent — one team that takes you from idea to production in weeks.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-7 flex items-center gap-4"
        >
          <Button to="/contact" className="flex-1">
            Start a project
          </Button>
          <Link to="/services" className="shrink-0 text-sm font-semibold text-white/80">
            Services →
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-8 flex justify-center"
          aria-hidden="true"
        >
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-9 w-5 rounded-full border border-white/25 p-1"
          >
            <span className="block h-2 w-full rounded-full bg-white/50" />
          </motion.span>
        </motion.div>
      </div>
    </section>
  );
}

export default function Hero() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (hovering || reduce) return undefined;
    const id = setInterval(() => setActive((a) => (a + 1) % rays.length), 2600);
    return () => clearInterval(id);
  }, [hovering, reduce]);

  const ray = rays[active];

  return (
    <>
      <MobileHero active={active} setActive={setActive} setHovering={setHovering} ray={ray} reduce={reduce} />
      <section className="relative hidden min-h-[100svh] items-center overflow-hidden pt-28 pb-16 lg:flex">
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_60%_45%,black,transparent_70%)]" />

      <Container className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-6">
        <div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Eyebrow>Consulting · Staffing · Training · IT · Visa</Eyebrow>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 text-[2.75rem] font-semibold leading-[1.04] sm:text-6xl xl:text-7xl"
          >
            <span className="block">One partner.</span>
            <span className="block">Every spectrum</span>
            <span className="flex h-[1.15em] gap-[0.25em] overflow-hidden">
              <span>of</span>
              <span className="relative block flex-1">
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={ray.word}
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-0 top-0"
                  style={{ color: ray.color }}
                >
                  {ray.word}
                </motion.span>
              </AnimatePresence>
              </span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
          >
            SpectraXAI channels consulting, staffing, training, IT solutions and visa sponsorship through one team — so
            every part of your business moves at the speed of AI.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-9 flex flex-col gap-3 sm:flex-row"
          >
            <Button to="/contact">Start a project</Button>
            <Button to={`/services/${ray.slug}`} variant="secondary">
              Explore {ray.service.short}
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mt-12 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6"
          >
            {facts.map((f) => (
              <div key={f.label}>
                <p className="font-display text-2xl font-semibold text-white">{f.value}</p>
                <p className="mt-0.5 text-xs uppercase tracking-widest text-white/45">{f.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="pr-28"
        >
          <SpectrumVisual active={active} setActive={setActive} setHovering={setHovering} />
        </motion.div>
      </Container>
      </section>
    </>
  );
}
