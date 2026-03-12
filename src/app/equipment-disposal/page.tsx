import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Phone } from "lucide-react";
import { PHONE_NUMBER, COMPANY_NAME, CORE_SERVICES } from "@/lib/constants";

const service = CORE_SERVICES.find(s => s.id === 'disposal');

export const metadata: Metadata = {
  title: "Equipment Disposal Services | Level 3 Industrial",
  description: "Responsible and compliant industrial equipment disposal services. We handle asset liquidation, recycling, and certified disposal of obsolete machinery.",
  keywords: ["equipment disposal services", "industrial recycling", "asset liquidation", "machinery disposal"],
};

const heroImage = PlaceHolderImages.find((img) => img.id === 'equipment-disposal-hero');
const industries = service?.industries.split(', ').map(i => i.trim()) || [];
const useCases = [
    "Liquidating surplus or outdated industrial assets.",
    "Recycling scrap metal and other materials from decommissioned equipment.",
    "Ensuring environmentally compliant disposal of machinery containing hazardous components.",
    "Managing certified data destruction for equipment with sensitive information."
];

export default function EquipmentDisposalPage() {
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
            Equipment Disposal Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            Responsible, compliant, and efficient disposal of your industrial assets.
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
                        Compliant Industrial Equipment Disposal
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Properly disposing of industrial equipment is as important as installing it. {COMPANY_NAME} provides comprehensive equipment disposal services that are responsible, compliant, and tailored to your needs. We manage the entire lifecycle, from asset valuation and liquidation to scrap metal recycling and certified destruction, ensuring you meet all environmental regulations while maximizing the value of your retired assets.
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
                        <CardTitle>Retiring Old Assets?</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                           Turn your retired machinery into value. Contact us for a disposal plan and asset liquidation estimate.
                        </p>
                        <Button asChild className="w-full">
                            <a href={`tel:${PHONE_NUMBER}`}>
                                <Phone className="mr-2 h-4 w-4" />
                                {PHONE_NUMBER}
                            </a>
                        </Button>
                        <Button asChild className="w-full" variant="outline">
                            <Link href="/contact">Request a Disposal Quote</Link>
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
                Dispose of Equipment the Right Way
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                For responsible and profitable equipment disposal, trust the experts at {COMPANY_NAME}. Contact us today.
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