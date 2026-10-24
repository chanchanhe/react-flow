import { BaseEdge, getSmoothStepPath, type EdgeProps } from "@xyflow/react";

export const Wire = ({
  sourceX,
  sourceY,
  targetX,
  targetY,
  sourcePosition,
  targetPosition,
  markerEnd,
}: EdgeProps) => {
  const [d] = getSmoothStepPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  return (
    <>
      <BaseEdge
        style={{
          // stroke: "url(#wire)",
          stroke: "Yellow",
        }}
        path={d}
        markerEnd={markerEnd}
      />
      <circle fill="transparent" stroke="yellow" strokeWidth={2}>
        <animate
          attributeName="r"
          values="2;6"
          dur="2s"
          repeatCount={"indefinite"}
        />
        <animate
          attributeName="opacity"
          values="1;0"
          dur="2s"
          repeatCount={"indefinite"}
        />
        <animateMotion dur="6s" repeatCount={"indefinite"} path={d} />
      </circle>
    </>
  );
};
