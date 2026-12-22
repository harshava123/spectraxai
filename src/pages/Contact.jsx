import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Button, Container, PageHero, Reveal } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { Field, FileField, FormStatus, inputClass } from '../components/forms/Fields';
import useFormSubmit from '../components/forms/useFormSubmit';
import { site } from '../config/site';
import aurora from '../assets/images/aurora.webp';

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

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let’s talk about"
        highlight="what you’re building."
        text="Share a little about your goals and we’ll connect you with the right people at SpectraXAI."
        image={aurora}
      />

      <section className="pb-28">
        <Container className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="card p-6 sm:p-10">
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
            <Reveal delay={0.1} className="card p-8">
              <h2 className="text-xl font-semibold">Reach us directly</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-3">
                  <Mail className="h-5 w-5 shrink-0 text-spectra-cyan" />
                  <a href={`mailto:${site.email}`} className="text-white/80 hover:text-white">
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
                {site.offices.map((o) => (
                  <li key={o.city} className="flex gap-3">
                    <MapPin className="h-5 w-5 shrink-0 text-spectra-cyan" />
                    <span className="text-white/70">
                      <span className="block font-medium text-white">
                        {o.city}, {o.country}
                      </span>
                      {o.address}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.2} className="card p-8">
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
    </>
  );
}
