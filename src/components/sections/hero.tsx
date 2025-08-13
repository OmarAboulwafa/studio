import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative w-full py-24 md:py-32 lg:py-40">
      <div className="absolute inset-0 w-full h-full bg-background animated-gradient -z-10" />
      <div className="absolute inset-0 bg-black/30" />
      <div className="container relative mx-auto px-4 md:px-6 text-center">
        <div className="max-w-3xl mx-auto space-y-4">
          <h1 className="text-4xl font-bold tracking-tighter text-primary-foreground sm:text-5xl md:text-6xl lg:text-7xl">
            AI-Powered Solutions for Modern Business
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            We help companies leverage artificial intelligence to innovate, optimize, and grow.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="#contact">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <Link href="#services">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
