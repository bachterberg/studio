import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Phone } from "lucide-react";
import { PHONE_NUMBER, COMPANY_NAME, CORE_SERVICES } from "@/lib/constants";

const service = CORE_SERVICES.find(s => s.id === 'removal');

export const metadata: Metadata = {
  title: "Machine Removal Services | Level 3 Industrial",
  description: "Professional machine removal services for industrial facilities. We safely dismantle, remove, and relocate heavy machinery with minimal operational disruption.",
  keywords: ["machine removal services", "heavy equipment removal", "plant decommissioning", "industrial rigging"],
};

const heroImage = PlaceHolderImages.find((img) => img.id === 'machine-removal-hero');
const industries = service?.industries.split(', ').map(i => i.trim()) || [];
const useCases = [
    "Upgrading a production line with new equipment.",
    "Decommissioning an entire plant or section of your facility.",
    "Relocating heavy machinery to a new location within your plant or to another site.",
    "Clearing floor space for facility reconfiguration or new processes."
];

export default function MachineRemovalPage() {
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
            Machine Removal Services
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            Safe, efficient, and professional removal of industrial machinery and equipment.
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
                        Expert Heavy Machine Removal
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">
                        Removing heavy, obsolete, or misplaced machinery is a complex task that requires careful planning and execution. {COMPANY_NAME} offers expert machine removal services, ensuring your assets are dismantled and removed safely without damaging your facility or disrupting your ongoing operations. Our experienced rigging crews handle everything from single machine moves to complete plant decommissioning projects.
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
                        <CardTitle>Need Machinery Removed?</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-muted-foreground">
                           Contact our machine removal specialists for a detailed plan and a competitive quote.
                        </p>
                        <Button asChild className="w-full">
                            <a href={`tel:${PHONE_NUMBER}`}>
                                <Phone className="mr-2 h-4 w-4" />
                                {PHONE_NUMBER}
                            </a>
                        </Button>
                        <Button asChild className="w-full" variant="outline">
                            <Link href="/contact">Request a Quote Online</Link>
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
                Clear the Way for Progress
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
                Let us handle the heavy lifting. Contact {COMPANY_NAME} for your next machine removal project.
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