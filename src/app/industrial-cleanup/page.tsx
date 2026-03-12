import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Phone } from "lucide-react";
import { PHONE_NUMBER, COMPANY_NAME, CORE_SERVICES } from "@/lib/constants";

const service = CORE_SERVICES.find(s => s.id === 'cleanup');

export const metadata: Metadata = {
  title: "Industrial Cleanup Services | Level 3 Industrial",
  description: "Rapid-response industrial cleanup services for spills, contamination, and site recovery. We ensure your facility is safe, compliant, and operational.",
  keywords: ["industrial cleanup services", "hazardous material cleanup", "emergency spill response", "industrial cleaning contractor"],
};

const heroImage = PlaceHolderImages.find((img) => img.id === 'industrial-cleanup-hero');
const industries = service?.industries.split(', ').map(i => i.trim()) || [];
const useCases = [
    "Emergency cleanup after a chemical, oil, or material spill.",
    "Decontamination and cleaning of production areas.",
    "Scheduled deep cleaning and maintenance for facility shutdowns.",
    "Safe removal and management of hazardous and non-hazardous industrial waste."
];

export default function IndustrialCleanupPage() {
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
            Industrial Cleanup Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            Rapid, reliable, and compliant cleanup for any industrial incident.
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
                        Rapid Cleanup & Site Recovery
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        When an incident occurs, a fast and effective response is critical to minimize downtime and ensure safety. {COMPANY_NAME} provides comprehensive industrial cleanup and site recovery services. Our trained teams are equipped to handle everything from hazardous material spills to routine deep cleaning, restoring your site to a safe, compliant, and operational state as quickly as possible.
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
                        <CardTitle>Need Urgent Cleanup?</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                           For spills, contamination, or site recovery, call us immediately for a rapid response.
                        </p>
                        <Button asChild className="w-full">
                            <a href={`tel:${PHONE_NUMBER}`}>
                                <Phone className="mr-2 h-4 w-4" />
                                {PHONE_NUMBER}
                            </a>
                        </Button>
                        <Button asChild className="w-full" variant="outline">
                            <Link href="/contact">Request Service Online</Link>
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
                Get Back to Production, Faster
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Your operation can't wait. Contact {COMPANY_NAME} for immediate and professional industrial cleanup services.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild size="lg">
                    <Link href="/contact">Request a Quote</Link>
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