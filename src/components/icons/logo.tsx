import * as React from 'react';

export const Logo = React.forwardRef<
  SVGSVGElement,
  React.SVGProps<SVGSVGElement>
>(({ className, ...props }, ref) => (
  <svg
    ref={ref}
    viewBox="0 0 250 40"
    className={className}
    {...props}
    aria-label="Level 3 Industrial Logo"
  >
    <text
      x="50%"
      y="50%"
      dominantBaseline="middle"
      textAnchor="middle"
      className="font-headline text-[20px] font-bold"
    >
      <tspan className="fill-primary">LEVEL 3</tspan>
      <tspan className="fill-foreground"> INDUSTRIAL</tspan>
    </text>
  </svg>
));
Logo.displayName = 'Logo';
