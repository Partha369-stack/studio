import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MoveRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="container grid animate-in fade-in slide-in-from-bottom-12 duration-1000 items-center justify-center gap-6 pb-16 pt-16 text-center md:pb-24 md:pt-20">
      <div className="mx-auto flex flex-col items-center gap-4">
        <h1 className="font-body text-3xl font-medium leading-tight tracking-tighter md:text-5xl lg:text-6xl lg:leading-[1.1]">
          Think Out of the Box
        </h1>
        <p className="max-w-[750px] text-muted-foreground sm:text-lg">
          Experience the future of convenience with our smart vending machines. Seamlessly integrated, intelligently
          designed.
        </p>
      </div>
      <div className="flex w-full items-center justify-center space-x-4">
        <Button size="lg" className="rounded-full">
          Get Started
          <MoveRight className="ml-2 h-5 w-5" />
        </Button>
        <Button size="lg" variant="outline" className="rounded-full" asChild>
          <Link href="#features">Learn More</Link>
        </Button>
      </div>
    </section>
  );
}
