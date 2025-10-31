import { cn } from '@/lib/utils';
import React from 'react';

const BlackBoxIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
  </svg>
);

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex flex-col items-center gap-3 text-primary', className)}>
      <BlackBoxIcon className="h-8 w-8" />
      <span className="font-headline text-5xl font-bold uppercase tracking-wider text-white">
        Black Box
      </span>
    </div>
  );
}
