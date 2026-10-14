import { Position, type Node, type NodeProps } from "@xyflow/react";
import {
  ElectricalComponentType,
  type ElectricalComponentData,
} from "../types/index.ts";
import { Box, Text } from "@chakra-ui/react";
import Resistor from "../icons/Resistor.tsx";
import { Capacitor, Inductor } from "../icons/index.ts";
import { getUnit } from "../utils/index.ts";
import Terminal from "./Terminal.tsx";

type ElectricalComponenentNode = Node<ElectricalComponentData, "string">;

const ElectricalComponent = ({
  data: { value, type },
}: NodeProps<ElectricalComponenentNode>) => {
  const unit = getUnit(type as ElectricalComponentType);

  return (
    <Box pos={"relative"}>
      {type === ElectricalComponentType.Resistor && <Resistor />}
      {type === ElectricalComponentType.Capacitor && <Capacitor />}
      {type === ElectricalComponentType.Inductor && <Inductor />}
      <Text fontSize={"sm"} pos={"absolute"}>
        {value} {unit}
      </Text>
      <Terminal type="source" id="left" position={Position.Left} />
      <Terminal type="source" id="right" position={Position.Right} />
    </Box>
  );
};

export default ElectricalComponent;
