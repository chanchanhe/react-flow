import type { SVGProps } from "react";

type BatteryProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
};

const Battery = ({ size = 48, ...props }: BatteryProps) => {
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
      <line x1="20" y1="10" x2="20" y2="38" />
      <line x1="28" y1="17" x2="28" y2="31" strokeWidth={4} />
      <line x1="28" y1="24" x2="46" y2="24" />
      <line x1="12" y1="10" x2="16" y2="10" />
      <line x1="14" y1="8" x2="14" y2="12" />
      <line x1="32" y1="10" x2="36" y2="10" />
    </svg>
  );
};

export default Battery;
