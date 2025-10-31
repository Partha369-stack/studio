import Logo from '@/components/logo';

export function HowItWorks() {
  return (
    <section id="how-it-works" className="container py-16 sm:py-20 animate-in fade-in slide-in-from-bottom-16 duration-1000">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <div className="flex flex-col items-center gap-3">
            <Logo />
            <span className="font-headline text-5xl font-bold uppercase tracking-wider text-primary animate-pulse transition-all duration-300 hover:drop-shadow-[0_0_10px_hsl(var(--primary))]">
                Black Box
            </span>
            <p className="font-body text-lg text-muted-foreground md:text-xl">
              Think Out of the Box
            </p>
        </div>
        <h1 className="font-body max-w-[600px] text-lg text-muted-foreground md:text-xl">
          The future of smart vending is here.
        </h1>
        <div className="my-8 rounded-lg bg-primary/10 p-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-48 w-48 text-primary transition-transform duration-500 ease-in-out hover:scale-105"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </div>
        <p className="text-sm text-muted-foreground">Look for a QR code on any Black Box vending machine to get started.</p>
      </div>
    </section>
  );
}
