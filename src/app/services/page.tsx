import { CORE_SERVICES } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import type { Metadata } from "next";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export const metadata: Metadata = {
  title: "Industrial Services",
  description: "Explore our comprehensive industrial services including cleanup, machine removal, trenching, facility renovations, project coordination, and emergency response.",
};

export default function ServicesPage() {
  return (
    <div>
      <header className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Our Industrial Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            A complete suite of industrial support solutions designed to keep your facility operational, efficient, and safe.
          </p>
        </div>
      </header>

      <main className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {CORE_SERVICES.map((service, index) => {
              const serviceImage = PlaceHolderImages.find(p => p.id === service.id);
              return (
              <section id={service.id} key={service.id} className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                <div className={`relative aspect-video rounded-lg overflow-hidden ${index % 2 !== 0 ? 'md:order-2' : ''}`}>
                  {serviceImage && (
                    <Image
                      src={serviceImage.imageUrl}
                      alt={service.name}
                      data-ai-hint={serviceImage.imageHint}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div className={index % 2 !== 0 ? 'md:order-1' : ''}>
                  <h2 className="font-headline text-3xl font-bold tracking-tight">{service.name}</h2>
                  <p className="mt-4 text-lg text-muted-foreground">{service.description}</p>
                  <div className="mt-6">
                    <h3 className="font-semibold text-foreground">Common Use Cases:</h3>
                    <p className="mt-2 text-muted-foreground">{service.useCases}</p>
                  </div>
                  <div className="mt-6">
                    <h3 className="font-semibold text-foreground">Industries Supported:</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {service.industries.split(',').map(industry => (
                        <Badge key={industry.trim()} variant="secondary">{industry.trim()}</Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )})}
          </div>
        </div>
      </main>
    </div>
  );
}
