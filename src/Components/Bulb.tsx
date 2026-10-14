import { type Node, type NodeProps, Position } from "@xyflow/react";
import {
  type ElectricalComponentData,
  ElectricalComponentType,
} from "../types";
import { Box, Text } from "@chakra-ui/react";
import { default as BulbIcon } from "../icons/Bulb";
import Terminal from "./Terminal";
import { getUnit } from "../utils/index.ts";

type BulbNode = Node<ElectricalComponentData, "string">;

export default function Bulb({ type, data: { value } }: NodeProps<BulbNode>) {
  const unit = getUnit(type as ElectricalComponentType);

  return (
    <Box>
      <BulbIcon isOn height={64} />
      <Text fontSize="xx-small" position={"absolute"}>
        {value} {unit}
      </Text>
      <Terminal
        style={{ top: 50, right: 22 }}
        type="target"
        position={Position.Right}
        id="right"
      />
      <Terminal
        style={{ top: 50, left: 22 }}
        type="source"
        position={Position.Left}
        id="left"
      />
    </Box>
  );
}
