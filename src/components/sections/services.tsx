import { services } from '@/lib/data';
import { AnimatedDiv, StaggeredList, StaggeredListItem } from '../motion';
import { Check } from 'lucide-react';

export function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 bg-secondary">
      <AnimatedDiv className="container mx-auto px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            {services.title}
          </h2>
          <p className="mt-6 text-lg leading-8 text-foreground/80">{services.description}</p>
        </div>
      </AnimatedDiv>
      <StaggeredList className="container mx-auto mt-16 grid grid-cols-2 gap-x-8 gap-y-6 px-6 sm:grid-cols-3 lg:max-w-4xl">
        {services.list.map((service) => (
          <StaggeredListItem key={service}>
            <div className="flex items-center gap-3">
              <Check className="h-5 w-5 flex-shrink-0 text-accent" />
              <span className="text-base text-foreground/90">{service}</span>
            </div>
          </StaggeredListItem>
        ))}
      </StaggeredList>
    </section>
  );
}
