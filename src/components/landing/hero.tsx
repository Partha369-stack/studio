'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MoveRight } from 'lucide-react';
import { Logo } from '../logo';

export function Hero() {
  const [machineId, setMachineId] = useState('');
  const router = useRouter();

  const handleVisitMachine = () => {
    if (machineId.trim()) {
      router.push(`/machine/${machineId}`);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background text-foreground">
      <section className="container flex flex-col items-center justify-center text-center animate-in fade-in-5 duration-1000">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
          <Logo className="mb-4" />
          <h1 className="font-headline text-5xl font-bold uppercase tracking-wider text-white sm:text-6xl md:text-7xl">
            Black Box
          </h1>
          <p className="font-body max-w-[600px] text-lg text-muted-foreground md:text-xl">
            Think out of the box. The future of smart vending is here. Enter a machine ID to begin.
          </p>
          <div className="mt-4 flex w-full max-w-sm flex-col items-center space-y-4 sm:flex-row sm:space-x-2 sm:space-y-0">
            <Input
              type="text"
              placeholder="Enter Machine ID"
              className="h-12 flex-grow rounded-full border-primary/30 bg-background/50 px-6 text-center text-lg focus:ring-accent sm:text-left"
              value={machineId}
              onChange={(e) => setMachineId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleVisitMachine()}
            />
            <Button
              size="lg"
              className="h-12 w-full rounded-full bg-primary font-bold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20 sm:w-auto"
              onClick={handleVisitMachine}
            >
              Visit Machine
              <MoveRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
