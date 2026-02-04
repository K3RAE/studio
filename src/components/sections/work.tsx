import Image from 'next/image';
import { portfolio } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { AnimatedDiv, StaggeredList, StaggeredListItem } from '../motion';
import { ArrowRight, PlayCircle } from 'lucide-react';

function YouTubeEmbed({ url, title }: { url: string; title: string }) {
  return (
    <div className="aspect-video w-full overflow-hidden rounded-xl border-4 border-card shadow-2xl">
      <iframe
        src={url}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="h-full w-full"
      ></iframe>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="py-24 sm:py-32">
      <div className="container mx-auto px-6">
        <AnimatedDiv className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">Our Work</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-foreground/80">
            A glimpse into the stories we&apos;ve helped tell.
          </p>
        </AnimatedDiv>

        <AnimatedDiv className="mx-auto mt-16 max-w-4xl">
          <div className="mb-4 flex items-center gap-2">
            <PlayCircle className="h-6 w-6 text-accent" />
            <h3 className="text-xl font-bold text-primary">Featured Film</h3>
          </div>
          <YouTubeEmbed url={portfolio.featuredVideo.url} title={portfolio.featuredVideo.title} />
        </AnimatedDiv>

        <StaggeredList className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3">
          {portfolio.sections.map((section) => {
            const image = PlaceHolderImages.find((img) => img.id === section.id);
            return (
              <StaggeredListItem key={section.id}>
                <Card className="group flex h-full transform-gpu flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                  <CardHeader>
                    {image && (
                      <div className="aspect-video overflow-hidden rounded-md">
                        <Image
                          src={image.imageUrl}
                          alt={image.description}
                          width={600}
                          height={400}
                          className="w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          data-ai-hint={image.imageHint}
                        />
                      </div>
                    )}
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <CardTitle className="font-headline text-2xl">{section.name}</CardTitle>
                    <p className="mt-2 text-muted-foreground">{section.description}</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="link" asChild className="p-0">
                      <a href={section.href} target="_blank" rel="noopener noreferrer">
                        View on Instagram
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              </StaggeredListItem>
            );
          })}
        </StaggeredList>
      </div>
    </section>
  );
}
