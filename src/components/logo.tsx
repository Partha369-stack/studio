import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-3', className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 256 256"
        // The `text-primary` class will apply the teal color.
        // In dark mode, `text-foreground` will make it white.
        // You can change `text-primary` to `text-black` for default black.
        className="h-16 w-16 text-primary dark:text-foreground"
        fill="currentColor"
      >
        <path d="M224 48H32a16 16 0 0 0-16 16v128a16 16 0 0 0 16 16h192a16 16 0 0 0 16-16V64a16 16 0 0 0-16-16Zm0 144H32V64h192ZM120 96a8 8 0 0 1-8 8H80a8 8 0 0 1 0-16h32a8 8 0 0 1 8 8Zm56 32a8 8 0 0 1-8 8h-48a8 8 0 0 1 0-16h48a8 8 0 0 1 8 8Zm0 40a8 8 0 0 1-8 8h-48a8 8 0 0 1 0-16h48a8 8 0 0 1 8 8Z" />
      </svg>
      <span className="font-headline text-5xl font-bold uppercase tracking-wider text-white">
        Black Box
      </span>
    </div>
  );
}
