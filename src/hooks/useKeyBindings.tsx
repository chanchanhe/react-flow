import { useReactFlow } from "@xyflow/react";
import { useEffect } from "react";

const useKeyBindings = () => {
  const { setNodes, getNodes } = useReactFlow();
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key?.toLowerCase();

      switch (true) {
        case key === "delete": {
          setNodes((prevNodes) => prevNodes.filter((node) => !node.selected));
          break;
        }

        case e.ctrlKey && key === "d": {
          const selectedNode = getNodes().find((node) => node.selected);
          if (!selectedNode) return;

          setNodes((prevNodes) => {
            return [
              ...prevNodes.map((node) =>
                node.selected ? { ...node, selected: false } : node,
              ),
              {
                ...selectedNode,
                id: crypto.randomUUID(),
                position: {
                  x: selectedNode?.position?.x + 40,
                  y: selectedNode?.position?.y + 40,
                },
                selected: true,
              },
            ];
          });
          break;
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  });
  return null;
};

export default useKeyBindings;
