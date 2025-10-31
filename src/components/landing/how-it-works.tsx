import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { QrCode } from 'lucide-react';

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="container animate-in fade-in slide-in-from-bottom-5 duration-1000 ease-out py-16 sm:py-20"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <div className="flex flex-col items-center gap-3 animate-in fade-in slide-in-from-bottom-5 delay-200 duration-1000 ease-out">
          <Logo />
          <span className="font-headline text-5xl font-bold uppercase tracking-wider text-primary animate-in fade-in slide-in-from-bottom-5 delay-200 duration-1000 ease-out">
            Black Box
          </span>
          <p className="font-body text-lg text-muted-foreground md:text-xl">
            Think Out of the Box
          </p>
        </div>
        <h1 className="font-body max-w-[600px] text-lg text-muted-foreground md:text-xl animate-in fade-in slide-in-from-bottom-5 delay-300 duration-1000 ease-out">
          Built not just to sell — but to simplify what’s unseen.
        </h1>
        <div className="my-8 rounded-lg bg-primary/10 p-4 animate-in fade-in slide-in-from-bottom-5 delay-400 duration-1000 ease-out">
          <QrCode className="h-32 w-32 text-primary transition-transform duration-500 ease-in-out hover:scale-105" />
        </div>
        <p className="text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-5 delay-500 duration-1000 ease-out">
          Look for a QR code on any Black Box vending machine to get started.
        </p>
        <div className="mt-4 flex w-full max-w-sm flex-col items-center gap-4 animate-in fade-in slide-in-from-bottom-5 delay-600 duration-1000 ease-out">
          <div className="relative w-full text-center">
            <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-border"></span>
            <span className="relative bg-background px-2 text-sm text-muted-foreground">
              OR
            </span>
          </div>
          <div className="text-sm text-muted-foreground">
            Enter the Machine ID
          </div>
          <div className="flex w-full max-w-xs items-center space-x-2">
            <Input type="text" placeholder="Machine ID" />
            <Button type="submit">Go</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
