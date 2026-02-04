import { contact } from '@/lib/data';
import { Button } from '../ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { AnimatedDiv, StaggeredList, StaggeredListItem } from '../motion';
import { ArrowRight } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <AnimatedDiv className="container mx-auto px-6 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
          {contact.title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-foreground/80">{contact.description}</p>
      </AnimatedDiv>

      <StaggeredList className="container mx-auto mt-16 grid grid-cols-1 gap-8 px-6 md:grid-cols-2 lg:max-w-4xl">
        {contact.links.map((link) => (
          <StaggeredListItem key={link.name}>
            <a href={link.href} target="_blank" rel="noopener noreferrer" className="h-full">
              <Card className="group flex h-full transform-gpu flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <link.icon className="h-6 w-6 text-accent" />
                      <span>{link.name}</span>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary" />
                  </CardTitle>
                </CardHeader>
              </Card>
            </a>
          </StaggeredListItem>
        ))}
      </StaggeredList>
    </section>
  );
}
