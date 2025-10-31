import Logo from '@/components/logo';

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="container animate-in fade-in slide-in-from-bottom-5 duration-1000 ease-out py-16 sm:py-20"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 text-center">
        <div className="flex flex-col items-center gap-3 animate-in fade-in slide-in-from-bottom-5 delay-200 duration-1000 ease-out">
          <Logo />
          <span className="font-headline text-5xl font-bold uppercase tracking-wider text-primary animate-blink transition-all duration-300 hover:drop-shadow-[0_0_10px_hsl(var(--primary))]">
            Black Box
          </span>
          <p className="font-body text-lg text-muted-foreground md:text-xl">
            Think Out of the Box
          </p>
        </div>
        <h1 className="font-body max-w-[600px] text-lg text-muted-foreground md:text-xl animate-in fade-in slide-in-from-bottom-5 delay-300 duration-1000 ease-out">
          The future of smart vending is here.
        </h1>
        <div className="my-8 rounded-lg bg-primary/10 p-4 animate-in fade-in slide-in-from-bottom-5 delay-400 duration-1000 ease-out">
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
        <p className="text-sm text-muted-foreground animate-in fade-in slide-in-from-bottom-5 delay-500 duration-1000 ease-out">
          Look for a QR code on any Black Box vending machine to get started.
        </p>
      </div>
    </section>
  );
}
