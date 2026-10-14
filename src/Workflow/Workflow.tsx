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
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Box, Flex, IconButton, Text } from "@chakra-ui/react";
import { useCallback } from "react";
import "./Workflow.css";
import ElectricalComponent from "../Components/ElectricalComponent.tsx";
import { COMPONENTS, initialEdges, initialNodes } from "../constants/index.tsx";
import { Wire } from "../Components/Wire.tsx";
import { ConnectionLine } from "../Components/ConnectionLine.tsx";

const nodeTypes: NodeTypes = {
  electricalComponent: ElectricalComponent,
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

  return (
    <Box height="100vh" width="100vw">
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
