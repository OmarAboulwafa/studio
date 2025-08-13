"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

const testimonials = [
  {
    name: "Jane Doe",
    title: "CEO, Innovate Inc.",
    avatar: "https://placehold.co/100x100.png",
    text: "Working with this team was a game-changer. Their AI solutions streamlined our operations and boosted our revenue by 30%.",
  },
  {
    name: "John Smith",
    title: "CTO, TechForward",
    avatar: "https://placehold.co/100x100.png",
    text: "The depth of their expertise is unmatched. They delivered a custom machine learning model that exceeded all our expectations.",
  },
  {
    name: "Emily White",
    title: "Head of Product, DataDriven Co.",
    avatar: "https://placehold.co/100x100.png",
    text: "Their strategic insights helped us define a clear AI roadmap. We're now miles ahead of our competition.",
  },
  {
    name: "Sarah Brown",
    title: "Founder, NextGen Startups",
    avatar: "https://placehold.co/100x100.png",
    text: "A truly collaborative partner. They felt like an extension of our own team and were committed to our success.",
  }
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-20 md:py-28 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <Badge variant="outline">Testimonials</Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            What Our Clients Say
          </h2>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-2 h-full">
                  <Card className="h-full flex flex-col">
                    <CardContent className="flex flex-col items-center justify-center text-center p-6 space-y-4 flex-1">
                      <p className="text-muted-foreground italic flex-grow">"{testimonial.text}"</p>
                      <div className="flex items-center gap-4 pt-4">
                        <Avatar>
                          <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="portrait person" />
                          <AvatarFallback>{testimonial.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">{testimonial.name}</p>
                          <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
}
