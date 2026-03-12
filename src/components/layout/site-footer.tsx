import { Copyright, Mail, Phone } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '@/components/icons/logo';
import { COMPANY_NAME, EMAIL_ADDRESS, NAV_LINKS, PHONE_NUMBER, TAGLINE } from '@/lib/constants';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="block w-48">
              <Logo className="w-full h-20" />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">{TAGLINE}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
            <div>
              <h3 className="font-semibold text-foreground">Navigation</h3>
              <ul className="mt-4 space-y-2">
                {NAV_LINKS.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Services</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/industrial-cleanup" className="text-sm text-muted-foreground hover:text-primary">Industrial Cleanup</Link></li>
                <li><Link href="/machine-removal" className="text-sm text-muted-foreground hover:text-primary">Machine Removal</Link></li>
                <li><Link href="/industrial-trenching" className="text-sm text-muted-foreground hover:text-primary">Trenching</Link></li>
                <li><Link href="/facility-modifications" className="text-sm text-muted-foreground hover:text-primary">Facility Renovations</Link></li>
                <li><Link href="/equipment-disposal" className="text-sm text-muted-foreground hover:text-primary">Equipment Disposal</Link></li>
                <li><Link href="/emergency-industrial-support" className="text-sm text-muted-foreground hover:text-primary">Emergency Support</Link></li>
                <li><Link href="/government-services" className="text-sm text-muted-foreground hover:text-primary">Government Services</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Contact</h3>
              <ul className="mt-4 space-y-2">
                <li>
                  <a href={`tel:${PHONE_NUMBER}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                    <Phone className="h-4 w-4" />
                    <span>{PHONE_NUMBER}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL_ADDRESS}`} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary">
                    <Mail className="h-4 w-4" />
                    <span>{EMAIL_ADDRESS}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground flex items-center">
                <Copyright className="h-4 w-4 mr-2" /> {year} {COMPANY_NAME}. All rights reserved.
            </p>
            <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary">
                Privacy Policy
            </Link>
        </div>
      </div>
    </footer>
  );
}
