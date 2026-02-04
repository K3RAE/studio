import Image from 'next/image';
import Link from 'next/link';
import { showcase, cta } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { AnimatedDiv, StaggeredList, StaggeredListItem } from '../motion';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function Work() {
  return (
    <section id="projects" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 items-end gap-16 lg:grid-cols-2">
          <AnimatedDiv>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">{showcase.eyebrow}</p>
            <h2 className="mt-4 font-headline text-4xl font-black tracking-tight text-foreground sm:text-6xl">
              {showcase.title}
            </h2>
          </AnimatedDiv>
          <AnimatedDiv className="lg:max-w-md lg:justify-self-end">
            <p className="text-lg text-foreground/70">{showcase.description}</p>
            <div className='mt-8 flex flex-col items-start gap-4'>
                <p className='font-semibold text-foreground/90'>{showcase.cta}</p>
                <Button asChild className="font-bold rounded-full">
                <Link href={cta.primary.href}>
                    Get in touch
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                </Button>
            </div>
          </AnimatedDiv>
        </div>

        <StaggeredList className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {showcase.projects.map((project, index) => {
            const image = PlaceHolderImages.find((img) => img.id === project.id);
            return (
              <StaggeredListItem key={project.id}>
                <Card className="group transform-gpu overflow-hidden rounded-2xl border-2 border-card bg-card text-left transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:border-primary/50">
                  {image && (
                    <CardContent className="p-0">
                      <div className="aspect-[4/3] overflow-hidden">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          width={600}
                          height={450}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                    </CardContent>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl">{project.name}</CardTitle>
                  </CardHeader>
                </Card>
              </StaggeredListItem>
            );
          })}
        </StaggeredList>
      </div>
    </section>
  );
}
