import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { Button, Container, CTABand, DetailHero, Reveal, SectionHeading } from '../components/ui';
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
      <DetailHero
        backTo="/services"
        backLabel="All services"
        eyebrow={service.short}
        title={service.title}
        text={service.summary}
        image={service.image}
        actions={
          <>
            <Button to="/contact">Talk to an expert</Button>
            <Button to="/clients" variant="secondary">
              See client stories
            </Button>
          </>
        }
        visual={
          <>
            <div className={`absolute -inset-4 rounded-[2rem] bg-gradient-to-br ${service.accent} opacity-25 blur-2xl`} />
            <img src={service.image} alt="" className="relative aspect-[4/3] w-full rounded-[1.5rem] border border-white/10 object-cover" />
          </>
        }
      />

      <section className="py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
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

      <section className="border-y border-white/10 bg-ink-900/40 py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow="What you get" title="Deliverables" />
          <div className="mt-10 grid gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
            {service.deliverables.map((d, i) => (
              <Reveal key={d} delay={i * 0.06}>
                <span className="font-display text-3xl font-semibold text-spectrum sm:text-4xl">{String(i + 1).padStart(2, '0')}</span>
                <p className="mt-3 text-base leading-relaxed text-white/80">{d}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading eyebrow="Explore more" title="Related services" />
          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 lg:grid-cols-3">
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
