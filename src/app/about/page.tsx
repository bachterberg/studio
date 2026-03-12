import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Check, HardHat, Rocket, Shield, Target } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Level 3 Industrial, your reliable industrial support partner focused on responsiveness, problem-solving, and expert execution.",
};

const aboutHeroImage = PlaceHolderImages.find((img) => img.id === 'about-hero');

const values = [
    {
        icon: Rocket,
        title: "Responsiveness",
        description: "We are built for speed. When you have a problem, our goal is to provide the fastest, most effective response in the industry."
    },
    {
        icon: Target,
        title: "Problem Solving",
        description: "We don't just perform tasks; we solve operational problems. We listen to your challenges and deliver solutions that work."
    },
    {
        icon: HardHat,
        title: "Execution",
        description: "Our experienced crews pride themselves on professional, safe, and efficient execution, no matter the complexity of the job."
    },
    {
        icon: Shield,
        title: "Coordination",
        description: "We simplify complex projects by acting as your single point of contact, managing all moving parts to ensure a seamless outcome."
    }
];

export default function AboutPage() {
  return (
    <div>
        <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-center">
            {aboutHeroImage && (
                <Image
                src={aboutHeroImage.imageUrl}
                alt={aboutHeroImage.description}
                data-ai-hint={aboutHeroImage.imageHint}
                fill
                className="object-cover"
                priority
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
            <div className="relative z-10 px-4">
                <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
                    Your Industrial Support Partner
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-lg text-foreground/80 md:text-xl">
                    More than a contractor—we are an extension of your team, dedicated to keeping your operations running.
                </p>
            </div>
        </section>

        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
                    <div>
                        <Badge variant="outline">Our Mission</Badge>
                        <h2 className="mt-4 font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                            Solving Operational Problems for Industrial Facilities
                        </h2>
                        <p className="mt-6 text-muted-foreground text-lg">
                            Level 3 Industrial was founded to fill a critical gap in the industrial service market: the need for a truly responsive, reliable, and multi-disciplined support partner.
                        </p>
                        <p className="mt-4 text-muted-foreground">
                            Too often, plant managers and engineers have to juggle multiple, unreliable vendors to handle urgent operational issues. We consolidated these critical services under one roof to provide a single, dependable call for everything from emergency cleanups to complex machine relocations.
                        </p>
                    </div>
                    <div>
                        <Card>
                            <CardContent className="p-8">
                                <h3 className="font-semibold text-lg">Our core focus is simple:</h3>
                                <ul className="mt-4 space-y-3">
                                    <li className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                        <span><strong>Understand the Problem:</strong> We listen first to ensure we provide the right solution, not just a temporary fix.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                        <span><strong>Deploy Expertise:</strong> Our teams have hands-on experience in demanding industrial environments.</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <Check className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                                        <span><strong>Execute Safely & Efficiently:</strong> We get the job done right, minimizing disruption to your operations.</span>
                                    </li>
                                </ul>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>

        <section className="bg-card py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                        Our Guiding Principles
                    </h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">
                        These values drive every project we undertake and every interaction we have.
                    </p>
                </div>
                <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                    {values.map((value) => {
                        const Icon = value.icon;
                        return (
                        <div key={value.title} className="text-center">
                            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                                <Icon className="h-8 w-8 text-primary" />
                            </div>
                            <h3 className="mt-4 text-xl font-bold font-headline">{value.title}</h3>
                            <p className="mt-2 text-muted-foreground">{value.description}</p>
                        </div>
                        );
                    })}
                </div>
            </div>
        </section>
    </div>
  );
}
