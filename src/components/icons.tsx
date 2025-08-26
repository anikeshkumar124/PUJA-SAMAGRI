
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

const Yoga = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M14.5 10.5c-2.4 2.5-5.9 5-9.5 5.5" />
        <path d="M16 11.5c-1.5-1.5-1.5-3-1.5-6" />
        <path d="M18.5 10.5c1.5 1.5 2 2.5 2 4.5" />
        <path d="M6 22c-2.5-2.5-2.5-6.5 0-9" />
        <path d="M17 22c2.5-2.5 2.5-6.5 0-9" />
        <path d="m14 14-1-1" />
        <path d="M10.5 16c-2.5 2-3.5 4.5-3.5 6" />
        <path d="M17.5 16c2.5 2 3.5 4.5 3.5 6" />
        <circle cx="12" cy="5" r="1" />
    </svg>
);

const Temple = (props: SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M2 13.79a3 3 0 0 1-1-4.522v0a3 3 0 0 1 3.54-3.54v0a3 3 0 0 1 4.522 1L12 9.429l2.939-2.701a3 3 0 0 1 4.522-1v0a3 3 0 0 1 3.54 3.54v0a3 3 0 0 1-1 4.522L12 22Z" />
    </svg>
);

const Mala = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 10a8 8 0 0 1 16 0" />
    <path d="M4 10v4a8 8 0 0 0 16 0v-4" />
    <path d="M12 10a2 2 0 0 0-2 2v2a2 2 0 0 0 4 0v-2a2 2 0 0 0-2-2Z" />
    <path d="M12 2a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1Z" />
  </svg>
);


export const Icons = {
  logo: Diya,
  yoga: Yoga,
  temple: Temple,
  mala: Mala,
};
