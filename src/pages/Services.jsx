import { Check } from 'lucide-react';
import { Button, Container, CTABand, PageHero, Reveal, SectionHeading } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { services } from '../data/services';
import { pageHeroes } from '../data/media';

const models = [
  {
    name: 'Pilot Sprint',
    duration: '4–6 weeks',
    text: 'Prove value fast. A fixed-scope pilot on your data with success metrics agreed up front.',
    points: ['Discovery workshop', 'Working prototype', 'Evaluation report', 'Go / no-go roadmap'],
  },
  {
    name: 'Delivery Pod',
    duration: '3+ months',
    text: 'A dedicated cross-functional squad that builds and runs your AI product end to end.',
    points: ['Product + engineering lead', 'AI, data & cloud engineers', 'Fortnightly demos', 'Outcome-based milestones'],
    featured: true,
  },
  {
    name: 'Team Extension',
    duration: 'Flexible',
    text: 'Vetted specialists who slot into your team, plus Academy training to upskill your people.',
    points: ['Contract or permanent', 'Screened by engineers', 'Fast onboarding', 'Upskilling programmes'],
  },
];

export default function Services() {
  usePageTitle('Services');
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything you need to take AI"
        highlight="from idea to impact."
        text="Strategy, engineering and talent under one roof — so nothing gets lost between the plan and production."
        image={pageHeroes.services}
      />

      <section className="pb-12">
        <Container className="space-y-6">
          {services.map((s, i) => (
            <Reveal key={s.slug}>
              <article className="card grid overflow-hidden lg:grid-cols-2">
                <div className={`relative min-h-48 sm:min-h-64 ${i % 2 ? 'lg:order-2' : ''}`}>
                  <img src={s.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${s.accent} opacity-10 mix-blend-screen`} />
                </div>
                <div className="p-5 sm:p-8 lg:p-12">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${s.accent}`}>
                    <s.icon className="h-5 w-5 text-snow" />
                  </span>
                  <h2 className="mt-5 text-2xl font-semibold sm:mt-6 sm:text-3xl">{s.title}</h2>
                  <p className="mt-4 leading-relaxed text-white/60">{s.summary}</p>
                  <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                    {s.capabilities.slice(0, 4).map((c) => (
                      <li key={c} className="flex gap-2 text-sm text-white/70">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-spectra-cyan" />
                        {c}
                      </li>
                    ))}
                  </ul>
                  <Button to={`/services/${s.slug}`} variant="secondary" className="mt-8 w-full sm:mt-10 sm:w-auto">
                    Explore {s.short}
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Engagement models"
            title="Work with us the way that suits you."
            text="Start small and expand, or bring us in for the long run. Every model comes with senior oversight and transparent reporting."
          />
          <div className="mt-10 grid gap-6 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
            {models.map((m, i) => (
              <Reveal key={m.name} delay={i * 0.08}>
                <div className={`h-full rounded-[1.25rem] p-px ${m.featured ? 'bg-spectrum' : 'bg-white/10'}`}>
                  <div className="flex h-full flex-col rounded-[calc(1.25rem-1px)] bg-ink-900 p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-semibold sm:text-2xl">{m.name}</h3>
                      {m.featured && <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white">Most popular</span>}
                    </div>
                    <p className="mt-1 text-sm text-spectra-cyan">{m.duration}</p>
                    <p className="mt-4 text-sm leading-relaxed text-white/60">{m.text}</p>
                    <ul className="mt-8 space-y-3">
                      {m.points.map((p) => (
                        <li key={p} className="flex gap-2 text-sm text-white/75">
                          <Check className="h-4 w-4 shrink-0 text-spectra-blue" />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTABand />
    </>
  );
}
