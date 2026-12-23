import { Link } from 'react-router-dom';
import { ArrowUpRight, Gauge, Puzzle, Rocket, ShieldCheck, Users } from 'lucide-react';
import { Button, Container, CTABand, Reveal, SectionHeading } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { services } from '../data/services';
import { industries } from '../data/industries';
import { caseStudies } from '../data/work';
import { aiMedia } from '../data/media';
import TopicCard from '../components/ui/TopicCard';
import Hero from '../components/home/Hero';

const platforms = [
  'OpenAI', 'Anthropic', 'Google Gemini', 'Meta Llama', 'AWS', 'Microsoft Azure', 'Google Cloud',
  'Databricks', 'Snowflake', 'Kubernetes', 'PyTorch', 'LangChain', 'Hugging Face', 'dbt',
];

const pillars = [
  { icon: Rocket, title: 'Ship, then scale', text: 'Every engagement starts with a working AI pilot on real data — so decisions are based on evidence, not slides.' },
  { icon: ShieldCheck, title: 'Responsible by default', text: 'Evaluation, guardrails, privacy and audit trails are part of the build, not an afterthought.' },
  { icon: Puzzle, title: 'One team, full spectrum', text: 'Strategists, designers, data, AI and cloud engineers work as a single squad with one owner.' },
  { icon: Users, title: 'We leave you stronger', text: 'Documentation, handover and hands-on training mean your team can run what we build.' },
];

const steps = [
  { title: 'Discover', text: 'Workshops, data audit and value sizing to choose the right AI problem.', time: 'Week 1–2' },
  { title: 'Prototype', text: 'A working generative AI or ML pilot on your data with clear success metrics and evals.', time: 'Week 3–6' },
  { title: 'Build', text: 'Harden for production: security, integration, monitoring, guardrails and UX.', time: 'Week 7–14' },
  { title: 'Scale', text: 'Roll out, measure impact, optimise cost and transfer ownership.', time: 'Ongoing' },
];

const aiCapabilities = [
  {
    image: aiMedia.rag,
    title: 'Grounded copilots',
    text: 'Retrieval-augmented assistants that answer from your documents, policies and systems — with citations your teams can trust.',
  },
  {
    image: aiMedia.agents,
    title: 'AI agents',
    text: 'Tool-using agents that complete multi-step work across apps, with permissions, human review and full audit trails.',
  },
  {
    image: aiMedia.eval,
    title: 'Evaluation & guardrails',
    text: 'Quality suites, safety filters and live monitoring so every model stays accurate, secure and accountable after launch.',
  },
];

function PlatformMarquee() {
  return (
    <section className="border-y border-white/10 bg-ink-900/50 py-8">
      <p className="text-center text-xs uppercase tracking-[0.25em] text-white/40">Platforms and models we build with</p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <div className="flex w-max animate-marquee gap-14">
          {[...platforms, ...platforms].map((p, i) => (
            <span key={i} className="whitespace-nowrap font-display text-xl font-medium text-white/35">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function AICapabilities() {
  return (
    <section className="py-28">
      <Container>
        <SectionHeading
          eyebrow="AI capabilities"
          title="From first prompt to production intelligence."
          text="We build the generative AI systems companies actually run: grounded copilots, autonomous agents and the evaluation layer that keeps them safe."
        />
        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {aiCapabilities.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <article className="card group h-full overflow-hidden">
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function ServicesGrid() {
  return (
    <section className="py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title="Five service lines. One team accountable for outcomes."
            text="Pick a single capability or combine them. Either way you get one squad, one plan and one owner."
          />
          <Reveal>
            <Button to="/services" variant="secondary">
              All services
            </Button>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 0.08}>
              <Link
                to={`/services/${s.slug}`}
                className="card group relative flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={s.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/65 via-transparent to-transparent" />
                  <span className={`absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${s.accent}`}>
                    <s.icon className="h-5 w-5 text-snow" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">{s.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-white">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={0.16}>
            <Link
              to="/contact"
              className="group relative flex h-full min-h-72 flex-col justify-end overflow-hidden rounded-[1.25rem] border border-white/10 p-6"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-spectra-blue/45 via-ink-900 to-spectra-cyan/30 transition-opacity duration-500 group-hover:opacity-80" />
              <div className="absolute inset-0 bg-grid opacity-50" />
              <div className="relative">
                <h3 className="text-2xl font-semibold">Not sure where to start?</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">
                  Tell us your goal and we will recommend the right mix of consulting, talent and engineering.
                </p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-white">
                  Get Started
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-spectra-blue/15 blur-[120px]" />
      <Container className="relative grid items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="absolute -inset-4 rounded-[2rem] bg-spectrum opacity-20 blur-2xl" />
          <img src={aiMedia.team} alt="SpectraX AI engineers reviewing a model" loading="lazy" className="relative aspect-[4/3] w-full rounded-[1.5rem] border border-white/10 object-cover" />
          <div className="card absolute -bottom-6 -right-2 hidden max-w-xs bg-ink-900/90 p-5 backdrop-blur sm:block lg:-right-8">
            <div className="flex items-center gap-3">
              <Gauge className="h-5 w-5 text-spectra-cyan" />
              <p className="text-sm font-semibold text-white">Measured, not guessed</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/55">Every AI system ships with an evaluation suite and live quality metrics.</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            eyebrow="Why SpectraX AI"
            title="AI that survives contact with the real world."
            text="We are engineers first. That means fewer decks, more working software — and systems your team can trust and own."
          />
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <p.icon className="h-6 w-6 text-spectra-blue" />
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Process() {
  return (
    <section className="border-y border-white/10 bg-ink-900/40 py-28">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="How we work"
          title="From idea to impact in four moves."
          text="A clear, time-boxed path that de-risks AI investment at every step."
        />
        <div className="relative mt-20 grid gap-6 md:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-spectra-navy via-spectra-blue to-spectra-cyan opacity-70 md:block" />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1} className="relative">
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-ink-950 font-display text-lg font-semibold text-white">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="mt-6 text-xs uppercase tracking-widest text-white/40">{s.time}</p>
              <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function IndustriesStrip() {
  return (
    <section className="py-28">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Industries" title="Built for regulated, high-stakes environments." />
          <Reveal>
            <Button to="/industries" variant="secondary">
              Explore industries
            </Button>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.slice(0, 6).map((ind, i) => (
            <Reveal key={ind.slug} delay={(i % 3) * 0.06}>
              <TopicCard to={`/industries/${ind.slug}`} icon={ind.icon} title={ind.name} text={ind.summary} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function FeaturedWork() {
  return (
    <section className="pb-12">
      <Container>
        <SectionHeading eyebrow="Client success" title="What production AI looks like in practice." />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {caseStudies.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.08}>
              <Link to={`/industries/${c.industrySlug}`} className="group block">
                <div className="overflow-hidden rounded-[1.25rem] border border-white/10">
                  <img src={c.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <p className="mt-5 text-xs uppercase tracking-widest text-spectra-cyan">{c.sector}</p>
                <h3 className="mt-2 text-xl font-semibold group-hover:underline group-hover:decoration-white/30 group-hover:underline-offset-4">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{c.summary}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  usePageTitle();
  return (
    <>
      <Hero />
      <PlatformMarquee />
      <AICapabilities />
      <ServicesGrid />
      <WhyUs />
      <Process />
      <IndustriesStrip />
      <FeaturedWork />
      <CTABand />
    </>
  );
}
