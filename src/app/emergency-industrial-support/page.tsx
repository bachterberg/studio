import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Phone } from "lucide-react";
import { PHONE_NUMBER, COMPANY_NAME, CORE_SERVICES } from "@/lib/constants";

const service = CORE_SERVICES.find(s => s.id === 'emergency');

export const metadata: Metadata = {
  title: "Emergency Industrial Support Services | Level 3 Industrial",
  description: "24/7 emergency industrial support services to minimize downtime. Our rapid-response teams handle urgent cleanups, breakdowns, and repairs.",
  keywords: ["industrial support services", "emergency industrial services", "rapid response industrial", "24/7 industrial support"],
};

const heroImage = PlaceHolderImages.find((img) => img.id === 'emergency-industrial-support-hero');
const industries = service?.industries.split(', ').map(i => i.trim()) || [];
const useCases = [
    "An unexpected equipment breakdown that has halted a production line.",
    "A sudden spill or contamination requiring immediate, compliant cleanup.",
    "Urgent structural or facility damage that poses a safety risk.",
    "Facilitating rapid repairs by coordinating with specialized technicians."
];

export default function EmergencyIndustrialSupportPage() {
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
            Emergency Industrial Support
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            Your operation can't stop. Our rapid-response teams are ready 24/7.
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
                        24/7 Rapid-Response Industrial Support
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        In an industrial environment, every second of downtime counts. {COMPANY_NAME} provides emergency industrial support services designed for one purpose: to solve your problem and get you back online as fast as possible. Our teams are on standby to respond to critical incidents, from sudden equipment failures to urgent cleanups, providing the immediate support you need to minimize operational losses and maintain a safe facility.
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
                        <CardTitle>Industrial Emergency?</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                           For immediate, 24/7 support, call us now. Our rapid-response team is ready to deploy.
                        </p>
                        <Button asChild className="w-full">
                            <a href={`tel:${PHONE_NUMBER}`}>
                                <Phone className="mr-2 h-4 w-4" />
                                Call {PHONE_NUMBER}
                            </a>
                        </Button>
                        <Button asChild className="w-full" variant="outline">
                            <Link href="/contact">Contact Us Online</Link>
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
                Your First Call in a Crisis
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Don't wait for a small problem to become a catastrophe. Add {COMPANY_NAME} to your emergency contact list.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button asChild size="lg">
                    <a href={`tel:${PHONE_NUMBER}`} className="bg-destructive hover:bg-destructive/90">
                        <Phone className="mr-2"/> Call For Immediate Support
                    </a>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}