import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

export function AboutSection() {
  return (
    <section id="about" className="w-full py-20 md:py-28 lg:py-32 bg-card">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-4 flex flex-col justify-center">
            <Badge variant="outline">About Us</Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              The Minds Behind the Magic
            </h2>
            <p className="text-muted-foreground md:text-lg">
              We are a team of passionate data scientists, engineers, and strategists dedicated to making AI accessible and impactful. Our mission is to partner with businesses like yours to unlock new frontiers of possibility and drive tangible results.
            </p>
            <p className="text-muted-foreground md:text-lg">
              With a focus on ethical AI and transparent collaboration, we build solutions that are not only powerful but also responsible.
            </p>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="https://placehold.co/600x400.png"
              alt="About Us"
              width={600}
              height={400}
              className="rounded-lg shadow-xl"
              data-ai-hint="team collaboration"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
