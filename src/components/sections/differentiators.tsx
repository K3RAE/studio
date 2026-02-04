import { differentiators } from '@/lib/data';
import { AnimatedDiv } from '../motion';

export function Differentiators() {
  return (
    <section id="differentiators" className="py-24 sm:py-32">
      <AnimatedDiv className="container mx-auto max-w-4xl px-6">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {differentiators.title}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-foreground/80">{differentiators.description}</p>
        </div>
        <blockquote className="mt-12 border-l-4 border-accent bg-secondary p-8 text-center shadow-inner">
          <p className="font-headline text-2xl font-medium italic text-primary">
            “{differentiators.quote}”
          </p>
        </blockquote>
      </AnimatedDiv>
    </section>
  );
}
