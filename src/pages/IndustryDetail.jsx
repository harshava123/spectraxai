import { Link, Navigate, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowUpRight } from 'lucide-react';
import { Button, Container, CTABand, DetailHero, Reveal, SectionHeading } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { getIndustry, industries } from '../data/industries';
import { getTechnology } from '../data/technologies';

export default function IndustryDetail() {
  const { slug } = useParams();
  const industry = getIndustry(slug);
  usePageTitle(industry?.name);

  if (!industry) return <Navigate to="/industries" replace />;

  const techs = industry.technologies.map(getTechnology).filter(Boolean);
  const others = industries.filter((i) => i.slug !== industry.slug).slice(0, 6);

  return (
    <>
      <DetailHero
        backTo="/industries"
        backLabel="All industries"
        eyebrow="Industries"
        title={industry.name}
        text={industry.summary}
        image={industry.image}
        actions={
          <>
            <Button to="/contact">Talk to an industry expert</Button>
            <Button to="/clients" variant="secondary">
              See client stories
            </Button>
          </>
        }
        visual={
          <img src={industry.image} alt="" className="aspect-[4/3] w-full rounded-[1.5rem] border border-white/10 object-cover" />
        }
      />

      <section className="py-12 sm:py-16">
        <Container className="grid gap-8 lg:grid-cols-2 lg:gap-12">
          <SectionHeading eyebrow="Overview" title="The opportunity" text={industry.intro} />
          <Reveal className="card p-5 sm:p-8">
            <h3 className="text-sm uppercase tracking-widest text-white/45">Challenges we solve</h3>
            <ul className="mt-6 space-y-4">
              {industry.challenges.map((c) => (
                <li key={c} className="flex gap-3 text-white/80">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-spectra-amber" />
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-white/10 bg-ink-900/40 py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Solutions" title={`How we help in ${industry.short}`} />
          <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2">
            {industry.solutions.map((s, i) => (
              <Reveal key={s.title} delay={(i % 2) * 0.06} className="card p-7">
                <span className="font-display text-sm text-spectrum">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Technologies" title="What we build with" />
          <div className="mt-10 flex flex-wrap gap-3">
            {techs.map((t) => (
              <Link
                key={t.slug}
                to={`/technologies/${t.slug}`}
                className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-white/80 transition-colors hover:border-white/25 hover:text-white"
              >
                <t.icon className="h-4 w-4 text-spectra-cyan" />
                {t.name}
                <ArrowUpRight className="h-3.5 w-3.5 text-white/40 group-hover:text-white" />
              </Link>
            ))}
          </div>

          <h3 className="mt-12 text-sm uppercase tracking-widest text-white/45 sm:mt-20">Other industries</h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={`/industries/${o.slug}`}
                className="rounded-full bg-white/[0.04] px-4 py-2 text-sm text-white/60 transition-colors hover:bg-white/[0.08] hover:text-white"
              >
                {o.name}
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <CTABand title={`Let’s transform ${industry.short} together.`} />
    </>
  );
}
