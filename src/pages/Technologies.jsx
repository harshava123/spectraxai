import { Container, CTABand, PageHero, Reveal } from '../components/ui';
import TopicCard from '../components/ui/TopicCard';
import usePageTitle from '../components/ui/usePageTitle';
import { technologies } from '../data/technologies';
import { pageHeroes } from '../data/media';

export default function Technologies() {
  usePageTitle('Technologies');
  return (
    <>
      <PageHero
        eyebrow="Technologies"
        title="Every layer of the stack,"
        highlight="in full spectrum."
        text="From generative AI to cloud, data, enterprise platforms and quality engineering — our specialists build, staff and teach the technologies that power modern business."
        image={pageHeroes.technologies}
      />

      <section className="pb-10 sm:pb-12">
        <Container className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {technologies.map((t, i) => (
            <Reveal key={t.slug} delay={(i % 3) * 0.06}>
              <TopicCard to={`/technologies/${t.slug}`} icon={t.icon} title={t.name} text={t.summary} />
            </Reveal>
          ))}
        </Container>
      </section>

      <CTABand
        title="Need specialists in these technologies?"
        text="We can build it for you, add vetted engineers to your team, or train your people through SpectraX Academy."
      />
    </>
  );
}
