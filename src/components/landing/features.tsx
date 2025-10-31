import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, PackageSearch, ScanLine } from 'lucide-react';

const features = [
  {
    icon: <ScanLine className="mb-4 h-10 w-10 text-primary" />,
    title: '1. Scan',
    description: 'Use your phone to scan the QR code on the machine.',
  },
  {
    icon: <PackageSearch className="mb-4 h-10 w-10 text-primary" />,
    title: '2. Select',
    description: 'Browse items and add them to your cart.',
  },
  {
    icon: <CreditCard className="mb-4 h-10 w-10 text-primary" />,
    title: '3. Pay & Grab',
    description: 'Pay securely and the machine will dispense your items.',
  },
];

export function Features() {
  return (
    <section id="features" className="container px-4 sm:px-6 lg:px-8 pb-16 md:pb-24 lg:pb-32 animate-in fade-in slide-in-from-bottom-20 duration-1000">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="font-headline text-3xl font-bold uppercase tracking-wider text-white md:text-4xl">Quick & Easy</h2>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {features.map((feature, i) => (
          <Card
            key={i}
            className="transform-gpu rounded-lg border border-primary/20 bg-card shadow-lg transition-shadow duration-300 hover:shadow-primary/20"
          >
            <CardHeader className="items-center">
              {feature.icon}
              <CardTitle className="font-body text-xl font-semibold">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
