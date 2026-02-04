import Image from 'next/image';
import { about } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AnimatedDiv } from '../motion';

export function About() {
  const image = PlaceHolderImages.find((img) => img.id === 'about-filmmaker');

  return (
    <section id="about" className="py-24 sm:py-32 bg-secondary">
      <AnimatedDiv className="container mx-auto px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-lg shadow-2xl">
            {image && (
              <Image
                src={image.imageUrl}
                alt={image.description}
                fill
                className="object-cover"
                data-ai-hint={image.imageHint}
              />
            )}
          </div>
          <div className="text-center lg:text-left">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              {about.title}
            </h2>
            <p className="mt-6 text-lg leading-8 text-foreground/80">{about.description}</p>
          </div>
        </div>
      </AnimatedDiv>
    </section>
  );
}
