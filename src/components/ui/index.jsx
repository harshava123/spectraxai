import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { site } from '../../config/site';

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = '' }) {
  return (
    <span
      className={`inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-white/70 sm:text-xs sm:tracking-[0.18em] ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-spectrum" />
      {children}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, text, align = 'left', className = '' }) {
  const centered = align === 'center';
  return (
    <Reveal className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="mt-5 text-[1.7rem] font-semibold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {text && <p className="mt-4 text-base leading-relaxed text-white/60 sm:mt-5 sm:text-lg">{text}</p>}
    </Reveal>
  );
}

const buttonStyles = {
  primary:
    'bg-spectra-blue text-snow hover:bg-spectra-blue/90 shadow-[0_0_40px_-8px_rgba(1,102,244,0.65)] light:shadow-[0_8px_30px_-8px_rgba(1,102,244,0.45)]',
  secondary: 'border border-white/15 bg-white/[0.03] text-white hover:border-white/30 hover:bg-white/[0.06]',
};

export function Button({ to, href, variant = 'primary', arrow = true, className = '', children, ...props }) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 ${buttonStyles[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  );
  if (to) return <Link to={to} className={classes}>{content}</Link>;
  if (href) return <a href={href} className={classes}>{content}</a>;
  return <button className={classes} {...props}>{content}</button>;
}

export function Reveal({ children, delay = 0, className = '', as = 'div' }) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </Component>
  );
}

export function PageHero({ eyebrow, title, highlight, text, image, children }) {
  return (
    <section className="hero-surface relative mx-3 mt-2 min-h-[52vh] overflow-hidden rounded-[1.35rem] pt-12 pb-12 sm:mx-5 sm:min-h-[60vh] sm:rounded-[1.75rem] sm:pt-20 sm:pb-20">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/58 via-ink-950/28 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-ink-950/12" />
        </>
      )}
      <div className="absolute inset-0 bg-grid opacity-25 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <Container className="relative">
        <Reveal className="max-w-4xl">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-5 text-[2.05rem] font-semibold leading-[1.08] sm:mt-6 sm:text-5xl lg:text-6xl xl:text-7xl">
            {title} {highlight && <span className="text-spectrum animate-spectrum">{highlight}</span>}
          </h1>
          {text && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:mt-6 sm:text-lg">{text}</p>}
          {children && <div className="mt-8 sm:mt-10">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}

export function DetailHero({ backTo, backLabel, eyebrow, title, text, image, actions, visual }) {
  return (
    <section className="hero-surface relative mx-3 mt-2 min-h-[52vh] overflow-hidden rounded-[1.35rem] pt-12 pb-12 sm:mx-5 sm:rounded-[1.75rem] sm:pt-20 sm:pb-16">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/58 via-ink-950/28 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/55 via-transparent to-ink-950/12" />
        </>
      )}
      <div className="absolute inset-0 bg-grid opacity-25 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <Container className="relative grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <Reveal>
          {backTo && (
            <Link to={backTo} className="text-sm text-white/50 hover:text-white">
              ← {backLabel}
            </Link>
          )}
          <div className="mt-6">
            <Eyebrow>{eyebrow}</Eyebrow>
          </div>
          <h1 className="mt-5 text-[2.05rem] font-semibold leading-[1.08] sm:mt-6 sm:text-5xl lg:text-6xl">{title}</h1>
          {text && <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:mt-6 sm:text-lg">{text}</p>}
          {actions && <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row">{actions}</div>}
        </Reveal>
        {visual && (
          <Reveal delay={0.15} className="relative hidden md:block">
            {visual}
          </Reveal>
        )}
      </Container>
    </section>
  );
}

export function CTABand({
  title = 'Ready to see your data in full spectrum?',
  text = 'Tell us what you are building. We will come back with a plan, a team and a pilot you can launch in weeks.',
}) {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[1.5rem] border border-white/10 px-5 py-12 text-center sm:rounded-[2rem] sm:px-12 sm:py-16 lg:px-16 lg:py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-spectra-blue/35 via-ink-900 to-spectra-cyan/20" />
          <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-[1.7rem] font-semibold sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-4 text-base text-white/65 sm:mt-5 sm:text-lg">{text}</p>
            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center">
              <Button to="/contact" className="w-full sm:w-auto">Start a project</Button>
              <Button href={`mailto:${site.email}`} variant="secondary" arrow={false} className="w-full break-all sm:w-auto">
                {site.email}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
