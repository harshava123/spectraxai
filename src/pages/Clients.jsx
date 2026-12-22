import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Check } from 'lucide-react';
import { Container, CTABand, PageHero, Reveal } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { caseStudies } from '../data/work';
import aurora from '../assets/images/aurora.webp';

export default function Clients() {
  usePageTitle('Clients');
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [hash]);

  return (
    <>
      <PageHero
        eyebrow="Clients"
        title="Real problems."
        highlight="Production AI."
        text="How we help clients across industries — from generative AI assistants to real-time ML platforms and the teams that run them."
        image={aurora}
      />

      <section className="pb-12">
        <Container className="space-y-24">
          {caseStudies.map((c, i) => (
            <article key={c.slug} id={c.slug} className="grid scroll-mt-28 items-center gap-12 lg:grid-cols-2">
              <Reveal className={i % 2 ? 'lg:order-2' : ''}>
                <img src={c.image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-[1.5rem] border border-white/10 object-cover" />
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-xs uppercase tracking-widest text-spectra-cyan">{c.sector}</p>
                <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">{c.title}</h2>
                <p className="mt-4 text-lg leading-relaxed text-white/65">{c.summary}</p>
                <dl className="mt-8 space-y-5 text-sm">
                  <div>
                    <dt className="font-semibold text-white">The challenge</dt>
                    <dd className="mt-1 leading-relaxed text-white/55">{c.challenge}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-white">Our approach</dt>
                    <dd className="mt-1 leading-relaxed text-white/55">{c.approach}</dd>
                  </div>
                </dl>
                <ul className="mt-8 grid gap-2 sm:grid-cols-3">
                  {c.outcomes.map((o) => (
                    <li key={o} className="card flex gap-2 p-4 text-sm text-white/80">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-spectra-green" />
                      {o}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap gap-2">
                  {c.stack.map((t) => (
                    <span key={t} className="rounded-full bg-white/[0.05] px-3 py-1 text-xs text-white/55">
                      {t}
                    </span>
                  ))}
                </div>
              </Reveal>
            </article>
          ))}
        </Container>
      </section>

      <CTABand title="Your project could be next." />
    </>
  );
}
