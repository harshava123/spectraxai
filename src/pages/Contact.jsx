import { Clock, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { Button, Container, PageHero, Reveal } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { Field, FileField, FormStatus, inputClass } from '../components/forms/Fields';
import useFormSubmit from '../components/forms/useFormSubmit';
import { site } from '../config/site';
import { pageHeroes } from '../data/media';

const topics = [
  'Consulting',
  'Staffing',
  'Training',
  'IT Solutions',
  'Visa Sponsorship',
  'Careers',
  'Partnerships',
  'Something else',
];

const nextSteps = [
  'We review your message and match you with the right lead.',
  'A 30-minute discovery call to understand goals and constraints.',
  'A short proposal with scope, team and timeline — usually within a week.',
];

export default function Contact() {
  usePageTitle('Contact');
  const { status, handleSubmit } = useFormSubmit('/contact', 'Thank you! Your message is on its way — we’ll be in touch shortly.');
  const office = site.offices[0];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about"
        highlight="what you’re building."
        text="Share a little about your goals and we’ll connect you with the right people at SpectraX AI."
        image={pageHeroes.contact}
      />

      <section className="pb-12 sm:pb-16">
        <Container className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <Reveal className="card p-5 sm:p-8 lg:p-10">
            <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
              <Field label="Full name" required>
                <input name="name" required autoComplete="name" className={inputClass} placeholder="Jane Doe" />
              </Field>
              <Field label="Company">
                <input name="company" autoComplete="organization" className={inputClass} placeholder="Acme Inc." />
              </Field>
              <Field label="Work email" required>
                <input name="email" type="email" required autoComplete="email" className={inputClass} placeholder="jane@company.com" />
              </Field>
              <Field label="Phone">
                <input name="mobile" type="tel" autoComplete="tel" className={inputClass} placeholder="+1 555 000 0000" />
              </Field>
              <Field label="How can we help?" required className="sm:col-span-2">
                <select name="topic" required defaultValue="" className={`${inputClass} appearance-none`}>
                  <option value="" disabled className="bg-ink-900">
                    Select a topic
                  </option>
                  {topics.map((t) => (
                    <option key={t} value={t} className="bg-ink-900">
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Message" className="sm:col-span-2">
                <textarea name="message" rows={5} className={inputClass} placeholder="Tell us about your project, timeline and goals…" />
              </Field>
              <div className="sm:col-span-2">
                <FileField label="Attachment" accept=".pdf,.doc,.docx,.ppt,.pptx,.txt" hint="Optional — PDF, Word or PowerPoint, up to 10 MB." />
              </div>
              <div className="flex flex-col gap-4 sm:col-span-2">
                <FormStatus status={status} />
                <Button type="submit" disabled={status.state === 'submitting'} className="w-full sm:w-auto sm:self-start">
                  {status.state === 'submitting' ? 'Sending…' : 'Send message'}
                </Button>
              </div>
            </form>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1} className="card p-5 sm:p-8">
              <h2 className="text-xl font-semibold">Reach us directly</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-spectra-cyan" />
                  <a href={`mailto:${site.email}`} className="break-all text-white/80 hover:text-white">
                    {site.email}
                  </a>
                </li>
                {site.phone && (
                  <li className="flex gap-3">
                    <Phone className="h-5 w-5 shrink-0 text-spectra-cyan" />
                    <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} className="text-white/80 hover:text-white">
                      {site.phone}
                    </a>
                  </li>
                )}
                <li className="flex gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-spectra-cyan" />
                  <span className="text-white/70">{site.responseTime}</span>
                </li>
                {office && (
                  <li className="flex gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-spectra-cyan" />
                    <a href={office.mapsUrl} target="_blank" rel="noreferrer" className="text-white/70 hover:text-white">
                      <span className="block font-medium text-white">
                        {office.city}, {office.country}
                      </span>
                      {office.address}
                    </a>
                  </li>
                )}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="card p-5 sm:p-8">
              <h2 className="text-xl font-semibold">What happens next</h2>
              <ol className="mt-6 space-y-5">
                {nextSteps.map((s, i) => (
                  <li key={s} className="flex gap-4 text-sm text-white/65">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-spectrum text-xs font-semibold text-snow">
                      {i + 1}
                    </span>
                    {s}
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </Container>
      </section>

      {office && (
        <section className="pb-16 sm:pb-24 lg:pb-28">
          <Container>
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/50">Location</p>
              <h2 className="mt-3 text-2xl font-semibold sm:text-4xl">Visit our Charlotte office</h2>
              <p className="mt-3 max-w-2xl text-white/60">
                {office.address}, {office.country}. Open the map preview for directions.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-8 overflow-hidden rounded-[1.25rem] border border-white/10 sm:rounded-[1.75rem]">
              <a href={office.mapsUrl} target="_blank" rel="noreferrer" className="group relative block" aria-label="Open SpectraX AI office location in Google Maps">
                <iframe
                  title="SpectraX AI office map preview"
                  src={office.mapsEmbed}
                  className="pointer-events-none h-[16rem] w-full border-0 sm:h-[22rem] lg:h-[26rem]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <span className="absolute inset-x-0 bottom-0 flex flex-col gap-3 bg-gradient-to-t from-black/75 to-transparent px-4 py-4 text-sm font-semibold text-white sm:flex-row sm:items-center sm:justify-between sm:px-5">
                  <span className="flex min-w-0 items-start gap-2 sm:items-center">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 sm:mt-0" />
                    <span className="leading-snug">{office.address}</span>
                  </span>
                  <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[#1c1712]">
                    Open in Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </span>
              </a>
            </Reveal>
          </Container>
        </section>
      )}
    </>
  );
}
