import { ChakraProvider } from "@chakra-ui/react";
import { defaultSystem } from "@chakra-ui/react";
import { Workflow } from "./Workflow/Workflow.tsx";
import "./index.css";

function App() {
  return (
    <ChakraProvider value={defaultSystem}>
      <Workflow />
    </ChakraProvider>
  );
}

export default App;
