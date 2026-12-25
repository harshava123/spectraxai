import { useState } from 'react';
import { BookOpen, Globe2, HeartHandshake, Laptop, MapPin, Sparkles, TrendingUp } from 'lucide-react';
import { Button, Container, PageHero, Reveal, SectionHeading } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { Field, FileField, FormStatus, inputClass } from '../components/forms/Fields';
import useFormSubmit from '../components/forms/useFormSubmit';
import { generalRole, openRoles } from '../data/jobs';
import { site } from '../config/site';
import { pageHeroes } from '../data/media';

const perks = [
  { icon: Sparkles, title: 'Frontier work', text: 'Build with the latest models and platforms on problems that matter.' },
  { icon: TrendingUp, title: 'Real growth', text: 'Clear career paths, mentoring and a yearly learning budget.' },
  { icon: Laptop, title: 'Flexible by design', text: 'Hybrid and remote-friendly, with the gear you need to do great work.' },
  { icon: BookOpen, title: 'Academy access', text: 'Free access to every SpectraX Academy programme and certification.' },
  { icon: HeartHandshake, title: 'Care for people', text: 'Health cover, generous leave and genuine respect for your time.' },
  { icon: Globe2, title: 'Global team', text: 'Collaborate with talented, diverse colleagues across time zones.' },
];

export default function Careers() {
  usePageTitle('Careers');
  const [role, setRole] = useState(generalRole);
  const { status, handleSubmit } = useFormSubmit('/careers/apply', 'Thank you! Your application has been received.');

  const applyFor = (title) => {
    setRole(title);
    document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth' });
  };

  const onSubmit = async (e) => {
    if (await handleSubmit(e)) setRole(generalRole);
  };

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Do the best work of your career"
        highlight="in full spectrum."
        text="Join a team of engineers, designers and strategists who ship AI that matters — and who care about growing together."
        image={pageHeroes.careers}
      >
        <Button href="#roles">View open roles</Button>
      </PageHero>

      <section className="py-14 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Life at SpectraX AI" title="Why people join — and stay." />
          <div className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
            {perks.map((p, i) => (
              <Reveal key={p.title} delay={(i % 3) * 0.06} className="card p-5 sm:p-7">
                <p.icon className="h-6 w-6 text-spectra-blue" />
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="roles" className="scroll-mt-28 border-y border-white/10 bg-ink-900/40 py-16 sm:py-24">
        <Container>
          <SectionHeading
            eyebrow="Open roles"
            title="Find your place on the team."
            text={`Don’t see a perfect fit? Send a general application or email ${site.careersEmail}.`}
          />
          <div className="mt-12 divide-y divide-white/10 overflow-hidden rounded-[1.25rem] border border-white/10">
            {openRoles.map((job) => (
              <Reveal key={job.title} className="flex flex-col gap-4 bg-ink-950/60 p-5 transition-colors hover:bg-white/[0.03] sm:flex-row sm:items-center sm:justify-between sm:p-8">
                <div>
                  <p className="text-xs uppercase tracking-widest text-spectra-cyan">{job.team}</p>
                  <h3 className="mt-1.5 text-lg font-semibold sm:text-xl">{job.title}</h3>
                  <p className="mt-1.5 text-sm text-white/55">{job.summary}</p>
                  <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/45">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {job.location}
                    </span>
                    <span>{job.type}</span>
                  </p>
                </div>
                <Button variant="secondary" onClick={() => applyFor(job.title)} className="w-full shrink-0 sm:w-auto">
                  Apply
                </Button>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="apply" className="scroll-mt-28 py-16 sm:py-24">
        <Container className="max-w-3xl">
          <SectionHeading align="center" eyebrow="Apply" title="Tell us about you." />
          <Reveal className="card mt-10 p-5 sm:mt-12 sm:p-10">
            <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" required>
                <input name="name" required autoComplete="name" className={inputClass} />
              </Field>
              <Field label="Email" required>
                <input name="email" type="email" required autoComplete="email" className={inputClass} />
              </Field>
              <Field label="Phone">
                <input name="mobile" type="tel" autoComplete="tel" className={inputClass} />
              </Field>
              <Field label="Role" required>
                <select name="role" required value={role} onChange={(e) => setRole(e.target.value)} className={`${inputClass} appearance-none`}>
                  {[...openRoles.map((j) => j.title), generalRole].map((t) => (
                    <option key={t} value={t} className="bg-ink-900">
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Why SpectraX AI?" className="sm:col-span-2">
                <textarea name="message" rows={4} className={inputClass} placeholder="A few lines about your experience and what excites you…" />
              </Field>
              <div className="sm:col-span-2">
                <FileField label="Résumé / CV" accept=".pdf,.doc,.docx" hint="PDF or Word, up to 10 MB." />
              </div>
              <div className="flex flex-col gap-4 sm:col-span-2">
                <FormStatus status={status} />
                <Button type="submit" disabled={status.state === 'submitting'} className="w-full sm:w-auto sm:self-start">
                  {status.state === 'submitting' ? 'Submitting…' : 'Submit application'}
                </Button>
              </div>
            </form>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
