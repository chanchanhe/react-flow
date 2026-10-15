import {
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  type NodeTypes,
  addEdge,
  type Connection,
  type Edge,
  type EdgeTypes,
  ReactFlow,
  ConnectionMode,
  MarkerType,
  Panel,
  useReactFlow,
  type Node,
  type OnReconnect,
  reconnectEdge,
  type OnNodeDrag,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Box, Flex, IconButton, Text } from "@chakra-ui/react";
import { useCallback, useRef, useState } from "react";
import "./Workflow.css";
import ElectricalComponent from "../Components/ElectricalComponent.tsx";
import { COMPONENTS, initialEdges, initialNodes } from "../constants/index.tsx";
import { Wire } from "../Components/Wire.tsx";
import { ConnectionLine } from "../Components/ConnectionLine.tsx";
import {
  ElectricalComponentState,
  ElectricalComponentType,
} from "../types/index.ts";
import Bulb from "../Components/Bulb.tsx";
import Battery from "../Components/Battery.tsx";
import ComponentDetail from "../Components/ComponentDetail.tsx";

const nodeTypes: NodeTypes = {
  electricalComponent: ElectricalComponent,
  bulb: Bulb,
  battery: Battery,
};

const edgeTypes: EdgeTypes = {
  wire: Wire,
};

export const Workflow = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (connection: Connection) => {
      const edge: Edge = {
        ...connection,
        type: "wire",
        animated: true,
        id: crypto.randomUUID(),
        markerEnd: {
          type: MarkerType.ArrowClosed,
          width: 20,
          height: 20,
          color: "#FFC300",
        },
      };
      setEdges((eds) => addEdge(edge, eds));
    },
    [setEdges, edges],
  );

  const isValidConnection = (connection: Edge | Connection) => {
    const { source, target } = connection;

    if (source === target) return false;
    return true;
  };

  const dragOutsideRef = useRef<ElectricalComponentType | null>(null);

  const { screenToFlowPosition, getIntersectingNodes } = useReactFlow();

  const onDragStart = (
    event: React.DragEvent<HTMLButtonElement>,
    type: ElectricalComponentType,
  ) => {
    dragOutsideRef.current = type;
    event.dataTransfer.effectAllowed = "move";
  };

  const onDragOver: React.DragEventHandler<HTMLDivElement> = (event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  const onDrop: React.DragEventHandler<HTMLDivElement> = (event) => {
    event.preventDefault();
    const type = dragOutsideRef.current;

    if (!type) return;

    const position = screenToFlowPosition({
      x: event.clientX,
      y: event.clientY,
    });

    let node: Node | undefined;
    const electricalComponents: ElectricalComponentType[] = [
      ElectricalComponentType.Capacitor,
      ElectricalComponentType.Inductor,
      ElectricalComponentType.Resistor,
    ];

    if (electricalComponents.includes(type)) {
      node = {
        id: crypto.randomUUID(),
        type: "electricalComponent",
        position,
        data: { type, value: 3 },
      };
    } else if (type === ElectricalComponentType.Bulb) {
      node = {
        id: crypto.randomUUID(),
        type,
        position,
        data: { type, value: 12 },
      };
    } else if (type === ElectricalComponentType.Battery) {
      node = {
        id: crypto.randomUUID(),
        type,
        position,
        data: { type, value: 12 },
      };
    }

    if (node) setNodes((preNodes) => preNodes.concat(node));
  };

  const [selectedNode, setSelectedNode] = useState<Node | undefined>();

  const onNodeClick = (event: React.MouseEvent<Element>, node: Node) => {
    setSelectedNode(node);
  };
  const onPaneClick = () => {
    setSelectedNode(undefined);
  };

  const edgeReconnectSuccessful = useRef(false);

  const onReconnectStart = () => {
    edgeReconnectSuccessful.current = false;
  };

  const onReconnect: OnReconnect = (oldEdge, newConnection) => {
    edgeReconnectSuccessful.current = true;
    setEdges((prevEdges) => reconnectEdge(oldEdge, newConnection, prevEdges));
  };

  const onReconnectEnd = (_: MouseEvent | TouchEvent, edge: Edge) => {
    if (!edgeReconnectSuccessful.current) {
      setEdges((prevEdges) =>
        prevEdges.filter((prevEdge) => prevEdge.id !== edge.id),
      );
    }
  };

  const overlappingNodeRef = useRef<Node>(null);

  const onNodeDrag: OnNodeDrag = (evt, dragNode) => {
    const overlappingNode = getIntersectingNodes(dragNode)?.[0];
    overlappingNodeRef.current = overlappingNode;

    setNodes((prevNodes) =>
      prevNodes.map((node) => {
        if (node.id === dragNode.id) {
          return {
            ...node,
            data: {
              ...node.data,
              state:
                overlappingNode &&
                [
                  ElectricalComponentType.Capacitor,
                  ElectricalComponentType.Resistor,
                  ElectricalComponentType.Inductor,
                ].some(
                  (type) =>
                    type ===
                    (overlappingNode?.data?.type as ElectricalComponentType),
                )
                  ? overlappingNode?.data?.type === dragNode?.data?.type
                    ? ElectricalComponentState.Add
                    : ElectricalComponentState.NotAdd
                  : undefined,
            },
          };
        }

        return node;
      }),
    );
  };

  const onNodeDragStop: OnNodeDrag = (evt, dragNode) => {
    if (
      [
        ElectricalComponentType.Capacitor,
        ElectricalComponentType.Resistor,
        ElectricalComponentType.Inductor,
      ].some(
        (type) =>
          type ===
          (overlappingNodeRef?.current?.data?.type as ElectricalComponentType),
      ) &&
      dragNode?.data?.type === overlappingNodeRef?.current?.data?.type
    ) {
      setNodes((prevNodes) =>
        prevNodes
          .map((node) => {
            if (node.id === overlappingNodeRef?.current?.id) {
              return {
                ...node,
                data: {
                  ...node?.data,
                  value:
                    (dragNode?.data?.value as number) +
                    (node?.data?.value as number),
                },
              };
            }
            return node;
          })
          .filter((node) => node.id !== dragNode?.id),
      );
    }
  };

  return (
    <Box height="100vh" width="100vw">
      {selectedNode && (
        <Flex
          position={"absolute"}
          top={0}
          left={0}
          height="100%"
          width="200px"
          alignItems={"center"}
          bg="transparent"
          marginLeft="12px"
        >
          <Box
            bg="white"
            border="1px solid #ccc"
            borderRadius="12px"
            height="150px"
            width="100%"
            padding="12px"
            marginBottom="50px"
            position="relative"
            zIndex={1000}
          >
            <ComponentDetail node={selectedNode} key={selectedNode.id} />
          </Box>
        </Flex>
      )}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onConnect={onConnect}
        fitView
        connectionMode={ConnectionMode.Loose}
        connectionLineComponent={ConnectionLine}
        isValidConnection={isValidConnection}
        onDragOver={onDragOver}
        onDrop={onDrop}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onReconnectStart={onReconnectStart}
        onReconnect={onReconnect}
        onReconnectEnd={onReconnectEnd}
        onNodeDrag={onNodeDrag}
        onNodeDragStop={onNodeDragStop}
      >
        <Panel
          position="top-right"
          style={{
            border: "1px solid #ccc",
            padding: 12,
            borderRadius: 12,
            background: "white",
            width: 150,
          }}
        >
          <Flex direction={"column"} gap={2}>
            <div>
              <Text fontSize="x-small">Components</Text>
              <Flex mt={1} gap={1} flexWrap="wrap">
                {COMPONENTS.map((component) => (
                  <IconButton
                    size="sm"
                    key={component.label}
                    aria-label={component.label}
                    onDragStart={(event) => onDragStart(event, component.type)}
                    draggable
                  >
                    {component.icon}
                  </IconButton>
                ))}
              </Flex>
            </div>
          </Flex>
        </Panel>
        <Background />
        <Controls />
        <svg>
          <defs>
            <linearGradient id="wire">
              <stop offset="0%" stopColor="#ecff02" />
              <stop offset="100%" stopColor="#f69900" />
            </linearGradient>
          </defs>
        </svg>
      </ReactFlow>
    </Box>
  );
};
