import Image from 'next/image';
import Link from 'next/link';
import { cta } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { AnimatedDiv } from '../motion';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');

  return (
    <section className="relative h-[85vh] min-h-[600px] w-full">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      <div className="absolute inset-0 bg-black/30" />

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center">
        <AnimatedDiv className="container px-6">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-white drop-shadow-lg sm:text-6xl lg:text-7xl">
            We don&apos;t just capture moments.
            <br />
            <span className="text-accent">We craft emotions.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-neutral-200 drop-shadow-md">
            A cinematic creative studio dedicated to telling stories that resonate and inspire.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <Button asChild size="lg" className="font-bold">
              <Link href={cta.primary.href}>{cta.primary.name}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-neutral-300 bg-black/20 text-white backdrop-blur-sm hover:bg-white/10 hover:text-white">
              <Link href={cta.secondary.href}>{cta.secondary.name}</Link>
            </Button>
          </div>
        </AnimatedDiv>
      </div>
    </section>
  );
}
