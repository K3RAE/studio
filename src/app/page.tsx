import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Hero } from '@/components/sections/hero';
import { Philosophy } from '@/components/sections/philosophy';
import { Work } from '@/components/sections/work';
import { Services } from '@/components/sections/services';
import { Differentiators } from '@/components/sections/differentiators';
import { About } from '@/components/sections/about';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Hero />
        <Philosophy />
        <Work />
        <Services />
        <Differentiators />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
