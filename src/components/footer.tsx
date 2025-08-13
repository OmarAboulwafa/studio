import Link from 'next/link';
import { Logo } from './logo';
import { Github, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40 bg-background">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg">
              <Logo />
              <span>AI Consultancy</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Driving Business Growth with Artificial Intelligence.
            </p>
          </div>
          <div className="grid grid-cols-2 md:col-span-2 md:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold mb-2">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#about" className="text-muted-foreground hover:text-foreground">About Us</Link></li>
                <li><Link href="#services" className="text-muted-foreground hover:text-foreground">Services</Link></li>
                <li><Link href="#testimonials" className="text-muted-foreground hover:text-foreground">Testimonials</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
                <li><Link href="#" className="text-muted-foreground hover:text-foreground">Terms of Service</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Connect</h4>
              <div className="flex gap-4">
                <Link href="#" aria-label="Twitter">
                  <Twitter className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                </Link>
                <Link href="#" aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                </Link>
                <Link href="#" aria-label="GitHub">
                  <Github className="h-5 w-5 text-muted-foreground hover:text-foreground" />
                </Link>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} AI Consultancy Agency. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
