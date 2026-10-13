import type { SVGProps } from "react";

type CapacitorProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
};

const Capacitor = ({ size = 48, ...props }: CapacitorProps) => {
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
      <line x1="2" y1="24" x2="20" y2="24" />
      <line x1="20" y1="12" x2="20" y2="36" />
      <line x1="28" y1="12" x2="28" y2="36" />
      <line x1="28" y1="24" x2="46" y2="24" />
    </svg>
  );
};

export default Capacitor;
