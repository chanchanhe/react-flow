import { Box } from "@chakra-ui/react";
import {
  NodeResizer,
  useStore,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import type { ElectricalComponentData } from "../types/index.ts";
import Placeholder from "./Placeholder.tsx";
import { zoomSelector } from "../utils/index.ts";

type BoardNode = Node<ElectricalComponentData, "string">;

export const Board = ({ selected }: NodeProps<BoardNode>) => {
  const showContent = useStore(zoomSelector);
  return (
    <Box
      border="2px solid black"
      borderRadius="8px"
      height="100%"
      width="100%"
      {...(selected && { boxShadow: "black 0px 0px 4px" })}
    >
      {selected && <NodeResizer minWidth={200} minHeight={200} />}
      {!showContent && <Placeholder />}
    </Box>
  );
};
