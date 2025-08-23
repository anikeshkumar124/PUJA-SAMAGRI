import type { SVGProps } from "react";

const Diya = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 2a9.5 9.5 0 0 0-9.5 9.5c0 4.14 2.69 7.69 6.5 9.05" />
    <path d="M12 2a9.5 9.5 0 0 1 9.5 9.5c0 4.14-2.69 7.69-6.5 9.05" />
    <path d="M12 2v4" />
    <path d="M12 6c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4" />
    <path d="M12 21.5V18" />
    <path d="M5.5 17.5c-1.66 0-3-1.34-3-3s1.34-3 3-3" />
    <path d="M18.5 17.5c1.66 0 3-1.34 3-3s-1.34-3-3-3" />
  </svg>
);

export const Icons = {
  logo: Diya,
};
