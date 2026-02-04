import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Hero } from '@/components/sections/hero';
import { Work } from '@/components/sections/work';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Philosophy } from '@/components/sections/philosophy';
import { Differentiators } from '@/components/sections/differentiators';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <Work />
        <Services />
        <Philosophy />
        <Differentiators />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
