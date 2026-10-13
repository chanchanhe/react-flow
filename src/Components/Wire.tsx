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
    <BaseEdge
      style={{
        stroke: "url(#wire)",
      }}
      path={d}
      markerEnd={markerEnd}
    />
  );
};
