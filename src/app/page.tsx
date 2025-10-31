import { Features } from '@/components/landing/features';
import { Footer } from '@/components/landing/footer';
import { HowItWorks } from '@/components/landing/how-it-works';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HowItWorks />
        <Features />
      </main>
      <Footer />
    </div>
  );
}
