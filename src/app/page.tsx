import { Hero } from '@/components/landing/hero';

export default function HomePage() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-background text-foreground">
      <Hero />
    </main>
  );
}
