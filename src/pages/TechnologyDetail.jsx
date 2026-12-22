import { Link, Navigate, useParams } from 'react-router-dom';
import { Check, GraduationCap, Layers, Users } from 'lucide-react';
import { Button, Container, CTABand, Eyebrow, Reveal, SectionHeading } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { getTechnology, technologies } from '../data/technologies';
import { industries } from '../data/industries';

const ways = [
  { icon: Layers, title: 'Build it', text: 'Our engineers design and deliver your solution end to end.', to: '/services/it-solutions' },
  { icon: Users, title: 'Staff it', text: 'Add vetted specialists to your team on contract or permanent terms.', to: '/services/staffing' },
  { icon: GraduationCap, title: 'Learn it', text: 'Hands-on SpectraX Academy courses with mentoring and placement support.', to: '/services/training' },
];

export default function TechnologyDetail() {
  const { slug } = useParams();
  const tech = getTechnology(slug);
  usePageTitle(tech?.name);

  if (!tech) return <Navigate to="/technologies" replace />;

  const relatedIndustries = industries.filter((i) => i.technologies.includes(tech.slug));
  const others = technologies.filter((t) => t.slug !== tech.slug);

  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="absolute -top-40 right-1/4 h-80 w-[50rem] rounded-full bg-spectra-cyan/15 blur-[120px]" />
        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.3fr_1fr]">
          <Reveal>
            <Link to="/technologies" className="text-sm text-white/50 hover:text-white">
              ← All technologies
            </Link>
            <div className="mt-6">
              <Eyebrow>Technologies</Eyebrow>
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-6xl">{tech.name}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/65">{tech.summary}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button to="/contact">Start a project</Button>
              <Button to="/services/training" variant="secondary">
                Explore training
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative mx-auto hidden aspect-square w-full max-w-sm lg:block">
            <div className="absolute inset-0 animate-spectrum rounded-full bg-spectrum opacity-30 blur-3xl" />
            <div className="absolute inset-10 rounded-full border border-white/10" />
            <div className="absolute inset-20 rounded-full border border-white/10" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-32 w-32 items-center justify-center rounded-[2rem] border border-white/15 bg-ink-900/80 backdrop-blur">
                <tech.icon className="h-14 w-14 text-white" strokeWidth={1.25} />
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16">
        <Container className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading eyebrow="Overview" title="What we deliver" text={tech.intro} />
            <Reveal className="mt-10">
              <h3 className="text-sm uppercase tracking-widest text-white/45">Tools & platforms</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {tech.tools.map((t) => (
                  <span key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-white/75">
                    {t}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
          <div>
            <h3 className="text-sm uppercase tracking-widest text-white/45">Capabilities</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {tech.capabilities.map((c, i) => (
                <Reveal key={c} delay={(i % 2) * 0.06} className="card flex gap-3 p-5">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-spectra-cyan" />
                  <span className="text-sm leading-relaxed text-white/80">{c}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-white/10 bg-ink-900/40 py-20">
        <Container>
          <SectionHeading eyebrow="Work with us" title={`Three ways to put ${tech.short} to work`} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {ways.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.06}>
                <Link to={w.to} className="card group block h-full p-7 transition-colors hover:border-white/20">
                  <w.icon className="h-6 w-6 text-spectra-violet" />
                  <h3 className="mt-5 text-xl font-semibold">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">{w.text}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          {relatedIndustries.length > 0 && (
            <>
              <h3 className="text-sm uppercase tracking-widest text-white/45">Industries using {tech.short}</h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {relatedIndustries.map((ind) => (
                  <Link
                    key={ind.slug}
                    to={`/industries/${ind.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/75 transition-colors hover:border-white/25 hover:text-white"
                  >
                    <ind.icon className="h-4 w-4 text-spectra-cyan" />
                    {ind.name}
                  </Link>
                ))}
              </div>
            </>
          )}

          <h3 className="mt-14 text-sm uppercase tracking-widest text-white/45">Other technologies</h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/technologies/${o.slug}`}
                className="rounded-full bg-white/[0.04] px-4 py-2 text-sm text-white/60 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                {o.short}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
