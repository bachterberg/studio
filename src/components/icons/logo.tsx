import * as React from 'react';
import { cn } from '@/lib/utils';
import { COMPANY_NAME } from '@/lib/constants';

export const Logo = React.forwardRef<
  HTMLDivElement,
  { className?: string }
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('font-headline text-2xl font-bold tracking-tight', className)} {...props}>
    {COMPANY_NAME}
  </div>
));
Logo.displayName = 'Logo';
