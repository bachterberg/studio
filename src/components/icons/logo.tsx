import * as React from 'react';
import { cn } from '@/lib/utils';
import { COMPANY_NAME } from '@/lib/constants';

export const Logo = React.forwardRef<
  HTMLDivElement,
  { className?: string }
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn(className)} {...props}>
    <span className="font-headline text-xl font-bold tracking-tight text-foreground whitespace-nowrap">{COMPANY_NAME}</span>
  </div>
));
Logo.displayName = 'Logo';
