import { Container, CTABand, PageHero, Reveal } from '../components/ui';
import TopicCard from '../components/ui/TopicCard';
import usePageTitle from '../components/ui/usePageTitle';
import { industries } from '../data/industries';
import { pageHeroes } from '../data/media';

export default function Industries() {
  usePageTitle('Industries');
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Deep domain context,"
        highlight="applied AI."
        text="We combine sector knowledge with modern AI, data and cloud engineering to solve the problems that matter most in your industry."
        image={pageHeroes.industries}
      />

      <section className="pb-10 sm:pb-12">
        <Container className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {industries.map((ind, i) => (
            <Reveal key={ind.slug} delay={(i % 3) * 0.06}>
              <TopicCard to={`/industries/${ind.slug}`} icon={ind.icon} title={ind.name} text={ind.summary} />
            </Reveal>
          ))}
        </Container>
      </section>

      <CTABand title="Don’t see your industry?" text="Our methods travel well. Tell us about your domain and the problem you want to solve." />
    </>
  );
}
