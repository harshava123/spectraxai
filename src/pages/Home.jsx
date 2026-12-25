import { Link } from 'react-router-dom';
import { ArrowUpRight, Gauge, Puzzle, Rocket, ShieldCheck, Users } from 'lucide-react';
import { Button, Container, CTABand } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { services } from '../data/services';
import { industries } from '../data/industries';
import { caseStudies } from '../data/work';
import { aiMedia } from '../data/media';
import TopicCard from '../components/ui/TopicCard';
import Hero from '../components/home/Hero';
import {
  FallingBlock,
  FallingText,
  ParallaxMedia,
  ProcessJourney,
  ScrollGrow,
  ScrollSlide,
  SequentialCards,
} from '../components/home/HomeMotion';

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
    <section className="border-y border-white/10 bg-ink-900/50 py-6 sm:py-8">
      <ScrollSlide from="up">
        <p className="px-4 text-center text-[0.65rem] uppercase tracking-[0.18em] text-white/40 sm:text-xs sm:tracking-[0.25em]">Platforms and models we build with</p>
      </ScrollSlide>
      <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)] sm:mt-6">
        <div className="flex w-max animate-marquee gap-8 sm:gap-14">
          {[...platforms, ...platforms].map((p, i) => (
            <span key={i} className="whitespace-nowrap font-display text-base font-medium text-white/35 sm:text-xl">
              {p}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function CapabilityCard({ item }) {
  return (
    <article className="card group h-full overflow-hidden">
      <div className="relative h-44 overflow-hidden sm:h-52">
        <img
          src={item.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950/70 via-transparent to-transparent" />
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="text-xl font-semibold">{item.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-white/55">{item.text}</p>
      </div>
    </article>
  );
}

function AICapabilities() {
  return (
    <SequentialCards
      eyebrow="AI capabilities"
      title="From first prompt to production intelligence."
      text="We build the generative AI systems companies actually run: grounded copilots, autonomous agents and the evaluation layer that keeps them safe."
      items={aiCapabilities}
      renderItem={(item) => <CapabilityCard item={item} />}
    />
  );
}

function ServicesGrid() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-3xl">
            <FallingBlock from={-24}>
              <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-white/70 sm:text-xs sm:tracking-[0.18em]">
                <span className="h-1.5 w-1.5 rounded-full bg-spectrum" />
                What we do
              </span>
            </FallingBlock>
            <FallingText
              text="Five service lines. One team accountable for outcomes."
              className="mt-5 text-[1.7rem] font-semibold leading-tight sm:text-4xl lg:text-5xl"
            />
            <FallingBlock delay={0.08} from={-28}>
              <p className="mt-4 text-base leading-relaxed text-white/60 sm:mt-5 sm:text-lg">
                Pick a single capability or combine them. Either way you get one squad, one plan and one owner.
              </p>
            </FallingBlock>
          </div>
          <FallingBlock delay={0.12} from={-20}>
            <Button to="/services" variant="secondary">
              All services
            </Button>
          </FallingBlock>
        </div>

        <div className="mt-10 grid gap-5 sm:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <FallingBlock key={s.slug} delay={0.04 * (i % 3)} from={-56}>
              <Link
                to={`/services/${s.slug}`}
                className="card group relative flex h-full flex-col overflow-hidden transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
              >
                <div className="relative h-44 overflow-hidden sm:h-52">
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
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">{s.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-white">
                    Learn more
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            </FallingBlock>
          ))}
          <FallingBlock delay={0.12} from={-56}>
            <Link
              to="/contact"
              className="group relative flex h-full min-h-64 flex-col justify-end overflow-hidden rounded-[1.25rem] border border-white/10 p-5 sm:min-h-72 sm:p-6"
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
          </FallingBlock>
        </div>
      </Container>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
      <div className="absolute right-0 top-1/3 h-64 w-64 rounded-full bg-spectra-blue/15 blur-[120px] sm:h-96 sm:w-96" />
      <Container className="relative grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <ScrollSlide from="left" className="relative pb-4 sm:pb-8">
          <div className="absolute -inset-3 rounded-[2rem] bg-spectrum opacity-20 blur-2xl sm:-inset-4" />
          <ParallaxMedia
            src={aiMedia.team}
            alt="SpectraX AI engineers reviewing a model"
            className="relative aspect-[4/3] w-full rounded-[1.25rem] border border-white/10 sm:rounded-[1.5rem]"
          />
          <div className="card relative mt-4 max-w-none bg-ink-900/90 p-4 backdrop-blur sm:absolute sm:-bottom-4 sm:right-3 sm:mt-0 sm:max-w-xs sm:p-5 lg:-right-6">
            <div className="flex items-center gap-3">
              <Gauge className="h-5 w-5 text-spectra-cyan" />
              <p className="text-sm font-semibold text-white">Measured, not guessed</p>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-white/55">Every AI system ships with an evaluation suite and live quality metrics.</p>
          </div>
        </ScrollSlide>
        <div>
          <ScrollSlide from="right">
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-white/70 sm:text-xs sm:tracking-[0.18em]">
              <span className="h-1.5 w-1.5 rounded-full bg-spectrum" />
              Why SpectraX AI
            </span>
            <h2 className="mt-5 text-[1.7rem] font-semibold leading-tight sm:text-4xl lg:text-5xl">AI that survives contact with the real world.</h2>
            <p className="mt-4 text-base leading-relaxed text-white/60 sm:mt-5 sm:text-lg">
              We are engineers first. That means fewer decks, more working software — and systems your team can trust and own.
            </p>
          </ScrollSlide>
          <div className="mt-8 grid gap-6 sm:mt-12 sm:grid-cols-2 sm:gap-8">
            {pillars.map((p, i) => (
              <ScrollSlide key={p.title} from={i % 2 === 0 ? 'right' : 'up'}>
                <p.icon className="h-6 w-6 text-spectra-blue" />
                <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{p.text}</p>
              </ScrollSlide>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function Process() {
  return (
    <ProcessJourney
      eyebrow="How we work"
      title="From idea to impact in four moves."
      text="A clear, time-boxed path that de-risks AI investment at every step."
      steps={steps}
    />
  );
}

function IndustriesStrip() {
  return (
    <section className="py-16 sm:py-20 lg:py-28">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
          <ScrollSlide from="left" className="max-w-3xl">
            <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-white/70 sm:text-xs sm:tracking-[0.18em]">
              <span className="h-1.5 w-1.5 rounded-full bg-spectrum" />
              Industries
            </span>
            <h2 className="mt-5 text-[1.7rem] font-semibold leading-tight sm:text-4xl lg:text-5xl">Built for regulated, high-stakes environments.</h2>
          </ScrollSlide>
          <ScrollSlide from="right">
            <Button to="/industries" variant="secondary">
              Explore industries
            </Button>
          </ScrollSlide>
        </div>
        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {industries.slice(0, 6).map((ind, i) => (
            <ScrollSlide key={ind.slug} from={i % 2 === 0 ? 'left' : 'right'}>
              <TopicCard to={`/industries/${ind.slug}`} icon={ind.icon} title={ind.name} text={ind.summary} />
            </ScrollSlide>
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
        <ScrollSlide from="up">
          <span className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.14em] text-white/70 sm:text-xs sm:tracking-[0.18em]">
            <span className="h-1.5 w-1.5 rounded-full bg-spectrum" />
            Client success
          </span>
          <h2 className="mt-5 text-[1.7rem] font-semibold leading-tight sm:text-4xl lg:text-5xl">What production AI looks like in practice.</h2>
        </ScrollSlide>
        <div className="mt-10 grid gap-8 sm:mt-14 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {caseStudies.map((c) => (
            <ScrollGrow key={c.slug}>
              <Link to={`/industries/${c.industrySlug}`} className="group block">
                <ParallaxMedia
                  src={c.image}
                  className="aspect-[4/3] rounded-[1.25rem] border border-white/10"
                />
                <p className="mt-5 text-xs uppercase tracking-widest text-spectra-cyan">{c.sector}</p>
                <h3 className="mt-2 text-lg font-semibold group-hover:underline group-hover:decoration-white/30 group-hover:underline-offset-4 sm:text-xl">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{c.summary}</p>
              </Link>
            </ScrollGrow>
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
