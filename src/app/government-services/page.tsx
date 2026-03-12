import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { COMPANY_NAME, EMAIL_ADDRESS, PHONE_NUMBER } from "@/lib/constants";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Building, CheckCircle2, Globe, HardHat, Mail, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Government & Industrial Contract Support",
  description: "Level 3 Industrial provides facility support, industrial services, and operational project support for federal, state, municipal, and defense-related facilities.",
  keywords: ["government industrial services", "federal contractor support", "prime contractor industrial support", "municipal facility services", "defense facility support"]
};

const governmentHeroImage = PlaceHolderImages.find((img) => img.id === 'government-hero');
const capabilitiesImage = PlaceHolderImages.find((img) => img.id === 'demolition');

const capabilities = [
    "Industrial Site Cleanup",
    "Equipment Removal and Disposal",
    "Manufacturing Facility Modifications",
    "Structural Demolition",
    "Mechanical and Process Equipment Removal",
    "Warehouse Reconfiguration",
    "Facility Upgrades and Remodeling",
    "Industrial Project Support",
    "Emergency Operational Support"
];

const coverageAreas = [
    "South Carolina",
    "North Carolina",
    "Georgia",
    "Tennessee"
];

export default function GovernmentServicesPage() {
  return (
    <div>
      <section className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center text-center">
        {governmentHeroImage && (
          <Image
            src={governmentHeroImage.imageUrl}
            alt={governmentHeroImage.description}
            data-ai-hint={governmentHeroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-background/70" />
        <div className="relative z-10 px-4">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Government & Industrial Contract Support
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-lg text-foreground/90 md:text-xl">
            {COMPANY_NAME} provides facility support, industrial services, and operational project support for federal, state, municipal, and defense-related facilities across the Southeast. We support government agencies, prime contractors, and industrial partners requiring dependable field execution.
          </p>
        </div>
      </section>

      <section id="capabilities" className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
              <div>
                  <Badge variant="outline">Our Capabilities</Badge>
                  <h2 className="mt-4 font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                      Specialized Industrial Support for Government Projects
                  </h2>
                  <p className="mt-6 text-muted-foreground text-lg">
                      Our experienced teams are equipped to handle a wide range of industrial challenges within government and secure facilities. We provide the skilled labor and project management needed to ensure successful outcomes.
                  </p>
                  <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                      {capabilities.map((capability) => (
                           <div key={capability} className="flex items-start gap-3">
                               <CheckCircle2 className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                               <span>{capability}</span>
                           </div>
                      ))}
                  </div>
              </div>
              <div className="relative min-h-[400px] rounded-lg overflow-hidden">
                {capabilitiesImage && (
                  <Image
                    src={capabilitiesImage.imageUrl}
                    alt={capabilitiesImage.description}
                    data-ai-hint={capabilitiesImage.imageHint}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
          </div>
        </div>
      </section>

      <section className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
                <HardHat className="h-12 w-12 text-primary mx-auto md:mx-0"/>
                <h2 className="mt-4 font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                    Contracting & Project Support
                </h2>
            </div>
            <div>
              <p className="text-muted-foreground">
                {COMPANY_NAME} is structured to support government contracting needs effectively. We work directly with federal, state, and municipal agencies to provide critical facility services.
              </p>
              <p className="mt-4 text-muted-foreground">
                Additionally, we are a trusted partner for prime contractors, offering specialized subcontracting support for large-scale industrial, environmental, and infrastructure projects. Our focus on safety, reliability, and efficient execution makes us an ideal choice for your project team.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto">
                <Globe className="h-12 w-12 text-primary mx-auto"/>
                <h2 className="mt-4 font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                    Geographic Coverage
                </h2>
                <p className="mt-4 text-muted-foreground md:text-lg">
                    Our teams are strategically located to serve government facilities and project sites throughout the Southeast.
                </p>
            </div>
            <div className="mt-12 max-w-4xl mx-auto">
                <Card>
                    <CardContent className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                            <h3 className="font-semibold text-lg">Primary Service Areas</h3>
                            <p className="text-sm text-muted-foreground">For rapid response and ongoing support.</p>
                            <div className="mt-4 flex flex-wrap gap-3">
                                {coverageAreas.map(area => (
                                    <Badge key={area} variant="secondary" className="text-base">{area}</Badge>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg">Extended Service Region</h3>
                             <p className="text-sm text-muted-foreground">Available for large-scale and long-term projects.</p>
                            <div className="mt-4">
                                <p className="text-foreground font-medium">We provide extended project support across the entire Southeast United States.</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>

      <section className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
                <Building className="h-12 w-12 text-primary mx-auto" />
                <h2 className="mt-4 font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                    Government & Contractor Inquiries
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                    Contact our team to discuss your project requirements, request a capabilities statement, or inquire about subcontracting opportunities.
                </p>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-8">
                <div className="flex items-center gap-4">
                    <Phone className="h-8 w-8 text-primary"/>
                    <div>
                        <h3 className="font-semibold text-lg">Phone</h3>
                        <a href={`tel:${PHONE_NUMBER}`} className="text-muted-foreground hover:text-primary">{PHONE_NUMBER}</a>
                    </div>
                </div>
                 <div className="flex items-center gap-4">
                    <Mail className="h-8 w-8 text-primary"/>
                    <div>
                        <h3 className="font-semibold text-lg">Email</h3>
                        <a href={`mailto:${EMAIL_ADDRESS}`} className="text-muted-foreground hover:text-primary">{EMAIL_ADDRESS}</a>
                    </div>
                </div>
            </div>
             <div className="mt-10 text-center">
                <Button asChild size="lg">
                    <Link href="/contact">Submit an Online Inquiry</Link>
                </Button>
            </div>
        </div>
      </section>
    </div>
  );
}
