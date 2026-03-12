import { CORE_SERVICES } from "@/lib/constants";
import type { Metadata } from "next";
import Image from "next/image";
import Link from 'next/link';
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Industrial Services",
  description: "Explore our comprehensive industrial services including cleanup, machine removal, trenching, facility renovations, project coordination, and emergency response.",
};

export default function ServicesPage() {
  const serviceImages = CORE_SERVICES.map(service => {
      const placeholder = PlaceHolderImages.find(p => p.id === service.id);
      return {
          ...service,
          imageUrl: placeholder?.imageUrl || 'https://picsum.photos/seed/default/600/400',
          imageHint: placeholder?.imageHint || 'industrial',
      }
  });

  return (
    <div>
      <header className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Our Industrial Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A complete suite of industrial support solutions designed to keep your facility operational, efficient, and safe. One call for comprehensive industrial support.
          </p>
        </div>
      </header>

      <main className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {serviceImages.map((service) => (
              <Link href={service.href} key={service.id} className="group block">
                <Card className="h-full flex flex-col overflow-hidden transition-all group-hover:border-primary group-hover:shadow-lg group-hover:shadow-primary/10">
                  <div className="relative h-56 w-full">
                    <Image
                      src={service.imageUrl}
                      alt={service.name}
                      data-ai-hint={service.imageHint}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-col flex-grow p-6">
                    <CardTitle>{service.name}</CardTitle>
                    <p className="mt-2 text-muted-foreground line-clamp-3 flex-grow">{service.description}</p>
                    <Button variant="link" className="mt-4 p-0 h-auto self-start">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}