import { useReducedMotion } from 'framer-motion';
import { motion } from 'framer-motion';
import { Button, Container, Eyebrow } from '../ui';
import heroPoster from '../../assets/images/hero-home-poster.webp';
import heroVideo from '../../assets/videos/home-hero.mp4';

const facts = [
  { label: 'Service lines', value: '5' },
  { label: 'Pilot to production', value: 'Weeks' },
  { label: 'LLM & cloud', value: 'Agnostic' },
];

function HeroMedia() {
  const reduce = useReducedMotion();

  if (reduce) {
    return <img src={heroPoster} alt="" className="absolute inset-0 h-full w-full object-cover" />;
  }

  return (
    <video
      className="absolute inset-0 h-full w-full object-cover"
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
    <section className="hero-surface relative mx-3 mt-2 flex min-h-[calc(100svh-7.25rem)] items-end overflow-hidden rounded-[1.75rem] sm:mx-5 lg:items-center">
      <HeroMedia />
      <div className="absolute inset-0 bg-gradient-to-r from-ink-950/70 via-ink-950/34 to-ink-950/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/68 via-ink-950/8 to-ink-950/16" />
      <div className="absolute inset-0 bg-grid opacity-20 [mask-image:radial-gradient(ellipse_at_30%_50%,black,transparent_70%)]" />

      <Container className="relative z-10 pb-16 pt-16 lg:py-24">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Eyebrow>Generative AI · Agents · Data · Cloud</Eyebrow>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 max-w-4xl text-[2.4rem] font-semibold leading-[1.04] sm:text-6xl xl:text-7xl"
        >
          Production AI,
          <span className="mt-1 block text-spectrum animate-spectrum">built to last.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
        >
          SpectraX AI designs, builds and scales generative AI, copilots, agents and the data platforms behind them —
          with the talent and training to keep every system running.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <Button to="/contact">Start a project</Button>
          <Button to="/services/it-solutions" variant="secondary">
            Explore AI solutions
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
      </Container>
    </section>
  );
}
