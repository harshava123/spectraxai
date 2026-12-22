import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { site } from '../../config/site';

export function Container({ className = '', children }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/70 ${className}`}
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
      <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">{text}</p>}
    </Reveal>
  );
}

const buttonStyles = {
  primary:
    'bg-white text-ink-950 hover:bg-white/90 shadow-[0_0_40px_-8px_rgba(139,92,246,0.6)] light:shadow-[0_8px_30px_-8px_rgba(124,58,237,0.45)]',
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
    <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44 sm:pb-28">
      {image && (
        <>
          <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-950/70 via-ink-950/80 to-ink-950" />
        </>
      )}
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="absolute -top-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-spectra-violet/20 blur-[120px]" />
      <Container className="relative">
        <Reveal className="max-w-4xl">
          {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
          <h1 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
            {title} {highlight && <span className="text-spectrum animate-spectrum">{highlight}</span>}
          </h1>
          {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{text}</p>}
          {children && <div className="mt-10">{children}</div>}
        </Reveal>
      </Container>
    </section>
  );
}

export function CTABand({
  title = 'Ready to see your data in full spectrum?',
  text = 'Tell us what you are building. We will come back with a plan, a team and a pilot you can launch in weeks.',
}) {
  return (
    <section className="py-24">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-16 text-center sm:px-16 sm:py-20">
          <div className="absolute inset-0 bg-gradient-to-br from-spectra-violet/30 via-ink-900 to-spectra-cyan/20" />
          <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-semibold sm:text-5xl">{title}</h2>
            <p className="mt-5 text-lg text-white/65">{text}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button to="/contact">Start a project</Button>
              <Button href={`mailto:${site.email}`} variant="secondary" arrow={false}>
                {site.email}
              </Button>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
