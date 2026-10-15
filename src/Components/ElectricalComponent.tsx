import {
  Position,
  useReactFlow,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import {
  ElectricalComponentState,
  ElectricalComponentType,
  type ElectricalComponentData,
} from "../types/index.ts";
import { Box, Text } from "@chakra-ui/react";
import Resistor from "../icons/Resistor.tsx";
import { Capacitor, Inductor } from "../icons/index.ts";
import { getUnit } from "../utils/index.ts";
import Terminal from "./Terminal.tsx";
import Rotation from "./Rotation.tsx";
import { Lock, Plus, Unlock, X } from "react-bootstrap-icons";

type ElectricalComponenentNode = Node<ElectricalComponentData, "string">;

const ElectricalComponent = ({
  data: {
    value,
    type,
    rotation,
    state,
    isAttachedToGroup,
    visible = true,
    connectable,
  },
  selected,
  id,
  parentId,
}: NodeProps<ElectricalComponenentNode>) => {
  const unit = getUnit(type as ElectricalComponentType);

  const isAdditionalValid = state === ElectricalComponentState.Add;
  const isAdditionalInvalid = state === ElectricalComponentState.NotAdd;

  const { updateNode } = useReactFlow();

  return (
    <Box
      pos={"relative"}
      style={{
        transform: `rotate(${rotation ?? 0}deg)`,
        ...(isAdditionalValid && { background: "#58ed58" }),
        ...(isAdditionalInvalid && { background: "#ff0505" }),
        visibility: visible ? "visible" : "hidden",
      }}
    >
      <Rotation selected={selected} id={id} />
      {parentId && selected && (
        <div
          style={{
            position: "absolute",
            top: -23,
            right: 5,
            color: "black",
          }}
          onClick={() => {
            updateNode(id, (prevNode) => ({
              extent: prevNode.extent === "parent" ? undefined : "parent",
              data: { ...prevNode.data, isAttachedToGroup: !isAttachedToGroup },
            }));
          }}
        >
          {isAttachedToGroup ? <Lock /> : <Unlock />}
        </div>
      )}
      {type === ElectricalComponentType.Resistor && <Resistor />}
      {type === ElectricalComponentType.Capacitor && <Capacitor />}
      {type === ElectricalComponentType.Inductor && <Inductor />}
      <Text fontSize={"sm"} pos={"absolute"}>
        {value} {unit}
      </Text>
      {isAdditionalValid && (
        <Plus style={{ position: "absolute", top: -17, right: 2 }} />
      )}
      {isAdditionalInvalid && (
        <X style={{ position: "absolute", top: -17, right: 2 }} />
      )}
      <Terminal
        type="source"
        id="left"
        position={Position.Left}
        isConnectable={connectable}
      />
      <Terminal
        type="source"
        id="right"
        position={Position.Right}
        isConnectable={connectable}
      />
    </Box>
  );
};

export default ElectricalComponent;
