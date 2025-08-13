import { Bot, BrainCircuit, DatabaseZap, LineChart } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const services = [
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Machine Learning Models',
    description: 'Custom-built machine learning models to solve your most complex business problems.',
  },
  {
    icon: <Bot className="h-10 w-10 text-primary" />,
    title: 'AI Chatbots & Assistants',
    description: 'Engage customers and automate tasks with intelligent, conversational AI agents.',
  },
  {
    icon: <DatabaseZap className="h-10 w-10 text-primary" />,
    title: 'Data Analytics & Insights',
    description: 'Unlock the power of your data with advanced analytics and predictive modeling.',
  },
  {
    icon: <LineChart className="h-10 w-10 text-primary" />,
    title: 'AI Strategy Consulting',
    description: 'Develop a roadmap for AI integration that aligns with your business goals.',
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="w-full py-20 md:py-28 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <Badge variant="outline">Our Services</Badge>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            What We Offer
          </h2>
          <p className="max-w-[700px] mx-auto text-muted-foreground md:text-lg">
            A suite of AI services designed to elevate your business operations and decision-making.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <Card key={index} className="transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20">
              <CardHeader className="items-center">
                {service.icon}
              </CardHeader>
              <CardContent className="text-center space-y-2">
                <CardTitle>{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
