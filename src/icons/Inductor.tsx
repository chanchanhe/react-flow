import type { SVGProps } from "react";

type InductorProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
};

const Inductor = ({ size = 48, ...props }: InductorProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M2,24 H8 A4,4 0 0 1 16,24 A4,4 0 0 1 24,24 A4,4 0 0 1 32,24 A4,4 0 0 1 40,24 H46" />
    </svg>
  );
};

export default Inductor;
