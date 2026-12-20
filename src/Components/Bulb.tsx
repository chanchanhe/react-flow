import { getOutgoers, type Node, type NodeProps, Position, type ReactFlowState, useReactFlow, useStore } from "@xyflow/react";
import {
  type ElectricalComponentData,
  ElectricalComponentType,
} from "../types";
import { Box, Text } from "@chakra-ui/react";
import { default as BulbIcon } from "../icons/Bulb";
import Terminal from "./Terminal";
import { getUnit } from "../utils/index.ts";
import { useEffect, useState } from "react";


type BulbNode = Node<ElectricalComponentData, "string">;

const storeSelector = (state: ReactFlowState) => ({
  edgesLength: state.edges.length || 0,
});

export default function Bulb({ type, data: { value }, id }: NodeProps<BulbNode>) {
  const unit = getUnit(type as ElectricalComponentType);
  const [ isOn, setIsOn ] = useState<boolean>(false);

  const {edgesLength} = useStore(storeSelector); 

  const { getNodes, getEdges } = useReactFlow();

  const isCircuitComplete = (nodeId: string, targetId: string): boolean => {
      const nodes = getNodes();
      const edges = getEdges();
      const node = nodes.find((node) => node.id === nodeId);
      if(!node) return false;
      const outgoer = getOutgoers(node, nodes, edges)?.[0];

      if(outgoer?.id === targetId) return true;
      return isCircuitComplete(outgoer?.id, targetId);
  }

    const isBatteryPresent = (nodeId: string, targetId: string): boolean => {
      const nodes = getNodes();
      const edges = getEdges();
      const node = nodes.find((node) => node.id === nodeId);
      if(!node) return false;
      const outgoer = getOutgoers(node, nodes, edges)?.[0];

      if(outgoer?.id === targetId) return false;
      if(outgoer?.type === ElectricalComponentType.Battery) return true;

      return isBatteryPresent(outgoer?.id, targetId);
  }

  useEffect(() => {
    const circuitComplete = isCircuitComplete(id,id);
    const batteryPresent = isBatteryPresent(id,id);
    setIsOn(circuitComplete && batteryPresent);
  },[id, edgesLength])

  return (
    <Box>
      <BulbIcon isOn={isOn} height={64} />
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
