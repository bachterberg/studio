import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { COMPANY_NAME, EMAIL_ADDRESS, PHONE_NUMBER } from "@/lib/constants";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Request support or get in touch with ${COMPANY_NAME}. Call us at ${PHONE_NUMBER} for immediate assistance.`,
};

const contactHeroImage = PlaceHolderImages.find((img) => img.id === 'contact-hero');

export default function ContactPage() {
  return (
    <div>
      <section className="relative h-[50vh] min-h-[350px] w-full flex items-center justify-center text-center">
        {contactHeroImage && (
          <Image
            src={contactHeroImage.imageUrl}
            alt={contactHeroImage.description}
            data-ai-hint={contactHeroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="absolute inset-0 bg-background/80" />
        <div className="relative z-10 px-4">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Contact Us
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80 md:text-xl">
            Ready to solve your industrial challenge? Reach out to us.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-2">
              <h2 className="font-headline text-3xl font-bold tracking-tight">Get in Touch</h2>
              <p className="mt-4 text-muted-foreground">
                For immediate support, please call us. For all other inquiries, please use the form and our team will get back to you shortly.
              </p>
              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-md mt-1">
                        <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Phone</h3>
                        <a href={`tel:${PHONE_NUMBER}`} className="text-muted-foreground hover:text-primary">{PHONE_NUMBER}</a>
                        <p className="text-sm text-muted-foreground/80">For urgent requests</p>
                    </div>
                </div>
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-md mt-1">
                        <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Email</h3>
                        <a href={`mailto:${EMAIL_ADDRESS}`} className="text-muted-foreground hover:text-primary">{EMAIL_ADDRESS}</a>
                        <p className="text-sm text-muted-foreground/80">For project details and inquiries</p>
                    </div>
                </div>
                 {/*
                Address can be added here later
                <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-md mt-1">
                        <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <h3 className="font-semibold">Address</h3>
                        <p className="text-muted-foreground">123 Industrial Way<br/>Greenville, SC 29601</p>
                    </div>
                </div>
                */}
              </div>
            </div>
            <div className="lg:col-span-3">
                <Card>
                    <CardContent className="p-8">
                        <ContactForm />
                    </CardContent>
                </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
