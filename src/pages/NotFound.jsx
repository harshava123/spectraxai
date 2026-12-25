import { Button, Container } from '../components/ui';
import usePageTitle from '../components/ui/usePageTitle';
import { LogoMark } from '../components/brand/Logo';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <section className="flex min-h-[70vh] items-center py-12 sm:py-16">
      <Container className="text-center">
        <LogoMark className="mx-auto h-14 w-14 sm:h-16 sm:w-16" />
        <h1 className="mt-8 text-5xl font-semibold sm:text-8xl">
          <span className="text-spectrum">404</span>
        </h1>
        <p className="mt-4 text-lg text-white/60">This page could not be found. Let’s get you back to SpectraX AI.</p>
        <Button to="/" className="mt-10">
          Back to home
        </Button>
      </Container>
    </section>
  );
}
