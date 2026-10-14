import { useReactFlow, type Node } from "@xyflow/react";
import type {
  ElectricalComponentData,
  ElectricalComponentType,
} from "../types/index.ts";
import { Box, Heading, Input, InputGroup } from "@chakra-ui/react";
import { useState } from "react";
import { getUnit } from "../utils/index.ts";

const ComponentDetail = ({ node }: { node: Node<ElectricalComponentData> }) => {
  const nodeType = node?.data?.type || node?.type;
  const [value, setValue] = useState(`${node?.data?.value || 0}`);

  const { updateNodeData } = useReactFlow();
  const unit = getUnit(nodeType as ElectricalComponentType);

  return (
    <Box>
      <Heading fontSize="xs">{nodeType?.toUpperCase()}</Heading>
      {node?.data?.value && (
        <InputGroup mt={2} endAddon={unit}>
          <Input
            size="sm"
            value={value}
            onChange={(e) => {
              const newValue = e.target.value ? parseFloat(e.target.value) : 0;
              setValue(newValue.toString());
              updateNodeData(node.id, { value: newValue });
            }}
          />
        </InputGroup>
      )}
    </Box>
  );
};

export default ComponentDetail;
