import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Phone } from "lucide-react";
import { PHONE_NUMBER, COMPANY_NAME, CORE_SERVICES } from "@/lib/constants";

const service = CORE_SERVICES.find(s => s.id === 'renovations');

export const metadata: Metadata = {
  title: "Facility Modification Contractor | Level 3 Industrial",
  description: "As a leading facility modification contractor, we specialize in renovating and reconfiguring industrial spaces to improve efficiency and accommodate new processes.",
  keywords: ["facility modification contractor", "industrial renovations", "plant re-layout", "industrial construction"],
};

const heroImage = PlaceHolderImages.find((img) => img.id === 'facility-modifications-hero');
const industries = service?.industries.split(', ').map(i => i.trim()) || [];
const useCases = [
    "Reconfiguring your plant layout to optimize workflow and efficiency.",
    "Building out new offices, clean rooms, or specialized areas within your facility.",
    "Performing structural modifications to accommodate new, larger equipment.",
    "Managing complete facility expansions from planning to execution."
];

export default function FacilityModificationsPage() {
  if (!service) return null;

  return (
    <div>
      <section className="relative h-[50vh] min-h-[350px] w-full flex items-center justify-center text-center">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative z-10 px-4">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Facility Modification Contractor
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            Optimizing your industrial space for maximum productivity and future growth.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-8">
                <div>
                    <h2 className="font-headline text-3xl font-bold tracking-tight">
                        Expert Industrial Renovations & Modifications
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        As your operational needs evolve, your facility must adapt. {COMPANY_NAME} is an experienced facility modification contractor, providing comprehensive services to reconfigure and upgrade your industrial space. Whether you need to optimize your plant layout, build new offices, or make structural changes for new equipment, we manage the entire project to ensure a seamless transition with minimal impact on your production.
                    </p>
                </div>
                <div>
                    <h3 className="font-semibold text-xl">Common Industrial Scenarios</h3>
                    <ul className="mt-4 space-y-3">
                        {useCases.map(useCase => (
                           <li key={useCase} className="flex items-start gap-3">
                                <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                <span>{useCase}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="font-semibold text-xl">Industries Supported</h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                        {industries.map(industry => (
                           <Badge key={industry} variant="secondary">{industry}</Badge>
                        ))}
                    </div>
                </div>
              </div>
              <div className="lg:col-span-1">
                 <Card className="sticky top-24">
                    <CardHeader>
                        <CardTitle>Planning a Facility Project?</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                           Let our experts help you plan and execute your next facility modification. Contact us for a consultation.
                        </p>
                        <Button asChild className="w-full">
                            <a href={`tel:${PHONE_NUMBER}`}>
                                <Phone className="mr-2 h-4 w-4" />
                                {PHONE_NUMBER}
                            </a>
                        </Button>
                        <Button asChild className="w-full" variant="outline">
                            <Link href="/contact">Schedule a Consultation</Link>
                        </Button>
                    </CardContent>
                 </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Build a More Efficient Future
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Reimagine your industrial space with {COMPANY_NAME}. Contact our team to discuss your facility renovation or modification project.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild size="lg">
                    <Link href="/contact">Get a Free Quote</Link>
                </Button>
                <Button asChild size="lg" variant="secondary">
                    <a href={`tel:${PHONE_NUMBER}`}>Call {PHONE_NUMBER}</a>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}