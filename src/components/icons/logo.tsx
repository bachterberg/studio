import * as React from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

export const Logo = React.forwardRef<
  HTMLDivElement,
  { className?: string }
>(({ className, ...props }, ref) => (
  <div ref={ref} className={cn('relative aspect-[250/40]', className)} {...props}>
    <Image
      src="/logo.png"
      alt="Level 3 Industrial Logo"
      fill
      style={{ objectFit: 'contain', objectPosition: 'left' }}
      priority
      sizes="200px"
    />
  </div>
));
Logo.displayName = 'Logo';
