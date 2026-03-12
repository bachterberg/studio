'use client';

import { Menu, Phone } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as React from 'react';

import { Logo } from '@/components/icons/logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useIsMobile } from '@/hooks/use-mobile';
import { COMPANY_NAME, NAV_LINKS, PHONE_NUMBER } from '@/lib/constants';
import { cn } from '@/lib/utils';

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const isMobile = useIsMobile();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b border-transparent transition-all duration-300',
        isScrolled ? 'border-border bg-background/80 backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center">
        <Link href="/" className="mr-6 flex items-center space-x-2">
          <Logo className="h-8 w-auto" />
        </Link>
        <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
          <Main_Nav onLinkClick={() => {}} />
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Button asChild className="hidden lg:flex" variant="outline">
            <a href={`tel:${PHONE_NUMBER}`}>
              <Phone className="mr-2 h-4 w-4" />
              {PHONE_NUMBER}
            </a>
          </Button>
          <Button asChild>
            <Link href="/contact">Request Support</Link>
          </Button>
          {isMobile && (
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <Link href="/" className="mr-6 flex items-center space-x-2">
                  <Logo className="h-8 w-auto" />
                </Link>
                <div className="mt-8 flex flex-col space-y-4">
                  <Main_Nav onLinkClick={() => setMobileMenuOpen(false)} isMobile />
                </div>
              </SheetContent>
            </Sheet>
          )}
        </div>
      </div>
    </header>
  );
}

function Main_Nav({ onLinkClick, isMobile = false }: { onLinkClick: () => void; isMobile?: boolean }) {
  const pathname = usePathname();
  return (
    <>
      {NAV_LINKS.map((item) => (
        <Link
          key={item.name}
          href={item.href}
          onClick={onLinkClick}
          className={cn(
            'transition-colors hover:text-primary',
            pathname === item.href ? 'text-primary' : 'text-foreground/80',
            isMobile && 'text-lg'
          )}
        >
          {item.name}
        </Link>
      ))}
    </>
  );
}
