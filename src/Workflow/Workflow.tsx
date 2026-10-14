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
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Box } from "@chakra-ui/react";
import { useCallback } from "react";
import "./Workflow.css";
import ElectricalComponent from "../Components/ElectricalComponent.tsx";
import { initialEdges, initialNodes } from "../constants/index.tsx";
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
    <Box height={"100rem"} width={"100rem"} border="1px solid black">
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
