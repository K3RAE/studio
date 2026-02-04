import { AnimatedDiv } from '../motion';

export function Philosophy() {
  return (
    <section className="py-24 sm:py-32">
      <AnimatedDiv className="container mx-auto max-w-4xl px-6 text-center">
        <p className="font-headline text-2xl leading-relaxed text-foreground/90 sm:text-3xl">
          In a world saturated with content, we believe in the power of a single, resonant story. Our work isn&apos;t
          about selling a product; it&apos;s about creating a{' '}
          <span className="text-primary font-semibold">feeling</span>, an experience that lingers long after the screen
          goes dark.
        </p>
      </AnimatedDiv>
    </section>
  );
}
