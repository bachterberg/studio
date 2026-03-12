import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { INDUSTRIES_WE_SERVE } from "@/lib/constants";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Industries Served",
  description: "Specialized industrial support for automotive, manufacturing, warehousing, energy, chemical processing, and industrial contractors.",
};

const industryDetails = [
  {
    id: "manufacturing",
    name: "Manufacturing Plants",
    description: "We are experts in the manufacturing environment. We provide solutions that minimize downtime and integrate seamlessly with your production schedules, from equipment relocation to emergency cleanups.",
    services: ["Facility Renovations", "Machine Removal", "Emergency Response", "Industrial Cleanup"],
  },
  {
    id: "automotive",
    name: "Automotive Manufacturing",
    description: "The fast-paced automotive sector demands precision and speed. We support plant re-tooling, line modifications, and time-sensitive projects to keep your assembly lines moving.",
    services: ["Machine Removal & Disposal", "Facility Reconfiguration", "Project Coordination"],
  },
  {
    id: "warehousing",
    name: "Warehouses & Distribution",
    description: "Optimizing your logistics space is key. We assist with facility modifications, racking system support, and site maintenance to ensure your distribution center operates at peak efficiency.",
    services: ["Facility Renovations", "Site Recovery", "Industrial Cleanup"],
  },
  {
    id: "contractors",
    name: "Industrial Contractors",
    description: "We act as a force multiplier for general contractors, providing specialized support for demolition, trenching, utility work, and project coordination on large-scale industrial builds.",
    services: ["Industrial Project Coordination", "Industrial Trenching", "Machine Removal"],
  },
  {
    id: "energy",
    name: "Energy Facilities",
    description: "From power plants to substations, we provide critical infrastructure support, including precision trenching for new conduits and site recovery services to ensure operational reliability.",
    services: ["Industrial Trenching & Utility Work", "Site Recovery", "Emergency Response"],
  },
  {
    id: "chemical",
    name: "Processing Facilities",
    description: "Safety and compliance are paramount. Our teams are trained for hazardous environments, providing expert cleanup and site modification services for chemical and processing plants.",
    services: ["Industrial Cleanup", "Emergency Response", "Facility Modifications"],
  },
];

export default function IndustriesPage() {
  return (
    <div>
      <header className="bg-card py-16 sm:py-24">
        <div className="container mx-auto px-4 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Expert Support for Your Industry
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            We understand the unique challenges and operational demands of your sector.
          </p>
        </div>
      </header>
      <main className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 lg:gap-16">
            {industryDetails.map((industry) => {
              const industryImage = PlaceHolderImages.find(p => p.id === industry.id);
              return (
              <Card key={industry.name} className="overflow-hidden md:grid md:grid-cols-5 md:gap-8">
                <div className="md:col-span-2 relative min-h-64 md:min-h-full">
                  {industryImage && (
                    <Image
                      src={industryImage.imageUrl}
                      alt={industry.name}
                      data-ai-hint={industryImage.imageHint}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="md:col-span-3 p-6 sm:p-8">
                  <h2 className="font-headline text-3xl font-bold tracking-tight">{industry.name}</h2>
                  <p className="mt-4 text-muted-foreground">{industry.description}</p>
                  <div className="mt-6">
                    <h3 className="font-semibold text-foreground">Relevant Services:</h3>
                    <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {industry.services.map(service => (
                        <li key={service} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Card>
            )})}
          </div>
        </div>
      </main>
    </div>
  );
}
