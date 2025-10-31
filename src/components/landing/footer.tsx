import Link from 'next/link';

export function Footer() {
  return (
    <footer id="contact" className="border-t border-primary/10 py-12">
      <div className="container mx-auto grid max-w-screen-xl grid-cols-2 gap-8 text-sm md:grid-cols-4">
        <div className="flex flex-col gap-2">
          <h4 className="font-body font-semibold">Company</h4>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            About
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            Careers
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            Press
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-body font-semibold">Support</h4>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            Contact
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            FAQ
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            Help Center
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-body font-semibold">Legal</h4>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            Privacy Policy
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            Terms of Service
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-body font-semibold">Connect</h4>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            Twitter
          </Link>
          <Link href="#" className="text-muted-foreground hover:text-primary">
            LinkedIn
          </Link>
           <Link href="#" className="text-muted-foreground hover:text-primary">
            GitHub
          </Link>
        </div>
      </div>
    </footer>
  );
}
