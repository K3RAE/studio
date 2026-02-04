import Image from 'next/image';
import { hero } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AnimatedDiv, StaggeredList, StaggeredListItem } from '../motion';
import { cn } from '@/lib/utils';

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-creative-director');

  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      {/* Background Gradient & Image */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/40 to-background" />
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover object-top opacity-30 mix-blend-luminosity"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col justify-center">
        <div className="container px-6 pt-32 pb-16">
          <AnimatedDiv>
            <p className="text-lg font-medium text-foreground/80">{hero.eyebrow}</p>
            <h1 className="mt-2 font-headline text-6xl font-black tracking-tighter text-foreground sm:text-8xl lg:text-9xl">
              {hero.title}
            </h1>
          </AnimatedDiv>

          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2">
            <AnimatedDiv>
              <h2 className="text-3xl font-bold text-foreground">Great design should feel invisible.</h2>
              <p className="mt-4 max-w-sm text-lg text-foreground/70">{hero.description}</p>
            </AnimatedDiv>

            <StaggeredList className="grid grid-cols-2 gap-x-8 gap-y-10">
              {hero.services.map((service) => (
                <StaggeredListItem key={service.name}>
                  <div className="text-sm font-bold text-primary">{service.number}</div>
                  <h3 className="mt-1 font-semibold">{service.name}</h3>
                </StaggeredListItem>
              ))}
            </StaggeredList>
          </div>
        </div>

        {/* Trusted By Section */}
        <div className="relative mt-auto w-full border-t border-white/10 bg-background/20 py-8 backdrop-blur-sm">
           <AnimatedDiv className="container mx-auto px-6">
            <div className="flex flex-col items-center justify-center gap-8 text-center md:flex-row md:justify-between">
              <p className="text-sm font-semibold text-foreground/60">
                Trusted by Brands I&apos;ve <br /> Helped Shape
              </p>
              <div className="grid grid-cols-2 place-items-center gap-x-8 gap-y-4 sm:grid-cols-4 sm:gap-x-12">
                {hero.trustedBy.map((brand) => (
                  <div key={brand.name} className="flex items-center gap-3 text-foreground/80 transition-colors hover:text-foreground">
                    <brand.icon className="h-6 w-6" />
                    <span className="text-lg font-bold">{brand.name}</span>
                  </div>
                ))}
              </div>
            </div>
           </AnimatedDiv>
        </div>
      </div>
    </section>
  );
}
