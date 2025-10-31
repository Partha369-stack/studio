import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer id="contact" className="border-t border-primary/20 py-12">
      <div className="container mx-auto grid max-w-screen-2xl grid-cols-2 gap-8 md:grid-cols-5">
        <div className="col-span-2 flex flex-col gap-4 md:col-span-2">
          <Logo />
          <p className="text-sm text-muted-foreground">The future of vending, simplified.</p>
        </div>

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
      </div>
      <div className="container mx-auto mt-8 max-w-screen-2xl flex flex-col md:flex-row items-center justify-between border-t border-primary/20 pt-8 text-sm text-muted-foreground">
        <p>© {new Date().getFullYear()} Black Box. All rights reserved.</p>
        <div className="flex mt-4 md:mt-0 space-x-4">
            <Link href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">
                <Github className="h-5 w-5" />
                <span className="sr-only">GitHub</span>
            </Link>
            <Link href="#" className="text-muted-foreground hover:text-primary">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
            </Link>
        </div>
      </div>
    </footer>
  );
}
