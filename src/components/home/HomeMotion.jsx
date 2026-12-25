import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';

const springSoft = { stiffness: 90, damping: 26, mass: 0.7 };
const springLetter = { stiffness: 140, damping: 18, mass: 0.55 };

function readBreakpoint() {
  if (typeof window === 'undefined') return 'lg';
  const width = window.innerWidth;
  return width < 768 ? 'sm' : width < 1024 ? 'md' : 'lg';
}

export function useBreakpoint() {
  const [bp, setBp] = useState(readBreakpoint);

  useEffect(() => {
    const update = () => setBp(readBreakpoint());
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return bp;
}

function FallLetter({ char, progress, index, total }) {
  const start = (index / Math.max(total, 1)) * 0.72;
  const end = Math.min(1, start + 0.28);
  const y = useSpring(useTransform(progress, [start, end], [-52, 0]), springLetter);
  const opacity = useTransform(progress, [start, end], [0, 1]);
  const rotate = useSpring(useTransform(progress, [start, end], [-10, 0]), springLetter);

  return (
    <motion.span aria-hidden="true" className="inline-block" style={{ y, opacity, rotate }}>
      {char}
    </motion.span>
  );
}

export function FallingText({ text, as: Tag = 'h2', className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.92', 'start 0.38'],
  });
  const words = text.split(' ');
  const letters = words.flatMap((word) => word.split(''));

  if (reduce) {
    return <Tag className={className}>{text}</Tag>;
  }

  let letterIndex = 0;

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {words.map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="inline-block whitespace-nowrap">
          {word.split('').map((char) => {
            const index = letterIndex;
            letterIndex += 1;
            return <FallLetter key={`${char}-${index}`} char={char} progress={scrollYProgress} index={index} total={letters.length} />;
          })}
          {wordIndex < words.length - 1 ? <span aria-hidden="true">&nbsp;</span> : null}
        </span>
      ))}
    </Tag>
  );
}

export function FallingBlock({ children, className = '', delay = 0, from = -36 }) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: from, rotate: from < 0 ? -1.5 : 1.5 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ type: 'spring', stiffness: 110, damping: 16, delay }}
    >
      {children}
    </motion.div>
  );
}

export function SequentialCards({ eyebrow, title, text, items, renderItem }) {
  const reduce = useReducedMotion();
  const bp = useBreakpoint();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, springSoft);
  const count = items.length;
  const activeValue = useTransform(smooth, (value) => Math.min(count - 1, Math.max(0, Math.floor(value * count))));
  const [active, setActive] = useState(0);

  useMotionValueEvent(activeValue, 'change', (value) => setActive(value));

  if (reduce) {
    return (
      <section className="py-16 sm:py-20 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.18em] text-white/50">{eyebrow}</p>
          <h2 className="mt-5 max-w-3xl text-[1.7rem] font-semibold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
          {text && <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/60 sm:text-lg">{text}</p>}
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{items.map((item, i) => renderItem(item, i))}</div>
        </div>
      </section>
    );
  }

  const mobile = bp === 'sm';
  const columns = bp === 'lg' ? 3 : bp === 'md' ? 2 : 1;

  return (
    <section ref={ref} className="relative" style={{ height: mobile ? `${count * 88}vh` : '210vh' }}>
      <div className="home-sticky-stage sticky flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs uppercase tracking-[0.18em] text-white/50">{eyebrow}</p>
          <h2 className="mt-4 max-w-3xl text-[1.7rem] font-semibold leading-tight sm:mt-5 sm:text-4xl lg:text-5xl">{title}</h2>
          {text && <p className="mt-3 max-w-3xl text-sm leading-relaxed text-white/60 sm:mt-4 sm:text-base lg:text-lg">{text}</p>}

          <div className="mt-6 flex items-center gap-2 sm:mt-8">
            {items.map((item, i) => (
              <span
                key={item.title}
                className={`h-1.5 rounded-full transition-all duration-500 ${i <= active ? 'w-8 bg-spectra-blue' : 'w-3 bg-white/15'}`}
              />
            ))}
            <span className="ml-2 text-xs uppercase tracking-widest text-white/40">
              {String(active + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          {mobile ? (
            <div className="relative mt-6 min-h-[22rem]">
              {items.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="absolute inset-x-0 top-0"
                  initial={false}
                  animate={
                    i === active
                      ? { opacity: 1, y: 0, scale: 1 }
                      : i < active
                        ? { opacity: 0, y: -28, scale: 0.98 }
                        : { opacity: 0, y: 36, scale: 0.98 }
                  }
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                  style={{ pointerEvents: i === active ? 'auto' : 'none' }}
                >
                  {renderItem(item, i)}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className={`mt-8 grid gap-5 ${columns === 3 ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}>
              {items.map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={false}
                  animate={i <= active ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0.18, y: 28, scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                >
                  {renderItem(item, i)}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function ProcessJourney({ eyebrow, title, text, steps }) {
  const reduce = useReducedMotion();
  const bp = useBreakpoint();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, springSoft);
  const travel = useTransform(smooth, [0, 1], ['0%', '100%']);
  const activeValue = useTransform(smooth, (value) => Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length))));
  const [active, setActive] = useState(0);

  useMotionValueEvent(activeValue, 'change', (value) => setActive(value));

  if (reduce) {
    return (
      <section className="border-y border-white/10 bg-ink-900/40 py-16 sm:py-20 lg:py-28">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.18em] text-white/50">{eyebrow}</p>
            <h2 className="mt-5 text-[1.7rem] font-semibold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-white/60 sm:text-lg">{text}</p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <div key={step.title}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-ink-950 font-display text-lg font-semibold text-white">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="mt-6 text-xs uppercase tracking-widest text-white/40">{step.time}</p>
                <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const vertical = bp !== 'lg';

  return (
    <section ref={ref} className="relative border-y border-white/10 bg-ink-900/40" style={{ height: vertical ? '280vh' : '260vh' }}>
      <div className="home-sticky-stage sticky flex items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs uppercase tracking-[0.18em] text-white/50">{eyebrow}</p>
            <h2 className="mt-4 text-[1.7rem] font-semibold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-base lg:text-lg">{text}</p>
          </div>

          {vertical ? (
            <div className="relative mt-8 pl-10">
              <div className="absolute bottom-2 left-[1.15rem] top-2 w-px bg-white/10" />
              <motion.div className="absolute left-[1.15rem] top-2 w-px origin-top bg-gradient-to-b from-spectra-blue to-spectra-cyan" style={{ height: travel }} />
              <motion.div
                className="absolute left-[0.72rem] z-10 h-3.5 w-3.5 rounded-full bg-spectra-cyan shadow-[0_0_18px_rgba(77,163,255,0.9)]"
                style={{ top: travel }}
              />
              <div className="space-y-3">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.title}
                    animate={i === active ? { opacity: 1, x: 0 } : { opacity: i < active ? 0.55 : 0.28, x: 0 }}
                    transition={{ duration: 0.35 }}
                    className={`rounded-2xl border px-4 py-3 ${i === active ? 'border-spectra-blue/40 bg-white/[0.04]' : 'border-white/8 bg-transparent'}`}
                  >
                    <p className="text-[0.65rem] uppercase tracking-widest text-spectra-cyan">{step.time}</p>
                    <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
                    {i === active && <p className="mt-2 text-sm leading-relaxed text-white/55">{step.text}</p>}
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-14">
              <div className="relative mx-6 h-12">
                <div className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-white/10" />
                <motion.div
                  className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-spectra-blue to-spectra-cyan"
                  style={{ width: travel }}
                />
                <div className="absolute inset-0 flex items-center justify-between">
                  {steps.map((step, i) => (
                    <span
                      key={step.title}
                      className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border font-display text-sm font-semibold transition-colors duration-500 ${
                        i <= active ? 'border-spectra-blue bg-spectra-blue text-white' : 'border-white/15 bg-ink-950 text-white/50'
                      }`}
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  ))}
                </div>
                <motion.div
                  className="absolute top-1/2 z-20 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-[0_0_22px_rgba(77,163,255,0.95)]"
                  style={{ left: travel }}
                />
              </div>

              <div className="mt-10 grid grid-cols-4 gap-6">
                {steps.map((step, i) => (
                  <motion.div
                    key={step.title}
                    animate={i === active ? { opacity: 1, y: 0 } : { opacity: i < active ? 0.5 : 0.28, y: 8 }}
                    transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                  >
                    <p className="text-xs uppercase tracking-widest text-white/40">{step.time}</p>
                    <h3 className="mt-2 text-2xl font-semibold">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/55">{step.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function ScrollSlide({ children, className = '', from = 'left' }) {
  const reduce = useReducedMotion();
  const x = from === 'left' ? -48 : from === 'right' ? 48 : 0;
  const y = from === 'up' ? 40 : 0;

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ type: 'spring', stiffness: 100, damping: 18 }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxMedia({ src, alt = '', className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useSpring(useTransform(scrollYProgress, [0, 1], ['-8%', '8%']), springSoft);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1.04, 1.12]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {reduce ? (
        <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <motion.img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover" style={{ y, scale }} />
      )}
    </div>
  );
}

export function ScrollGrow({ children, className = '' }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'start 0.45'],
  });
  const scale = useSpring(useTransform(scrollYProgress, [0, 1], [0.92, 1]), springSoft);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.35, 1]);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div ref={ref} className={className} style={{ scale, opacity }}>
      {children}
    </motion.div>
  );
}
