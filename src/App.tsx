import { ChakraProvider } from "@chakra-ui/react";
import { defaultSystem } from "@chakra-ui/react";
import { ReactFlowProvider } from "@xyflow/react";
import { Workflow } from "./Workflow/Workflow.tsx";
import "./index.css";

function App() {
  return (
    <ChakraProvider value={defaultSystem}>
      <ReactFlowProvider>
        <Workflow />
      </ReactFlowProvider>
    </ChakraProvider>
  );
}

export default App;
