import { QrCode } from 'lucide-react';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 sm:py-20 animate-in fade-in slide-in-from-bottom-16 duration-1000">
      <div className="container mx-auto max-w-4xl">
        <div className="rounded-xl border-2 border-primary/30 bg-card p-8 shadow-2xl shadow-primary/10">
          <div className="flex flex-col items-center justify-center gap-8 text-center">
            <div className="rounded-lg bg-primary/10 p-4">
              <QrCode className="h-24 w-24 text-primary transition-transform duration-500 ease-in-out hover:scale-110" />
            </div>
            <h2 className="font-headline text-3xl font-bold uppercase text-white md:text-4xl">Unlock with a Scan</h2>
            <p className="max-w-2xl text-lg text-muted-foreground">
              Our vending machines use QR code technology for a fast, touchless, and secure transaction. Just point
              your phone, and you're in.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
