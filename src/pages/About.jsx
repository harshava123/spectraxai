import { Eye, Target } from 'lucide-react';
import { Container, CTABand, PageHero, Reveal, SectionHeading } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { aiMedia, pageHeroes } from '../data/media';

const values = [
  { title: 'Curiosity', text: 'We ask better questions before we write a line of code.' },
  { title: 'Craft', text: 'Clean architecture, honest estimates and software that lasts.' },
  { title: 'Candour', text: 'We tell you what will not work as quickly as what will.' },
  { title: 'Responsibility', text: 'Fair, explainable and secure AI is non-negotiable.' },
  { title: 'Ownership', text: 'We act like it is our product, our data and our customers.' },
  { title: 'Growth', text: 'We learn in public and invest in every person on the team.' },
];

const principles = [
  ['Evidence over opinion', 'Pilots, evaluations and metrics decide what ships.'],
  ['Small teams, big leverage', 'Senior-led squads with clear ownership move faster.'],
  ['Open by default', 'Model-agnostic, cloud-agnostic, no lock-in to us or anyone else.'],
  ['Handover is a feature', 'We document, train and step back when you are ready.'],
];

export default function About() {
  usePageTitle('About');
  return (
    <>
      <PageHero
        eyebrow="About SpectraX AI"
        title="We turn ambitious AI ideas into"
        highlight="systems that ship."
        text="SpectraX AI brings strategists, designers, data scientists and engineers together to build generative AI, agents and platforms that are clear, useful and production-ready."
        image={pageHeroes.about}
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            eyebrow="Our story"
            title="Founded by builders who were tired of AI that never shipped."
            text="SpectraX AI brings strategists, designers, data scientists and cloud engineers into one team. We started with a simple belief: AI should earn its place in production by delivering measurable value — safely, transparently and fast. Today we help organisations of every size go from first idea to scaled, governed AI, and we grow the talent needed to keep it running."
          />
          <Reveal className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-spectrum opacity-20 blur-2xl" />
            <img src={aiMedia.team} alt="SpectraX AI team at work" className="relative aspect-[4/3] w-full rounded-[1.25rem] border border-white/10 object-cover sm:rounded-[1.5rem]" />
          </Reveal>
        </Container>
      </section>

      <section className="py-12">
        <Container className="grid gap-6 md:grid-cols-2">
          {[
            { icon: Target, label: 'Mission', text: 'Make advanced AI practical, responsible and accessible for every organisation — not just the tech giants.' },
            { icon: Eye, label: 'Vision', text: 'A world where every team can see its data in full spectrum and act on it with confidence.' },
          ].map((m, i) => (
            <Reveal key={m.label} delay={i * 0.1} className="card relative overflow-hidden p-6 sm:p-10">
              <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-spectra-blue/20 blur-3xl" />
              <m.icon className="relative h-7 w-7 text-spectra-cyan" />
              <h3 className="relative mt-6 text-sm uppercase tracking-widest text-white/50">{m.label}</h3>
              <p className="relative mt-3 font-display text-xl leading-snug text-white sm:text-2xl lg:text-3xl">{m.text}</p>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-20 lg:py-24">
        <Container>
          <SectionHeading align="center" eyebrow="Values" title="What we stand for." />
          <div className="mt-10 grid gap-px overflow-hidden rounded-[1.25rem] border border-white/10 bg-white/10 sm:mt-16 sm:grid-cols-2 sm:rounded-[1.5rem] lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={(i % 3) * 0.06} className="bg-ink-950 p-6 sm:p-8">
                <span className="font-display text-sm text-white/35">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 text-xl font-semibold sm:text-2xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-white/10 bg-ink-900/40 py-16 sm:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="order-2 lg:order-1">
            <img src={aiMedia.academy} alt="SpectraX Academy session" loading="lazy" className="aspect-[4/3] w-full rounded-[1.25rem] border border-white/10 object-cover sm:rounded-[1.5rem]" />
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHeading eyebrow="How we operate" title="Principles that shape every engagement." />
            <dl className="mt-10 space-y-6">
              {principles.map(([title, text], i) => (
                <Reveal key={title} delay={i * 0.06} className="border-l-2 border-spectra-blue/60 pl-5">
                  <dt className="text-lg font-semibold text-white">{title}</dt>
                  <dd className="mt-1 text-sm text-white/55">{text}</dd>
                </Reveal>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <CTABand title="Let’s build something brilliant together." />
    </>
  );
}
