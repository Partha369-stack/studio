import { cn } from '@/lib/utils';
import Image from 'next/image';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-3 text-primary', className)}>
      <Image src="/logo.png" alt="Black Box Logo" width={64} height={64} className="h-16 w-16" />
      <span className="font-headline text-5xl font-bold uppercase tracking-wider text-white">
        Black Box
      </span>
    </div>
  );
}
