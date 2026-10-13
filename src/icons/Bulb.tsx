import type { SVGProps } from "react";

type BulbProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
  isOn?: boolean;
};

const Bulb = ({ size = 48, isOn = false, ...props }: BulbProps) => {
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
      <line x1="2" y1="24" x2="14" y2="24" />
      <circle cx="24" cy="24" r="10" fill={isOn ? "#FACC15" : "none"} />
      <line x1="16.93" y1="16.93" x2="31.07" y2="31.07" />
      <line x1="31.07" y1="16.93" x2="16.93" y2="31.07" />
      <line x1="34" y1="24" x2="46" y2="24" />
      {isOn && (
        <g stroke="#FACC15">
          <line x1="24" y1="10" x2="24" y2="4" />
          <line x1="14.1" y1="14.1" x2="10" y2="10" />
          <line x1="33.9" y1="14.1" x2="38" y2="10" />
        </g>
      )}
    </svg>
  );
};

export default Bulb;
