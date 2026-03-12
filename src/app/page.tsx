import {
  ArrowRight,
  ChevronRight,
  Construction,
  Factory,
  HardHat,
  Linkedin,
  Rocket,
  ShieldCheck,
  Ship,
  Truck,
  Wrench,
  Zap,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import {
  PHONE_NUMBER,
  PROBLEMS_WE_SOLVE,
  CORE_SERVICES,
  INDUSTRIES_WE_SERVE,
  WHY_LEVEL_3,
  SERVICE_AREAS,
  COMPANY_NAME,
} from '@/lib/constants';

const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-home');

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <ProblemsSection />
      <CoreServicesSection />
      <IndustriesSection />
      <WhyLevel3Section />
      <ServiceAreaSection />
      <FinalCTASection />
    </div>
  );
}

function HeroSection() {
  return (
    <section className="relative h-[80vh] min-h-[600px] w-full">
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
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
            Industrial Support When Your Operation Can&apos;t Stop
          </h1>
          <p className="mt-6 text-lg text-muted-foreground md:text-xl">
            Level 3 Industrial provides rapid-response industrial support for manufacturing plants, warehouses, and industrial facilities across the Southeast.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/contact">Request Support</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/services">View Services</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={`tel:${PHONE_NUMBER}`}>Call Now</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ProblemsSection() {
  const icons: { [key: string]: React.ElementType } = {
    'Emergency Industrial Cleanup': Wrench,
    'Machine Removal & Disposal': Truck,
    'Facility Reconfiguration': Factory,
    'Trenching & Utility Access': Construction,
    'Industrial Project Support': HardHat,
    'Contractor Coordination': Ship,
  };

  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
            Operational Problems We Solve for Industrial Plants
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            From emergency cleanups to facility upgrades, we provide the muscle and expertise to keep your operations running smoothly.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS_WE_SOLVE.map((problem) => {
            const Icon = icons[problem.title] || Wrench;
            return (
              <Card key={problem.title} className="flex flex-col">
                <CardHeader className="flex-row items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-md">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="leading-tight mt-1">{problem.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{problem.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function CoreServicesSection() {
    const serviceImages = CORE_SERVICES.map(service => {
        const placeholder = PlaceHolderImages.find(p => p.id === service.id);
        return {
            ...service,
            imageUrl: placeholder?.imageUrl || 'https://picsum.photos/seed/default/600/400',
            imageHint: placeholder?.imageHint || 'industrial',
        }
    });

  return (
    <section className="bg-card py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Our Core Services</h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            One call for comprehensive industrial support. We handle the tough jobs so you can focus on production.
          </p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {serviceImages.map((service) => (
            <Link href="/services" key={service.name} className="group block">
              <Card className="h-full overflow-hidden transition-all group-hover:border-primary group-hover:shadow-lg group-hover:shadow-primary/10">
                <div className="relative h-56 w-full">
                  <Image
                    src={service.imageUrl}
                    alt={service.name}
                    data-ai-hint={service.imageHint}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground line-clamp-2">{service.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
            <Button asChild size="lg" variant="outline">
                <Link href="/services">All Services <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
      </div>
    </section>
  );
}

function IndustriesSection() {
    const industryImages = INDUSTRIES_WE_SERVE.map(industry => {
        const placeholder = PlaceHolderImages.find(p => p.id === industry.id);
        return {
            ...industry,
            imageUrl: placeholder?.imageUrl || 'https://picsum.photos/seed/default-industry/600/400',
            imageHint: placeholder?.imageHint || 'industrial factory',
        }
    });

    return (
        <section className="py-16 sm:py-24">
            <div className="container mx-auto px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">Industries We Serve</h2>
                    <p className="mt-4 text-muted-foreground md:text-lg">We have deep experience supporting the unique demands of critical industrial sectors.</p>
                </div>
                <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
                    {industryImages.map((industry) => (
                        <Link href="/industries" key={industry.name} className="group">
                             <Card className="h-full overflow-hidden text-center transition-all group-hover:border-primary group-hover:scale-105">
                                <CardContent className="p-4 sm:p-6 flex flex-col items-center justify-center">
                                    <div className="relative h-24 w-24 mb-4">
                                        <Image src={industry.imageUrl} alt={industry.name} data-ai-hint={industry.imageHint} fill className="object-cover rounded-full" />
                                    </div>
                                    <h3 className="font-semibold text-sm sm:text-base">{industry.name}</h3>
                                </CardContent>
                             </Card>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

function WhyLevel3Section() {
  const icons: { [key: string]: React.ElementType } = {
    'Rapid Field Response': Rocket,
    'Industrial Project Coordination': HardHat,
    'Manufacturing Facility Experience': Factory,
    'Utility and Trenching Support': Construction,
    'One Call Solution': ShieldCheck,
  };
  return (
    <section className="bg-card py-16 sm:py-24">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <Badge variant="outline">Why Choose Us</Badge>
            <h2 className="mt-4 font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              The Partner You Call When Problems Can&apos;t Wait
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              {COMPANY_NAME} is built on a foundation of industrial expertise, rapid execution, and a commitment to solving your most pressing operational challenges.
            </p>
          </div>
          <div className="grid gap-6">
            {WHY_LEVEL_3.map((item) => {
              const Icon = icons[item.title] || Zap;
              return (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-md mt-1">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceAreaSection() {
    const serviceAreaImage = PlaceHolderImages.find((img) => img.id === 'service-area');
    return (
        <section className="relative py-16 sm:py-24">
            {serviceAreaImage && (
                <Image
                    src={serviceAreaImage.imageUrl}
                    alt={serviceAreaImage.description}
                    data-ai-hint={serviceAreaImage.imageHint}
                    fill
                    className="object-cover"
                />
            )}
            <div className="absolute inset-0 bg-background/90" />
            <div className="relative container mx-auto px-4 text-center">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl text-foreground">
                    Serving the Heart of the Southeast Manufacturing Corridor
                </h2>
                <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
                    Our teams are strategically positioned to provide rapid industrial support across key manufacturing hubs.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
                    {SERVICE_AREAS.map((area) => (
                        <div key={area} className="flex items-center gap-2 text-foreground">
                           <ChevronRight className="h-4 w-4 text-primary" />
                           <span>{area}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

function FinalCTASection() {
  return (
    <section className="py-16 sm:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl">
          Need Industrial Support?
        </h2>
        <p className="mt-6 font-headline text-2xl sm:text-3xl font-bold text-primary tracking-tight">
          Call Now: <a href={`tel:${PHONE_NUMBER}`} className="hover:underline">{PHONE_NUMBER}</a>
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/contact">Request Immediate Support</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`tel:${PHONE_NUMBER}`}>Call Now</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
