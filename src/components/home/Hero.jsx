import { useReducedMotion } from 'framer-motion';
import { motion } from 'framer-motion';
import { Button, Container, Eyebrow } from '../ui';
import heroPoster from '../../assets/images/hero-home-poster.webp';
import heroVideo from '../../assets/videos/home-hero.mp4';

const facts = [
  { label: 'Service lines', short: 'Services', value: '5' },
  { label: 'Pilot to production', short: 'Production', value: 'Weeks' },
  { label: 'LLM & cloud', short: 'Cloud', value: 'Agnostic' },
];

function HeroMedia() {
  const reduce = useReducedMotion();

  if (reduce) {
    return <img src={heroPoster} alt="" className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center" />;
  }

  return (
    <video
      className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-center"
      autoPlay
      muted
      loop
      playsInline
      poster={heroPoster}
      aria-hidden="true"
    >
      <source src={heroVideo} type="video/mp4" />
    </video>
  );
}

export default function Hero() {
  return (
    <section className="hero-surface relative mx-3 mt-2 flex min-h-[min(32rem,calc(100svh-6.75rem))] items-start overflow-hidden rounded-[1.35rem] sm:mx-5 sm:min-h-[min(42rem,calc(100svh-6.5rem))] sm:items-end sm:rounded-[1.75rem] md:items-center">
      <HeroMedia />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/84 via-ink-950/50 to-ink-950/20 sm:from-ink-950/70 sm:via-ink-950/34 sm:to-ink-950/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/22 to-ink-950/30 sm:from-ink-950/68 sm:via-ink-950/8 sm:to-ink-950/16" />
      <div className="absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_30%_50%,black,transparent_70%)]" />

      <Container className="relative z-10 flex min-h-[inherit] flex-col justify-start pb-6 pt-7 sm:pb-14 sm:pt-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="sm:hidden">
            <Eyebrow>Generative AI · Agents · Cloud</Eyebrow>
          </div>
          <div className="hidden sm:block">
            <Eyebrow>Generative AI · Agents · Data · Cloud</Eyebrow>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-4 max-w-4xl text-[1.85rem] font-semibold leading-[1.08] sm:mt-7 sm:text-5xl lg:text-6xl xl:text-7xl"
        >
          Production AI,
          <span className="mt-1 block text-spectrum animate-spectrum">built to last.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-3 max-w-xl text-sm leading-relaxed text-white/82 sm:mt-6 sm:text-lg sm:text-white/75"
        >
          SpectraX AI designs, builds and scales generative AI, copilots, agents and the data platforms behind them —
          with the talent and training to keep every system running.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-5 flex flex-col gap-2.5 sm:mt-9 sm:flex-row sm:gap-3"
        >
          <Button to="/contact" className="w-full px-5 py-2.5 sm:w-auto sm:px-6 sm:py-3">Start a project</Button>
          <Button
            to="/services/it-solutions"
            variant="secondary"
            className="w-full border-white/25 bg-white/10 px-5 py-2.5 sm:w-auto sm:border-white/15 sm:bg-white/[0.03] sm:px-6 sm:py-3"
          >
            Explore AI solutions
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-white/10 bg-ink-950/35 px-3 py-3 backdrop-blur-sm sm:mt-12 sm:flex sm:flex-wrap sm:gap-x-10 sm:gap-y-4 sm:rounded-none sm:border-0 sm:border-t sm:border-white/10 sm:bg-transparent sm:px-0 sm:pt-6 sm:backdrop-blur-none"
        >
          {facts.map((f) => (
            <div key={f.label} className="min-w-0">
              <p className="font-display text-base font-semibold text-white sm:text-2xl">{f.value}</p>
              <p className="mt-0.5 text-[0.62rem] uppercase leading-snug tracking-wider text-white/60 sm:hidden">{f.short}</p>
              <p className="mt-0.5 hidden text-xs uppercase tracking-widest text-white/45 sm:block">{f.label}</p>
            </div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
