'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MoveRight } from 'lucide-react';

export function Hero() {
  const [machineId, setMachineId] = useState('');
  const router = useRouter();

  const handleVisitMachine = () => {
    if (machineId.trim()) {
      router.push(`/machine/${machineId}`);
    }
  };

  return (
    <section className="container flex h-screen w-screen flex-col items-center justify-center text-center">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-6">
        <h1 className="font-headline text-5xl font-bold tracking-tighter sm:text-6xl md:text-7xl">
          The Future of Vending
        </h1>
        <p className="max-w-[600px] text-lg text-muted-foreground md:text-xl">
          Enter a machine ID to instantly access its inventory. Smart, simple, and seamless.
        </p>
        <div className="flex w-full max-w-sm flex-col items-center space-y-4 sm:flex-row sm:space-x-2 sm:space-y-0">
          <Input
            type="text"
            placeholder="Enter Machine ID"
            className="h-12 flex-grow rounded-full border-primary/30 bg-background/50 px-6 text-center text-lg focus:ring-accent sm:text-left"
            value={machineId}
            onChange={(e) => setMachineId(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleVisitMachine()}
          />
          <Button size="lg" className="h-12 w-full rounded-full sm:w-auto" onClick={handleVisitMachine}>
            Visit Machine
            <MoveRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
