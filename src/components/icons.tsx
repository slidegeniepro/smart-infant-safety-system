import type { SVGProps } from 'react';

export const InfantGuardLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9.5 9.5c.6-.6 1.4-1 2.5-1s1.9.4 2.5 1" />
    <path d="M12 14c-1.5 0-2.5-1.1-2.5-2.5" />
    <path d="M12 14v2" />
    <path d="M10.5 16h3" />
  </svg>
);
