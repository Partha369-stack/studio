import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CreditCard, PackageSearch, QrCode } from 'lucide-react';

const features = [
  {
    icon: <QrCode className="mb-4 h-12 w-12 text-primary" />,
    title: '1. Scan',
    description: 'Use your smartphone camera to scan the unique QR code on the machine.',
  },
  {
    icon: <PackageSearch className="mb-4 h-12 w-12 text-primary" />,
    title: '2. Select',
    description: 'Browse the inventory on your phone and select the items you want to purchase.',
  },
  {
    icon: <CreditCard className="mb-4 h-12 w-12 text-primary" />,
    title: '3. Pay & Grab',
    description: 'Complete the payment securely on your device. The machine will dispense your items.',
  },
];

export function Features() {
  return (
    <section id="features" className="container py-16 md:py-24 lg:py-32 animate-in fade-in slide-in-from-bottom-20 duration-1000">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="font-headline text-4xl font-bold uppercase tracking-wider text-white md:text-5xl">Quick & Easy</h2>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Three simple steps to grab your favorite items.</p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {features.map((feature, i) => (
          <Card
            key={i}
            className="transform-gpu border-primary/20 bg-card transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
          >
            <CardHeader>
              {feature.icon}
              <CardTitle className="font-body text-2xl font-semibold">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
