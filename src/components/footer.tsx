import Link from 'next/link';
import { Logo } from './logo';
import { footer, siteConfig } from '@/lib/data';
import { Button } from './ui/button';

export function Footer() {
  return (
    <footer className="bg-secondary/50">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link href="/" aria-label={`${siteConfig.name} homepage`}>
            <Logo />
          </Link>
          <div className="flex items-center space-x-2">
            {footer.social.map((link) => (
              <Button key={link.name} variant="ghost" size="icon" asChild>
                <a href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.name}>
                  <link.icon className="h-5 w-5 text-foreground/70 transition-colors hover:text-foreground" />
                </a>
              </Button>
            ))}
          </div>
        </div>
        <hr className="my-6 border-border/50" />
        <p className="text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {siteConfig.name}. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
