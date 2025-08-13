import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function CtaSection() {
  return (
    <section id="contact" className="w-full py-20 md:py-28 lg:py-32 bg-card text-center">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-muted-foreground">
            Let's discuss how our AI expertise can help you achieve your goals.
          </p>
          <Button asChild size="lg">
            <Link href="mailto:contact@aiconsultancy.com">
              Contact Us Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
