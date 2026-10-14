import { useEffect, useRef } from "react";
import { drag } from "d3-drag";
import { select } from "d3-selection";
import { useReactFlow, useUpdateNodeInternals } from "@xyflow/react";

const Rotation = ({
  selected,
  id,
}: {
  selected: boolean | undefined;
  id: string;
}) => {
  const rotatorRef = useRef<HTMLDivElement>(null);
  const { updateNodeData } = useReactFlow();
  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    if (!rotatorRef.current) {
      return;
    }
    const rotator = rotatorRef.current;
    const selection = select(rotator);
    const dragHandler = drag().on("drag", (evt) => {
      const box = rotator.parentElement!.getBoundingClientRect();
      const centerX = box.left + box.width / 2;
      const centerY = box.top + box.height / 2;
      const dx = evt.sourceEvent.clientX - centerX;
      const dy = evt.sourceEvent.clientY - centerY;

      const radians = Math.atan2(dx, dy);
      const deg = radians * (180 / Math.PI);
      const rotation = 180 - deg;

      const perpendicularRotation = (Math.round(rotation / 90) * 90) % 360;

      updateNodeData(id, { rotation: perpendicularRotation });
      updateNodeInternals(id);
    });

    selection.call(dragHandler as any);

    return () => {
      selection.on(".drag", null);
    };
  }, [selected, id, updateNodeData, updateNodeInternals]);

  if (!selected) return null;

  return (
    <div
      ref={rotatorRef}
      className="nodrag"
      style={{
        position: "absolute",
        width: 10,
        height: 10,
        background: "#3376d9",
        left: "50%",
        top: -30,
        borderRadius: "100%",
        transform: "translate(-50%, 120%)",
        cursor: "pointer",
      }}
    />
  );
};

export default Rotation;
