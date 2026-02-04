import { siteConfig } from '@/lib/data';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('text-2xl font-black tracking-tight text-foreground', className)}>
      {siteConfig.name}
    </div>
  );
}
