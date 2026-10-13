import type { SVGProps } from "react";

type ResistorProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
};

const Resistor = ({ size = 48, ...props }: ResistorProps) => {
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
      <polyline points="2,24 10,24 13,16 19,32 25,16 31,32 37,16 38,24 46,24" />
    </svg>
  );
};

export default Resistor;
