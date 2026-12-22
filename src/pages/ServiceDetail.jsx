import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { Button, Container, CTABand, Eyebrow, Reveal, SectionHeading } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { getService, legacyServiceSlugs, services } from '../data/services';

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = getService(slug);
  usePageTitle(service?.title);

  if (!service) {
    const target = legacyServiceSlugs[slug];
    return <Navigate to={target ? `/services/${target}` : '/services'} replace />;
  }

  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden pt-36 pb-20 sm:pt-44">
        <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className={`absolute -top-40 left-1/4 h-80 w-[50rem] rounded-full bg-gradient-to-r ${service.accent} opacity-20 blur-[120px]`} />
        <Container className="relative grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <Link to="/services" className="text-sm text-white/50 hover:text-white">
              ← All services
            </Link>
            <div className="mt-6">
              <Eyebrow>{service.short}</Eyebrow>
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-[1.05] sm:text-6xl">{service.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-white/65">{service.summary}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button to="/contact">Talk to an expert</Button>
              <Button to="/clients" variant="secondary">
                See client stories
              </Button>
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <div className={`absolute -inset-4 rounded-[2rem] bg-gradient-to-br ${service.accent} opacity-25 blur-2xl`} />
            <img src={service.image} alt="" className="relative aspect-[4/3] w-full rounded-[1.5rem] border border-white/10 object-cover" />
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container className="grid gap-16 lg:grid-cols-[1fr_1.3fr]">
          <SectionHeading eyebrow="Overview" title="Why it matters" text={service.intro} />
          <div>
            <h3 className="text-sm uppercase tracking-widest text-white/45">Capabilities</h3>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {service.capabilities.map((c, i) => (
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
          <SectionHeading eyebrow="What you get" title="Deliverables" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {service.deliverables.map((d, i) => (
              <Reveal key={d} delay={i * 0.06}>
                <span className="font-display text-4xl font-semibold text-spectrum">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-3 text-base leading-relaxed text-white/80">{d}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-24">
        <Container>
          <SectionHeading eyebrow="Explore more" title="Related services" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {related.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="card group p-6 transition-colors hover:border-white/20">
                <s.icon className="h-6 w-6 text-white/80" />
                <h3 className="mt-5 flex items-center justify-between text-lg font-semibold">
                  {s.title}
                  <ArrowUpRight className="h-4 w-4 text-white/40 transition-colors group-hover:text-white" />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{s.summary}</p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
