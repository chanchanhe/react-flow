import { ChakraProvider } from "@chakra-ui/react";
import { defaultSystem } from "@chakra-ui/react";
import { ReactFlowProvider } from "@xyflow/react";
import { Workflow } from "./Workflow/Workflow.tsx";
import "./index.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

function App() {
  const queryClient = new QueryClient({});

  return (
    <QueryClientProvider client={queryClient}>
      <ChakraProvider value={defaultSystem}>
        <ReactFlowProvider>
         <Workflow />
       </ReactFlowProvider>
      </ChakraProvider>
    </QueryClientProvider>
  );
}

export default App;
