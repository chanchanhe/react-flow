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
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Box } from "@chakra-ui/react";
import { useCallback } from "react";
import "./Workflow.css";
import ElectricalComponent from "../Components/ElectricalComponent.tsx";
import { initialEdges, initialNodes } from "../constants/index.tsx";
import { Wire } from "../Components/Wire.tsx";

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
        type: "customEdge",
        animated: true,
        id: `${edges.length + 1}`,
      };
      setEdges((eds) => addEdge(edge, eds));
    },
    [setEdges, edges],
  );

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
      >
        <Background />
        <Controls />
      </ReactFlow>
    </Box>
  );
};
