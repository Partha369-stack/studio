import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/20 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Logo />
        <nav className="hidden items-center space-x-2 sm:flex">
          <Button variant="ghost" asChild>
            <Link href="#how-it-works">How it Works</Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="#features">Features</Link>
          </Button>
          <Button variant="default" className="rounded-full" asChild>
            <Link href="#contact">Contact Us</Link>
          </Button>
        </nav>
        <Button variant="default" className="rounded-full sm:hidden" asChild>
            <Link href="#contact">Contact</Link>
          </Button>
      </div>
    </header>
  );
}
