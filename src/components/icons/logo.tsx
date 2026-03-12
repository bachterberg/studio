import * as React from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { COMPANY_NAME } from '@/lib/constants';

export const Logo = React.forwardRef<
  HTMLDivElement,
  { className?: string }
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('relative w-40 h-10', className)} {...props}>
    <Image
        src="/images/logowhite.png"
        alt={`${COMPANY_NAME} logo`}
        fill
        className="object-contain"
        priority
    />
  </div>
));
Logo.displayName = 'Logo';
