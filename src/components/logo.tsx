import { siteConfig } from '@/lib/data';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('text-xl font-bold tracking-tighter text-foreground', className)}>
      {siteConfig.name}
    </div>
  );
}
